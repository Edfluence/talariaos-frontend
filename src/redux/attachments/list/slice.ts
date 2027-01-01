import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { ATTACHMENTS } from '../types';

const initialState: TAttachmentsListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  reportId: null
};

export const attachmentsListSlice = createSlice({
  name: ATTACHMENTS,
  initialState,
  reducers: {
    listAttachmentsAction: (state: TAttachmentsListState, action: PayloadAction<TAttachmentsListPayload>) => {
      return { ...state, isLoading: true, error: null, success: false, reportId: action.payload.reportId };
    },
    listAttachmentsSuccessAction: (state: TAttachmentsListState, action: PayloadAction<TAttachment[]>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listAttachmentsErrorAction: (state: TAttachmentsListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { listAttachmentsAction, listAttachmentsSuccessAction, listAttachmentsErrorAction } =
  attachmentsListSlice.actions;

export default attachmentsListSlice.reducer;
