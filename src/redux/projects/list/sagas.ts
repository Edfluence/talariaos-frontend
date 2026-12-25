import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import projectsService from '@/services/projects';
import { extractError } from '@/utils/extractError';

import { listProjectsErrorAction, listProjectsSuccessAction } from './slice';

export function* listProjectsSaga(action: PayloadAction<TProjectsListPayload>) {
  try {
    const response: TPaginatedProjects = yield call(projectsService.listProjects, {
      page: action.payload.page,
      pageSize: action.payload.pageSize,
      ...action.payload.filters
    });
    yield put(listProjectsSuccessAction(response));
  } catch (error: unknown) {
    yield put(listProjectsErrorAction(extractError(error)));
  }
}
