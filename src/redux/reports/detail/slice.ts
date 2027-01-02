import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsDetailState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  isReprocessing: false,
  reprocessError: null,
  streamUpdateCount: 0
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
    },
    detailStreamUpdateAction: (state: TReportsDetailState, action: PayloadAction<TReportDetail>) => {
      return {
        ...state,
        data: action.payload,
        streamUpdateCount: state.streamUpdateCount + 1
      };
    },
    reprocessAction: (state: TReportsDetailState, _: PayloadAction<string>) => {
      return { ...state, isReprocessing: true, reprocessError: null };
    },
    reprocessSuccessAction: (state: TReportsDetailState, action: PayloadAction<TReportDetail>) => {
      return {
        ...state,
        data: action.payload,
        isReprocessing: false,
        reprocessError: null
      };
    },
    reprocessErrorAction: (state: TReportsDetailState, action: PayloadAction<string>) => {
      return { ...state, isReprocessing: false, reprocessError: action.payload };
    }
  }
});

export const {
  detailAction,
  detailSuccessAction,
  detailErrorAction,
  detailStreamUpdateAction,
  reprocessAction,
  reprocessSuccessAction,
  reprocessErrorAction
} = reportsDetailSlice.actions;

export default reportsDetailSlice.reducer;
