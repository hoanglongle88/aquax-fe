import { Button, Result } from "antd";
import { Link } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";

const NotFound = () => {
  return (
    <div className="grid min-h-screen place-items-center bg-[var(--background)] px-4">
      <Result
        status="404"
        title="404"
        subTitle="Không tìm thấy trang bạn yêu cầu."
        extra={
          <Link to={ROUTE_PATHS.HOME}>
            <Button type="primary">Về trang chủ</Button>
          </Link>
        }
      />
    </div>
  );
};

export default NotFound;
