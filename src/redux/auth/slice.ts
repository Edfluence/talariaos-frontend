import { combineReducers } from '@reduxjs/toolkit';

import loginReducer from './login/slice';

export { loginAction, loginErrorAction, loginSuccessAction, logoutAction } from './login/slice';

export default combineReducers({
  login: loginReducer
});
