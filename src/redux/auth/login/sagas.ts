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
      const message = error.response?.data?.message;
      const errorText = Array.isArray(message) ? message.join('. ') : ((message as string) ?? 'Error desconocido');
      yield put(loginErrorAction(errorText));
    } else {
      yield put(loginErrorAction('An unknown error occurred'));
    }
  }
}
