import { ToolOutlined } from "@ant-design/icons";
import { Card, Typography } from "antd";

type DevelopingPageProps = {
  title: string;
};

const Developing = ({ title }: DevelopingPageProps) => {
  return (
    <Card className="border border-[var(--border)] shadow-sm">
      <div className="flex max-w-2xl items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl bg-[var(--muted)] text-[var(--primary)]">
          <ToolOutlined className="text-xl" />
        </div>

        <div>
          <Typography.Title level={2} className="mb-2! text-slate-950!">
            {title}
          </Typography.Title>
          <Typography.Text className="text-base text-slate-600">
            Tính năng này đang được phát triển. Giao diện và nghiệp vụ sẽ được
            bổ sung trong các vòng triển khai tiếp theo.
          </Typography.Text>
        </div>
      </div>
    </Card>
  );
};

export default Developing;
