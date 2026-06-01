import { ReloadOutlined } from "@ant-design/icons";
import { Alert, Button, Card, Col, Row, Space, Typography } from "antd";
import { StatusTag } from "@app/core/components";
import { useAppStatus } from "@app/core/hooks";
import { formatDate } from "@app/core/libs";
import { StackBadgeList } from "./components/StackBadgeList";
import { StatusMetricCard } from "./components/StatusMetricCard";

const Home = () => {
  const { data, error, isFetching, refetch } = useAppStatus();

  return (
    <Space orientation="vertical" size="large" className="w-full">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <Typography.Title className="mb-2! text-3xl! font-semibold! text-slate-950!">
            React Vite TypeScript Starter
          </Typography.Title>
          <Typography.Text className="text-base text-slate-600">
            Ant Design, TailwindCSS, React Query và Axios đã được cấu hình.
          </Typography.Text>
        </div>

        <Button
          type="primary"
          icon={<ReloadOutlined />}
          loading={isFetching}
          onClick={() => void refetch()}
        >
          Refresh
        </Button>
      </div>

      {error ? (
        <Alert
          type="error"
          showIcon
          message="Không tải được trạng thái ứng dụng"
          description={error instanceof Error ? error.message : "Unknown error"}
        />
      ) : null}

      <Row gutter={[16, 16]}>
        <Col xs={24} md={8}>
          <StatusMetricCard
            title="Service"
            value={data?.service ?? "Loading"}
          />
        </Col>
        <Col xs={24} md={8}>
          <StatusMetricCard
            title="Status"
            value={data?.status ?? "pending"}
            suffix={<StatusTag status={data?.status} />}
          />
        </Col>
        <Col xs={24} md={8}>
          <StatusMetricCard title="Version" value={data?.version ?? "0.0.0"} />
        </Col>
      </Row>

      <Card className="shadow-sm">
        <Typography.Title level={5}>Configured stack</Typography.Title>
        <StackBadgeList />
      </Card>

      {data?.updatedAt ? (
        <Typography.Text type="secondary">
          Last updated: {formatDate(data.updatedAt)}
        </Typography.Text>
      ) : null}
    </Space>
  );
};

export default Home;
