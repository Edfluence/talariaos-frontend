import { Navigate } from 'react-router';

import ErrorScreen from '@/Components/Screen/Error';
import LoadingScreen from '@/Components/Screen/Loading';
import { useAuth } from '@/hooks/useAuth';

const RoleBasedRedirect = () => {
  const { user, isProfileLoaded, clientSlug } = useAuth();

  if (!user) return <Navigate to="/login" replace />;
  if (!isProfileLoaded) return <LoadingScreen />;

  if (user.level === 'AGENCY') return <Navigate to="/admin" replace />;
  if (user.level === 'CLIENT' && clientSlug) return <Navigate to={`/c/${clientSlug}`} replace />;
  if (user.level === 'END_USER' && clientSlug) return <Navigate to={`/c/${clientSlug}/reports`} replace />;

  return <ErrorScreen message="No se pudo determinar tu contexto de cliente" />;
};

export default RoleBasedRedirect;
