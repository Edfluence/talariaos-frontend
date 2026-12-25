import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import usersService from '@/services/users';
import { extractError } from '@/utils/extractError';

import { detailUserErrorAction, detailUserSuccessAction } from './slice';

export function* detailUserSaga(action: PayloadAction<string>) {
  try {
    const response: TUserDetail = yield call(usersService.getUser, action.payload);
    yield put(detailUserSuccessAction(response));
  } catch (error: unknown) {
    yield put(detailUserErrorAction(extractError(error)));
  }
}
