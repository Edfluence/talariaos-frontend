import { combineReducers } from '@reduxjs/toolkit';

import loginReducer from './login/slice';

export {
  fetchProfileAction,
  loginAction,
  loginErrorAction,
  loginSuccessAction,
  logoutAction,
  refreshSuccessAction
} from './login/slice';

export default combineReducers({
  login: loginReducer
});
