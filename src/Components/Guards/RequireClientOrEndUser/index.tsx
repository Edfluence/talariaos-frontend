import { Navigate, Outlet } from 'react-router';

import LoadingScreen from '@/Components/Screen/Loading';
import { useAuth } from '@/hooks/useAuth';

const RequireClientOrEndUser = () => {
  const { isClient, isEndUser, isProfileLoaded } = useAuth();
  if (!isProfileLoaded) return <LoadingScreen />;
  if (!isClient && !isEndUser) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default RequireClientOrEndUser;
