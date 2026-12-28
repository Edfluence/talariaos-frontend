import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { DASHBOARD } from '../types';

const initialState: TDashboardFetchState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const dashboardFetchSlice = createSlice({
  name: DASHBOARD,
  initialState,
  reducers: {
    fetchDashboardAction: (state: TDashboardFetchState) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    fetchDashboardSuccessAction: (state: TDashboardFetchState, action: PayloadAction<TDashboard>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    fetchDashboardErrorAction: (state: TDashboardFetchState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { fetchDashboardAction, fetchDashboardSuccessAction, fetchDashboardErrorAction } =
  dashboardFetchSlice.actions;

export default dashboardFetchSlice.reducer;
