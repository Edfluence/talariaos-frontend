import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { SETTINGS } from '../types';

const currentInitial: TBaseReduxState<TOllamaSettings> = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

const availableInitial: TBaseReduxState<TOllamaAvailableModels> = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

const updateInitial: TBaseReduxState<TOllamaSettings> = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

const initialState: TOllamaSettingsState = {
  current: currentInitial,
  available: availableInitial,
  update: updateInitial
};

export const ollamaSettingsSlice = createSlice({
  name: SETTINGS,
  initialState,
  reducers: {
    fetchOllamaSettingsAction: (state: TOllamaSettingsState) => {
      state.current = { ...currentInitial, isLoading: true };
    },
    fetchOllamaSettingsSuccessAction: (state: TOllamaSettingsState, action: PayloadAction<TOllamaSettings>) => {
      state.current = { data: action.payload, isLoading: false, error: null, success: true };
    },
    fetchOllamaSettingsErrorAction: (state: TOllamaSettingsState, action: PayloadAction<string>) => {
      state.current = { data: null, isLoading: false, error: action.payload, success: false };
    },
    fetchOllamaModelsAction: (state: TOllamaSettingsState) => {
      state.available = { ...availableInitial, isLoading: true };
    },
    fetchOllamaModelsSuccessAction: (state: TOllamaSettingsState, action: PayloadAction<TOllamaAvailableModels>) => {
      state.available = { data: action.payload, isLoading: false, error: null, success: true };
    },
    fetchOllamaModelsErrorAction: (state: TOllamaSettingsState, action: PayloadAction<string>) => {
      state.available = { data: null, isLoading: false, error: action.payload, success: false };
    },

    updateOllamaSettingsAction: (state: TOllamaSettingsState, _: PayloadAction<TUpdateOllamaSettings>) => {
      state.update = { ...updateInitial, isLoading: true };
    },
    updateOllamaSettingsSuccessAction: (state: TOllamaSettingsState, action: PayloadAction<TOllamaSettings>) => {
      state.update = { data: action.payload, isLoading: false, error: null, success: true };
      state.current = { data: action.payload, isLoading: false, error: null, success: true };
    },
    updateOllamaSettingsErrorAction: (state: TOllamaSettingsState, action: PayloadAction<string>) => {
      state.update = { data: null, isLoading: false, error: action.payload, success: false };
    },
    updateOllamaSettingsResetAction: (state: TOllamaSettingsState) => {
      state.update = updateInitial;
    }
  }
});

export const {
  fetchOllamaSettingsAction,
  fetchOllamaSettingsSuccessAction,
  fetchOllamaSettingsErrorAction,
  fetchOllamaModelsAction,
  fetchOllamaModelsSuccessAction,
  fetchOllamaModelsErrorAction,
  updateOllamaSettingsAction,
  updateOllamaSettingsSuccessAction,
  updateOllamaSettingsErrorAction,
  updateOllamaSettingsResetAction
} = ollamaSettingsSlice.actions;

export default ollamaSettingsSlice.reducer;
