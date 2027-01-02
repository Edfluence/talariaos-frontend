/* eslint-disable @typescript-eslint/naming-convention */
export const SETTINGS = 'settings';
export type SETTINGS = typeof SETTINGS;

export const FETCH_OLLAMA_SETTINGS = `${SETTINGS}/fetchOllamaSettingsAction`;
export type FETCH_OLLAMA_SETTINGS = typeof FETCH_OLLAMA_SETTINGS;

export const FETCH_OLLAMA_MODELS = `${SETTINGS}/fetchOllamaModelsAction`;
export type FETCH_OLLAMA_MODELS = typeof FETCH_OLLAMA_MODELS;

export const UPDATE_OLLAMA_SETTINGS = `${SETTINGS}/updateOllamaSettingsAction`;
export type UPDATE_OLLAMA_SETTINGS = typeof UPDATE_OLLAMA_SETTINGS;
