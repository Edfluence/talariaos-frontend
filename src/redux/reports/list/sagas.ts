import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { listErrorAction, listSuccessAction } from './slice';

export function* listReportsSaga(action: PayloadAction<TReportsListPayload>) {
  try {
    const response: TPaginatedReports = yield call(reportsService.listReports, {
      page: action.payload.page,
      pageSize: action.payload.pageSize,
      ...action.payload.filters
    });
    yield put(listSuccessAction(response));
  } catch (error: unknown) {
    yield put(listErrorAction(extractError(error)));
  }
}
