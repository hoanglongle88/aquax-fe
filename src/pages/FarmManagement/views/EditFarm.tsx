import {
  Button,
  Card,
  Form,
  Input,
  InputNumber,
  Result,
  Select,
  Skeleton,
} from "antd";
import { ArrowLeft, Save } from "lucide-react";
import { useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import {
  useFarmDetailQuery,
  useFarmOwnerOptionsQuery,
  useUpdateFarmMutation,
} from "@app/core/hooks";
import type {
  CreateFarmFormValues,
  FarmDetail,
  UpdateFarmPayload,
} from "@app/core/interfaces";
import { yupSync } from "@app/core/libs";
import { createFarmSchema, farmRegionOptions } from "../schema";

type FarmStatusSelectValue = "active" | "maintenance";

const statusOptions: Array<{ label: string; value: FarmStatusSelectValue }> = [
  { label: "Đang hoạt động", value: "active" },
  { label: "Bảo trì", value: "maintenance" },
];

const toFormValues = (farm: FarmDetail): CreateFarmFormValues => ({
  name: farm.name,
  code: farm.code,
  isActive: farm.isActive,
  region: farm.region || "",
  areaSize: farm.areaSize,
  location: farm.location || "",
  ownerId: farm.ownerId,
  ownerName: farm.owner.fullName,
  ownerPhone: farm.owner.phone || "",
  ownerEmail: farm.owner.email,
  description: farm.description || "",
});

const toUpdateFarmPayload = (
  values: CreateFarmFormValues,
): UpdateFarmPayload => ({
  name: values.name.trim(),
  code: values.code.trim().toUpperCase(),
  location: values.location.trim(),
  region: values.region,
  areaSize: values.areaSize ?? undefined,
  description: values.description.trim() || undefined,
  isActive: values.isActive,
});

const EditFarm = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const [form] = Form.useForm<CreateFarmFormValues>();
  const farmQuery = useFarmDetailQuery(id);
  const ownerOptionsQuery = useFarmOwnerOptionsQuery();
  const updateFarmMutation = useUpdateFarmMutation(id ?? "", {
    onSuccess: () => navigate(ROUTE_PATHS.FARMS),
  });

  const owners = ownerOptionsQuery.data?.items ?? [];
  const ownerOptions = useMemo(
    () =>
      owners.map((owner) => ({
        label: owner.fullName || owner.name || owner.email,
        value: owner.id,
      })),
    [owners],
  );

  useEffect(() => {
    if (farmQuery.data) {
      form.setFieldsValue(toFormValues(farmQuery.data));
    }
  }, [form, farmQuery.data]);

  const handleBack = () => navigate(ROUTE_PATHS.FARMS);

  const handleFinish = (values: CreateFarmFormValues) => {
    updateFarmMutation.mutate(toUpdateFarmPayload(values));
  };

  const handleOwnerChange = (ownerId: string) => {
    const selectedOwner = owners.find((owner) => owner.id === ownerId);

    form.setFieldsValue({
      ownerId,
      ownerName: selectedOwner?.fullName || selectedOwner?.name || "",
      ownerPhone: selectedOwner?.phone ?? "",
      ownerEmail: selectedOwner?.email ?? "",
    });
  };

  if (!id) {
    return (
      <Result
        status="404"
        title="Không tìm thấy farm"
        extra={<Button onClick={handleBack}>Quay lại danh sách</Button>}
      />
    );
  }

  if (farmQuery.isLoading) {
    return (
      <div className="space-y-6">
        <Skeleton active paragraph={{ rows: 2 }} />
        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <Skeleton active paragraph={{ rows: 10 }} />
        </Card>
      </div>
    );
  }

  if (farmQuery.isError || !farmQuery.data) {
    return (
      <Result
        status="warning"
        title="Không thể tải thông tin farm"
        subTitle={farmQuery.error?.message}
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
          Quay lại danh sách farms
        </Button>

        <div>
          <h1 className="text-[28px] leading-tight font-bold text-slate-950">
            Chỉnh sửa Farm
          </h1>
          <p className="mt-2 text-[16px] text-slate-600">
            Cập nhật thông tin farm trong hệ thống
          </p>
        </div>
      </div>

      <Form<CreateFarmFormValues>
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        validateTrigger={["onBlur", "onChange"]}
        className="space-y-4!"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Main Form Card */}
          <div className="lg:col-span-2 space-y-6">
            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <h2 className="mb-5 text-[18px] font-bold text-slate-950">
                Thông tin cơ bản
              </h2>

              <div className="space-y-4">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Form.Item<CreateFarmFormValues>
                    label="Tên Farm"
                    name="name"
                    rules={[
                      yupSync<CreateFarmFormValues>(
                        createFarmSchema,
                        "name",
                        form,
                      ),
                    ]}
                  >
                    <Input size="large" placeholder="Farm Cần Thơ" />
                  </Form.Item>

                  <Form.Item<CreateFarmFormValues>
                    label="Mã Farm"
                    name="code"
                    rules={[
                      yupSync<CreateFarmFormValues>(
                        createFarmSchema,
                        "code",
                        form,
                      ),
                    ]}
                  >
                    <Input
                      size="large"
                      placeholder="FARM_CAN_THO"
                      onChange={(event) =>
                        form.setFieldValue(
                          "code",
                          event.target.value.toUpperCase(),
                        )
                      }
                    />
                  </Form.Item>
                </div>

                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <Form.Item<CreateFarmFormValues>
                    label="Khu vực"
                    name="region"
                    rules={[
                      yupSync<CreateFarmFormValues>(
                        createFarmSchema,
                        "region",
                        form,
                      ),
                    ]}
                  >
                    <Select<string>
                      size="large"
                      options={farmRegionOptions.map((value) => ({
                        label: value,
                        value,
                      }))}
                      placeholder="Chọn khu vực"
                    />
                  </Form.Item>

                  <Form.Item<CreateFarmFormValues>
                    label="Diện tích (hecta)"
                    name="areaSize"
                    rules={[
                      yupSync<CreateFarmFormValues>(
                        createFarmSchema,
                        "areaSize",
                        form,
                      ),
                    ]}
                  >
                    <InputNumber
                      size="large"
                      min={0}
                      placeholder="25"
                      className="w-full!"
                    />
                  </Form.Item>
                </div>

                <Form.Item<CreateFarmFormValues>
                  label="Địa chỉ đầy đủ"
                  name="location"
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "location",
                      form,
                    ),
                  ]}
                >
                  <Input
                    size="large"
                    placeholder="Phường An Khánh, Ninh Kiều, Cần Thơ"
                  />
                </Form.Item>

                <Form.Item<CreateFarmFormValues>
                  label="Trạng thái"
                  name="isActive"
                  getValueProps={(value: boolean) => ({
                    value: value ? "active" : "maintenance",
                  })}
                  normalize={(value: FarmStatusSelectValue) =>
                    value === "active"
                  }
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "isActive",
                      form,
                    ),
                  ]}
                >
                  <Select<FarmStatusSelectValue>
                    size="large"
                    options={statusOptions}
                    placeholder="Chọn trạng thái"
                  />
                </Form.Item>
              </div>
            </Card>

            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <h2 className="mb-5 text-[18px] font-bold text-slate-950">
                Ghi chú
              </h2>

              <Form.Item<CreateFarmFormValues>
                name="description"
                rules={[
                  yupSync<CreateFarmFormValues>(
                    createFarmSchema,
                    "description",
                    form,
                  ),
                ]}
                className="mb-0!"
              >
                <Input.TextArea
                  rows={5}
                  placeholder="Nhập ghi chú về farm (không bắt buộc)..."
                />
              </Form.Item>
            </Card>
          </div>

          {/* Owner Information Card */}
          <div className="space-y-6">
            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <h2 className="mb-5 text-[18px] font-bold text-slate-950">
                Thông tin chủ hộ
              </h2>

              <div className="space-y-4">
                <Form.Item<CreateFarmFormValues>
                  label="Họ và tên chủ hộ"
                  name="ownerId"
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "ownerId",
                      form,
                    ),
                  ]}
                >
                  <Select<string>
                    size="large"
                    showSearch
                    loading={ownerOptionsQuery.isLoading}
                    options={ownerOptions}
                    optionFilterProp="label"
                    placeholder="Chọn user trong hệ thống"
                    onChange={handleOwnerChange}
                  />
                </Form.Item>

                <Form.Item<CreateFarmFormValues>
                  label="Số điện thoại"
                  name="ownerPhone"
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "ownerPhone",
                      form,
                    ),
                  ]}
                >
                  <Input
                    size="large"
                    disabled
                    placeholder="0901234567"
                    autoComplete="tel"
                  />
                </Form.Item>

                <Form.Item<CreateFarmFormValues>
                  label="Email"
                  name="ownerEmail"
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "ownerEmail",
                      form,
                    ),
                  ]}
                >
                  <Input size="large" disabled placeholder="owner@farm.vn" />
                </Form.Item>

                <Form.Item<CreateFarmFormValues>
                  name="ownerName"
                  rules={[
                    yupSync<CreateFarmFormValues>(
                      createFarmSchema,
                      "ownerName",
                      form,
                    ),
                  ]}
                  hidden
                >
                  <Input />
                </Form.Item>
              </div>
            </Card>

            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <div className="flex flex-col gap-3">
                <Button
                  type="primary"
                  htmlType="submit"
                  loading={updateFarmMutation.isPending}
                  icon={<Save className="h-4.5 w-4.5" />}
                  className="h-11 rounded-lg px-5 text-[15px] font-bold"
                >
                  Cập nhật Farm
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
          </div>
        </div>
      </Form>
    </div>
  );
};

export default EditFarm;
