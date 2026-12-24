import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import authReducer from './auth/slice';
import clientsReducer from './clients/slice';
import reportsReducer from './reports/slice';

const version = 1;

const persistConfig = {
  key: 'root',
  storage,
  version,
  blacklist: ['auth', 'reports', 'clients']
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['login'],
  version
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  clients: clientsReducer,
  reports: reportsReducer
});

export default persistReducer(persistConfig, rootReducer);
