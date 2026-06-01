import { Button, Layout, Tag, Typography } from "antd";
import { ArrowRight, LogOut, ShieldAlert } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { useAuth } from "@app/core/hooks";
import { AUTH_ROLE } from "@app/core/interfaces";

const roleLabels = {
  ADMIN: "Quản trị viên",
  MANAGER: "Quản lý farm",
  TECHNICIAN: "Kỹ thuật viên",
  VIEWER: "Người xem",
} as const;

const Unauthorized = () => {
  const navigate = useNavigate();
  const { logout, user } = useAuth();
  const isAdmin = user?.role === AUTH_ROLE.ADMIN;
  const currentRoleLabel =
    user?.role && user.role in roleLabels
      ? roleLabels[user.role as keyof typeof roleLabels]
      : "Không xác định";

  return (
    <Layout className="min-h-screen bg-(--muted) px-4 py-6 sm:px-6 lg:px-8">
      <main className="mx-auto flex min-h-[calc(100vh-3rem)] w-full max-w-5xl flex-col justify-center">
        <div className="mb-10 flex items-center gap-3">
          <div className="relative h-12 w-9 shrink-0">
            <div className="absolute left-1/2 top-0 h-10 w-7 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-linear-to-br from-[#77b75b] via-[#4b9851] to-[#1f6b49]" />
            <div className="absolute left-1/2 top-2 h-8 w-4 -translate-x-1/2 rotate-180 rounded-[70%_30%_70%_30%] bg-[#edf7ee]" />
            <div className="absolute bottom-2 left-1/2 h-2.5 w-2.5 -translate-x-1/2 rounded-full bg-[#70ad58]" />
            <div className="absolute bottom-0 left-1/2 h-1 w-8 -translate-x-1/2 rounded-full bg-[#2f6f3f]" />
          </div>

          <div className="min-w-0">
            <Typography.Title
              level={4}
              className="mb-0! leading-tight! text-slate-950!"
            >
              AquaX
            </Typography.Title>
            <Typography.Text className="text-sm text-slate-600">
              Admin Dashboard
            </Typography.Text>
          </div>
        </div>

        <section className="grid gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-stretch">
          <div className="rounded-lg border border-(--border) bg-white p-6 shadow-[0_18px_50px_rgba(15,118,110,0.08)] sm:p-8">
            <div className="mb-7 flex h-14 w-14 items-center justify-center rounded-lg bg-[#f6dada] text-(--destructive)">
              <ShieldAlert size={30} strokeWidth={2} />
            </div>

            <Typography.Title
              level={1}
              className="mb-4! max-w-155 text-[30px]! leading-tight! text-slate-950! sm:text-[38px]!"
            >
              Tài khoản này chưa được cấp quyền vào dashboard
            </Typography.Title>

            <Typography.Paragraph className="mb-0! max-w-165 text-base leading-7 text-slate-600">
              Khu vực quản trị hiện chỉ mở cho role ADMIN. Tài khoản hiện tại
              vẫn có thể được dùng cho các luồng nghiệp vụ khác khi hệ thống bật
              phân quyền theo từng chức năng.
            </Typography.Paragraph>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {isAdmin ? (
                <Button
                  type="primary"
                  size="large"
                  icon={<ArrowRight size={18} />}
                  iconPosition="end"
                  onClick={() => navigate(ROUTE_PATHS.HOME, { replace: true })}
                  className="h-12 rounded-lg bg-(--primary) px-5 font-semibold shadow-none"
                >
                  Vào dashboard
                </Button>
              ) : null}

              <Button
                size="large"
                icon={<LogOut size={18} />}
                onClick={() => void logout()}
                className="h-12 rounded-lg border-(--border) px-5 font-semibold text-slate-800"
              >
                Đăng xuất
              </Button>
            </div>
          </div>

          <aside className="rounded-lg border border-(--border) bg-white p-6 shadow-[0_18px_50px_rgba(15,118,110,0.08)] sm:p-7">
            <Typography.Text className="text-sm font-semibold uppercase text-slate-500">
              Phiên đăng nhập
            </Typography.Text>

            <div className="mt-5 space-y-5">
              <div>
                <Typography.Text className="block text-sm text-slate-500">
                  Người dùng
                </Typography.Text>
                <Typography.Text className="mt-1 block truncate text-base font-semibold text-slate-950">
                  {user?.name || "Chưa xác định"}
                </Typography.Text>
                <Typography.Text className="mt-1 block truncate text-sm text-slate-600">
                  {user?.email || "Không có email"}
                </Typography.Text>
              </div>

              <div>
                <Typography.Text className="block text-sm text-slate-500">
                  Role hiện tại
                </Typography.Text>
                <Tag className="mt-2 rounded-md border-[#b8d8ce] bg-[#edf7ee] px-3 py-1 text-sm font-semibold text-(--primary)">
                  {currentRoleLabel}
                </Tag>
              </div>

              <div className="rounded-lg bg-(--muted) p-4">
                <Typography.Text className="block text-sm font-semibold text-slate-900">
                  Yêu cầu quyền truy cập
                </Typography.Text>
                <Typography.Text className="mt-1 block text-sm leading-6 text-slate-600">
                  Vui lòng dùng tài khoản ADMIN hoặc liên hệ quản trị viên để
                  cập nhật role phù hợp.
                </Typography.Text>
              </div>
            </div>
          </aside>
        </section>
      </main>
    </Layout>
  );
};

export default Unauthorized;
