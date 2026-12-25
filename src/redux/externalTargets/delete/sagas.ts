import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import externalTargetsService from '@/services/externalTargets';
import { extractError } from '@/utils/extractError';

import { deleteTargetErrorAction, deleteTargetSuccessAction } from './slice';

export function* deleteTargetSaga(action: PayloadAction<TDeleteExternalTargetAction>) {
  try {
    yield call(externalTargetsService.deleteTarget, action.payload.clientId, action.payload.id);
    yield put(deleteTargetSuccessAction());
  } catch (error: unknown) {
    yield put(deleteTargetErrorAction(extractError(error)));
  }
}
