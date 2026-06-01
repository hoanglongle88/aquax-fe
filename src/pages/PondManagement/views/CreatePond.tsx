import { Button, Card, Form, Input, InputNumber, Select } from "antd";
import { ArrowLeft, Save, AlertTriangle } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { useCreatePondMutation, useFarmOptionsQuery } from "@app/core/hooks";
import type { CreatePondDto } from "@app/core/interfaces/pond.interface";
import { yupSync } from "@app/core/libs";
import { createPondSchema } from "../schema";

const statusOptions = [
  { label: "Hoạt động", value: "ACTIVE" },
  { label: "Không hoạt động", value: "INACTIVE" },
  { label: "Bảo trì", value: "MAINTENANCE" },
  { label: "Thu hoạch", value: "HARVESTING" },
  { label: "Trống", value: "EMPTY" },
];

const farmingOptions = [
  { label: "Extensive", value: "EXTENSIVE" },
  { label: "Semi-intensive", value: "SEMI_INTENSIVE" },
  { label: "Intensive", value: "INTENSIVE" },
  { label: "Super-intensive", value: "SUPER_INTENSIVE" },
  { label: "Biodiversity", value: "BIODIVERSITY" },
  { label: "Other", value: "OTHER" },
];

const CreatePond = () => {
  const navigate = useNavigate();
  const [form] = Form.useForm<CreatePondDto>();
  const farmOptionsQuery = useFarmOptionsQuery();
  const createPondMutation = useCreatePondMutation({
    onSuccess: () => navigate(ROUTE_PATHS.PONDS),
  });

  const farms = farmOptionsQuery.data?.items ?? [];

  const handleBack = () => navigate(ROUTE_PATHS.PONDS);

  const handleFinish = (values: CreatePondDto) => {
    createPondMutation.mutate(values);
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
          Quay lại danh sách ponds
        </Button>

        <div>
          <h1 className="text-[28px] leading-tight font-bold text-slate-950">
            Tạo Pond mới
          </h1>
        </div>
      </div>

      <Form<CreatePondDto>
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        validateTrigger={["onBlur", "onChange"]}
        className="space-y-4!"
      >
        <Card className="rounded-lg border-0 bg-white shadow-(--aquax-shadow-card)">
          <div className="grid gap-x-6 gap-y-4 lg:grid-cols-2">
            <Form.Item<CreatePondDto>
              label="Mã Pond"
              name="code"
              rules={[yupSync<CreatePondDto>(createPondSchema, "code", form)]}
            >
              <Input size="large" placeholder="A3" />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Tên Pond"
              name="name"
              rules={[yupSync<CreatePondDto>(createPondSchema, "name", form)]}
            >
              <Input size="large" placeholder="Pond A3" />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Farm"
              name="farmId"
              rules={[yupSync<CreatePondDto>(createPondSchema, "farmId", form)]}
            >
              <Select<string>
                size="large"
                placeholder="Chọn farm"
                options={farms.map((farm) => ({
                  label: farm.name,
                  value: farm.id,
                }))}
              />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Trạng thái"
              name="status"
              rules={[yupSync<CreatePondDto>(createPondSchema, "status", form)]}
            >
              <Select<string>
                size="large"
                placeholder="Chọn trạng thái"
                options={statusOptions}
              />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Diện tích (m²)"
              name="size"
              rules={[yupSync<CreatePondDto>(createPondSchema, "size", form)]}
            >
              <InputNumber
                size="large"
                min={0}
                step={1}
                placeholder="5500"
                className="w-full!"
              />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Độ sâu (m)"
              name="depth"
              rules={[yupSync<CreatePondDto>(createPondSchema, "depth", form)]}
            >
              <InputNumber
                size="large"
                min={0}
                step={0.1}
                placeholder="1.8"
                className="w-full!"
              />
            </Form.Item>

            <Form.Item<CreatePondDto>
              label="Loại nuôi"
              name="farmingType"
              rules={[
                yupSync<CreatePondDto>(createPondSchema, "farmingType", form),
              ]}
            >
              <Select<string>
                size="large"
                placeholder="Chọn loại hình nuôi"
                allowClear
                options={farmingOptions}
              />
            </Form.Item>

            <div className="lg:col-span-2">
              <Form.Item<CreatePondDto>
                label="Ghi chú"
                name="description"
                rules={[
                  yupSync<CreatePondDto>(createPondSchema, "description", form),
                ]}
              >
                <Input.TextArea
                  rows={4}
                  placeholder="Nhập ghi chú về pond..."
                />
              </Form.Item>
            </div>
          </div>
        </Card>

        <Card className="rounded-lg border-0 bg-white shadow-(--aquax-shadow-card)">
          <div className="flex items-start gap-3">
            <div className="mt-1 rounded-full bg-slate-100 p-2 text-slate-700">
              <AlertTriangle className="h-4 w-4" />
            </div>
            <div>
              <p className="mb-2 text-[16px] font-semibold text-slate-900">
                Lưu ý
              </p>
              <ul className="list-disc space-y-2 pl-5 text-slate-600">
                <li>Mã pond, tên, farm, diện tích và độ sâu là bắt buộc.</li>
                <li>Diện tích và độ sâu phải là số dương.</li>
                <li>
                  Mapping thiết bị/sensor có thể thực hiện sau khi tạo pond.
                </li>
              </ul>
            </div>
          </div>
        </Card>

        <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
          <div className="flex flex-wrap gap-3">
            <Button
              type="primary"
              htmlType="submit"
              loading={createPondMutation.isPending}
              icon={<Save className="h-4.5 w-4.5" />}
              className="h-11 rounded-lg px-5 text-[15px] font-bold"
            >
              Tạo Pond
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

export default CreatePond;
