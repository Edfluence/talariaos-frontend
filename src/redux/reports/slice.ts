import { combineReducers } from '@reduxjs/toolkit';

import createReducer, { createAction, createErrorAction, createResetAction, createSuccessAction } from './create/slice';
import detailReducer, { detailAction, detailErrorAction, detailSuccessAction } from './detail/slice';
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
  detailErrorAction
};

export default reportsReducer;
