import { combineReducers } from '@reduxjs/toolkit';

import deleteReducer, {
  deleteAttachmentAction,
  deleteAttachmentErrorAction,
  deleteAttachmentResetAction,
  deleteAttachmentSuccessAction
} from './delete/slice';
import listReducer, {
  listAttachmentsAction,
  listAttachmentsErrorAction,
  listAttachmentsSuccessAction
} from './list/slice';
import uploadReducer, {
  uploadAttachmentsAction,
  uploadAttachmentsErrorAction,
  uploadAttachmentsResetAction,
  uploadAttachmentsSuccessAction
} from './upload/slice';

export const attachmentsReducer = combineReducers({
  list: listReducer,
  upload: uploadReducer,
  delete: deleteReducer
});

export {
  listAttachmentsAction,
  listAttachmentsSuccessAction,
  listAttachmentsErrorAction,
  uploadAttachmentsAction,
  uploadAttachmentsSuccessAction,
  uploadAttachmentsErrorAction,
  uploadAttachmentsResetAction,
  deleteAttachmentAction,
  deleteAttachmentSuccessAction,
  deleteAttachmentErrorAction,
  deleteAttachmentResetAction
};

export default attachmentsReducer;
