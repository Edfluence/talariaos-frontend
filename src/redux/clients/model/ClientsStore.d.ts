type TClientsListPayload = {
  page: number;
  pageSize: number;
  search: string;
};

type TClientsListState = TBaseReduxState<TPaginatedClients> & {
  page: number;
  pageSize: number;
};

type TClientsState = {
  list: TClientsListState;
};
