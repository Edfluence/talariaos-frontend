import { all } from 'redux-saga/effects';

import { watchFetchProfile, watchLogin } from './auth/sagas';
import { watchCreateClient, watchDetailClient, watchListClients, watchUpdateClient } from './clients/sagas';
import { watchCreateReport, watchDetailReport, watchListReports, watchReprocessReport } from './reports/sagas';

const rootSagas = function* () {
  yield all([
    watchLogin(),
    watchFetchProfile(),
    watchListClients(),
    watchCreateClient(),
    watchDetailClient(),
    watchUpdateClient(),
    watchListReports(),
    watchCreateReport(),
    watchDetailReport(),
    watchReprocessReport()
  ]);
};

export default rootSagas;
