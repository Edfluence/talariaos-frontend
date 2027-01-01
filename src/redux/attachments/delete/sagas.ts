import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import attachmentsService from '@/services/attachments';
import { extractError } from '@/utils/extractError';

import { deleteAttachmentErrorAction, deleteAttachmentSuccessAction } from './slice';

export function* deleteAttachmentSaga(action: PayloadAction<TAttachmentsDeletePayload>) {
  try {
    yield call(attachmentsService.deleteAttachment, action.payload.reportId, action.payload.attachmentId);
    yield put(deleteAttachmentSuccessAction(action.payload.attachmentId));
  } catch (error: unknown) {
    yield put(deleteAttachmentErrorAction(extractError(error)));
  }
}
