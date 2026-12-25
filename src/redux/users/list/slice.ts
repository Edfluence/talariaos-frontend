import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { USERS } from '../types';

const initialState: TUsersListState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  page: 1,
  pageSize: 20,
  filters: {}
};

export const usersListSlice = createSlice({
  name: USERS,
  initialState,
  reducers: {
    listUsersAction: (state: TUsersListState, action: PayloadAction<TUsersListPayload>) => {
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
    listUsersSuccessAction: (state: TUsersListState, action: PayloadAction<TPaginatedUsers>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    listUsersErrorAction: (state: TUsersListState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { listUsersAction, listUsersSuccessAction, listUsersErrorAction } = usersListSlice.actions;
export default usersListSlice.reducer;
