import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import settingsService from '@/services/settings';
import { extractError } from '@/utils/extractError';

import {
  fetchOllamaModelsErrorAction,
  fetchOllamaModelsSuccessAction,
  fetchOllamaSettingsErrorAction,
  fetchOllamaSettingsSuccessAction,
  updateOllamaSettingsErrorAction,
  updateOllamaSettingsSuccessAction
} from './slice';

export function* fetchOllamaSettingsSaga() {
  try {
    const response: TOllamaSettings = yield call(settingsService.getOllamaSettings);
    yield put(fetchOllamaSettingsSuccessAction(response));
  } catch (error: unknown) {
    yield put(fetchOllamaSettingsErrorAction(extractError(error)));
  }
}

export function* fetchOllamaModelsSaga() {
  try {
    const response: TOllamaAvailableModels = yield call(settingsService.getAvailableOllamaModels);
    yield put(fetchOllamaModelsSuccessAction(response));
  } catch (error: unknown) {
    yield put(fetchOllamaModelsErrorAction(extractError(error)));
  }
}

export function* updateOllamaSettingsSaga(action: PayloadAction<TUpdateOllamaSettings>) {
  try {
    const response: TOllamaSettings = yield call(settingsService.updateOllamaSettings, action.payload);
    yield put(updateOllamaSettingsSuccessAction(response));
  } catch (error: unknown) {
    yield put(updateOllamaSettingsErrorAction(extractError(error)));
  }
}
