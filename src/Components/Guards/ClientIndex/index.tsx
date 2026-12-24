import { Navigate } from 'react-router';

import Placeholder from '@/Components/Placeholder';
import { useAuth } from '@/hooks/useAuth';

const ClientIndex = () => {
  const { isEndUser, clientSlug } = useAuth();

  if (isEndUser && clientSlug) {
    return <Navigate to={`/c/${clientSlug}/reports`} replace />;
  }

  return <Placeholder title="Dashboard" subtitle="Client overview — Phase 4" />;
};

export default ClientIndex;
