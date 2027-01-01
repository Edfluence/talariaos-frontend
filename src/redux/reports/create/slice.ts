import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdReportId: null,
  isUploadingFiles: false,
  filesUploadError: null
};

export const reportsCreateSlice = createSlice({
  name: REPORTS,
  initialState,
  reducers: {
    createAction: (_state: TReportsCreateState, _action: PayloadAction<TCreateReportActionPayload>) => {
      return { ...initialState, isLoading: true };
    },
    createSuccessAction: (
      state: TReportsCreateState,
      action: PayloadAction<{ report: TReportDetail; isUploadingFiles: boolean }>
    ) => {
      return {
        ...state,
        data: action.payload.report,
        createdReportId: action.payload.report.id,
        isLoading: false,
        isUploadingFiles: action.payload.isUploadingFiles,
        success: !action.payload.isUploadingFiles,
        error: null
      };
    },
    filesUploadSuccessAction: (state: TReportsCreateState) => {
      return { ...state, isUploadingFiles: false, success: true, filesUploadError: null };
    },
    filesUploadErrorAction: (state: TReportsCreateState, action: PayloadAction<string>) => {
      return { ...state, isUploadingFiles: false, success: true, filesUploadError: action.payload };
    },
    createErrorAction: (state: TReportsCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createResetAction: () => initialState
  }
});

export const {
  createAction,
  createSuccessAction,
  filesUploadSuccessAction,
  filesUploadErrorAction,
  createErrorAction,
  createResetAction
} = reportsCreateSlice.actions;

export default reportsCreateSlice.reducer;
