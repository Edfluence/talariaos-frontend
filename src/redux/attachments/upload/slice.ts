import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { ATTACHMENTS } from '../types';

const initialState: TAttachmentsUploadState = {
  isUploading: false,
  error: null,
  success: false,
  lastUploaded: null
};

export const attachmentsUploadSlice = createSlice({
  name: ATTACHMENTS,
  initialState,
  reducers: {
    uploadAttachmentsAction: (_state: TAttachmentsUploadState, _action: PayloadAction<TAttachmentsUploadPayload>) => {
      return { isUploading: true, error: null, success: false, lastUploaded: null };
    },
    uploadAttachmentsSuccessAction: (_state: TAttachmentsUploadState, action: PayloadAction<TAttachment[]>) => {
      return { isUploading: false, success: true, error: null, lastUploaded: action.payload };
    },
    uploadAttachmentsErrorAction: (state: TAttachmentsUploadState, action: PayloadAction<string>) => {
      return { ...state, isUploading: false, error: action.payload, success: false };
    },
    uploadAttachmentsResetAction: () => initialState
  }
});

export const {
  uploadAttachmentsAction,
  uploadAttachmentsSuccessAction,
  uploadAttachmentsErrorAction,
  uploadAttachmentsResetAction
} = attachmentsUploadSlice.actions;

export default attachmentsUploadSlice.reducer;
