import type { ReactNode } from "react";
import { Navigate } from "react-router-dom";
import { ROUTE_PATHS } from "@app/core/constants";
import { AUTH_ROLE } from "@app/core/interfaces";
import { useAppSelector } from "@app/core/redux";

type PublicOnlyRouteProps = {
  children: ReactNode;
};

export const PublicOnlyRoute = ({ children }: PublicOnlyRouteProps) => {
  const { accessToken, user } = useAppSelector((state) => state.auth);
  const isAuthenticated = Boolean(accessToken && user);

  if (isAuthenticated) {
    return (
      <Navigate
        to={
          user?.role === AUTH_ROLE.ADMIN
            ? ROUTE_PATHS.HOME
            : ROUTE_PATHS.UNAUTHORIZED
        }
        replace
      />
    );
  }

  return children;
};
