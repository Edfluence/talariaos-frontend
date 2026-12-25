import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import projectsService from '@/services/projects';
import { extractError } from '@/utils/extractError';

import { detailProjectErrorAction, detailProjectSuccessAction } from './slice';

export function* detailProjectSaga(action: PayloadAction<string>) {
  try {
    const response: TProjectDetail = yield call(projectsService.getProject, action.payload);
    yield put(detailProjectSuccessAction(response));
  } catch (error: unknown) {
    yield put(detailProjectErrorAction(extractError(error)));
  }
}
