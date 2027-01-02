import { combineReducers } from '@reduxjs/toolkit';

import createReducer, {
  createAction,
  createErrorAction,
  createResetAction,
  createSuccessAction,
  filesUploadSuccessAction,
  filesUploadErrorAction
} from './create/slice';
import detailReducer, {
  detailAction,
  detailErrorAction,
  detailSuccessAction,
  detailStreamUpdateAction,
  reprocessAction,
  reprocessSuccessAction,
  reprocessErrorAction
} from './detail/slice';
import listReducer, { listAction, listErrorAction, listSuccessAction } from './list/slice';
import triageReducer, {
  triageAction,
  triageErrorAction,
  triageListAction,
  triageListErrorAction,
  triageListSuccessAction,
  triageResetAction,
  triageSuccessAction
} from './triage/slice';

export const reportsReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  detail: detailReducer,
  triage: triageReducer
});

export {
  listAction,
  listSuccessAction,
  listErrorAction,
  createAction,
  createSuccessAction,
  createErrorAction,
  createResetAction,
  filesUploadSuccessAction,
  filesUploadErrorAction,
  detailAction,
  detailSuccessAction,
  detailStreamUpdateAction,
  detailErrorAction,
  reprocessAction,
  reprocessSuccessAction,
  reprocessErrorAction,
  triageListAction,
  triageListSuccessAction,
  triageListErrorAction,
  triageAction,
  triageSuccessAction,
  triageErrorAction,
  triageResetAction
};

export default reportsReducer;
