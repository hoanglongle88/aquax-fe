import { Layout } from "antd";
import { Outlet } from "react-router-dom";
import { DashboardSidebar } from "./components";

export function MainLayout() {
  return (
    <Layout className="min-h-screen bg-(--muted) lg:block">
      <DashboardSidebar />

      <Layout className="min-w-0 min-h-screen lg:ml-62.5">
        <Layout.Content className="min-w-0 min-h-screen overflow-x-hidden bg-(--muted) px-4 py-5 sm:px-6 lg:h-screen lg:overflow-y-auto lg:px-5 lg:py-6 xl:px-6">
          <div className="mx-auto w-full max-w-420 min-w-0">
            <Outlet />
          </div>
        </Layout.Content>
      </Layout>
    </Layout>
  );
}
