import { combineReducers } from '@reduxjs/toolkit';

import createReducer, {
  createProjectAction,
  createProjectErrorAction,
  createProjectResetAction,
  createProjectSuccessAction
} from './create/slice';
import detailReducer, {
  detailProjectAction,
  detailProjectErrorAction,
  detailProjectSuccessAction
} from './detail/slice';
import listReducer, { listProjectsAction, listProjectsErrorAction, listProjectsSuccessAction } from './list/slice';
import updateReducer, {
  updateProjectAction,
  updateProjectErrorAction,
  updateProjectResetAction,
  updateProjectSuccessAction
} from './update/slice';

export const projectsReducer = combineReducers({
  list: listReducer,
  create: createReducer,
  detail: detailReducer,
  update: updateReducer
});

export {
  listProjectsAction,
  listProjectsSuccessAction,
  listProjectsErrorAction,
  createProjectAction,
  createProjectSuccessAction,
  createProjectErrorAction,
  createProjectResetAction,
  detailProjectAction,
  detailProjectSuccessAction,
  detailProjectErrorAction,
  updateProjectAction,
  updateProjectSuccessAction,
  updateProjectErrorAction,
  updateProjectResetAction
};

export default projectsReducer;
