import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { ATTACHMENTS } from '../types';

const initialState: TAttachmentsDeleteState = {
  isDeleting: false,
  error: null,
  success: false,
  lastDeletedId: null
};

export const attachmentsDeleteSlice = createSlice({
  name: ATTACHMENTS,
  initialState,
  reducers: {
    deleteAttachmentAction: (_state: TAttachmentsDeleteState, _action: PayloadAction<TAttachmentsDeletePayload>) => {
      return { isDeleting: true, error: null, success: false, lastDeletedId: null };
    },
    deleteAttachmentSuccessAction: (_state: TAttachmentsDeleteState, action: PayloadAction<string>) => {
      return { isDeleting: false, success: true, error: null, lastDeletedId: action.payload };
    },
    deleteAttachmentErrorAction: (state: TAttachmentsDeleteState, action: PayloadAction<string>) => {
      return { ...state, isDeleting: false, error: action.payload, success: false };
    },
    deleteAttachmentResetAction: () => initialState
  }
});

export const {
  deleteAttachmentAction,
  deleteAttachmentSuccessAction,
  deleteAttachmentErrorAction,
  deleteAttachmentResetAction
} = attachmentsDeleteSlice.actions;

export default attachmentsDeleteSlice.reducer;
