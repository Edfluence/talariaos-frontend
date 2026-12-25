import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { PROJECTS } from '../types';

const initialState: TProjectsCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdProjectId: null
};

export const projectsCreateSlice = createSlice({
  name: PROJECTS,
  initialState,
  reducers: {
    createProjectAction: (_state: TProjectsCreateState, _: PayloadAction<TCreateProjectPayload>) => {
      return { ...initialState, isLoading: true };
    },
    createProjectSuccessAction: (state: TProjectsCreateState, action: PayloadAction<TProjectDetail>) => {
      return {
        ...state,
        data: action.payload,
        createdProjectId: action.payload.id,
        isLoading: false,
        success: true,
        error: null
      };
    },
    createProjectErrorAction: (state: TProjectsCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createProjectResetAction: () => initialState
  }
});

export const { createProjectAction, createProjectSuccessAction, createProjectErrorAction, createProjectResetAction } =
  projectsCreateSlice.actions;

export default projectsCreateSlice.reducer;
