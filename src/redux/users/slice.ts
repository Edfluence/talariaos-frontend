import { combineReducers } from '@reduxjs/toolkit';

import createReducer, {
  createUserAction,
  createUserErrorAction,
  createUserResetAction,
  createUserSuccessAction
} from './create/slice';
import detailReducer, { detailUserAction, detailUserErrorAction, detailUserSuccessAction } from './detail/slice';
import listReducer, { listUsersAction, listUsersErrorAction, listUsersSuccessAction } from './list/slice';
import updateReducer, {
  updateUserAction,
  updateUserErrorAction,
  updateUserResetAction,
  updateUserSuccessAction
} from './update/slice';

export const usersReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  detail: detailReducer,
  update: updateReducer
});

export {
  listUsersAction,
  listUsersSuccessAction,
  listUsersErrorAction,
  createUserAction,
  createUserSuccessAction,
  createUserErrorAction,
  createUserResetAction,
  detailUserAction,
  detailUserSuccessAction,
  detailUserErrorAction,
  updateUserAction,
  updateUserSuccessAction,
  updateUserErrorAction,
  updateUserResetAction
};

export default usersReducer;
