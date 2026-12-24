import { takeEvery } from 'redux-saga/effects';

import { loginSaga, profileFetchSaga } from './login/sagas';
import { FETCH_PROFILE, LOGIN } from './types';

export function* watchLogin() {
  yield takeEvery(LOGIN, loginSaga);
}

export function* watchFetchProfile() {
  yield takeEvery(FETCH_PROFILE, profileFetchSaga);
}
