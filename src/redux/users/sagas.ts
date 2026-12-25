import { takeEvery } from 'redux-saga/effects';

import { createUserSaga } from './create/sagas';
import { detailUserSaga } from './detail/sagas';
import { listUsersSaga } from './list/sagas';
import { CREATE_USER, DETAIL_USER, LIST_USERS, UPDATE_USER } from './types';
import { updateUserSaga } from './update/sagas';

export function* watchListUsers() {
  yield takeEvery(LIST_USERS, listUsersSaga);
}

export function* watchCreateUser() {
  yield takeEvery(CREATE_USER, createUserSaga);
}

export function* watchDetailUser() {
  yield takeEvery(DETAIL_USER, detailUserSaga);
}

export function* watchUpdateUser() {
  yield takeEvery(UPDATE_USER, updateUserSaga);
}
