type TReportDetail = import('./api').ReportDetailDto;
type TReportItem = import('./api').ReportItemDto;
type TCreateReportPayload = import('./api').CreateReportDto;
type TUpdateReportPayload = import('./api').UpdateReportDto;
type TPaginatedReports = import('./api').PaginatedReportsDto;
type TPaginationMeta = import('./api').PaginationMetaDto;
type TTriageReportPayload = import('./api').TriageReportDto;

type TReportStatus = TReportDetail['status'];
type TReportClassification = NonNullable<TReportDetail['classification']>;
type TReportPriority = NonNullable<TReportDetail['priority']>;
type TTriageStatus = TReportDetail['triageStatus'];
type TReportItemType = TReportItem['type'];

type TListReportsQuery = {
  page?: number;
  pageSize?: number;
  status?: TReportStatus;
  statuses?: string;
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
