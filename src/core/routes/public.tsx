import type { RouteObject } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { LoginPage, Unauthorized } from "@app/pages";
import { PublicOnlyRoute } from "./PublicOnlyRoute";
import { RequireAuth } from "./RequireAuth";

const publicRoutes: RouteObject[] = [
  {
    path: ROUTE_PATHS.LOGIN,
    element: (
      <PublicOnlyRoute>
        <LoginPage />
      </PublicOnlyRoute>
    ),
  },
  {
    path: ROUTE_PATHS.UNAUTHORIZED,
    element: (
      <RequireAuth>
        <Unauthorized />
      </RequireAuth>
    ),
  },
];

export default publicRoutes;
