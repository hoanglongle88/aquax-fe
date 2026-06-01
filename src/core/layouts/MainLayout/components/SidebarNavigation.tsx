import { NavLink } from "react-router-dom";
import {
  BarChart3,
  Bell,
  BellRing,
  BookOpenText,
  ClipboardList,
  Cpu,
  Droplets,
  Fish,
  LayoutDashboard,
  Ticket,
  Tractor,
  UsersRound,
  Utensils,
} from "lucide-react";
import { ROUTE_PATHS } from "@app/core/constants";
import { cn } from "@app/core/libs";

const navigationItems = [
  {
    label: "Dashboard",
    path: ROUTE_PATHS.HOME,
    icon: LayoutDashboard,
    end: true,
  },
  { label: "Quản lý Users", path: ROUTE_PATHS.USERS, icon: UsersRound },
  { label: "Farms", path: ROUTE_PATHS.FARMS, icon: Tractor },
  { label: "Ponds", path: ROUTE_PATHS.PONDS, icon: Fish },
  {
    label: "Water Monitoring",
    path: ROUTE_PATHS.WATER_MONITORING,
    icon: Droplets,
  },
  { label: "IoT Devices", path: ROUTE_PATHS.IOT_DEVICES, icon: Cpu },
  { label: "Feeding", path: ROUTE_PATHS.FEEDING, icon: Utensils },
  {
    label: "Farming Logs",
    path: ROUTE_PATHS.FARMING_LOGS,
    icon: ClipboardList,
  },
  { label: "Reports", path: ROUTE_PATHS.REPORTS, icon: BarChart3 },
  { label: "Handbook", path: ROUTE_PATHS.HANDBOOK, icon: BookOpenText },
  { label: "Notifications", path: ROUTE_PATHS.NOTIFICATIONS, icon: Bell },
  { label: "Alerts", path: ROUTE_PATHS.ALERTS, icon: BellRing },
  { label: "Tickets", path: ROUTE_PATHS.TICKETS, icon: Ticket },
] as const;

export const SidebarNavigation = () => {
  return (
    <nav className="overflow-x-auto px-4 pb-4 lg:min-h-0 lg:flex-1 lg:overflow-y-auto lg:overflow-x-visible lg:py-3">
      <div className="flex min-w-max gap-2 lg:min-w-0 lg:flex-col lg:gap-1">
        {navigationItems.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={"end" in item ? item.end : undefined}
              className={({ isActive }) =>
                cn(
                  "flex h-11 shrink-0 items-center gap-3 rounded-lg px-4 text-[14px] text-(--text-primary)! font-semibold transition-colors",
                  isActive ? "bg-gray-300! " : "hover:bg-slate-200!",
                )
              }
            >
              <Icon size={20} strokeWidth={1.9} />
              <span className="truncate">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};
