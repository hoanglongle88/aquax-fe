import { Button, Card, Empty, Result, Select, Skeleton, Spin, Tag } from "antd";
import { ArrowLeft, RefreshCw, UserMinus, UserPlus } from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import {
  useSyncTechnicianScopesMutation,
  useTechnicianAssignmentPage,
} from "@app/core/hooks";
import type {
  SyncTechnicianScopeInput,
  UserDetail,
  UserManagementFarmOption,
  UserManagementItem,
  UserScopePond,
} from "@app/core/interfaces";
import { cn } from "@app/core/libs";

type SyncStatus = "synced" | "pending" | "error";

type TechnicianScopeState = {
  farmIds: string[];
  pondIds: string[];
  status: SyncStatus;
};

const sortIds = (ids: string[]) => [...new Set(ids)].sort();
const sameIds = (left: string[], right: string[]) =>
  sortIds(left).join("|") === sortIds(right).join("|");

const getScopeStatus = (
  current: Pick<TechnicianScopeState, "farmIds" | "pondIds">,
  initial?: Pick<TechnicianScopeState, "farmIds" | "pondIds">,
): SyncStatus => {
  if (!initial) {
    return "pending";
  }

  return sameIds(current.farmIds, initial.farmIds) &&
    sameIds(current.pondIds, initial.pondIds)
    ? "synced"
    : "pending";
};

const getScopeCardClassName = (isSelected: boolean) =>
  cn(
    "min-h-12 rounded-md border bg-white px-5 py-3 text-[15px] font-semibold transition-all duration-200",
    "cursor-pointer select-none text-slate-800 hover:border-(--primary) hover:bg-[#f5faf8]",
    isSelected
      ? "border-(--primary) bg-[#eef8f5] text-(--primary) shadow-sm"
      : "border-slate-200",
  );

const getStatusTag = (status: SyncStatus) => {
  if (status === "synced") {
    return (
      <Tag className="m-0 rounded-full border-(--primary)! bg-[#e8f7f4]! text-(--primary)!">
        Đã đồng bộ
      </Tag>
    );
  }

  if (status === "error") {
    return (
      <Tag className="m-0 rounded-full border-red-500! bg-red-50! text-red-600!">
        Lỗi
      </Tag>
    );
  }

  return (
    <Tag className="m-0 rounded-full border-[#c2673a]! bg-[#fff4ed]! text-[#a34b26]!">
      Đang chờ
    </Tag>
  );
};

const mapDetailsToScopeState = (
  details: UserDetail[],
): Record<string, TechnicianScopeState> =>
  Object.fromEntries(
    details.map((detail) => [
      detail.id,
      {
        farmIds: sortIds(detail.farmIds),
        pondIds: sortIds(detail.pondIds),
        status: "synced" as const,
      },
    ]),
  );

const getFarmName = (farms: UserManagementFarmOption[], farmId: string) =>
  farms.find((farm) => farm.id === farmId)?.name ?? "Farm chưa xác định";

const getPondsByIds = (ponds: UserScopePond[], pondIds: string[]) => {
  const pondMap = new Map(ponds.map((pond) => [pond.id, pond]));

  return pondIds
    .map((pondId) => pondMap.get(pondId))
    .filter((pond): pond is UserScopePond => Boolean(pond));
};

const AssignTechnician = () => {
  const navigate = useNavigate();
  const { summaryQuery, techniciansQuery, technicianDetailsQueries } =
    useTechnicianAssignmentPage();
  const syncMutation = useSyncTechnicianScopesMutation();
  const [selectedFarmId, setSelectedFarmId] = useState<string>();
  const [selectedPondIds, setSelectedPondIds] = useState<string[]>([]);
  const [scopeState, setScopeState] = useState<
    Record<string, TechnicianScopeState>
  >({});
  const initialScopeRef = useRef<Record<string, TechnicianScopeState>>({});

  const farms = useMemo(
    () => summaryQuery.data?.farms ?? [],
    [summaryQuery.data?.farms],
  );
  const allPonds = useMemo(() => farms.flatMap((farm) => farm.ponds), [farms]);
  const selectedFarm = farms.find((farm) => farm.id === selectedFarmId);
  const availablePonds = selectedFarm?.ponds ?? [];
  const technicians = techniciansQuery.data ?? [];
  const details = technicianDetailsQueries
    .map((query) => query.data)
    .filter((detail): detail is UserDetail => Boolean(detail));
  const hasLoadedDetails =
    technicians.length > 0 && details.length === technicians.length;
  const isLoading =
    summaryQuery.isLoading ||
    techniciansQuery.isLoading ||
    technicianDetailsQueries.some((query) => query.isLoading);
  const isError =
    summaryQuery.isError ||
    techniciansQuery.isError ||
    technicianDetailsQueries.some((query) => query.isError);
  const currentAssignments = technicians
    .map((technician) => ({
      technician,
      scope: scopeState[technician.id],
    }))
    .filter(({ scope }) => scope && scope.farmIds.length > 0);
  const pendingAssignments = currentAssignments.filter(
    ({ scope }) => scope.status === "pending",
  );
  const errorAssignments = currentAssignments.filter(
    ({ scope }) => scope.status === "error",
  );
  const syncedAssignments = currentAssignments.filter(
    ({ scope }) => scope.status === "synced",
  );
  useEffect(() => {
    if (!selectedFarmId && farms.length > 0) {
      setSelectedFarmId(farms[0].id);
    }
  }, [farms, selectedFarmId]);

  useEffect(() => {
    if (!hasLoadedDetails || Object.keys(scopeState).length > 0) {
      return;
    }

    const nextState = mapDetailsToScopeState(details);
    initialScopeRef.current = nextState;
    setScopeState(nextState);
  }, [details, hasLoadedDetails, scopeState]);

  const handleBack = () => navigate(ROUTE_PATHS.USERS);

  const handleFarmChange = (farmId: string) => {
    setSelectedFarmId(farmId);
    setSelectedPondIds([]);
  };

  const togglePond = (pondId: string) => {
    setSelectedPondIds((current) =>
      current.includes(pondId)
        ? current.filter((selectedPondId) => selectedPondId !== pondId)
        : [...current, pondId],
    );
  };

  const applyScopeChange = (
    technicianId: string,
    nextScope: Pick<TechnicianScopeState, "farmIds" | "pondIds">,
  ) => {
    setScopeState((current) => {
      const status = getScopeStatus(
        nextScope,
        initialScopeRef.current[technicianId],
      );

      return {
        ...current,
        [technicianId]: {
          ...nextScope,
          status,
        },
      };
    });
  };

  const handleAssign = (technician: UserManagementItem) => {
    if (!selectedFarmId) {
      return;
    }

    const current = scopeState[technician.id] ?? {
      farmIds: [],
      pondIds: [],
      status: "synced" as const,
    };
    const nextFarmIds = sortIds([...current.farmIds, selectedFarmId]);
    const nextPondIds = sortIds([...current.pondIds, ...selectedPondIds]);

    applyScopeChange(technician.id, {
      farmIds: nextFarmIds,
      pondIds: nextPondIds,
    });
  };

  const handleUnassign = (technicianId: string) => {
    applyScopeChange(technicianId, {
      farmIds: [],
      pondIds: [],
    });
  };

  const handleSync = () => {
    const changes: SyncTechnicianScopeInput[] = Object.entries(scopeState)
      .filter(
        ([, scope]) => scope.status === "pending" || scope.status === "error",
      )
      .map(([userId, scope]) => ({
        userId,
        farmIds: sortIds(scope.farmIds),
        pondIds: sortIds(scope.pondIds),
      }));

    if (changes.length === 0) {
      return;
    }

    syncMutation.mutate(changes, {
      onSuccess: (users) => {
        const syncedState = mapDetailsToScopeState(users);
        initialScopeRef.current = {
          ...initialScopeRef.current,
          ...syncedState,
        };
        setScopeState((current) => ({
          ...current,
          ...syncedState,
        }));
      },
      onError: () => {
        setScopeState((current) => {
          const next = { ...current };

          changes.forEach((change) => {
            if (next[change.userId]) {
              next[change.userId] = {
                ...next[change.userId],
                status: "error",
              };
            }
          });

          return next;
        });
      },
    });
  };

  if (isError) {
    return (
      <Result
        status="warning"
        title="Không thể tải dữ liệu phân công"
        extra={<Button onClick={handleBack}>Quay lại danh sách users</Button>}
      />
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex min-w-0 flex-col gap-4 xl:flex-row xl:items-end xl:justify-between">
        <div className="min-w-0">
          <Button
            type="text"
            icon={<ArrowLeft className="h-4.5 w-4.5" />}
            onClick={handleBack}
            className="h-9 px-0! text-[15px] font-bold text-slate-600!"
          >
            Quay lại danh sách users
          </Button>
          <h1 className="mt-2 text-[28px] leading-tight font-bold text-slate-950">
            Gán Kỹ thuật viên
          </h1>
          <p className="mt-2 text-[16px] text-slate-600">
            Phân công kỹ thuật viên cho farms và ponds
          </p>
        </div>

        <Button
          type="primary"
          icon={<RefreshCw className="h-4.5 w-4.5" />}
          loading={syncMutation.isPending}
          disabled={
            pendingAssignments.length === 0 && errorAssignments.length === 0
          }
          onClick={handleSync}
          className="h-11 rounded-lg px-5 text-[15px] font-bold"
        >
          Đồng bộ phân quyền
        </Button>
      </div>

      {isLoading ? (
        <div className="grid gap-5 xl:grid-cols-2">
          <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
            <Skeleton active paragraph={{ rows: 8 }} />
          </Card>
          <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
            <Skeleton active paragraph={{ rows: 10 }} />
          </Card>
        </div>
      ) : (
        <div className="grid gap-5 xl:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div className="space-y-5">
            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <h2 className="mb-5 text-[18px] font-bold text-slate-950">
                Chọn Farm / Pond
              </h2>

              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-[14px] font-bold text-slate-700">
                    Farm
                  </label>
                  <Select<string>
                    size="large"
                    value={selectedFarmId}
                    onChange={handleFarmChange}
                    options={farms.map((farm) => ({
                      label: farm.name,
                      value: farm.id,
                    }))}
                    className="w-full"
                    placeholder="Chọn farm"
                  />
                </div>

                <div>
                  <div className="mb-3 text-[14px] font-bold text-slate-700">
                    Ponds
                  </div>
                  <div className="flex flex-wrap gap-3">
                    {availablePonds.length > 0 ? (
                      availablePonds.map((pond) => (
                        <button
                          key={pond.id}
                          type="button"
                          onClick={() => togglePond(pond.id)}
                          className={getScopeCardClassName(
                            selectedPondIds.includes(pond.id),
                          )}
                        >
                          {pond.name}
                        </button>
                      ))
                    ) : (
                      <span className="text-[14px] font-semibold text-slate-500">
                        Farm này chưa có pond.
                      </span>
                    )}
                  </div>
                </div>
              </div>
            </Card>

            <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
              <h2 className="mb-5 text-[18px] font-bold text-slate-950">
                Danh sách Kỹ thuật viên
              </h2>

              {technicians.length === 0 ? (
                <Empty description="Chưa có kỹ thuật viên" />
              ) : (
                <div className="space-y-3">
                  {technicians.map((technician) => {
                    const scope = scopeState[technician.id];
                    const isAssignedToSelectedFarm =
                      selectedFarmId && scope?.farmIds.includes(selectedFarmId);

                    return (
                      <div
                        key={technician.id}
                        className={cn(
                          "flex min-w-0 flex-col gap-3 rounded-lg border bg-white p-4 md:flex-row md:items-center md:justify-between",
                          isAssignedToSelectedFarm
                            ? "border-(--primary)"
                            : "border-(--border)",
                        )}
                      >
                        <div className="min-w-0">
                          <div className="flex min-w-0 flex-wrap items-center gap-2">
                            <span className="truncate text-[16px] font-bold text-slate-950">
                              {technician.name || technician.email}
                            </span>
                            <Tag
                              className={cn(
                                "m-0 rounded-full",
                                technician.isActive
                                  ? "border-(--primary)! bg-[#e8f7f4]! text-(--primary)!"
                                  : "border-red-500! bg-red-50! text-red-600!",
                              )}
                            >
                              {technician.isActive ? "Hoạt động" : "Vô hiệu"}
                            </Tag>
                          </div>
                          <div className="mt-1 text-[14px] text-slate-600">
                            {technician.email}
                          </div>
                          <div className="mt-1 text-[13px] text-slate-500">
                            {scope && scope.farmIds.length > 0
                              ? `Đang phụ trách: ${scope.farmIds
                                  .map((farmId) => getFarmName(farms, farmId))
                                  .join(", ")}`
                              : "Chưa có phân công"}
                          </div>
                        </div>

                        <Button
                          icon={<UserPlus className="h-4.5 w-4.5" />}
                          disabled={!selectedFarmId || syncMutation.isPending}
                          onClick={() => handleAssign(technician)}
                          className="h-9 rounded-md border-(--primary)! font-bold text-(--primary)!"
                        >
                          Gán
                        </Button>
                      </div>
                    );
                  })}
                </div>
              )}
            </Card>
          </div>

          <Card className="rounded-lg border-0 shadow-(--aquax-shadow-card)">
            <h2 className="mb-5 text-[18px] font-bold text-slate-950">
              Danh sách Phân công hiện tại
            </h2>

            {currentAssignments.length === 0 ? (
              <Empty description="Chưa có phân công" />
            ) : (
              <div className="space-y-4">
                {currentAssignments.map(({ technician, scope }) => {
                  const assignedPonds = getPondsByIds(allPonds, scope.pondIds);

                  return (
                    <div
                      key={technician.id}
                      className="rounded-lg border border-(--border) bg-white p-4"
                    >
                      <div className="flex min-w-0 items-start justify-between gap-4">
                        <div className="min-w-0">
                          <div className="truncate text-[16px] font-bold text-slate-950">
                            {technician.name || technician.email}
                          </div>
                          <div className="mt-2">
                            {getStatusTag(scope.status)}
                          </div>
                        </div>

                        <Button
                          type="text"
                          icon={<UserMinus className="h-4.5 w-4.5" />}
                          disabled={syncMutation.isPending}
                          onClick={() => handleUnassign(technician.id)}
                          className="font-bold text-(--primary)!"
                        >
                          Bỏ gán
                        </Button>
                      </div>

                      <div className="mt-4 text-[12px] font-bold tracking-wide text-slate-500">
                        PHẠM VI
                      </div>
                      <div className="mt-2 flex flex-wrap gap-2">
                        {scope.farmIds.map((farmId) => (
                          <Tag
                            key={farmId}
                            className="m-0 rounded-full border-(--border)! bg-[#f5faf8]!"
                          >
                            {getFarmName(farms, farmId)}
                          </Tag>
                        ))}
                        {assignedPonds.map((pond) => (
                          <Tag
                            key={pond.id}
                            className="m-0 rounded-full border-(--border)! bg-[#f5faf8]!"
                          >
                            {pond.name}
                          </Tag>
                        ))}
                      </div>

                      <div className="mt-4 grid gap-4 text-[14px] sm:grid-cols-2">
                        <div>
                          <div className="text-[12px] font-bold tracking-wide text-slate-500">
                            NGÀY GÁN
                          </div>
                          <div className="mt-1 font-semibold text-slate-950">
                            {new Date().toISOString().slice(0, 10)}
                          </div>
                        </div>
                        <div>
                          <div className="text-[12px] font-bold tracking-wide text-slate-500">
                            HIỆU LỰC ĐẾN
                          </div>
                          <div className="mt-1 font-semibold text-slate-950">
                            Không giới hạn
                          </div>
                        </div>
                      </div>

                      <div className="mt-4">
                        <div className="text-[12px] font-bold tracking-wide text-slate-500">
                          GHI CHÚ
                        </div>
                        <div className="mt-2 rounded-md bg-[#f5faf8] px-3 py-2 text-[14px] text-slate-700">
                          Phụ trách theo phạm vi farm/pond đã chọn. Thay đổi sẽ
                          có hiệu lực sau khi đồng bộ phân quyền.
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            <div className="mt-6 flex flex-col gap-2 rounded-lg bg-[#f5faf8] px-4 py-3 text-[14px] sm:flex-row sm:items-center sm:justify-between">
              <span className="font-medium text-slate-600">
                Trạng thái đồng bộ:
              </span>
              <div className="flex flex-wrap gap-4 font-bold">
                <span className="text-(--primary)">
                  {syncedAssignments.length} đã đồng bộ
                </span>
                <span className="text-[#a34b26]">
                  {pendingAssignments.length} đang chờ
                </span>
                <span className="text-red-600">
                  {errorAssignments.length} lỗi
                </span>
              </div>
            </div>

            {syncMutation.isPending ? (
              <div className="mt-4 flex items-center gap-2 text-[14px] font-semibold text-(--primary)">
                <Spin size="small" />
                Đang đồng bộ phân quyền...
              </div>
            ) : null}
          </Card>
        </div>
      )}
    </div>
  );
};

export default AssignTechnician;
