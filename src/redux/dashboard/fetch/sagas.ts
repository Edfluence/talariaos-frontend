import { call, put } from 'redux-saga/effects';

import dashboardService from '@/services/dashboard';
import { extractError } from '@/utils/extractError';

import { fetchDashboardErrorAction, fetchDashboardSuccessAction } from './slice';

export function* fetchDashboardSaga() {
  try {
    const response: TDashboard = yield call(dashboardService.getDashboard);
    yield put(fetchDashboardSuccessAction(response));
  } catch (error: unknown) {
    yield put(fetchDashboardErrorAction(extractError(error)));
  }
}
