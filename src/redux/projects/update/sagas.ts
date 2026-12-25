import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import projectsService from '@/services/projects';
import { extractError } from '@/utils/extractError';

import { updateProjectErrorAction, updateProjectSuccessAction } from './slice';

export function* updateProjectSaga(action: PayloadAction<TUpdateProjectAction>) {
  try {
    const response: TProjectDetail = yield call(
      projectsService.updateProject,
      action.payload.id,
      action.payload.payload
    );
    yield put(updateProjectSuccessAction(response));
  } catch (error: unknown) {
    yield put(updateProjectErrorAction(extractError(error)));
  }
}
