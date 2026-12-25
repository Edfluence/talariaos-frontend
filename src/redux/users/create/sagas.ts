import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import usersService from '@/services/users';
import { extractError } from '@/utils/extractError';

import { createUserErrorAction, createUserSuccessAction } from './slice';

export function* createUserSaga(action: PayloadAction<TCreateUserPayload>) {
  try {
    const response: TUserDetail = yield call(usersService.createUser, action.payload);
    yield put(createUserSuccessAction(response));
  } catch (error: unknown) {
    yield put(createUserErrorAction(extractError(error)));
  }
}
