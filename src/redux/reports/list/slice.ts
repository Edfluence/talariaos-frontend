import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  page: 1,
  pageSize: 20,
  filters: {}
};

export const reportsListSlice = createSlice({
  name: REPORTS,
  initialState,
  reducers: {
    listAction: (state: TReportsListState, action: PayloadAction<TReportsListPayload>) => {
      return {
        ...state,
        isLoading: true,
        error: null,
        success: false,
        page: action.payload.page,
        pageSize: action.payload.pageSize,
        filters: action.payload.filters
      };
    },
    listSuccessAction: (state: TReportsListState, action: PayloadAction<TPaginatedReports>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listErrorAction: (state: TReportsListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { listAction, listSuccessAction, listErrorAction } = reportsListSlice.actions;
export default reportsListSlice.reducer;
