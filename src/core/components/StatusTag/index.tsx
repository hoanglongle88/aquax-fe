import { Tag } from "antd";

type StatusTagProps = {
  status?: string;
};

export function StatusTag({ status }: StatusTagProps) {
  const isReady = status === "ready";

  return (
    <Tag color={isReady ? "green" : "default"} className="ml-2">
      {isReady ? "OK" : "WAIT"}
    </Tag>
  );
}
