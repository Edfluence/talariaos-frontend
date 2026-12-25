import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import externalTargetsService from '@/services/externalTargets';
import { extractError } from '@/utils/extractError';

import { listTargetsErrorAction, listTargetsSuccessAction } from './slice';

export function* listTargetsSaga(action: PayloadAction<TExternalTargetsListPayload>) {
  try {
    const { clientId, page, pageSize, filters } = action.payload;
    const response: TPaginatedExternalTargets = yield call(externalTargetsService.listTargets, clientId, {
      page,
      pageSize,
      ...filters
    });
    yield put(listTargetsSuccessAction(response));
  } catch (error: unknown) {
    yield put(listTargetsErrorAction(extractError(error)));
  }
}
