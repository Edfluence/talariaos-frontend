type TClientSummary = import('./api').ProfileDto['client'];
type TClientDetail = import('./api').ClientDetailDto;
type TPaginatedClients = import('./api').PaginatedClientsDto;
type TCreateClientPayload = import('./api').CreateClientDto;
type TUpdateClientPayload = import('./api').UpdateClientDto;
type TPublicClient = import('./api').PublicClientDto;

type TClientStatus = TClientDetail['status'];
type TTriageMode = TClientDetail['triageMode'];

type TListClientsQuery = {
  page?: number;
  pageSize?: number;
  status?: TClientStatus;
  search?: string;
};

type TClientBranding = {
  logoUrl?: string | null;
  primaryColor?: string;
  accentColor?: string;
  companyName?: string;
};
