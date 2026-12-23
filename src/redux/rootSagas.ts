import { all } from 'redux-saga/effects';

import { watchLogin } from './auth/sagas';

const rootSaga = function* () {
  yield all([watchLogin()]);
};

export default rootSaga;
