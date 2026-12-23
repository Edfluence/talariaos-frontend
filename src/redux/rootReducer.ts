import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import authReducer from './auth/slice';

const version = 1;

const persistConfig = {
  key: 'root',
  storage,
  version,
  blacklist: ['auth']
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['login'],
  version
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer)
});

export default persistReducer(persistConfig, rootReducer);
