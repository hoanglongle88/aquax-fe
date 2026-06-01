import {
  Button,
  Card,
  Checkbox,
  Form,
  Input,
  Progress,
  Select,
  Space,
  Tooltip,
  message,
} from "antd";
import {
  ArrowLeft,
  Check,
  Clipboard,
  KeyRound,
  RefreshCw,
  Save,
} from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import {
  useCreateUserMutation,
  useUserManagementSummaryQuery,
} from "@app/core/hooks";
import {
  AUTH_PERMISSION,
  AUTH_ROLE,
  type AuthPermission,
  type AuthRole,
  type CreateUserFormValues,
  type CreateUserPayload,
  type UserScopePond,
} from "@app/core/interfaces";
import { cn, yupSync } from "@app/core/libs";
import { createUserSchema } from "../schema";

type PasswordCriterion = {
  label: string;
  isMet: boolean;
};

const initialValues: CreateUserFormValues = {
  email: "",
  fullName: "",
  phone: "",
  isActive: true,
  role: AUTH_ROLE.VIEWER,
  permissions: [AUTH_PERMISSION.DATA_READ, AUTH_PERMISSION.REPORT_READ],
  farmIds: [],
  pondIds: [],
  password: "",
  confirmPassword: "",
};

const roleOptions: Array<{ label: string; value: AuthRole }> = [
  { label: "Admin - Toàn quyền hệ thống", value: AUTH_ROLE.ADMIN },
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

const getScopeCardClassName = (isSelected: boolean) =>
  cn(
    "min-h-12 rounded-xl border bg-white px-5 py-3 text-[15px] font-semibold transition-all duration-200",
    "cursor-pointer select-none text-slate-800 hover:border-(--primary) hover:bg-[#f5faf8]",
    isSelected
      ? "border-(--primary) bg-[#eef8f5] text-(--primary) shadow-sm"
      : "border-slate-200",
  );

const permissionOptions = Object.values(AUTH_PERMISSION).map((value) => ({
  label: permissionLabels[value],
  value,
}));

const lowercaseChars = "abcdefghijklmnopqrstuvwxyz";
const uppercaseChars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const numberChars = "0123456789";
const symbolChars = "@$!%*?&";
const passwordChars =
  lowercaseChars + uppercaseChars + numberChars + symbolChars;

const toCreateUserPayload = (
  values: CreateUserFormValues,
): CreateUserPayload => ({
  email: values.email.trim(),
  fullName: values.fullName.trim(),
  phone: values.phone.trim(),
  isActive: values.isActive,
  password: values.password,
  roles: [values.role],
  permissions: values.permissions,
  farmIds: values.farmIds,
  pondIds: values.pondIds,
});

const randomIndex = (max: number) => {
  const values = new Uint32Array(1);
  window.crypto.getRandomValues(values);

  return values[0] % max;
};

const shuffleSecure = (characters: string[]) => {
  const result = [...characters];

  for (let index = result.length - 1; index > 0; index -= 1) {
    const swapIndex = randomIndex(index + 1);
    const current = result[index];
    result[index] = result[swapIndex];
    result[swapIndex] = current;
  }

  return result;
};

const pickChar = (characters: string) =>
  characters[randomIndex(characters.length)];

const generatePassword = (length = 16) => {
  const requiredChars = [
    pickChar(lowercaseChars),
    pickChar(uppercaseChars),
    pickChar(numberChars),
    pickChar(symbolChars),
  ];
  const remainingChars = Array.from(
    { length: length - requiredChars.length },
    () => pickChar(passwordChars),
  );

  return shuffleSecure([...requiredChars, ...remainingChars]).join("");
};

const getPasswordCriteria = (password = ""): PasswordCriterion[] => [
  {
    label: "8-128 ký tự",
    isMet: password.length >= 8 && password.length <= 128,
  },
  { label: "Có chữ thường", isMet: /[a-z]/.test(password) },
  { label: "Có chữ hoa", isMet: /[A-Z]/.test(password) },
  { label: "Có số", isMet: /\d/.test(password) },
  { label: "Có ký tự @$!%*?&", isMet: /[@$!%*?&]/.test(password) },
];

const CreateUser = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<CreateUserFormValues>();
  const password = Form.useWatch("password", form) ?? "";
  const watchedFarmIds = Form.useWatch("farmIds", form);
  const watchedPondIds = Form.useWatch("pondIds", form);
  const selectedFarmIds = useMemo(() => watchedFarmIds ?? [], [watchedFarmIds]);
  const selectedPondIds = useMemo(() => watchedPondIds ?? [], [watchedPondIds]);
  const criteria = getPasswordCriteria(password);
  const metCriteria = criteria.filter((criterion) => criterion.isMet).length;
  const strengthPercent = Math.round((metCriteria / criteria.length) * 100);
  const summaryQuery = useUserManagementSummaryQuery();
  const createUserMutation = useCreateUserMutation({
    onSuccess: () => navigate(ROUTE_PATHS.USERS),
  });

  const farms = useMemo(
    () => summaryQuery.data?.farms ?? [],
    [summaryQuery.data?.farms],
  );
  const availablePonds = useMemo<UserScopePond[]>(() => {
    const selectedFarmIdSet = new Set(selectedFarmIds);

    return farms
      .flatMap((farm) => farm.ponds)
      .filter((pond) => selectedFarmIdSet.has(pond.farmId));
  }, [farms, selectedFarmIds]);

  const handleBack = () => navigate(ROUTE_PATHS.USERS);

  const handleFinish = (values: CreateUserFormValues) => {
    createUserMutation.mutate(toCreateUserPayload(values));
  };

  const handleFarmScopeChange = (nextFarmIds: string[]) => {
    const nextFarmIdSet = new Set(nextFarmIds);
    const currentPondIds = form.getFieldValue("pondIds") as string[];
    const nextPondIds = currentPondIds.filter((pondId: string) => {
      const pond = farms
        .flatMap((farm) => farm.ponds)
        .find((item) => item.id === pondId);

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
      ? selectedFarmIds.filter((selectedFarmId) => selectedFarmId !== farmId)
      : [...selectedFarmIds, farmId];

    handleFarmScopeChange(nextFarmIds);
  };

  const togglePondScope = (pondId: string) => {
    const currentPondIds = form.getFieldValue("pondIds") as string[];
    const nextPondIds = currentPondIds.includes(pondId)
      ? currentPondIds.filter((selectedPondId) => selectedPondId !== pondId)
      : [...currentPondIds, pondId];

    form.setFieldsValue({ pondIds: nextPondIds });
    void form.validateFields(["pondIds"]);
  };

  const handleGeneratePassword = () => {
    const nextPassword = generatePassword();

    form.setFieldsValue({
      password: nextPassword,
      confirmPassword: nextPassword,
    });
    void form.validateFields(["password", "confirmPassword"]);
  };

  const handleCopyPassword = async () => {
    if (!password) {
      return;
    }

    await navigator.clipboard.writeText(password);
    message.success("Đã sao chép mật khẩu.");
  };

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
            Tạo User mới
          </h1>
          <p className="mt-2 text-[16px] text-slate-600">
            Thêm user mới vào hệ thống
          </p>
        </div>
      </div>

      <Form<CreateUserFormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        initialValues={initialValues}
        onFinish={handleFinish}
        validateTrigger={["onBlur", "onChange"]}
        className="space-y-4!"
      >
        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Thông tin cơ bản
          </h2>

          <div className="grid gap-x-6 gap-y-1 lg:grid-cols-2">
            <Form.Item<CreateUserFormValues>
              label="Họ và tên"
              name="fullName"
              rules={[
                yupSync<CreateUserFormValues>(
                  createUserSchema,
                  "fullName",
                  form,
                ),
              ]}
            >
              <Input size="large" placeholder="Nguyễn Văn A" />
            </Form.Item>

            <Form.Item<CreateUserFormValues>
              label="Email"
              name="email"
              extra="Email sẽ được dùng để đăng nhập"
              rules={[
                yupSync<CreateUserFormValues>(createUserSchema, "email", form),
              ]}
            >
              <Input
                size="large"
                placeholder="user@aquax.vn"
                autoComplete="email"
                inputMode="email"
              />
            </Form.Item>

            <Form.Item<CreateUserFormValues>
              label="Số điện thoại"
              name="phone"
              rules={[
                yupSync<CreateUserFormValues>(createUserSchema, "phone", form),
              ]}
            >
              <Input
                size="large"
                placeholder="0901234567"
                autoComplete="tel"
                inputMode="tel"
              />
            </Form.Item>

            <Form.Item<CreateUserFormValues>
              label="Vai trò"
              name="role"
              rules={[
                yupSync<CreateUserFormValues>(createUserSchema, "role", form),
              ]}
            >
              <Select<AuthRole>
                size="large"
                options={roleOptions}
                placeholder="Chọn vai trò"
              />
            </Form.Item>

            <Form.Item<CreateUserFormValues>
              label="Trạng thái tài khoản"
              name="isActive"
              getValueProps={(value: boolean) => ({
                value: value ? "active" : "inactive",
              })}
              normalize={(value: AccountStatusSelectValue) =>
                value === "active"
              }
              rules={[
                yupSync<CreateUserFormValues>(
                  createUserSchema,
                  "isActive",
                  form,
                ),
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
          <div className="mb-5 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
            <div>
              <h2 className="text-[18px] font-bold text-slate-950">
                Mật khẩu đăng nhập
              </h2>
              <p className="mt-1 text-[14px] text-slate-600">
                Hỗ trợ mật khẩu tạo ngẫu nhiên và password manager.
              </p>
            </div>

            <Space wrap>
              <Tooltip title="Tạo mật khẩu mạnh">
                <Button
                  type="default"
                  icon={<RefreshCw className="h-4.5 w-4.5" />}
                  onClick={handleGeneratePassword}
                  className="h-10 rounded-lg font-bold"
                >
                  Tạo mật khẩu
                </Button>
              </Tooltip>
              <Tooltip title="Sao chép mật khẩu">
                <Button
                  icon={<Clipboard className="h-4.5 w-4.5" />}
                  disabled={!password}
                  onClick={() => void handleCopyPassword()}
                  className="h-10 rounded-lg"
                  aria-label="Sao chép mật khẩu"
                />
              </Tooltip>
            </Space>
          </div>

          <div className="grid gap-x-6 gap-y-1 lg:grid-cols-2">
            <Form.Item<CreateUserFormValues>
              label="Mật khẩu"
              name="password"
              rules={[
                yupSync<CreateUserFormValues>(
                  createUserSchema,
                  "password",
                  form,
                ),
              ]}
            >
              <Input.Password
                size="large"
                prefix={
                  <KeyRound className="mr-2 h-4.5 w-4.5 text-slate-500" />
                }
                placeholder="Nhập hoặc tạo mật khẩu"
                autoComplete="new-password"
              />
            </Form.Item>

            <Form.Item<CreateUserFormValues>
              label="Xác nhận mật khẩu"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                yupSync<CreateUserFormValues>(
                  createUserSchema,
                  "confirmPassword",
                  form,
                ),
              ]}
            >
              <Input.Password
                size="large"
                placeholder="Nhập lại mật khẩu"
                autoComplete="new-password"
              />
            </Form.Item>
          </div>

          <div className="rounded-lg border border-(--border) bg-[#f5faf8] p-4">
            <div className="mb-3 flex items-center justify-between gap-4">
              <span className="text-[14px] font-bold text-slate-700">
                Độ mạnh mật khẩu
              </span>
              <span className="text-[14px] font-bold text-(--primary)">
                {metCriteria}/{criteria.length}
              </span>
            </div>
            <Progress
              percent={strengthPercent}
              showInfo={false}
              strokeColor="var(--primary)"
              railColor="#dce7e3"
            />
            <div className="mt-4 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
              {criteria.map((criterion) => (
                <div
                  key={criterion.label}
                  className={cn(
                    "flex min-h-10 items-center gap-2 rounded-md border px-3 text-[13px] font-semibold",
                    criterion.isMet
                      ? "border-(--primary) bg-white text-(--primary)"
                      : "border-(--border) bg-white text-slate-500",
                  )}
                >
                  <Check
                    className={cn(
                      "h-4 w-4 shrink-0",
                      criterion.isMet ? "opacity-100" : "opacity-25",
                    )}
                  />
                  <span>{criterion.label}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Phạm vi truy cập (Farm / Pond Scope)
          </h2>
          {/* SECTION 1: FARMS ĐƯỢC GÁN */}
          <Form.Item<CreateUserFormValues>
            label={
              <span className="font-medium text-slate-700">Farms được gán</span>
            }
            name="farmIds"
            className="mb-0" // Reset margin mặc định của Form.Item để dễ quản lý khoảng cách bằng flex/grid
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

          {/* SECTION 2: PONDS ĐƯỢC GÁN */}
          <Form.Item<CreateUserFormValues>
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

          <Form.Item<CreateUserFormValues>
            name="permissions"
            rules={[
              yupSync<CreateUserFormValues>(
                createUserSchema,
                "permissions",
                form,
              ),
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
          <div className="flex flex-wrap gap-3">
            <Button
              type="primary"
              htmlType="submit"
              loading={createUserMutation.isPending}
              icon={<Save className="h-4.5 w-4.5" />}
              className="h-11 rounded-lg px-5 text-[15px] font-bold"
            >
              Tạo User
            </Button>
            <Button
              htmlType="button"
              onClick={handleBack}
              className="h-11 rounded-lg border-(--primary)! px-5 text-[15px] font-bold text-(--primary)!"
            >
              Hủy
            </Button>
          </div>
        </Card>
      </Form>
    </div>
  );
};

export default CreateUser;
