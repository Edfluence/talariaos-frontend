import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { CLIENTS } from '../types';

const initialState: TClientsCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdClientId: null
};

export const clientsCreateSlice = createSlice({
  name: CLIENTS,
  initialState,
  reducers: {
    createClientAction: (_state: TClientsCreateState, _action: PayloadAction<TCreateClientPayload>) => {
      return { ...initialState, isLoading: true };
    },
    createClientSuccessAction: (state: TClientsCreateState, action: PayloadAction<TClientDetail>) => {
      return {
        ...state,
        data: action.payload,
        createdClientId: action.payload.id,
        isLoading: false,
        success: true,
        error: null
      };
    },
    createClientErrorAction: (state: TClientsCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createClientResetAction: () => initialState
  }
});

export const { createClientAction, createClientSuccessAction, createClientErrorAction, createClientResetAction } =
  clientsCreateSlice.actions;

export default clientsCreateSlice.reducer;
