import { AppstoreOutlined, TranslationOutlined } from "@ant-design/icons";
import { Button, Card, Form, Input, Layout, Typography } from "antd";
import type { Credentials } from "@app/core/interfaces";
import { useAuth } from "@app/core/hooks";

const LoginPage = () => {
  const [form] = Form.useForm<Credentials>();
  const { isLoggingIn, login } = useAuth();

  const handleSubmit = async (values: Credentials) => {
    await login(values);
  };

  return (
    <Layout className="relative min-h-screen overflow-hidden bg-(--muted) px-4 py-10">
      <div className="absolute right-5 top-1/2 hidden -translate-y-1/2 flex-col gap-4 md:flex">
        <Button
          shape="circle"
          icon={<AppstoreOutlined />}
          className="border-white bg-white text-[#ef8db2] shadow-sm"
        />
        <Button
          shape="circle"
          icon={<TranslationOutlined />}
          className="border-white bg-[#ef8db2] text-white shadow-sm"
        />
      </div>

      <div className="mx-auto flex min-h-[calc(100vh-5rem)] w-full max-w-120 flex-col items-center justify-center">
        <Card className="w-full rounded-2xl border border-slate-100 shadow-[0_18px_50px_rgba(15,118,110,0.10)]">
          <div className="px-2 py-5 sm:px-4">
            <div className="mb-5 flex justify-center">
              <div className="relative h-20 w-20">
                <div className="absolute left-1/2 top-1 h-16 w-11 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-linear-to-br from-[#77b75b] via-[#4b9851] to-[#1f6b49]" />
                <div className="absolute left-1/2 top-4 h-12 w-7 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-[#edf7ee]" />
                <div className="absolute bottom-4 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full bg-[#70ad58]" />
                <div className="absolute bottom-2 left-1/2 h-1.5 w-12 -translate-x-1/2 rounded-full bg-[#2f6f3f]" />
              </div>
            </div>

            <div className="mb-9 text-center">
              <Typography.Title
                level={2}
                className="mb-3! text-[26px]! font-bold! text-slate-950!"
              >
                Đăng nhập AquaX
              </Typography.Title>
              <Typography.Text className="text-base text-slate-500">
                Hệ thống giám sát môi trường thủy sản
              </Typography.Text>
            </div>

            <Form
              form={form}
              layout="vertical"
              requiredMark={false}
              initialValues={{
                email: "test@aquax.app",
                password: "Test@123456",
              }}
              onFinish={(values) => void handleSubmit(values)}
            >
              <Form.Item
                label={
                  <span className="font-semibold text-slate-900">Email</span>
                }
                name="email"
                rules={[
                  { required: true, message: "Vui lòng nhập email." },
                  { type: "email", message: "Email không hợp lệ." },
                ]}
              >
                <Input
                  size="large"
                  autoComplete="email"
                  className="h-11 bg-[#f5fbf8]"
                />
              </Form.Item>

              <Form.Item
                label={
                  <span className="font-semibold text-slate-900">Mật khẩu</span>
                }
                name="password"
                rules={[{ required: true, message: "Vui lòng nhập mật khẩu." }]}
              >
                <Input.Password
                  size="large"
                  autoComplete="current-password"
                  className="h-11 bg-[#f5fbf8]"
                />
              </Form.Item>

              <div className="mb-7 flex justify-end">
                <Button
                  type="link"
                  className="h-auto p-0 font-semibold text-(--primary)"
                >
                  Quên mật khẩu?
                </Button>
              </div>

              <Button
                type="primary"
                htmlType="submit"
                size="large"
                loading={isLoggingIn}
                block
                className="h-13 rounded-lg bg-(--primary) text-base font-bold shadow-none"
              >
                Đăng nhập
              </Button>
            </Form>

            <div className="mt-10 rounded-lg bg-(--muted) p-4 text-sm text-slate-600">
              <Typography.Text className="block text-slate-600">
                Demo credentials:
              </Typography.Text>
              <Typography.Text className="block font-mono text-slate-900">
                Email: test@aquax.app
              </Typography.Text>
              <Typography.Text className="block font-mono text-slate-900">
                Password: Test@123456
              </Typography.Text>
            </div>
          </div>
        </Card>

        <Typography.Text className="mt-7 text-sm text-slate-600">
          Cần hỗ trợ? Liên hệ{" "}
          <span className="font-semibold text-(--primary)">
            support@aquax.vn
          </span>
        </Typography.Text>
      </div>
    </Layout>
  );
};

export default LoginPage;
