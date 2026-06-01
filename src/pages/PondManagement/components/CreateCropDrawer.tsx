import { Button, DatePicker, Drawer, Form, InputNumber } from "antd";
import dayjs, { type Dayjs } from "dayjs";
import { CalendarPlus, Save } from "lucide-react";
import { useEffect } from "react";
import { useCreateCropMutation } from "@app/core/hooks";
import type { CreateCropDto } from "@app/core/interfaces";

interface CreateCropDrawerPond {
  id: string;
  name: string;
  farmName?: string | null;
}

interface CreateCropDrawerProps {
  open: boolean;
  pond: CreateCropDrawerPond | null;
  onClose: () => void;
}

interface CreateCropFormValues {
  startDate: Dayjs;
  plannedEndDate: Dayjs;
  shrimpQuantity?: number | null;
  density?: number | null;
  shrimpSize?: number | null;
}

const toPayload = (
  pondId: string,
  values: CreateCropFormValues,
): CreateCropDto => ({
  pondId,
  startDate: values.startDate.startOf("day").toISOString(),
  plannedEndDate: values.plannedEndDate.startOf("day").toISOString(),
  shrimpQuantity: values.shrimpQuantity ?? null,
  density: values.density ?? null,
  shrimpSize: values.shrimpSize ?? null,
});

const CreateCropDrawer = ({ open, pond, onClose }: CreateCropDrawerProps) => {
  const [form] = Form.useForm<CreateCropFormValues>();
  const createCropMutation = useCreateCropMutation({
    onSuccess: () => {
      form.resetFields();
      onClose();
    },
  });
  const watchedStartDate = Form.useWatch("startDate", form);

  useEffect(() => {
    if (open) {
      form.setFieldsValue({
        startDate: dayjs(),
        plannedEndDate: dayjs().add(90, "day"),
        shrimpQuantity: null,
        density: null,
        shrimpSize: null,
      });
    }
  }, [form, open, pond?.id]);

  const handleClose = () => {
    if (!createCropMutation.isPending) {
      form.resetFields();
      onClose();
    }
  };

  const handleFinish = (values: CreateCropFormValues) => {
    if (!pond) return;

    createCropMutation.mutate(toPayload(pond.id, values));
  };

  return (
    <Drawer
      title={
        <div className="flex min-w-0 items-center gap-3">
          <div className="rounded-full bg-[#e8f7f4] p-2 text-(--primary)">
            <CalendarPlus className="h-5 w-5" />
          </div>
          <div className="min-w-0">
            <div className="truncate text-[18px] font-bold text-slate-950">
              Tạo vụ nuôi
            </div>
            <div className="truncate text-[13px] font-semibold text-slate-500">
              {pond ? `${pond.name} • ${pond.farmName}` : ""}
            </div>
          </div>
        </div>
      }
      open={open}
      width={520}
      onClose={handleClose}
      footer={
        <div className="flex justify-end gap-3">
          <Button
            htmlType="button"
            onClick={handleClose}
            disabled={createCropMutation.isPending}
            className="h-10 rounded-lg border-(--primary)! px-5 font-bold text-(--primary)!"
          >
            Hủy
          </Button>
          <Button
            type="primary"
            htmlType="submit"
            form="create-crop-form"
            loading={createCropMutation.isPending}
            icon={<Save className="h-4 w-4" />}
            className="h-10 rounded-lg px-5 font-bold"
          >
            Tạo vụ nuôi
          </Button>
        </div>
      }
    >
      <Form<CreateCropFormValues>
        id="create-crop-form"
        form={form}
        layout="vertical"
        requiredMark={false}
        onFinish={handleFinish}
        validateTrigger={["onBlur", "onChange"]}
      >
        <div className="grid gap-x-4 sm:grid-cols-2">
          <Form.Item<CreateCropFormValues>
            label="Ngày thả"
            name="startDate"
            rules={[{ required: true, message: "Vui lòng chọn ngày thả." }]}
          >
            <DatePicker size="large" format="DD/MM/YYYY" className="w-full!" />
          </Form.Item>

          <Form.Item<CreateCropFormValues>
            label="Dự kiến thu"
            name="plannedEndDate"
            dependencies={["startDate"]}
            rules={[
              { required: true, message: "Vui lòng chọn ngày dự kiến thu." },
              ({ getFieldValue }) => ({
                validator(_, value: Dayjs | undefined) {
                  const startDate = getFieldValue("startDate") as
                    | Dayjs
                    | undefined;

                  if (!value || !startDate || value.isAfter(startDate, "day")) {
                    return Promise.resolve();
                  }

                  return Promise.reject(
                    new Error("Ngày dự kiến thu phải sau ngày thả."),
                  );
                },
              }),
            ]}
          >
            <DatePicker
              size="large"
              format="DD/MM/YYYY"
              className="w-full!"
              minDate={watchedStartDate?.add(1, "day")}
            />
          </Form.Item>

          <Form.Item<CreateCropFormValues>
            label="Số lượng tôm"
            name="shrimpQuantity"
          >
            <InputNumber
              size="large"
              min={0}
              step={1000}
              placeholder="500000"
              className="w-full!"
            />
          </Form.Item>

          <Form.Item<CreateCropFormValues> label="Mật độ" name="density">
            <InputNumber
              size="large"
              min={0}
              step={1}
              placeholder="80"
              addonAfter="con/m²"
              className="w-full!"
            />
          </Form.Item>

          <Form.Item<CreateCropFormValues> label="Size ban đầu" name="shrimpSize">
            <InputNumber
              size="large"
              min={0}
              step={0.1}
              placeholder="12"
              addonAfter="g"
              className="w-full!"
            />
          </Form.Item>
        </div>
      </Form>
    </Drawer>
  );
};

export default CreateCropDrawer;
