type TAttachmentsListPayload = {
  reportId: string;
};

type TAttachmentsListState = TBaseReduxState<TAttachment[]> & {
  reportId: string | null;
};

type TAttachmentsUploadPayload = {
  reportId: string;
  files: File[];
};

type TAttachmentsUploadState = {
  isUploading: boolean;
  error: string | null;
  success: boolean;
  lastUploaded: TAttachment[] | null;
};

type TAttachmentsDeletePayload = {
  reportId: string;
  attachmentId: string;
};

type TAttachmentsDeleteState = {
  isDeleting: boolean;
  error: string | null;
  success: boolean;
  lastDeletedId: string | null;
};

type TAttachmentsState = {
  list: TAttachmentsListState;
  upload: TAttachmentsUploadState;
  delete: TAttachmentsDeleteState;
};
