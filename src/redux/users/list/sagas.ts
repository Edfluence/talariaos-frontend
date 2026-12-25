import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import usersService from '@/services/users';
import { extractError } from '@/utils/extractError';

import { listUsersErrorAction, listUsersSuccessAction } from './slice';

export function* listUsersSaga(action: PayloadAction<TUsersListPayload>) {
  try {
    const response: TPaginatedUsers = yield call(usersService.listUsers, {
      page: action.payload.page,
      pageSize: action.payload.pageSize,
      ...action.payload.filters
    });
    yield put(listUsersSuccessAction(response));
  } catch (error: unknown) {
    yield put(listUsersErrorAction(extractError(error)));
  }
}
