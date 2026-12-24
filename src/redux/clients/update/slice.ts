import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { CLIENTS } from '../types';

const initialState: TClientsUpdateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const clientsUpdateSlice = createSlice({
  name: CLIENTS,
  initialState,
  reducers: {
    updateClientAction: (state: TClientsUpdateState, _action: PayloadAction<TUpdateClientAction>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    updateClientSuccessAction: (state: TClientsUpdateState, action: PayloadAction<TClientDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    updateClientErrorAction: (state: TClientsUpdateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    updateClientResetAction: () => initialState
  }
});

export const { updateClientAction, updateClientSuccessAction, updateClientErrorAction, updateClientResetAction } =
  clientsUpdateSlice.actions;

export default clientsUpdateSlice.reducer;
