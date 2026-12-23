import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { AUTH } from '../types';

const initialState: TAuthState = {
  isAuthenticated: false,
  accessToken: null,
  refreshToken: null,
  user: null,
  isLoading: false,
  error: null,
  success: false
};

export const authSlice = createSlice({
  name: AUTH,
  initialState,
  reducers: {
    loginAction: (state: TAuthState, _: PayloadAction<TLoginPayload>) => {
      return { ...state, ...initialState, isLoading: true };
    },
    loginSuccessAction: (state: TAuthState, action: PayloadAction<TLoginResponse>) => {
      return {
        ...state,
        ...initialState,
        accessToken: action.payload.accessToken,
        refreshToken: action.payload.refreshToken,
        user: action.payload.user,
        isAuthenticated: true
      };
    },
    loginErrorAction: (state: TAuthState, action: PayloadAction<string>) => {
      return { ...state, ...initialState, error: action.payload, isLoading: false };
    },
    logoutAction: (state: TAuthState) => {
      return { ...state, ...initialState };
    }
  }
});

export const { loginAction, loginSuccessAction, loginErrorAction, logoutAction } = authSlice.actions;
export default authSlice.reducer;
