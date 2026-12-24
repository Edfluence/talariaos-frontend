type TReportsFilters = {
  status?: TReportStatus;
  classification?: TReportClassification;
  triageStatus?: TTriageStatus;
  priority?: TReportPriority;
  search?: string;
};

type TReportsListPayload = {
  page: number;
  pageSize: number;
  filters: TReportsFilters;
};

type TReportsListState = TBaseReduxState<TPaginatedReports> & {
  page: number;
  pageSize: number;
  filters: TReportsFilters;
};

type TReportsCreateState = TBaseReduxState<TReportDetail> & {
  createdReportId: string | null;
};

type TReportsDetailState = TBaseReduxState<TReportDetail>;

type TReportsState = {
  list: TReportsListState;
  create: TReportsCreateState;
  detail: TReportsDetailState;
};
