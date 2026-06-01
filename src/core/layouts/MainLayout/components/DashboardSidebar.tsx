import { AppBrand } from "./AppBrand";
import { SidebarNavigation } from "./SidebarNavigation";
import { SidebarUserPanel } from "./SidebarUserPanel";

export const DashboardSidebar = () => {
  return (
    <aside className="sticky top-0 z-30 flex w-full border-b border-(--sidebar-border) bg-(--background) lg:fixed lg:inset-y-0 lg:left-0 lg:w-62.5 lg:border-b-0 lg:border-r">
      <div className="flex w-full flex-col lg:min-h-0">
        <div className="flex items-center justify-between gap-4 px-4 py-4 lg:block lg:px-0 lg:py-0">
          <AppBrand />
          <div className="lg:hidden">
            <SidebarUserPanel compact />
          </div>
        </div>

        <SidebarNavigation />
        <div className="hidden lg:block">
          <SidebarUserPanel />
        </div>
      </div>
    </aside>
  );
};
