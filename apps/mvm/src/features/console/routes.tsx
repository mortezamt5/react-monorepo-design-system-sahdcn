import { lazy } from "react";
import { RouteObject } from "react-router-dom";

const ConsolePage = lazy(() => import("./pages/console-page"));

export const consoleRoutes: RouteObject[] = [
  {
    path: "console",
    element: <ConsolePage />,
  },
];