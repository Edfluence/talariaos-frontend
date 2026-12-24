import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { detailErrorAction, detailSuccessAction, reprocessErrorAction, reprocessSuccessAction } from './slice';

export function* detailReportSaga(action: PayloadAction<string>) {
  try {
    const response: TReportDetail = yield call(reportsService.getReport, action.payload);
    yield put(detailSuccessAction(response));
  } catch (error: unknown) {
    yield put(detailErrorAction(extractError(error)));
  }
}

export function* reprocessReportSaga(action: PayloadAction<string>) {
  try {
    const response: TReportDetail = yield call(reportsService.reprocessReport, action.payload);
    yield put(reprocessSuccessAction(response));
  } catch (error: unknown) {
    yield put(reprocessErrorAction(extractError(error)));
  }
}
