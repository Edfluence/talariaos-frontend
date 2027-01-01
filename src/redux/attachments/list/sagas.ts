import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import attachmentsService from '@/services/attachments';
import { extractError } from '@/utils/extractError';

import { listAttachmentsErrorAction, listAttachmentsSuccessAction } from './slice';

export function* listAttachmentsSaga(action: PayloadAction<TAttachmentsListPayload>) {
  try {
    const response: TAttachment[] = yield call(attachmentsService.listAttachments, action.payload.reportId);
    yield put(listAttachmentsSuccessAction(response));
  } catch (error: unknown) {
    yield put(listAttachmentsErrorAction(extractError(error)));
  }
}
