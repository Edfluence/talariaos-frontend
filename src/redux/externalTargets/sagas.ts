import { takeEvery } from 'redux-saga/effects';

import { createTargetSaga } from './create/sagas';
import { deleteTargetSaga } from './delete/sagas';
import { listTargetsSaga } from './list/sagas';
import { CREATE_TARGET, DELETE_TARGET, LIST_TARGETS, UPDATE_TARGET } from './types';
import { updateTargetSaga } from './update/sagas';

export function* watchListTargets() {
  yield takeEvery(LIST_TARGETS, listTargetsSaga);
}

export function* watchCreateTarget() {
  yield takeEvery(CREATE_TARGET, createTargetSaga);
}

export function* watchUpdateTarget() {
  yield takeEvery(UPDATE_TARGET, updateTargetSaga);
}

export function* watchDeleteTarget() {
  yield takeEvery(DELETE_TARGET, deleteTargetSaga);
}
