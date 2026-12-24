import { takeEvery } from 'redux-saga/effects';

import { listClientsSaga } from './list/sagas';
import { LIST_CLIENTS } from './types';

export function* watchListClients() {
  yield takeEvery(LIST_CLIENTS, listClientsSaga);
}
