import { call, put } from 'redux-saga/effects';

import dashboardService from '@/services/dashboard';
import { extractError } from '@/utils/extractError';

import { fetchAdminDashboardErrorAction, fetchAdminDashboardSuccessAction } from './slice';

export function* fetchAdminDashboardSaga() {
  try {
    const response: TAdminDashboard = yield call(dashboardService.getAdminDashboard);
    yield put(fetchAdminDashboardSuccessAction(response));
  } catch (error: unknown) {
    yield put(fetchAdminDashboardErrorAction(extractError(error)));
  }
}
