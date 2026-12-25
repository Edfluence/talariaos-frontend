type TUsersFilters = {
  level?: TUserLevelValue;
  role?: TUserRoleValue;
  clientId?: string;
  isActive?: boolean;
  search?: string;
};

type TUsersListPayload = {
  page: number;
  pageSize: number;
  filters: TUsersFilters;
};

type TUsersListState = TBaseReduxState<TPaginatedUsers> & {
  page: number;
  pageSize: number;
  filters: TUsersFilters;
};

type TUsersCreateState = TBaseReduxState<TUserDetail> & {
  createdUserId: string | null;
};

type TUsersDetailState = TBaseReduxState<TUserDetail>;

type TUsersUpdateState = TBaseReduxState<TUserDetail>;

type TUpdateUserAction = {
  id: string;
  payload: TUpdateUserPayload;
};

type TUsersState = {
  list: TUsersListState;
  create: TUsersCreateState;
  detail: TUsersDetailState;
  update: TUsersUpdateState;
};
