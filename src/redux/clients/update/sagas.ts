import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import clientsService from '@/services/clients';
import { extractError } from '@/utils/extractError';

import { updateClientErrorAction, updateClientSuccessAction } from './slice';

export function* updateClientSaga(action: PayloadAction<TUpdateClientAction>) {
  try {
    const response: TClientDetail = yield call(clientsService.updateClient, action.payload.id, action.payload.payload);
    yield put(updateClientSuccessAction(response));
  } catch (error: unknown) {
    yield put(updateClientErrorAction(extractError(error)));
  }
}
