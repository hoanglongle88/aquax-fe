import { StatsGrid, type StatsGridItem } from "@app/core/components";
import { usePondManagementPage } from "@app/core/hooks";
import type { PondManagementItem } from "@app/core/interfaces";
import { useState } from "react";
import {
  CreateCropDrawer,
  PondList,
  PondManagementControls,
  PondManagementHeader,
} from "./components";

const PondManagement = () => {
  const [cropDrawerPond, setCropDrawerPond] =
    useState<PondManagementItem | null>(null);
  const {
    page,
    take,
    search,
    farmId,
    status,
    alert,
    pondsQuery,
    setSearch,
    setFarmId,
    setStatus,
    setAlert,
    setPagination,
  } = usePondManagementPage();

  const ponds = pondsQuery.data?.items ?? [];
  const stats = pondsQuery.data?.stats;
  const isUpdatingPonds = pondsQuery.isFetching && !pondsQuery.isLoading;
  const statsItems: StatsGridItem[] = [
    { label: "TỔNG PONDS", value: stats?.totalPonds ?? 0 },
    {
      label: "ĐANG HOẠT ĐỘNG",
      value: stats?.activePonds ?? 0,
      tone: "primary",
    },
    { label: "CÓ VỤ NUÔI", value: stats?.pondsWithActiveCrops ?? 0 },
    {
      label: "CẢNH BÁO NGHIÊM TRỌNG",
      value: stats?.criticalAlerts ?? 0,
      tone: "danger",
    },
  ];

  return (
    <div className="space-y-4!">
      <PondManagementHeader />

      <StatsGrid items={statsItems} loading={!stats} />

      <PondManagementControls
        search={search}
        farmId={farmId}
        status={status}
        alert={alert}
        farms={pondsQuery.data?.filters.farms ?? []}
        onSearchChange={setSearch}
        onFarmChange={setFarmId}
        onStatusChange={setStatus}
        onAlertChange={setAlert}
      />

      <PondList
        ponds={ponds}
        meta={pondsQuery.data?.meta}
        page={page}
        take={take}
        isLoading={pondsQuery.isLoading}
        isUpdating={isUpdatingPonds}
        onPaginationChange={setPagination}
        onCreateCrop={setCropDrawerPond}
      />

      <CreateCropDrawer
        open={Boolean(cropDrawerPond)}
        pond={cropDrawerPond}
        onClose={() => setCropDrawerPond(null)}
      />
    </div>
  );
};

export default PondManagement;
