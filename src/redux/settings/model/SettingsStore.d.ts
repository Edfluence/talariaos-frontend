type TOllamaSettingsState = {
  current: TBaseReduxState<TOllamaSettings>;
  available: TBaseReduxState<TOllamaAvailableModels>;
  update: TBaseReduxState<TOllamaSettings>;
};

type TSettingsReduxState = {
  ollama: TOllamaSettingsState;
};
