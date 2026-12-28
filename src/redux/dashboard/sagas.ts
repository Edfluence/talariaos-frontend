import { takeEvery } from 'redux-saga/effects';

import { fetchDashboardSaga } from './fetch/sagas';
import { FETCH_DASHBOARD } from './types';

export function* watchFetchDashboard() {
  yield takeEvery(FETCH_DASHBOARD, fetchDashboardSaga);
}
