import { Button } from "antd";
import { Plus, UserRoundCog } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";

const UserManagementHeader = () => {
  const navigate = useNavigate();

  return (
    <div className="mb-0 flex min-w-0 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div className="min-w-0">
        <h1 className="text-[26px] leading-tight font-bold text-slate-950 lg:text-[28px]">
          Quản lý Users
        </h1>
        <p className="mt-1 text-[16px] text-slate-600 lg:text-[18px]">
          Quản lý tài khoản người dùng và phân quyền hệ thống
        </p>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        <Button
          icon={<UserRoundCog className="h-5 w-5" />}
          onClick={() => navigate(ROUTE_PATHS.USERS_ASSIGN_TECHNICIAN)}
          className="h-11 rounded-lg border-(--primary)! px-5 text-[15px] font-bold text-(--primary)! sm:h-12 sm:text-[16px]"
        >
          Gán kỹ thuật viên
        </Button>
        <Button
          type="primary"
          icon={<Plus className="h-5 w-5" />}
          onClick={() => navigate(ROUTE_PATHS.USERS_CREATE)}
          className="h-11 rounded-lg px-5 text-[15px] font-bold sm:h-12 sm:text-[16px]"
        >
          Tạo User mới
        </Button>
      </div>
    </div>
  );
};

export default UserManagementHeader;
