import { takeEvery } from 'redux-saga/effects';

import { loginSaga, profileFetchSaga } from './login/sagas';
import { magicLinkConsumeSaga, magicLinkRequestSaga } from './magicLink/sagas';
import { FETCH_PROFILE, LOGIN, MAGIC_LINK_CONSUME, MAGIC_LINK_REQUEST } from './types';

export function* watchLogin() {
  yield takeEvery(LOGIN, loginSaga);
}

export function* watchFetchProfile() {
  yield takeEvery(FETCH_PROFILE, profileFetchSaga);
}

export function* watchMagicLinkRequest() {
  yield takeEvery(MAGIC_LINK_REQUEST, magicLinkRequestSaga);
}

export function* watchMagicLinkConsume() {
  yield takeEvery(MAGIC_LINK_CONSUME, magicLinkConsumeSaga);
}
