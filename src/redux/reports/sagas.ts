import { takeEvery } from 'redux-saga/effects';

import { createReportSaga } from './create/sagas';
import { detailReportSaga } from './detail/sagas';
import { listReportsSaga } from './list/sagas';
import { CREATE_REPORT, DETAIL_REPORT, LIST_REPORTS } from './types';

export function* watchListReports() {
  yield takeEvery(LIST_REPORTS, listReportsSaga);
}

export function* watchCreateReport() {
  yield takeEvery(CREATE_REPORT, createReportSaga);
}

export function* watchDetailReport() {
  yield takeEvery(DETAIL_REPORT, detailReportSaga);
}
