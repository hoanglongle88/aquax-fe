import { Alert, Button, Spin } from "antd";
import { useNavigate, useParams } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { useFarmDetailQuery } from "@app/core/hooks";
import {
  FarmDetailHeader,
  FarmDetailOverview,
  FarmDetailTabs,
} from "../components";

const FarmDetail = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();
  const farmDetailQuery = useFarmDetailQuery(id);

  const handleBack = () => navigate(ROUTE_PATHS.FARMS);
  const handleEdit = () => {
    if (id) {
      navigate(ROUTE_PATHS.farmEdit(id));
    }
  };

  if (!id) {
    return (
      <Alert
        type="error"
        showIcon
        message="Không tìm thấy farm"
        description="Đường dẫn farm không hợp lệ."
      />
    );
  }

  if (farmDetailQuery.isLoading) {
    return (
      <div className="flex min-h-96 items-center justify-center">
        <Spin size="large" />
      </div>
    );
  }

  if (farmDetailQuery.isError || !farmDetailQuery.data) {
    return (
      <div className="space-y-4">
        <Alert
          type="error"
          showIcon
          message="Không thể tải chi tiết farm"
          description={
            farmDetailQuery.error?.message ||
            "Farm không tồn tại hoặc bạn không có quyền truy cập."
          }
        />
        <Button onClick={handleBack}>Quay lại danh sách farms</Button>
      </div>
    );
  }

  const farm = farmDetailQuery.data;

  return (
    <div className="space-y-6">
      <FarmDetailHeader farm={farm} onBack={handleBack} onEdit={handleEdit} />
      <FarmDetailOverview farm={farm} />
      <FarmDetailTabs
        ponds={farm.ponds}
        technicians={farm.technicians}
        reports={farm.reports}
        history={farm.history}
      />
    </div>
  );
};

export default FarmDetail;
