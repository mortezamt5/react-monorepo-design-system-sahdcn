import { Navigate, Outlet } from 'react-router-dom';

import { useAuthStore } from '../../features/auth/store/auth.store';

export function AuthGuard() {
  const status = useAuthStore((state) => state.status);

  if (status === 'idle') {
    return <div>Loading...</div>;
  }

  if (status === 'unauthenticated') {
    return <Navigate to="/login" replace />;
  }

  return <Outlet />;
}
