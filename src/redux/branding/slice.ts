import { combineReducers } from '@reduxjs/toolkit';

import fetchReducer, {
  fetchBrandingAction,
  fetchBrandingErrorAction,
  fetchBrandingSuccessAction,
  resetBrandingAction
} from './fetch/slice';

export const brandingReducer = combineReducers({
  fetch: fetchReducer
});

export { fetchBrandingAction, fetchBrandingSuccessAction, fetchBrandingErrorAction, resetBrandingAction };

export default brandingReducer;
