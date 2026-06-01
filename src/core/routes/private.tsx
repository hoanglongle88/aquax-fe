import type { RouteObject } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { AUTH_ROLE } from "@app/core/interfaces";
import { MainLayout } from "@app/core/layouts";
import {
  AssignTechnician,
  CreateFarm,
  CreatePond,
  CreateUser,
  Developing,
  EditFarm,
  EditPond,
  EditUser,
  FarmDetail,
  FarmManagement,
  NotFound,
  PondDetail,
  PondManagement,
  UserManagement,
} from "@app/pages";
import { RequireAuth } from "./RequireAuth";

const privateRoutes: RouteObject[] = [
  {
    element: (
      <RequireAuth allowedRoles={[AUTH_ROLE.ADMIN]}>
        <MainLayout />
      </RequireAuth>
    ),
    children: [
      {
        index: true,
        element: <Developing title="Dashboard" />,
      },
      {
        path: ROUTE_PATHS.USERS,
        element: <UserManagement />,
      },
      {
        path: ROUTE_PATHS.USERS_CREATE,
        element: <CreateUser />,
      },
      {
        path: ROUTE_PATHS.USERS_EDIT,
        element: <EditUser />,
      },
      {
        path: ROUTE_PATHS.USERS_ASSIGN_TECHNICIAN,
        element: <AssignTechnician />,
      },
      {
        path: ROUTE_PATHS.FARMS,
        element: <FarmManagement />,
      },
      {
        path: ROUTE_PATHS.FARMS_CREATE,
        element: <CreateFarm />,
      },
      {
        path: ROUTE_PATHS.FARMS_DETAIL,
        element: <FarmDetail />,
      },
      {
        path: ROUTE_PATHS.FARMS_EDIT,
        element: <EditFarm />,
      },
      {
        path: ROUTE_PATHS.PONDS,
        element: <PondManagement />,
      },
      {
        path: ROUTE_PATHS.PONDS_CREATE,
        element: <CreatePond />,
      },
      {
        path: ROUTE_PATHS.PONDS_EDIT,
        element: <EditPond />,
      },
      {
        path: ROUTE_PATHS.PONDS_DETAIL,
        element: <PondDetail />,
      },
      {
        path: ROUTE_PATHS.WATER_MONITORING,
        element: <Developing title="Water Monitoring" />,
      },
      {
        path: ROUTE_PATHS.IOT_DEVICES,
        element: <Developing title="IoT Devices" />,
      },
      {
        path: ROUTE_PATHS.FEEDING,
        element: <Developing title="Feeding" />,
      },
      {
        path: ROUTE_PATHS.FARMING_LOGS,
        element: <Developing title="Farming Logs" />,
      },
      {
        path: ROUTE_PATHS.REPORTS,
        element: <Developing title="Reports" />,
      },
      {
        path: ROUTE_PATHS.HANDBOOK,
        element: <Developing title="Handbook" />,
      },
      {
        path: ROUTE_PATHS.NOTIFICATIONS,
        element: <Developing title="Notifications" />,
      },
      {
        path: ROUTE_PATHS.ALERTS,
        element: <Developing title="Alerts" />,
      },
      {
        path: ROUTE_PATHS.TICKETS,
        element: <Developing title="Tickets" />,
      },
      {
        path: ROUTE_PATHS.SETTINGS,
        element: <Developing title="Cài đặt" />,
      },
      {
        path: ROUTE_PATHS.NOT_FOUND,
        element: <NotFound />,
      },
    ],
  },
];

export default privateRoutes;
