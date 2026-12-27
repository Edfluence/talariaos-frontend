import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { REPORTS } from '../types';

const initialState: TReportsTriageState = {
  listData: null,
  listLoading: false,
  listError: null,

  actionLoading: false,
  actionError: null,
  actionSuccess: false,
  lastAction: null
};

export const reportsTriageSlice = createSlice({
  name: REPORTS,
  initialState,
  reducers: {
    triageListAction: (state: TReportsTriageState) => {
      return { ...state, listLoading: true, listError: null };
    },
    triageListSuccessAction: (state: TReportsTriageState, action: PayloadAction<TReportDetail[]>) => {
      return { ...state, listData: action.payload, listLoading: false, listError: null };
    },
    triageListErrorAction: (state: TReportsTriageState, action: PayloadAction<string>) => {
      return { ...state, listLoading: false, listError: action.payload };
    },

    triageAction: (state: TReportsTriageState, _actionPayload: PayloadAction<TTriageActionPayload>) => {
      return {
        ...state,
        actionLoading: true,
        actionError: null,
        actionSuccess: false,
        lastAction: null
      };
    },
    triageSuccessAction: (state: TReportsTriageState, action: PayloadAction<TTriageSuccessPayload>) => {
      return {
        ...state,
        actionLoading: false,
        actionSuccess: true,
        actionError: null,
        lastAction: action.payload.action,
        listData: state.listData ? state.listData.filter((r) => r.id !== action.payload.reportId) : null
      };
    },
    triageErrorAction: (state: TReportsTriageState, action: PayloadAction<string>) => {
      return { ...state, actionLoading: false, actionError: action.payload, actionSuccess: false };
    },
    triageResetAction: (state: TReportsTriageState) => {
      return { ...state, actionLoading: false, actionError: null, actionSuccess: false, lastAction: null };
    }
  }
});

export const {
  triageListAction,
  triageListSuccessAction,
  triageListErrorAction,
  triageAction,
  triageSuccessAction,
  triageErrorAction,
  triageResetAction
} = reportsTriageSlice.actions;

export default reportsTriageSlice.reducer;
