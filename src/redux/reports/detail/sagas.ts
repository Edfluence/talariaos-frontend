import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { detailErrorAction, detailSuccessAction } from './slice';

export function* detailReportSaga(action: PayloadAction<string>) {
  try {
    const response: TReportDetail = yield call(reportsService.getReport, action.payload);
    yield put(detailSuccessAction(response));
  } catch (error: unknown) {
    yield put(detailErrorAction(extractError(error)));
  }
}
