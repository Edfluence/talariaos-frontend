type TClientsListPayload = {
  page: number;
  pageSize: number;
  search: string;
};

type TClientsListState = TBaseReduxState<TPaginatedClients> & {
  page: number;
  pageSize: number;
};

type TClientsCreateState = TBaseReduxState<TClientDetail> & {
  createdClientId: string | null;
};

type TClientsDetailState = TBaseReduxState<TClientDetail>;

type TClientsUpdateState = TBaseReduxState<TClientDetail>;

type TUpdateClientAction = {
  id: string;
  payload: TUpdateClientPayload;
};

type TClientsState = {
  list: TClientsListState;
  create: TClientsCreateState;
  detail: TClientsDetailState;
  update: TClientsUpdateState;
};
