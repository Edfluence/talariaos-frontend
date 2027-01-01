import { combineReducers } from '@reduxjs/toolkit';
import { persistReducer } from 'redux-persist';
import storage from 'redux-persist/es/storage';

import attachmentsReducer from './attachments/slice';
import authReducer from './auth/slice';
import clientsReducer from './clients/slice';
import dashboardReducer from './dashboard/slice';
import externalTargetsReducer from './externalTargets/slice';
import projectsReducer from './projects/slice';
import reportsReducer from './reports/slice';
import usersReducer from './users/slice';

const version = 1;

const persistConfig = {
  key: 'root',
  storage,
  version,
  blacklist: ['auth', 'reports', 'clients', 'projects', 'users', 'externalTargets', 'dashboard', 'attachments']
};

const authPersistConfig = {
  key: 'auth',
  storage,
  whitelist: ['login'],
  version
};

const rootReducer = combineReducers({
  auth: persistReducer(authPersistConfig, authReducer),
  attachments: attachmentsReducer,
  clients: clientsReducer,
  dashboard: dashboardReducer,
  externalTargets: externalTargetsReducer,
  projects: projectsReducer,
  reports: reportsReducer,
  users: usersReducer
});

export default persistReducer(persistConfig, rootReducer);
