import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { triageErrorAction, triageListErrorAction, triageListSuccessAction, triageSuccessAction } from './slice';

export function* triageListSaga() {
  try {
    const response: TPaginatedReports = yield call(reportsService.listReports, {
      page: 1,
      pageSize: 100,
      triageStatus: 'PENDING_CLIENT'
    });
    yield put(triageListSuccessAction(response.items));
  } catch (error: unknown) {
    yield put(triageListErrorAction(extractError(error)));
  }
}

export function* triageActionSaga(action: PayloadAction<TTriageActionPayload>) {
  try {
    const { reportId, action: actionType, reason } = action.payload;
    yield call(reportsService.triageReport, reportId, {
      action: actionType,
      ...(reason ? { reason } : {})
    });
    yield put(triageSuccessAction({ reportId, action: actionType }));
  } catch (error: unknown) {
    yield put(triageErrorAction(extractError(error)));
  }
}
