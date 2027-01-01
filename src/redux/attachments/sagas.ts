import { takeEvery } from 'redux-saga/effects';

import { deleteAttachmentSaga } from './delete/sagas';
import { listAttachmentsSaga } from './list/sagas';
import { DELETE_ATTACHMENT, LIST_ATTACHMENTS, UPLOAD_ATTACHMENTS } from './types';
import { uploadAttachmentsSaga } from './upload/sagas';

export function* watchListAttachments() {
  yield takeEvery(LIST_ATTACHMENTS, listAttachmentsSaga);
}

export function* watchUploadAttachments() {
  yield takeEvery(UPLOAD_ATTACHMENTS, uploadAttachmentsSaga);
}

export function* watchDeleteAttachment() {
  yield takeEvery(DELETE_ATTACHMENT, deleteAttachmentSaga);
}
