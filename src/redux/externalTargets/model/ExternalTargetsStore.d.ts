type TExternalTargetsListPayload = {
  clientId: string;
  page: number;
  pageSize: number;
  filters: {
    provider?: TExternalProvider;
    isDefault?: boolean;
  };
};

type TExternalTargetsListState = TBaseReduxState<TPaginatedExternalTargets> & {
  clientId: string | null;
  page: number;
  pageSize: number;
  filters: {
    provider?: TExternalProvider;
    isDefault?: boolean;
  };
};

type TCreateExternalTargetAction = {
  clientId: string;
  payload: TCreateExternalTargetPayload;
};

type TExternalTargetsCreateState = TBaseReduxState<TExternalTarget> & {
  createdId: string | null;
};

type TUpdateExternalTargetAction = {
  clientId: string;
  id: string;
  payload: TUpdateExternalTargetPayload;
};

type TExternalTargetsUpdateState = TBaseReduxState<TExternalTarget>;

type TDeleteExternalTargetAction = {
  clientId: string;
  id: string;
};

type TExternalTargetsDeleteState = {
  isDeleting: boolean;
  error: string | null;
  success: boolean;
};

type TExternalTargetsState = {
  list: TExternalTargetsListState;
  create: TExternalTargetsCreateState;
  update: TExternalTargetsUpdateState;
  delete: TExternalTargetsDeleteState;
};
