import { takeEvery } from 'redux-saga/effects';

import { fetchBrandingSaga } from './fetch/sagas';
import { FETCH_BRANDING } from './types';

export function* watchFetchBranding() {
  yield takeEvery(FETCH_BRANDING, fetchBrandingSaga);
}
