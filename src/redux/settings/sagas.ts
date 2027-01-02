import { takeEvery } from 'redux-saga/effects';

import { fetchOllamaModelsSaga, fetchOllamaSettingsSaga, updateOllamaSettingsSaga } from './ollama/sagas';
import { FETCH_OLLAMA_MODELS, FETCH_OLLAMA_SETTINGS, UPDATE_OLLAMA_SETTINGS } from './types';

export function* watchFetchOllamaSettings() {
  yield takeEvery(FETCH_OLLAMA_SETTINGS, fetchOllamaSettingsSaga);
}

export function* watchFetchOllamaModels() {
  yield takeEvery(FETCH_OLLAMA_MODELS, fetchOllamaModelsSaga);
}

export function* watchUpdateOllamaSettings() {
  yield takeEvery(UPDATE_OLLAMA_SETTINGS, updateOllamaSettingsSaga);
}
