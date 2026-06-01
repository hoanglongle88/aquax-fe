import { Alert, Button, Card, Form, Input, InputNumber, Select } from "antd";
import { ArrowLeft, Save } from "lucide-react";
import { useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import {
  useCreateFarmMutation,
  useFarmOwnerOptionsQuery,
} from "@app/core/hooks";
import type {
  CreateFarmFormValues,
  CreateFarmPayload,
} from "@app/core/interfaces";
import { yupSync } from "@app/core/libs";
import { createFarmSchema, farmRegionOptions } from "../schema";

type FarmStatusSelectValue = "active" | "maintenance";

const statusOptions: Array<{ label: string; value: FarmStatusSelectValue }> = [
  { label: "Đang hoạt động", value: "active" },
  { label: "Bảo trì", value: "maintenance" },
];

const toFarmCode = (name: string) =>
  name
    .trim()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/đ/g, "d")
    .replace(/Đ/g, "D")
    .replace(/[^a-zA-Z0-9]+/g, "_")
    .replace(/^_+|_+$/g, "")
    .toUpperCase()
    .slice(0, 32);

const toCreateFarmPayload = (
  values: CreateFarmFormValues,
): CreateFarmPayload => ({
  code: values.code.trim().toUpperCase(),
  name: values.name.trim(),
  ownerId: values.ownerId,
  location: values.location.trim(),
  region: values.region,
  areaSize: values.areaSize ?? undefined,
  description: values.description.trim() || undefined,
});

const CreateFarm = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<CreateFarmFormValues>();
  const ownerOptionsQuery = useFarmOwnerOptionsQuery();
  const createFarmMutation = useCreateFarmMutation({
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

  const initialValues = useMemo<CreateFarmFormValues>(
    () => ({
      name: "",
      code: "",
      isActive: true,
      region: "",
      areaSize: null,
      location: "",
      ownerId: "",
      ownerName: "",
      ownerPhone: "",
      ownerEmail: "",
      description: "",
    }),
    [],
  );

  const handleBack = () => navigate(ROUTE_PATHS.FARMS);

  const handleNameBlur = () => {
    const currentCode = form.getFieldValue("code");

    if (currentCode) {
      return;
    }

    const nextCode = toFarmCode(form.getFieldValue("name") ?? "");

    if (nextCode) {
      form.setFieldsValue({ code: nextCode });
      void form.validateFields(["code"]);
    }
  };

  const handleFinish = (values: CreateFarmFormValues) => {
    createFarmMutation.mutate(toCreateFarmPayload(values));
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
            Tạo Farm mới
          </h1>
          <p className="mt-2 text-[16px] text-slate-600">
            Thêm nông trại mới vào hệ thống
          </p>
        </div>
      </div>

      <Form<CreateFarmFormValues>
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
            <Form.Item<CreateFarmFormValues>
              label="Tên Farm"
              name="name"
              rules={[
                yupSync<CreateFarmFormValues>(createFarmSchema, "name", form),
              ]}
            >
              <Input
                size="large"
                placeholder="Farm Cần Thơ"
                onBlur={handleNameBlur}
              />
            </Form.Item>

            <Form.Item<CreateFarmFormValues>
              label="Trạng thái"
              name="isActive"
              getValueProps={(value: boolean) => ({
                value: value ? "active" : "maintenance",
              })}
              normalize={(value: FarmStatusSelectValue) => value === "active"}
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

            <Form.Item<CreateFarmFormValues>
              label="Khu vực"
              name="region"
              rules={[
                yupSync<CreateFarmFormValues>(createFarmSchema, "region", form),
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
            label="Mã Farm"
            name="code"
            extra="Mã gồm 2-32 ký tự A-Z, 0-9, _ hoặc -"
            rules={[
              yupSync<CreateFarmFormValues>(createFarmSchema, "code", form),
            ]}
          >
            <Input
              size="large"
              placeholder="FARM_CAN_THO"
              onChange={(event) =>
                form.setFieldValue("code", event.target.value.toUpperCase())
              }
            />
          </Form.Item>

          <Form.Item<CreateFarmFormValues>
            label="Địa chỉ đầy đủ"
            name="location"
            rules={[
              yupSync<CreateFarmFormValues>(createFarmSchema, "location", form),
            ]}
          >
            <Input
              size="large"
              placeholder="Phường An Khánh, Ninh Kiều, Cần Thơ"
            />
          </Form.Item>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">
            Thông tin chủ hộ
          </h2>

          <div className="grid gap-x-6 gap-y-1 lg:grid-cols-2">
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
            >
              <Input
                size="large"
                disabled
                placeholder="0901234567"
                autoComplete="tel"
              />
            </Form.Item>
          </div>

          <Form.Item<CreateFarmFormValues> label="Email" name="ownerEmail">
            <Input size="large" disabled placeholder="owner@farm.vn" />
          </Form.Item>

          <Form.Item<CreateFarmFormValues> name="ownerName" hidden>
            <Input />
          </Form.Item>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <h2 className="mb-5 text-[18px] font-bold text-slate-950">Ghi chú</h2>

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

        <Alert
          type="info"
          showIcon
          className="rounded-lg border-0 shadow-(--aquax-shadow-card)"
          message="Lưu ý về dữ liệu bắt buộc"
          description={
            <ul className="m-0 pl-5">
              <li>
                Tên farm, mã farm, địa chỉ, khu vực, diện tích là bắt buộc
              </li>
              <li>Mã farm phải là duy nhất theo chủ farm</li>
              <li>Diện tích phải là số dương</li>
              <li>Chủ hộ phải là user đang hoạt động trong hệ thống</li>
            </ul>
          }
        />

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <div className="flex flex-wrap gap-3">
            <Button
              type="primary"
              htmlType="submit"
              loading={createFarmMutation.isPending}
              icon={<Save className="h-4.5 w-4.5" />}
              className="h-11 rounded-lg px-5 text-[15px] font-bold"
            >
              Tạo Farm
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

export default CreateFarm;
