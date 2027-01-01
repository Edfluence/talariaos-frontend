import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import authService from '@/services/auth';
import { extractError } from '@/utils/extractError';

import { fetchProfileAction, loginSuccessAction } from '../login/slice';

import {
  magicLinkConsumeErrorAction,
  magicLinkConsumeSuccessAction,
  magicLinkRequestErrorAction,
  magicLinkRequestSuccessAction
} from './slice';

export function* magicLinkRequestSaga(action: PayloadAction<TMagicLinkRequestPayload>) {
  try {
    yield call(authService.requestMagicLink, action.payload.email);
    yield put(magicLinkRequestSuccessAction());
  } catch (error: unknown) {
    yield put(magicLinkRequestErrorAction(extractError(error)));
  }
}

export function* magicLinkConsumeSaga(action: PayloadAction<TMagicLinkConsumePayload>) {
  try {
    const response: TLoginResponse = yield call(authService.consumeMagicLink, action.payload.token);
    yield put(loginSuccessAction(response));
    yield put(magicLinkConsumeSuccessAction());

    if (response.user.level !== 'AGENCY') {
      yield put(fetchProfileAction());
    }
  } catch (error: unknown) {
    yield put(magicLinkConsumeErrorAction(extractError(error)));
  }
}
