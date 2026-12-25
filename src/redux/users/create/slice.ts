import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { USERS } from '../types';

const initialState: TUsersCreateState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  createdUserId: null
};

export const usersCreateSlice = createSlice({
  name: USERS,
  initialState,
  reducers: {
    createUserAction: (_state: TUsersCreateState, _action: PayloadAction<TCreateUserPayload>) => {
      return { ...initialState, isLoading: true };
    },
    createUserSuccessAction: (state: TUsersCreateState, action: PayloadAction<TUserDetail>) => {
      return {
        ...state,
        data: action.payload,
        createdUserId: action.payload.id,
        isLoading: false,
        success: true,
        error: null
      };
    },
    createUserErrorAction: (state: TUsersCreateState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    createUserResetAction: () => initialState
  }
});

export const { createUserAction, createUserSuccessAction, createUserErrorAction, createUserResetAction } =
  usersCreateSlice.actions;
export default usersCreateSlice.reducer;
