import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import clientsService from '@/services/clients';
import { extractError } from '@/utils/extractError';

import { createClientErrorAction, createClientSuccessAction } from './slice';

export function* createClientSaga(action: PayloadAction<TCreateClientPayload>) {
  try {
    const response: TClientDetail = yield call(clientsService.createClient, action.payload);
    yield put(createClientSuccessAction(response));
  } catch (error: unknown) {
    yield put(createClientErrorAction(extractError(error)));
  }
}
