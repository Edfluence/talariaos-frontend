import { combineReducers } from '@reduxjs/toolkit';

import adminFetchReducer, {
  fetchAdminDashboardAction,
  fetchAdminDashboardErrorAction,
  fetchAdminDashboardSuccessAction
} from './adminFetch/slice';
import fetchReducer, {
  fetchDashboardAction,
  fetchDashboardErrorAction,
  fetchDashboardSuccessAction
} from './fetch/slice';

export const dashboardReducer = combineReducers({
  fetch: fetchReducer,
  adminFetch: adminFetchReducer
});

export {
  fetchDashboardAction,
  fetchDashboardSuccessAction,
  fetchDashboardErrorAction,
  fetchAdminDashboardAction,
  fetchAdminDashboardSuccessAction,
  fetchAdminDashboardErrorAction
};

export default dashboardReducer;
