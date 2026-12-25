import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import authReducer from './auth/slice';
import clientsReducer from './clients/slice';
import projectsReducer from './projects/slice';
import reportsReducer from './reports/slice';
import usersReducer from './users/slice';

const version = 1;

const persistConfig = {
  key: 'root',
  storage,
  version,
  blacklist: ['auth', 'reports', 'clients', 'projects', 'users']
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
  reports: reportsReducer,
  projects: projectsReducer,
  users: usersReducer
});

export default persistReducer(persistConfig, rootReducer);
