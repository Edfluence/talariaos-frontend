import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { EXTERNAL_TARGETS } from '../types';

const initialState: TExternalTargetsListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  clientId: null,
  page: 1,
  pageSize: 100,
  filters: {}
};

export const targetsListSlice = createSlice({
  name: EXTERNAL_TARGETS,
  initialState,
  reducers: {
    listTargetsAction: (state: TExternalTargetsListState, action: PayloadAction<TExternalTargetsListPayload>) => {
      return {
        ...state,
        isLoading: true,
        error: null,
        success: false,
        clientId: action.payload.clientId,
        page: action.payload.page,
        pageSize: action.payload.pageSize,
        filters: action.payload.filters
      };
    },
    listTargetsSuccessAction: (state: TExternalTargetsListState, action: PayloadAction<TPaginatedExternalTargets>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listTargetsErrorAction: (state: TExternalTargetsListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    listTargetsClearAction: (state: TExternalTargetsListState) => {
      return { ...initialState, clientId: state.clientId };
    }
  }
});

export const { listTargetsAction, listTargetsSuccessAction, listTargetsErrorAction, listTargetsClearAction } =
  targetsListSlice.actions;

export default targetsListSlice.reducer;
