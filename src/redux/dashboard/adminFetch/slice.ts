import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { DASHBOARD } from '../types';

const initialState: TAdminDashboardFetchState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const dashboardAdminFetchSlice = createSlice({
  name: DASHBOARD,
  initialState,
  reducers: {
    fetchAdminDashboardAction: (state: TAdminDashboardFetchState) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    fetchAdminDashboardSuccessAction: (state: TAdminDashboardFetchState, action: PayloadAction<TAdminDashboard>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    fetchAdminDashboardErrorAction: (state: TAdminDashboardFetchState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { fetchAdminDashboardAction, fetchAdminDashboardSuccessAction, fetchAdminDashboardErrorAction } =
  dashboardAdminFetchSlice.actions;

export default dashboardAdminFetchSlice.reducer;
