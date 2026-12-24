type TReportsFilters = {
  status?: TReportStatus;
  classification?: TReportClassification;
  triageStatus?: TTriageStatus;
  priority?: TReportPriority;
  search?: string;
  clientId?: string;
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

type TReportsDetailState = TBaseReduxState<TReportDetail> & {
  isReprocessing: boolean;
  reprocessError: string | null;
};

type TReportsState = {
  list: TReportsListState;
  create: TReportsCreateState;
  detail: TReportsDetailState;
};
