import type { AuthRole } from "@app/core/interfaces";

export const roleLabels: Record<AuthRole, string> = {
  ADMIN: "Admin",
  MANAGER: "Manager",
  TECHNICIAN: "Technician",
  VIEWER: "Viewer",
};

export const roleClassNames: Record<AuthRole, string> = {
  ADMIN: "border-(--primary)! bg-(--primary)! text-white!",
  MANAGER: "border-(--primary)! bg-[#e8f7f4]! text-(--primary)!",
  TECHNICIAN: "border-[#a34b26]! bg-[#fff4ed]! text-[#a34b26]!",
  VIEWER: "border-(--border)! bg-slate-50! text-slate-600!",
};

export type StatusSelectValue = "true" | "false";

export const toStatusSelectValue = (
  isActive?: boolean,
): StatusSelectValue | undefined => {
  if (isActive === true) return "true";
  if (isActive === false) return "false";
  return undefined;
};

export const fromStatusSelectValue = (
  value?: StatusSelectValue,
): boolean | undefined => {
  if (value === "true") return true;
  if (value === "false") return false;
  return undefined;
};

export const formatUserLastLogin = (value: string | null) => {
  if (!value) {
    return "Chưa đăng nhập";
  }

  return new Intl.DateTimeFormat("sv-SE", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  })
    .format(new Date(value))
    .replace("T", " ");
};

export const getVisiblePondNames = (pondNames: string[], maxVisible = 2) => {
  const visiblePonds = pondNames.slice(0, maxVisible);
  const hiddenCount = pondNames.length - visiblePonds.length;

  return {
    visiblePonds,
    hiddenCount,
  };
};
