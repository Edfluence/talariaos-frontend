import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import projectsService from '@/services/projects';
import { extractError } from '@/utils/extractError';

import { createProjectErrorAction, createProjectSuccessAction } from './slice';

export function* createProjectSaga(action: PayloadAction<TCreateProjectPayload>) {
  try {
    const response: TProjectDetail = yield call(projectsService.createProject, action.payload);
    yield put(createProjectSuccessAction(response));
  } catch (error: unknown) {
    yield put(createProjectErrorAction(extractError(error)));
  }
}
