import type { UserManagementItem } from "@app/core/interfaces";
import { getVisiblePondNames } from "@app/core/libs";

interface UserScopeCellProps {
  user: UserManagementItem;
}

const UserScopeCell = ({ user }: UserScopeCellProps) => {
  if (user.farms.length === 0) {
    return <span className="text-slate-500">Chưa được gán</span>;
  }

  const farmNames = user.farms.map((farm) => farm.name).join(", ");
  const pondNames = user.ponds.map((pond) => pond.name);
  const { visiblePonds, hiddenCount } = getVisiblePondNames(pondNames);

  return (
    <div className="min-w-0 space-y-1 text-[14px] leading-6 xl:text-[15px]">
      <div className="min-w-0 truncate">
        <span className="font-semibold text-slate-600">Farms:</span>{" "}
        <span className="text-slate-950">{farmNames}</span>
      </div>
      <div className="min-w-0 truncate">
        <span className="font-semibold text-slate-600">Ponds:</span>{" "}
        <span className="text-slate-950">
          {visiblePonds.length > 0 ? visiblePonds.join(", ") : "Chưa có ao"}
          {hiddenCount > 0 ? ` +${hiddenCount}` : ""}
        </span>
      </div>
    </div>
  );
};

export default UserScopeCell;
