import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { USERS } from '../types';

const initialState: TUsersUpdateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false
};

export const usersUpdateSlice = createSlice({
  name: USERS,
  initialState,
  reducers: {
    updateUserAction: (state: TUsersUpdateState, _action: PayloadAction<TUpdateUserAction>) => {
      return { ...state, isLoading: true, error: null, success: false };
    },
    updateUserSuccessAction: (state: TUsersUpdateState, action: PayloadAction<TUserDetail>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    updateUserErrorAction: (state: TUsersUpdateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    updateUserResetAction: () => initialState
  }
});

export const { updateUserAction, updateUserSuccessAction, updateUserErrorAction, updateUserResetAction } =
  usersUpdateSlice.actions;
export default usersUpdateSlice.reducer;
