type TExternalTarget = import('./api').ExternalTargetDto;
type TPaginatedExternalTargets = import('./api').PaginatedExternalTargetsDto;
type TCreateExternalTargetPayload = import('./api').CreateExternalTargetDto;
type TUpdateExternalTargetPayload = import('./api').UpdateExternalTargetDto;

type TExternalProvider = TExternalTarget['provider'];

type TListExternalTargetsQuery = {
  page?: number;
  pageSize?: number;
  projectId?: string;
  provider?: TExternalProvider;
  isDefault?: boolean;
};
