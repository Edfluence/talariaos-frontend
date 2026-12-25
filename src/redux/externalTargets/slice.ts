import { combineReducers } from '@reduxjs/toolkit';

import createReducer, {
  createTargetAction,
  createTargetErrorAction,
  createTargetResetAction,
  createTargetSuccessAction
} from './create/slice';
import deleteReducer, {
  deleteTargetAction,
  deleteTargetErrorAction,
  deleteTargetResetAction,
  deleteTargetSuccessAction
} from './delete/slice';
import listReducer, {
  listTargetsAction,
  listTargetsClearAction,
  listTargetsErrorAction,
  listTargetsSuccessAction
} from './list/slice';
import updateReducer, {
  updateTargetAction,
  updateTargetErrorAction,
  updateTargetResetAction,
  updateTargetSuccessAction
} from './update/slice';

export const externalTargetsReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  update: updateReducer,
  delete: deleteReducer
});

export {
  listTargetsAction,
  listTargetsSuccessAction,
  listTargetsErrorAction,
  listTargetsClearAction,
  createTargetAction,
  createTargetSuccessAction,
  createTargetErrorAction,
  createTargetResetAction,
  updateTargetAction,
  updateTargetSuccessAction,
  updateTargetErrorAction,
  updateTargetResetAction,
  deleteTargetAction,
  deleteTargetSuccessAction,
  deleteTargetErrorAction,
  deleteTargetResetAction
};

export default externalTargetsReducer;
