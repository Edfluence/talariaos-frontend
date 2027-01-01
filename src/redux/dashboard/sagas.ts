import { takeEvery } from 'redux-saga/effects';

import { fetchAdminDashboardSaga } from './adminFetch/sagas';
import { fetchDashboardSaga } from './fetch/sagas';
import { FETCH_ADMIN_DASHBOARD, FETCH_DASHBOARD } from './types';

export function* watchFetchDashboard() {
  yield takeEvery(FETCH_DASHBOARD, fetchDashboardSaga);
}

export function* watchFetchAdminDashboard() {
  yield takeEvery(FETCH_ADMIN_DASHBOARD, fetchAdminDashboardSaga);
}
