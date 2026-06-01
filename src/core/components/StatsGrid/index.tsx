import { Card } from "antd";
import type { ReactNode } from "react";
import { cn } from "@app/core/libs";

type StatsGridTone = "default" | "primary" | "warning" | "danger";

export type StatsGridItem = {
  label: string;
  value: ReactNode;
  tone?: StatsGridTone;
};

interface StatsGridProps {
  items: StatsGridItem[];
  loading?: boolean;
  loadingCount?: number;
  className?: string;
}

const valueToneClassName: Record<StatsGridTone, string> = {
  default: "text-slate-950",
  primary: "text-(--primary)",
  warning: "text-[#924628]",
  danger: "text-red-700",
};

export function StatsGrid({
  items,
  loading = false,
  loadingCount = items.length || 4,
  className,
}: StatsGridProps) {
  if (loading) {
    return (
      <div
        className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-4", className)}
      >
        {Array.from({ length: loadingCount }).map((_, index) => (
          <Card
            key={index}
            loading
            className="rounded-lg border-0 shadow-(--aquax-shadow-card)"
          />
        ))}
      </div>
    );
  }

  return (
    <div className={cn("grid gap-4 md:grid-cols-2 xl:grid-cols-4", className)}>
      {items.map((item) => (
        <Card
          key={item.label}
          className="rounded-lg border-0 shadow-(--aquax-shadow-card)"
        >
          <div className="text-[13px] font-bold tracking-wide text-slate-600">
            {item.label}
          </div>
          <div
            className={cn(
              "mt-2 text-[30px] leading-none font-bold",
              valueToneClassName[item.tone ?? "default"],
            )}
          >
            {item.value}
          </div>
        </Card>
      ))}
    </div>
  );
}
