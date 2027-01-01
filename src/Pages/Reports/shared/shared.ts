import { useAuth } from '@/hooks/useAuth';
import { paths } from '@/routes';

export const useReportsBasePath = (): string => {
  const { isAgency, clientSlug } = useAuth();
  if (isAgency) return paths.adminReports;
  if (clientSlug) return `${paths.client.root.replace(':clientSlug', clientSlug)}/${paths.client.reports}`;

  return paths.root;
};
