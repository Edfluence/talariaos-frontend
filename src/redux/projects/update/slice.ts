import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { PROJECTS } from '../types';

const initialState: TProjectsUpdateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const projectsUpdateSlice = createSlice({
  name: PROJECTS,
  initialState,
  reducers: {
    updateProjectAction: (state: TProjectsUpdateState, _: PayloadAction<TUpdateProjectAction>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    updateProjectSuccessAction: (state: TProjectsUpdateState, action: PayloadAction<TProjectDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    updateProjectErrorAction: (state: TProjectsUpdateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    updateProjectResetAction: () => initialState
  }
});

export const { updateProjectAction, updateProjectSuccessAction, updateProjectErrorAction, updateProjectResetAction } =
  projectsUpdateSlice.actions;

export default projectsUpdateSlice.reducer;
