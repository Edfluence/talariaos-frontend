type TReportsFilters = {
  status?: TReportStatus;
  statuses?: TReportStatus[];
  classification?: TReportClassification;
  triageStatus?: TTriageStatus;
  priority?: TReportPriority;
  search?: string;
  clientId?: string;
  dateFrom?: string;
  dateTo?: string;
  sortBy?: 'createdAt' | 'updatedAt' | 'title';
  sortOrder?: 'asc' | 'desc';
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

type TCreateReportActionPayload = {
  payload: TCreateReportPayload;
  files?: File[];
};

type TReportsCreateState = TBaseReduxState<TReportDetail> & {
  createdReportId: string | null;
  isUploadingFiles: boolean;
  filesUploadError: string | null;
};

type TReportsDetailState = TBaseReduxState<TReportDetail> & {
  isReprocessing: boolean;
  reprocessError: string | null;
  streamUpdateCount: number;
};

type TReportsState = {
  list: TReportsListState;
  create: TReportsCreateState;
  detail: TReportsDetailState;
  triage: TReportsTriageState;
};

type TTriageActionPayload = {
  reportId: string;
  action: 'approve' | 'reject';
  reason?: string;
};

type TTriageSuccessPayload = {
  reportId: string;
  action: 'approve' | 'reject';
};

type TReportsTriageState = {
  listData: TReportDetail[] | null;
  listLoading: boolean;
  listError: string | null;

  actionLoading: boolean;
  actionError: string | null;
  actionSuccess: boolean;
  lastAction: 'approve' | 'reject' | null;
};
