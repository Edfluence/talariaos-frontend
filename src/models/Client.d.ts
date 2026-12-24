type TClientSummary = import('./api').ProfileDto['client'];
type TClientDetail = import('./api').ClientDetailDto;
type TPaginatedClients = import('./api').PaginatedClientsDto;

type TListClientsQuery = {
  page?: number;
  pageSize?: number;
  status?: 'ONBOARDING' | 'ACTIVE' | 'INACTIVE' | 'ARCHIVED';
  search?: string;
};
