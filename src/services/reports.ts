import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listReports = async (params: TListReportsQuery): Promise<TPaginatedReports> => {
  const { data } = await apiAxiosInstance.get<TPaginatedReports>('/reports', { params });

  return data;
};

export const createReport = async (payload: TCreateReportPayload): Promise<TReportDetail> => {
  const { data } = await apiAxiosInstance.post<TReportDetail>('/reports', payload);

  return data;
};

export const getReport = async (id: string): Promise<TReportDetail> => {
  const { data } = await apiAxiosInstance.get<TReportDetail>(`/reports/${id}`);

  return data;
};

export const updateReport = async (id: string, payload: TUpdateReportPayload): Promise<TReportDetail> => {
  const { data } = await apiAxiosInstance.patch<TReportDetail>(`/reports/${id}`, payload);

  return data;
};

export const reprocessReport = async (id: string): Promise<TReportDetail> => {
  const { data } = await apiAxiosInstance.post<TReportDetail>(`/reports/${id}/reprocess`);

  return data;
};

export const triageReport = async (id: string, payload: TTriageReportPayload): Promise<TReportDetail> => {
  const { data } = await apiAxiosInstance.patch<TReportDetail>(`/reports/${id}/triage`, payload);

  return data;
};

const reportsService = { listReports, createReport, getReport, updateReport, reprocessReport, triageReport };

export default reportsService;
