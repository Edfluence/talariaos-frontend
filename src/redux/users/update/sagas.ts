import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import usersService from '@/services/users';
import { extractError } from '@/utils/extractError';

import { updateUserErrorAction, updateUserSuccessAction } from './slice';

export function* updateUserSaga(action: PayloadAction<TUpdateUserAction>) {
  try {
    const response: TUserDetail = yield call(usersService.updateUser, action.payload.id, action.payload.payload);
    yield put(updateUserSuccessAction(response));
  } catch (error: unknown) {
    yield put(updateUserErrorAction(extractError(error)));
  }
}
