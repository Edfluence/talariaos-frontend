import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { EXTERNAL_TARGETS } from '../types';

const initialState: TExternalTargetsCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdId: null
};

export const targetsCreateSlice = createSlice({
  name: EXTERNAL_TARGETS,
  initialState,
  reducers: {
    createTargetAction: (_state: TExternalTargetsCreateState, _action: PayloadAction<TCreateExternalTargetAction>) => {
      return { ...initialState, isLoading: true };
    },
    createTargetSuccessAction: (state: TExternalTargetsCreateState, action: PayloadAction<TExternalTarget>) => {
      return {
        ...state,
        data: action.payload,
        createdId: action.payload.id,
        isLoading: false,
        success: true,
        error: null
      };
    },
    createTargetErrorAction: (state: TExternalTargetsCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createTargetResetAction: () => initialState
  }
});

export const { createTargetAction, createTargetSuccessAction, createTargetErrorAction, createTargetResetAction } =
  targetsCreateSlice.actions;

export default targetsCreateSlice.reducer;
