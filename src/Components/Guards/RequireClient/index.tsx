import { Navigate, Outlet } from 'react-router';

import LoadingScreen from '@/Components/Screen/Loading';
import { useAuth } from '@/hooks/useAuth';

const RequireClient = () => {
  const { isClient, isProfileLoaded, clientSlug } = useAuth();
  if (!isProfileLoaded) return <LoadingScreen />;

  if (!isClient) {
    return <Navigate to={clientSlug ? `/c/${clientSlug}/reports` : '/'} replace />;
  }

  return <Outlet />;
};

export default RequireClient;
