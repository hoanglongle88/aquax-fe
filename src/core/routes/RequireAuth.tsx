import type { ReactNode } from "react";
import { Navigate, useLocation } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import type { AuthRole } from "@app/core/interfaces";
import { useAppSelector } from "@app/core/redux";

type RequireAuthProps = {
  allowedRoles?: AuthRole[];
  children: ReactNode;
};

export const RequireAuth = ({ allowedRoles, children }: RequireAuthProps) => {
  const location = useLocation();
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const isAuthenticated = Boolean(accessToken && user);

  if (!isAuthenticated) {
    return (
      <Navigate to={ROUTE_PATHS.LOGIN} replace state={{ from: location }} />
    );
  }

  if (
    allowedRoles?.length &&
    (!user?.role || !allowedRoles.includes(user.role))
  ) {
    return (
      <Navigate
        to={ROUTE_PATHS.UNAUTHORIZED}
        replace
        state={{ from: location }}
      />
    );
  }

  return children;
};
