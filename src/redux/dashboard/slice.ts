import { combineReducers } from '@reduxjs/toolkit';

import fetchReducer, {
  fetchDashboardAction,
  fetchDashboardErrorAction,
  fetchDashboardSuccessAction
} from './fetch/slice';

export const dashboardReducer = combineReducers({
  fetch: fetchReducer
});

export { fetchDashboardAction, fetchDashboardSuccessAction, fetchDashboardErrorAction };

export default dashboardReducer;
