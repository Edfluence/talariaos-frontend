import { Navigate, Outlet } from 'react-router';

import LoadingScreen from '@/Components/Screen/Loading';
import { useAuth } from '@/hooks/useAuth';

const RequireAgency = () => {
  const { isAgency, isProfileLoaded } = useAuth();
  if (!isProfileLoaded) return <LoadingScreen />;
  if (!isAgency) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default RequireAgency;
