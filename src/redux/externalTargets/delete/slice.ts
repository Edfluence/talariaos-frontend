import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { EXTERNAL_TARGETS } from '../types';

const initialState: TExternalTargetsDeleteState = {
  isDeleting: false,
  error: null,
  success: false
};

export const targetsDeleteSlice = createSlice({
  name: EXTERNAL_TARGETS,
  initialState,
  reducers: {
    deleteTargetAction: (_state: TExternalTargetsDeleteState, _action: PayloadAction<TDeleteExternalTargetAction>) => {
      return { isDeleting: true, error: null, success: false };
    },
    deleteTargetSuccessAction: (_state: TExternalTargetsDeleteState) => {
      return { isDeleting: false, success: true, error: null };
    },
    deleteTargetErrorAction: (_state: TExternalTargetsDeleteState, action: PayloadAction<string>) => {
      return { isDeleting: false, error: action.payload, success: false };
    },
    deleteTargetResetAction: () => initialState
  }
});

export const { deleteTargetAction, deleteTargetSuccessAction, deleteTargetErrorAction, deleteTargetResetAction } =
  targetsDeleteSlice.actions;

export default targetsDeleteSlice.reducer;
