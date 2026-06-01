import { StatsGrid, type StatsGridItem } from "@app/core/components";
import { useFarmManagementPage } from "@app/core/hooks";
import {
  FarmList,
  FarmManagementControls,
  FarmManagementHeader,
} from "./components";

const FarmManagement = () => {
  const {
    page,
    take,
    search,
    region,
    isActive,
    ownerId,
    farmsQuery,
    setSearch,
    setRegion,
    setIsActive,
    setOwnerId,
    setPagination,
  } = useFarmManagementPage();

  const farms = farmsQuery.data?.items ?? [];
  const stats = farmsQuery.data?.stats;
  const isUpdatingFarms = farmsQuery.isFetching && !farmsQuery.isLoading;
  const statsItems: StatsGridItem[] = [
    { label: "TỔNG FARMS", value: stats?.totalFarms ?? 0 },
    {
      label: "ĐANG HOẠT ĐỘNG",
      value: stats?.activeFarms ?? 0,
      tone: "primary",
    },
    { label: "TỔNG PONDS", value: stats?.totalPonds ?? 0 },
    {
      label: "CẢNH BÁO NGHIÊM TRỌNG",
      value: stats?.criticalAlerts ?? 0,
      tone: "danger",
    },
  ];

  return (
    <div className="space-y-4!">
      <FarmManagementHeader />

      <StatsGrid items={statsItems} />

      <FarmManagementControls
        search={search}
        region={region}
        isActive={isActive}
        ownerId={ownerId}
        regions={farmsQuery.data?.filters.regions ?? []}
        owners={farmsQuery.data?.filters.owners ?? []}
        onSearchChange={setSearch}
        onRegionChange={setRegion}
        onStatusChange={setIsActive}
        onOwnerChange={setOwnerId}
      />

      <FarmList
        farms={farms}
        meta={farmsQuery.data?.meta}
        page={page}
        take={take}
        isLoading={farmsQuery.isLoading}
        isUpdating={isUpdatingFarms}
        onPaginationChange={setPagination}
      />
    </div>
  );
};

export default FarmManagement;
