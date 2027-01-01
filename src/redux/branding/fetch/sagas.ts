import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import publicClientsService from '@/services/publicClients';
import { extractError } from '@/utils/extractError';

import { fetchBrandingErrorAction, fetchBrandingSuccessAction } from './slice';

export function* fetchBrandingSaga(action: PayloadAction<string>) {
  try {
    const response: TPublicClient = yield call(publicClientsService.getPublicClient, action.payload);
    yield put(fetchBrandingSuccessAction(response));
  } catch (error: unknown) {
    yield put(fetchBrandingErrorAction(extractError(error)));
  }
}
