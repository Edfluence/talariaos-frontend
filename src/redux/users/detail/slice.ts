import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { USERS } from '../types';

const initialState: TUsersDetailState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const usersDetailSlice = createSlice({
  name: USERS,
  initialState,
  reducers: {
    detailUserAction: (state: TUsersDetailState, _action: PayloadAction<string>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    detailUserSuccessAction: (state: TUsersDetailState, action: PayloadAction<TUserDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    detailUserErrorAction: (state: TUsersDetailState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    }
  }
});

export const { detailUserAction, detailUserSuccessAction, detailUserErrorAction } = usersDetailSlice.actions;
export default usersDetailSlice.reducer;
