import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { listErrorAction, listSuccessAction } from './slice';

export function* listReportsSaga(action: PayloadAction<TReportsListPayload>) {
  try {
    const { statuses, ...rest } = action.payload.filters;

    const query: TListReportsQuery = {
      page: action.payload.page,
      pageSize: action.payload.pageSize,
      ...rest,
      ...(statuses && statuses.length > 0 ? { statuses: statuses.join(',') } : {})
    };

    const response: TPaginatedReports = yield call(reportsService.listReports, query);
    yield put(listSuccessAction(response));
  } catch (error: unknown) {
    yield put(listErrorAction(extractError(error)));
  }
}
