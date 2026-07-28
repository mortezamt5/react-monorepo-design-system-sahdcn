import { Navigate, RouteObject } from 'react-router-dom';

import { AuthGuard } from '../guards/auth.guard';

import { dashboardRoutes } from '../../features/dashboard/routes';
import { consoleRoutes } from '../../features/console/routes';

import { AppLayout } from '../layouts/app-layout/app-layout';
import NotFoundPage from '../layouts/error/404-page';

import { LoginPage } from '../../features/auth/pages/login-page';

export const routeTree: RouteObject[] = [
  {
    path: '/login',
    element: <LoginPage />,
  },

  {
    element: <AuthGuard />,

    children: [
      {
        element: <AppLayout />,

        children: [
          {
            index: true,
            element: <Navigate to="/dashboard" replace />,
          },
          ...dashboardRoutes,
          ...consoleRoutes,
        ],
      },
    ],
  },
  {
    path: '*',
    element: <NotFoundPage />,
  },
];
