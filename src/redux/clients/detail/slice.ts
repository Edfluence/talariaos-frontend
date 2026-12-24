import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { CLIENTS } from '../types';

const initialState: TClientsDetailState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const clientsDetailSlice = createSlice({
  name: CLIENTS,
  initialState,
  reducers: {
    detailClientAction: (state: TClientsDetailState, _action: PayloadAction<string>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    detailClientSuccessAction: (state: TClientsDetailState, action: PayloadAction<TClientDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    detailClientErrorAction: (state: TClientsDetailState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { detailClientAction, detailClientSuccessAction, detailClientErrorAction } = clientsDetailSlice.actions;

export default clientsDetailSlice.reducer;
