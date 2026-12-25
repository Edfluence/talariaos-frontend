import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import externalTargetsService from '@/services/externalTargets';
import { extractError } from '@/utils/extractError';

import { updateTargetErrorAction, updateTargetSuccessAction } from './slice';

export function* updateTargetSaga(action: PayloadAction<TUpdateExternalTargetAction>) {
  try {
    const response: TExternalTarget = yield call(
      externalTargetsService.updateTarget,
      action.payload.clientId,
      action.payload.id,
      action.payload.payload
    );
    yield put(updateTargetSuccessAction(response));
  } catch (error: unknown) {
    yield put(updateTargetErrorAction(extractError(error)));
  }
}
