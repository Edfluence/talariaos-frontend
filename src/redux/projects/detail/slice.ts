import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { PROJECTS } from '../types';

const initialState: TProjectsDetailState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const projectsDetailSlice = createSlice({
  name: PROJECTS,
  initialState,
  reducers: {
    detailProjectAction: (state: TProjectsDetailState, _action: PayloadAction<string>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    detailProjectSuccessAction: (state: TProjectsDetailState, action: PayloadAction<TProjectDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    detailProjectErrorAction: (state: TProjectsDetailState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { detailProjectAction, detailProjectSuccessAction, detailProjectErrorAction } =
  projectsDetailSlice.actions;

export default projectsDetailSlice.reducer;
