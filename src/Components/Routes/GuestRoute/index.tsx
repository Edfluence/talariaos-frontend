import { Navigate, Outlet } from 'react-router';

import { useAppSelector } from '@/redux/store';

const GuestRoute = () => {
  const isAuthenticated = useAppSelector((state) => state.auth.login.isAuthenticated);

  if (isAuthenticated) {
    return <Navigate to="/" replace />;
  }

  return <Outlet />;
};

export default GuestRoute;
