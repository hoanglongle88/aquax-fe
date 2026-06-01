import type { AuthRole, JsonValue } from "@app/core/interfaces";
import { roleLabels } from "./userManagement.helper";

export const getAuditLogActionClassName = (action: string) => {
  if (action.includes("FAILED") || action.includes("REUSE")) {
    return "border-red-500! bg-red-50! text-red-700!";
  }

  if (action.includes("LOGIN") || action.includes("CREATED")) {
    return "border-(--primary)! bg-[#e8f7f4]! text-(--primary)!";
  }

  if (action.includes("PASSWORD") || action.includes("TOKEN")) {
    return "border-[#a34b26]! bg-[#fff4ed]! text-[#a34b26]!";
  }

  return "border-slate-300! bg-slate-50! text-slate-700!";
};

export const getAuditLogRoleLabel = (role: AuthRole) => roleLabels[role];

export const formatAuditLogDateTime = (value: string) =>
  new Intl.DateTimeFormat("vi-VN", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(value));

export const formatAuditLogAction = (action: string) =>
  action
    .split("_")
    .map((part) => part.charAt(0) + part.slice(1).toLowerCase())
    .join(" ");

export const jsonToText = (value: JsonValue | null) => {
  if (value === null) {
    return "Không có dữ liệu";
  }

  if (typeof value !== "object") {
    return String(value);
  }

  return JSON.stringify(value, null, 2);
};
