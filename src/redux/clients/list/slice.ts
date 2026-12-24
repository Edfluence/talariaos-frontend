import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { CLIENTS } from '../types';

const initialState: TClientsListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  page: 1,
  pageSize: 100
};

export const clientsListSlice = createSlice({
  name: CLIENTS,
  initialState,
  reducers: {
    listAction: (state: TClientsListState, action: PayloadAction<TClientsListPayload>) => {
      return {
        ...state,
        isLoading: true,
        error: null,
        success: false,
        page: action.payload.page,
        pageSize: action.payload.pageSize
      };
    },
    listSuccessAction: (state: TClientsListState, action: PayloadAction<TPaginatedClients>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listErrorAction: (state: TClientsListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { listAction, listSuccessAction, listErrorAction } = clientsListSlice.actions;
export default clientsListSlice.reducer;
