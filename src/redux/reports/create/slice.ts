import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdReportId: null
};

export const reportsCreateSlice = createSlice({
  name: REPORTS,
  initialState,
  reducers: {
    createAction: (_state: TReportsCreateState, _action: PayloadAction<TCreateReportPayload>) => {
      return { ...initialState, isLoading: true };
    },
    createSuccessAction: (state: TReportsCreateState, action: PayloadAction<TReportDetail>) => {
      return {
        ...state,
        data: action.payload,
        createdReportId: action.payload.id,
        isLoading: false,
        success: true,
        error: null
      };
    },
    createErrorAction: (state: TReportsCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createResetAction: () => initialState
  }
});

export const { createAction, createSuccessAction, createErrorAction, createResetAction } = reportsCreateSlice.actions;
export default reportsCreateSlice.reducer;
