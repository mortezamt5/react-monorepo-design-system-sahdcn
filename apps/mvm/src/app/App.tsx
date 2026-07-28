import { RouterProvider } from 'react-router-dom';
import { router } from './router';
import { useAuthInitialize } from '../features/auth/hooks/use-auth-initialize';

export default function App() {
  // const platform = usePlatform();
  // platform.info.type === 'desktop'
  useAuthInitialize();
  return <RouterProvider router={router} />;
}
