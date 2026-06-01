import { Tag } from "antd";
import { cn } from "@app/core/libs";

interface PondStatusTagProps {
  status: string;
}

const PondStatusTag = ({ status }: PondStatusTagProps) => {
  const getClassName = () => {
    switch (status) {
      case "ACTIVE":
        return "border-(--primary)! bg-[#e8f7f4]! text-(--primary)!";
      case "MAINTENANCE":
        return "border-[#a34b26]! bg-[#fff4ed]! text-[#a34b26]!";
      case "HARVESTING":
        return "border-[#2563eb]! bg-[#eff6ff]! text-[#1d4ed8]!";
      case "INACTIVE":
      case "EMPTY":
        return "border-slate-300! bg-slate-100! text-slate-600!";
      default:
        return "border-slate-300! bg-slate-100! text-slate-600!";
    }
  };

  const getText = () => {
    switch (status) {
      case "ACTIVE":
        return "Hoạt động";
      case "MAINTENANCE":
        return "Bảo trì";
      case "HARVESTING":
        return "Thu hoạch";
      case "INACTIVE":
        return "Không hoạt động";
      case "EMPTY":
        return "Trống";
      default:
        return status;
    }
  };

  return (
    <Tag
      className={cn(
        "m-0 rounded-full px-3 py-1 text-[13px] font-bold",
        getClassName(),
      )}
    >
      {getText()}
    </Tag>
  );
};

export default PondStatusTag;
