type TProjectsFilters = {
  status?: TProjectStatus;
  serviceType?: TServiceType;
  clientId?: string;
  search?: string;
};

type TProjectsListPayload = {
  page: number;
  pageSize: number;
  filters: TProjectsFilters;
};

type TProjectsListState = TBaseReduxState<TPaginatedProjects> & {
  page: number;
  pageSize: number;
  filters: TProjectsFilters;
};

type TProjectsCreateState = TBaseReduxState<TProjectDetail> & {
  createdProjectId: string | null;
};

type TProjectsDetailState = TBaseReduxState<TProjectDetail>;

type TProjectsUpdateState = TBaseReduxState<TProjectDetail>;

type TUpdateProjectAction = {
  id: string;
  payload: TUpdateProjectPayload;
};

type TProjectsState = {
  list: TProjectsListState;
  create: TProjectsCreateState;
  detail: TProjectsDetailState;
  update: TProjectsUpdateState;
};
