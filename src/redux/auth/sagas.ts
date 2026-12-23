import { takeEvery } from 'redux-saga/effects';

import { loginSaga } from './login/sagas';
import { LOGIN } from './types';

export function* watchLogin() {
  yield takeEvery(LOGIN, loginSaga);
}
