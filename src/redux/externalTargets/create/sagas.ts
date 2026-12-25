import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import externalTargetsService from '@/services/externalTargets';
import { extractError } from '@/utils/extractError';

import { createTargetErrorAction, createTargetSuccessAction } from './slice';

export function* createTargetSaga(action: PayloadAction<TCreateExternalTargetAction>) {
  try {
    const response: TExternalTarget = yield call(
      externalTargetsService.createTarget,
      action.payload.clientId,
      action.payload.payload
    );
    yield put(createTargetSuccessAction(response));
  } catch (error: unknown) {
    yield put(createTargetErrorAction(extractError(error)));
  }
}
