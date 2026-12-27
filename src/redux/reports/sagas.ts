import { takeEvery } from 'redux-saga/effects';

import { createReportSaga } from './create/sagas';
import { detailReportSaga, reprocessReportSaga } from './detail/sagas';
import { listReportsSaga } from './list/sagas';
import { triageActionSaga, triageListSaga } from './triage/sagas';
import { CREATE_REPORT, DETAIL_REPORT, LIST_REPORTS, LIST_TRIAGE, REPROCESS_REPORT, TRIAGE_REPORT } from './types';

export function* watchListReports() {
  yield takeEvery(LIST_REPORTS, listReportsSaga);
}

export function* watchCreateReport() {
  yield takeEvery(CREATE_REPORT, createReportSaga);
}

export function* watchDetailReport() {
  yield takeEvery(DETAIL_REPORT, detailReportSaga);
}

export function* watchReprocessReport() {
  yield takeEvery(REPROCESS_REPORT, reprocessReportSaga);
}

export function* watchTriageList() {
  yield takeEvery(LIST_TRIAGE, triageListSaga);
}

export function* watchTriageAction() {
  yield takeEvery(TRIAGE_REPORT, triageActionSaga);
}
