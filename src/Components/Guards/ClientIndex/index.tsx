import { Navigate } from 'react-router';

import { useAuth } from '@/hooks/useAuth';
import { ClientsDashboard } from '@/Pages';

const ClientIndex = () => {
  const { isEndUser, isClient, clientSlug } = useAuth();

  if (isEndUser && clientSlug) {
    return <Navigate to={`/c/${clientSlug}/reports`} replace />;
  }

  if (isClient) {
    return <ClientsDashboard />;
  }

  return <Navigate to="/" replace />;
};

export default ClientIndex;
