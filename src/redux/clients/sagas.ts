import { takeEvery } from 'redux-saga/effects';

import { createClientSaga } from './create/sagas';
import { detailClientSaga } from './detail/sagas';
import { listClientsSaga } from './list/sagas';
import { CREATE_CLIENT, DETAIL_CLIENT, LIST_CLIENTS, UPDATE_CLIENT } from './types';
import { updateClientSaga } from './update/sagas';

export function* watchListClients() {
  yield takeEvery(LIST_CLIENTS, listClientsSaga);
}

export function* watchCreateClient() {
  yield takeEvery(CREATE_CLIENT, createClientSaga);
}

export function* watchDetailClient() {
  yield takeEvery(DETAIL_CLIENT, detailClientSaga);
}

export function* watchUpdateClient() {
  yield takeEvery(UPDATE_CLIENT, updateClientSaga);
}
