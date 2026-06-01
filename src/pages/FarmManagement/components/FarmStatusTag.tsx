import { Tag } from "antd";
import { cn } from "@app/core/libs";

interface FarmStatusTagProps {
  isActive: boolean;
}

const FarmStatusTag = ({ isActive }: FarmStatusTagProps) => (
  <Tag
    className={cn(
      // Bỏ hẳn border, set font-semibold (hoặc medium) thay vì bold quá dày để khớp UI mới
      "m-0 border-0 rounded-full px-2.5 py-0.5 text-xs font-semibold tracking-wide",
      isActive
        ? "bg-[#E6F4EA] text-[#137333]!" // Màu xanh lá nhẹ chuẩn "Hoạt động" trong ảnh UI
        : "bg-[#FEF3C7] text-[#92400E]!", // Màu vàng cam ấm chuẩn cho "Bảo trì" / Cảnh báo
    )}
  >
    {isActive ? "Hoạt động" : "Bảo trì"}
  </Tag>
);

export default FarmStatusTag;
