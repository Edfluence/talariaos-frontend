import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { AUTH } from '../types';

const initialState: TAuthMagicLinkState = {
  requestLoading: false,
  requestError: null,
  requestSuccess: false,
  consumeLoading: false,
  consumeError: null,
  consumeSuccess: false
};

export const authMagicLinkSlice = createSlice({
  name: AUTH,
  initialState,
  reducers: {
    magicLinkRequestAction: (state: TAuthMagicLinkState, _action: PayloadAction<TMagicLinkRequestPayload>) => {
      return { ...state, requestLoading: true, requestError: null, requestSuccess: false };
    },
    magicLinkRequestSuccessAction: (state: TAuthMagicLinkState) => {
      return { ...state, requestLoading: false, requestSuccess: true, requestError: null };
    },
    magicLinkRequestErrorAction: (state: TAuthMagicLinkState, action: PayloadAction<string>) => {
      return { ...state, requestLoading: false, requestError: action.payload, requestSuccess: false };
    },
    magicLinkRequestResetAction: (state: TAuthMagicLinkState) => {
      return { ...state, requestLoading: false, requestError: null, requestSuccess: false };
    },
    magicLinkConsumeAction: (state: TAuthMagicLinkState, _action: PayloadAction<TMagicLinkConsumePayload>) => {
      return { ...state, consumeLoading: true, consumeError: null, consumeSuccess: false };
    },
    magicLinkConsumeSuccessAction: (state: TAuthMagicLinkState) => {
      return { ...state, consumeLoading: false, consumeSuccess: true, consumeError: null };
    },
    magicLinkConsumeErrorAction: (state: TAuthMagicLinkState, action: PayloadAction<string>) => {
      return { ...state, consumeLoading: false, consumeError: action.payload, consumeSuccess: false };
    }
  }
});

export const {
  magicLinkRequestAction,
  magicLinkRequestSuccessAction,
  magicLinkRequestErrorAction,
  magicLinkRequestResetAction,
  magicLinkConsumeAction,
  magicLinkConsumeSuccessAction,
  magicLinkConsumeErrorAction
} = authMagicLinkSlice.actions;

export default authMagicLinkSlice.reducer;
