import type { PayloadAction } from '@reduxjs/toolkit';
import { AxiosError } from 'axios';
import { call, put } from 'redux-saga/effects';

import authService from '@/services/auth';

import { loginErrorAction, loginSuccessAction } from './slice';

export function* loginSaga(action: PayloadAction<TLoginPayload>) {
  try {
    const response: TLoginResponse = yield call(authService.login, action.payload.email, action.payload.password);
    yield put(loginSuccessAction(response));
  } catch (error: unknown) {
    if (error instanceof AxiosError) {
      yield put(loginErrorAction(error.response?.data.message as string));
    } else {
      yield put(loginErrorAction('An unknown error occurred'));
    }
  }
}
