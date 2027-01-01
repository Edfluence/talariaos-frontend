import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import attachmentsService from '@/services/attachments';
import { extractError } from '@/utils/extractError';

import { uploadAttachmentsErrorAction, uploadAttachmentsSuccessAction } from './slice';

export function* uploadAttachmentsSaga(action: PayloadAction<TAttachmentsUploadPayload>) {
  try {
    const response: TAttachment[] = yield call(
      attachmentsService.uploadAttachments,
      action.payload.reportId,
      action.payload.files
    );
    yield put(uploadAttachmentsSuccessAction(response));
  } catch (error: unknown) {
    yield put(uploadAttachmentsErrorAction(extractError(error)));
  }
}
