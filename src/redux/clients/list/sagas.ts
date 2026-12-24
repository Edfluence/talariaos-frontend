import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import clientsService from '@/services/clients';
import { extractError } from '@/utils/extractError';

import { listErrorAction, listSuccessAction } from './slice';

export function* listClientsSaga(action: PayloadAction<TClientsListPayload>) {
  try {
    const response: TPaginatedClients = yield call(clientsService.listClients, {
      page: action.payload.page,
      pageSize: action.payload.pageSize,
      search: action.payload.search || undefined
    });
    yield put(listSuccessAction(response));
  } catch (error: unknown) {
    yield put(listErrorAction(extractError(error)));
  }
}
