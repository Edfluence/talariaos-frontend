import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import clientsService from '@/services/clients';
import { extractError } from '@/utils/extractError';

import { detailClientErrorAction, detailClientSuccessAction } from './slice';

export function* detailClientSaga(action: PayloadAction<string>) {
  try {
    const response: TClientDetail = yield call(clientsService.getClient, action.payload);
    yield put(detailClientSuccessAction(response));
  } catch (error: unknown) {
    yield put(detailClientErrorAction(extractError(error)));
  }
}
