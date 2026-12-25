import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { EXTERNAL_TARGETS } from '../types';

const initialState: TExternalTargetsUpdateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const targetsUpdateSlice = createSlice({
  name: EXTERNAL_TARGETS,
  initialState,
  reducers: {
    updateTargetAction: (state: TExternalTargetsUpdateState, _action: PayloadAction<TUpdateExternalTargetAction>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    updateTargetSuccessAction: (state: TExternalTargetsUpdateState, action: PayloadAction<TExternalTarget>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    updateTargetErrorAction: (state: TExternalTargetsUpdateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    updateTargetResetAction: () => initialState
  }
});

export const { updateTargetAction, updateTargetSuccessAction, updateTargetErrorAction, updateTargetResetAction } =
  targetsUpdateSlice.actions;

export default targetsUpdateSlice.reducer;
