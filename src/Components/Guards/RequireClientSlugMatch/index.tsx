import { Navigate, Outlet, useParams } from 'react-router';

import { useAuth } from '@/hooks/useAuth';

const RequireClientSlugMatch = () => {
  const { clientSlug } = useAuth();
  const { clientSlug: urlSlug } = useParams<{ clientSlug: string }>();
  if (!clientSlug || urlSlug !== clientSlug) return <Navigate to="/" replace />;

  return <Outlet />;
};

export default RequireClientSlugMatch;
