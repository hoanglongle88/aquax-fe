import {
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  Popconfirm,
  Result,
  Select,
  Skeleton,
} from "antd";
import { ArrowLeft, Save, UserX } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import {
  useUpdateUserMutation,
  useUserByIdQuery,
  useUserManagementSummaryQuery,
} from "@app/core/hooks";
import {
  AUTH_PERMISSION,
  AUTH_ROLE,
  type AuthPermission,
  type AuthRole,
  type EditUserFormValues,
  type UpdateUserPayload,
  type UserDetail,
  type UserScopePond,
} from "@app/core/interfaces";
import { cn, yupSync } from "@app/core/libs";
import { editUserSchema } from "../schema";

const roleOptions: Array<{ label: string; value: AuthRole }> = [
  { label: "Admin - Toàn quyền quản trị", value: AUTH_ROLE.ADMIN },
  { label: "Manager - Quản lý vận hành", value: AUTH_ROLE.MANAGER },
  { label: "Technician - Kỹ thuật viên", value: AUTH_ROLE.TECHNICIAN },
  { label: "Viewer - Chỉ xem dữ liệu", value: AUTH_ROLE.VIEWER },
];

type AccountStatusSelectValue = "active" | "inactive";

const accountStatusOptions: Array<{
  label: string;
  value: AccountStatusSelectValue;
}> = [
  { label: "Đang hoạt động", value: "active" },
  { label: "Vô hiệu hóa", value: "inactive" },
];

const permissionLabels: Record<AuthPermission, string> = {
  DATA_READ: "Xem dữ liệu",
  DATA_WRITE: "Chỉnh sửa dữ liệu",
  DATA_DELETE: "Xóa dữ liệu",
  USER_MANAGE: "Quản lý users",
  REPORT_READ: "Xem báo cáo",
  DATA_EXPORT: "Xuất dữ liệu",
};

const permissionOptions = Object.values(AUTH_PERMISSION).map((value) => ({
  label: permissionLabels[value],
  value,
}));

const getScopeCardClassName = (isSelected: boolean) =>
  cn(
    "min-h-12 rounded-xl border bg-white px-5 py-3 text-[15px] font-semibold transition-all duration-200",
    "cursor-pointer select-none text-slate-800 hover:border-(--primary) hover:bg-[#f5faf8]",
    isSelected
      ? "border-(--primary) bg-[#eef8f5] text-(--primary) shadow-sm"
      : "border-slate-200",
  );

const toFormValues = (user: UserDetail): EditUserFormValues => ({
  email: user.email,
  fullName: user.fullName,
  phone: user.phone ?? "",
  isActive: user.isActive,
  role: user.roles[0] ?? AUTH_ROLE.VIEWER,
  permissions: user.permissions,
  farmIds: user.farmIds,
  pondIds: user.pondIds,
});

const toUpdateUserPayload = (
  values: EditUserFormValues,
): UpdateUserPayload => ({
  fullName: values.fullName.trim(),
  phone: values.phone.trim() || undefined,
  isActive: values.isActive,
  roles: [values.role],
  permissions: values.permissions,
  farmIds: values.farmIds,
  pondIds: values.pondIds,
});

const EditUser = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm<EditUserFormValues>();
  const watchedFarmIds = Form.useWatch("farmIds", form);
  const watchedPondIds = Form.useWatch("pondIds", form);
  const selectedFarmIds = useMemo(() => watchedFarmIds ?? [], [watchedFarmIds]);
  const selectedPondIds = useMemo(() => watchedPondIds ?? [], [watchedPondIds]);
  const userQuery = useUserByIdQuery(id);
  const summaryQuery = useUserManagementSummaryQuery();
  const updateUserMutation = useUpdateUserMutation(id ?? "", {
    onSuccess: () => navigate(ROUTE_PATHS.USERS),
  });

  const farms = useMemo(
    () => summaryQuery.data?.farms ?? [],
    [summaryQuery.data?.farms],
  );
  const allPonds = useMemo(() => farms.flatMap((farm) => farm.ponds), [farms]);
  const availablePonds = useMemo<UserScopePond[]>(() => {
    const selectedFarmIdSet = new Set(selectedFarmIds);

    return allPonds.filter((pond) => selectedFarmIdSet.has(pond.farmId));
  }, [allPonds, selectedFarmIds]);

  useEffect(() => {
    if (userQuery.data) {
      form.setFieldsValue(toFormValues(userQuery.data));
    }
  }, [form, userQuery.data]);

  const handleBack = () => navigate(ROUTE_PATHS.USERS);

  const handleFinish = (values: EditUserFormValues) => {
    updateUserMutation.mutate(toUpdateUserPayload(values));
  };

  const handleFarmScopeChange = (nextFarmIds: string[]) => {
    const nextFarmIdSet = new Set(nextFarmIds);
    const currentPondIds = form.getFieldValue("pondIds") ?? [];
    const nextPondIds = currentPondIds.filter((pondId: string) => {
      const pond = allPonds.find((item) => item.id === pondId);

      return pond ? nextFarmIdSet.has(pond.farmId) : false;
    });

    form.setFieldsValue({
      farmIds: nextFarmIds,
      pondIds: nextPondIds,
    });
    void form.validateFields(["farmIds", "pondIds"]);
  };

  const toggleFarmScope = (farmId: string) => {
    const nextFarmIds = selectedFarmIds.includes(farmId)
      ? selectedFarmIds.filter(
          (selectedFarmId: string) => selectedFarmId !== farmId,
        )
      : [...selectedFarmIds, farmId];

    handleFarmScopeChange(nextFarmIds);
  };

  const togglePondScope = (pondId: string) => {
    const currentPondIds = form.getFieldValue("pondIds") ?? [];
    const nextPondIds = currentPondIds.includes(pondId)
      ? currentPondIds.filter(
          (selectedPondId: string) => selectedPondId !== pondId,
        )
      : [...currentPondIds, pondId];

    form.setFieldsValue({ pondIds: nextPondIds });
    void form.validateFields(["pondIds"]);
  };

  const handleDisableUser = async () => {
    const values = await form.validateFields();

    form.setFieldsValue({ isActive: false });
    updateUserMutation.mutate(
      toUpdateUserPayload({
        ...values,
        isActive: false,
      }),
    );
  };

  if (!id) {
    return (
      <Result
        status="404"
        title="Không tìm thấy user"
        extra={<Button onClick={handleBack}>Quay lại danh sách</Button>}
      />
    );
  }

  if (userQuery.isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton active paragraph={{ rows: 2 }} />
        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <Skeleton active paragraph={{ rows: 10 }} />
        </Card>
      </div>
    );
  }

  if (userQuery.isError || !userQuery.data) {
    return (
      <Result
        status="warning"
        title="Không thể tải thông tin user"
        subTitle={userQuery.error?.message}
        extra={<Button onClick={handleBack}>Quay lại danh sách</Button>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-4">
        <Button
          type="text"
          icon={<ArrowLeft className="h-4.5 w-4.5" />}
          onClick={handleBack}
          className="h-9 px-0! text-[15px] font-bold text-slate-600!"
        >
          Quay lại danh sách
        </Button>

        <div>
          <h1 className="text-[28px] leading-tight font-bold text-slate-950">
            Chỉnh sửa User
          </h1>
          <p className="mt-2 text-[16px] text-slate-600">
            Cập nhật thông tin và phân quyền cho user
          </p>
        </div>
      </div>

      <Form<EditUserFormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        validateTrigger={["onBlur", "onChange"]}
        className="space-y-4!"
      >
        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Thông tin cơ bản
          </h2>

          <div className="grid gap-x-6 gap-y-1 lg:grid-cols-2">
            <Form.Item<EditUserFormValues>
              label="Họ và tên"
              name="fullName"
              rules={[
                yupSync<EditUserFormValues>(editUserSchema, "fullName", form),
              ]}
            >
              <Input size="large" placeholder="Nguyễn Văn A" />
            </Form.Item>

            <Form.Item<EditUserFormValues>
              label="Email"
              name="email"
              extra="Email sẽ được dùng để đăng nhập"
              rules={[
                yupSync<EditUserFormValues>(editUserSchema, "email", form),
              ]}
            >
              <Input
                size="large"
                disabled
                placeholder="user@aquax.vn"
                autoComplete="email"
                inputMode="email"
              />
            </Form.Item>

            <Form.Item<EditUserFormValues>
              label="Số điện thoại"
              name="phone"
              rules={[
                yupSync<EditUserFormValues>(editUserSchema, "phone", form),
              ]}
            >
              <Input
                size="large"
                placeholder="0901234567"
                autoComplete="tel"
                inputMode="tel"
              />
            </Form.Item>

            <Form.Item<EditUserFormValues>
              label="Vai trò"
              name="role"
              rules={[
                yupSync<EditUserFormValues>(editUserSchema, "role", form),
              ]}
            >
              <Select<AuthRole>
                size="large"
                options={roleOptions}
                placeholder="Chọn vai trò"
              />
            </Form.Item>

            <Form.Item<EditUserFormValues>
              label="Trạng thái tài khoản"
              name="isActive"
              getValueProps={(value: boolean) => ({
                value: value ? "active" : "inactive",
              })}
              normalize={(value: AccountStatusSelectValue) =>
                value === "active"
              }
              rules={[
                yupSync<EditUserFormValues>(editUserSchema, "isActive", form),
              ]}
            >
              <Select<AccountStatusSelectValue>
                size="large"
                options={accountStatusOptions}
                placeholder="Chọn trạng thái"
              />
            </Form.Item>
          </div>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Phạm vi truy cập (Farm / Pond Scope)
          </h2>

          <Form.Item<EditUserFormValues>
            label={
              <span className="font-medium text-slate-700">Farms được gán</span>
            }
            name="farmIds"
            className="mb-0"
          >
            <div className="flex flex-wrap gap-3">
              {farms.map((farm) => (
                <button
                  key={farm.id}
                  type="button"
                  disabled={summaryQuery.isLoading}
                  onClick={() => toggleFarmScope(farm.id)}
                  className={getScopeCardClassName(
                    selectedFarmIds.includes(farm.id),
                  )}
                >
                  {farm.name}
                </button>
              ))}
            </div>
          </Form.Item>

          <Form.Item<EditUserFormValues>
            label={
              <span className="font-medium text-slate-700">Ponds được gán</span>
            }
            name="pondIds"
            className="mb-0"
          >
            <div className="flex flex-wrap gap-3">
              {availablePonds.map((pond) => (
                <button
                  key={pond.id}
                  type="button"
                  disabled={summaryQuery.isLoading}
                  onClick={() => togglePondScope(pond.id)}
                  className={getScopeCardClassName(
                    selectedPondIds.includes(pond.id),
                  )}
                >
                  {pond.name}
                </button>
              ))}
            </div>
          </Form.Item>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Quyền thao tác
          </h2>

          <Form.Item<EditUserFormValues>
            name="permissions"
            rules={[
              yupSync<EditUserFormValues>(editUserSchema, "permissions", form),
            ]}
            className="mb-0!"
          >
            <Checkbox.Group
              options={permissionOptions}
              className="grid w-full gap-3 md:grid-cols-2"
            />
          </Form.Item>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap gap-3">
              <Button
                type="primary"
                htmlType="submit"
                loading={updateUserMutation.isPending}
                icon={<Save className="h-4.5 w-4.5" />}
                className="h-11 rounded-lg px-5 text-[15px] font-bold"
              >
                Cập nhật User
              </Button>
              <Button
                htmlType="button"
                onClick={handleBack}
                className="h-11 rounded-lg border-(--primary)! px-5 text-[15px] font-bold text-(--primary)!"
              >
                Hủy
              </Button>
            </div>

            {userQuery.data.isActive ? (
              <Popconfirm
                title="Vô hiệu hóa user?"
                description="User này sẽ không thể đăng nhập sau khi bị vô hiệu hóa."
                okText="Vô hiệu hóa"
                cancelText="Hủy"
                okButtonProps={{ danger: true }}
                onConfirm={() => void handleDisableUser()}
              >
                <Button
                  danger
                  type="primary"
                  loading={updateUserMutation.isPending}
                  icon={<UserX className="h-4.5 w-4.5" />}
                  className="h-11 rounded-lg px-5 text-[15px] font-bold"
                >
                  Vô hiệu hóa User
                </Button>
              </Popconfirm>
            ) : null}
          </div>
        </Card>
      </Form>
    </div>
  );
};

export default EditUser;
