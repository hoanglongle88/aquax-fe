import { createBrowserRouter, Outlet } from "react-router-dom";
import { privateRoutes, publicRoutes } from "@app/core/routes";
import { NotFound } from "@app/pages";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Outlet />,
    errorElement: <NotFound />,
    children: [...publicRoutes, ...privateRoutes],
  },
]);

export default router;
