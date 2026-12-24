import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsDetailState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const reportsDetailSlice = createSlice({
  name: REPORTS,
  initialState,
  reducers: {
    detailAction: (state: TReportsDetailState, _action: PayloadAction<string>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    detailSuccessAction: (state: TReportsDetailState, action: PayloadAction<TReportDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    detailErrorAction: (state: TReportsDetailState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { detailAction, detailSuccessAction, detailErrorAction } = reportsDetailSlice.actions;
export default reportsDetailSlice.reducer;
