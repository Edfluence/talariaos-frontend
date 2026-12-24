import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import authService from '@/services/auth';
import { extractError } from '@/utils/extractError';

import {
  fetchProfileAction,
  loginErrorAction,
  loginSuccessAction,
  profileErrorAction,
  profileSuccessAction
} from './slice';

export function* loginSaga(action: PayloadAction<TLoginPayload>) {
  try {
    const response: TLoginResponse = yield call(authService.login, action.payload.email, action.payload.password);
    yield put(loginSuccessAction(response));

    if (response.user.level !== 'AGENCY') {
      yield put(fetchProfileAction());
    }
  } catch (error: unknown) {
    yield put(loginErrorAction(extractError(error)));
  }
}

export function* profileFetchSaga() {
  try {
    const profile: TProfileResponse = yield call(authService.getMe);
    yield put(profileSuccessAction(profile));
  } catch (error: unknown) {
    yield put(profileErrorAction(extractError(error)));
  }
}
