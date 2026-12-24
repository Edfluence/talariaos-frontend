import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { createErrorAction, createSuccessAction } from './slice';

export function* createReportSaga(action: PayloadAction<TCreateReportPayload>) {
  try {
    const response: TReportDetail = yield call(reportsService.createReport, action.payload);
    yield put(createSuccessAction(response));
  } catch (error: unknown) {
    yield put(createErrorAction(extractError(error)));
  }
}
