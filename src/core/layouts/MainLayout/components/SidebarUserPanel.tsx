import { Button, Popover, Typography } from "antd";
import { LogOut, Settings } from "lucide-react";
import { ROUTE_PATHS } from "@app/core/constants";
import { useAuth } from "@app/core/hooks";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

type SidebarUserPanelProps = {
  compact?: boolean;
};

export const SidebarUserPanel = ({
  compact = false,
}: SidebarUserPanelProps) => {
  const { logout, user } = useAuth();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const menuContent = (
    <div className="w-[min(calc(100vw-32px),220px)] rounded-xl bg-white p-2.5 sm:w-[220px]">
      <Button
        type="text"
        icon={<Settings className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />}
        onClick={() => {
          setIsOpen(false);
          navigate(ROUTE_PATHS.SETTINGS);
        }}
        className="h-10 w-full justify-center gap-3 rounded-lg px-3 text-sm font-semibold text-[var(--foreground)] hover:text-[var(--primary)]"
      >
        Cài đặt
      </Button>

      <Button
        type="text"
        danger
        icon={<LogOut className="h-4.5 w-4.5 shrink-0" strokeWidth={2} />}
        onClick={() => {
          setIsOpen(false);
          void logout();
        }}
        className="mt-1 h-10 w-full justify-center gap-3 rounded-lg px-3 text-sm font-semibold text-[var(--destructive)]"
      >
        Đăng xuất
      </Button>
    </div>
  );

  return (
    <div className={compact ? "" : "border-t border-slate-100 p-4"}>
      <Popover
        trigger="click"
        placement={compact ? "bottomRight" : "topLeft"}
        open={isOpen}
        onOpenChange={setIsOpen}
        content={menuContent}
        arrow={false}
        styles={{
          container: {
            borderRadius: 18,
            padding: 0,
            boxShadow: "0 24px 60px rgba(15, 23, 42, 0.14)",
          },
        }}
      >
        <button
          type="button"
          className="flex w-full items-center gap-3 rounded-xl p-2 text-left transition-colors hover:bg-slate-50"
          aria-label="Open user menu"
        >
          <div className="grid h-12 w-12 shrink-0 place-items-center overflow-hidden rounded-full bg-[#f5d3a8] text-lg font-bold text-[#915f2c]">
            {user?.name?.charAt(0) ?? "A"}
          </div>

          {!compact ? (
            <div className="min-w-0">
              <Typography.Text className="block truncate text-base font-semibold text-slate-950">
                {user?.name ?? "Admin User"}
              </Typography.Text>
              <Typography.Text className="block truncate text-sm text-slate-500">
                {user?.email ?? "admin@aquax.vn"}
              </Typography.Text>
            </div>
          ) : null}
        </button>
      </Popover>
    </div>
  );
};
