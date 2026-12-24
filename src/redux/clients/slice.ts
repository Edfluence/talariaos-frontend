import { combineReducers } from '@reduxjs/toolkit';

import createReducer, {
  createClientAction,
  createClientErrorAction,
  createClientResetAction,
  createClientSuccessAction
} from './create/slice';
import detailReducer, { detailClientAction, detailClientErrorAction, detailClientSuccessAction } from './detail/slice';
import listReducer, { listAction, listErrorAction, listSuccessAction } from './list/slice';
import updateReducer, {
  updateClientAction,
  updateClientErrorAction,
  updateClientResetAction,
  updateClientSuccessAction
} from './update/slice';

export const clientsReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  detail: detailReducer,
  update: updateReducer
});

export {
  listAction,
  listSuccessAction,
  listErrorAction,
  createClientAction,
  createClientSuccessAction,
  createClientErrorAction,
  createClientResetAction,
  detailClientAction,
  detailClientSuccessAction,
  detailClientErrorAction,
  updateClientAction,
  updateClientSuccessAction,
  updateClientErrorAction,
  updateClientResetAction
};

export default clientsReducer;
