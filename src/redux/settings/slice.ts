import { combineReducers } from '@reduxjs/toolkit';

import ollamaReducer, {
  fetchOllamaSettingsAction,
  fetchOllamaSettingsSuccessAction,
  fetchOllamaSettingsErrorAction,
  fetchOllamaModelsAction,
  fetchOllamaModelsSuccessAction,
  fetchOllamaModelsErrorAction,
  updateOllamaSettingsAction,
  updateOllamaSettingsSuccessAction,
  updateOllamaSettingsErrorAction,
  updateOllamaSettingsResetAction
} from './ollama/slice';

export const settingsReducer = combineReducers({
  ollama: ollamaReducer
});

export {
  fetchOllamaSettingsAction,
  fetchOllamaSettingsSuccessAction,
  fetchOllamaSettingsErrorAction,
  fetchOllamaModelsAction,
  fetchOllamaModelsSuccessAction,
  fetchOllamaModelsErrorAction,
  updateOllamaSettingsAction,
  updateOllamaSettingsSuccessAction,
  updateOllamaSettingsErrorAction,
  updateOllamaSettingsResetAction
};

export default settingsReducer;
