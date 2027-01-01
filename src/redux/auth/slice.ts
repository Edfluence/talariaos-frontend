import { combineReducers } from '@reduxjs/toolkit';

import loginReducer, {
  loginAction,
  loginSuccessAction,
  refreshSuccessAction,
  fetchProfileAction,
  profileSuccessAction,
  profileErrorAction,
  loginErrorAction,
  logoutAction
} from './login/slice';
import magicLinkReducer, {
  magicLinkRequestAction,
  magicLinkRequestSuccessAction,
  magicLinkRequestErrorAction,
  magicLinkRequestResetAction,
  magicLinkConsumeAction,
  magicLinkConsumeSuccessAction,
  magicLinkConsumeErrorAction
} from './magicLink/slice';

export {
  loginAction,
  loginSuccessAction,
  refreshSuccessAction,
  fetchProfileAction,
  profileSuccessAction,
  profileErrorAction,
  loginErrorAction,
  logoutAction,
  magicLinkRequestAction,
  magicLinkRequestSuccessAction,
  magicLinkRequestErrorAction,
  magicLinkRequestResetAction,
  magicLinkConsumeAction,
  magicLinkConsumeSuccessAction,
  magicLinkConsumeErrorAction
};

export default combineReducers({
  login: loginReducer,
  magicLink: magicLinkReducer
});
