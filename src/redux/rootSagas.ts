import { all } from 'redux-saga/effects';

import { watchFetchProfile, watchLogin } from './auth/sagas';

const rootSagas = function* () {
  yield all([watchLogin(), watchFetchProfile()]);
};
export default rootSagas;
