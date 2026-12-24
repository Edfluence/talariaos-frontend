import { all } from 'redux-saga/effects';

import { watchFetchProfile, watchLogin } from './auth/sagas';
import { watchCreateReport, watchDetailReport, watchListReports } from './reports/sagas';

const rootSagas = function* () {
  yield all([watchLogin(), watchFetchProfile(), watchListReports(), watchCreateReport(), watchDetailReport()]);
};
export default rootSagas;
