import { combineReducers } from '@reduxjs/toolkit';

import createReducer, { createAction, createErrorAction, createResetAction, createSuccessAction } from './create/slice';
import detailReducer, {
  detailAction,
  detailErrorAction,
  detailSuccessAction,
  reprocessAction,
  reprocessSuccessAction,
  reprocessErrorAction
} from './detail/slice';
import listReducer, { listAction, listErrorAction, listSuccessAction } from './list/slice';

export const reportsReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  detail: detailReducer
});

export {
  listAction,
  listSuccessAction,
  listErrorAction,
  createAction,
  createSuccessAction,
  createErrorAction,
  createResetAction,
  detailAction,
  detailSuccessAction,
  detailErrorAction,
  reprocessAction,
  reprocessSuccessAction,
  reprocessErrorAction
};

export default reportsReducer;
