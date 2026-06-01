import { Card, Statistic } from "antd";
import type { ReactNode } from "react";

type StatusMetricCardProps = {
  title: string;
  value: string;
  suffix?: ReactNode;
};

export const StatusMetricCard = ({
  title,
  value,
  suffix,
}: StatusMetricCardProps) => {
  return (
    <Card className="h-full shadow-sm">
      <Statistic title={title} value={value} suffix={suffix} />
    </Card>
  );
};
