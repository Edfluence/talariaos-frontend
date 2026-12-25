import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { PROJECTS } from '../types';

const initialState: TProjectsListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  page: 1,
  pageSize: 20,
  filters: {}
};

export const projectsListSlice = createSlice({
  name: PROJECTS,
  initialState,
  reducers: {
    listProjectsAction: (state: TProjectsListState, action: PayloadAction<TProjectsListPayload>) => {
      return {
        ...state,
        isLoading: true,
        error: null,
        success: false,
        page: action.payload.page,
        pageSize: action.payload.pageSize,
        filters: action.payload.filters
      };
    },
    listProjectsSuccessAction: (state: TProjectsListState, action: PayloadAction<TPaginatedProjects>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listProjectsErrorAction: (state: TProjectsListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { listProjectsAction, listProjectsSuccessAction, listProjectsErrorAction } = projectsListSlice.actions;

export default projectsListSlice.reducer;
