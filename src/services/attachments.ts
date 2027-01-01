import apiAxiosInstance from '@/core/mainServicesAxiosInstance';

export const listAttachments = async (reportId: string): Promise<TAttachment[]> => {
  const { data } = await apiAxiosInstance.get<TAttachment[]>(`/reports/${reportId}/attachments`);

  return data;
};

export const uploadAttachments = async (reportId: string, files: File[]): Promise<TAttachment[]> => {
  const formData = new FormData();
  files.forEach((f) => formData.append('files', f));

  const { data } = await apiAxiosInstance.post<TAttachment[]>(`/reports/${reportId}/attachments`, formData);

  return data;
};

export const deleteAttachment = async (reportId: string, attachmentId: string): Promise<void> => {
  await apiAxiosInstance.delete(`/reports/${reportId}/attachments/${attachmentId}`);
};

const attachmentsService = { listAttachments, uploadAttachments, deleteAttachment };

export default attachmentsService;
