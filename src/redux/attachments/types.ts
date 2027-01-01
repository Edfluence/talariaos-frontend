/* eslint-disable @typescript-eslint/naming-convention */
export const ATTACHMENTS = 'attachments';

export const LIST_ATTACHMENTS = `${ATTACHMENTS}/listAttachmentsAction`;
export type LIST_ATTACHMENTS = typeof LIST_ATTACHMENTS;

export const UPLOAD_ATTACHMENTS = `${ATTACHMENTS}/uploadAttachmentsAction`;
export type UPLOAD_ATTACHMENTS = typeof UPLOAD_ATTACHMENTS;

export const DELETE_ATTACHMENT = `${ATTACHMENTS}/deleteAttachmentAction`;
export type DELETE_ATTACHMENT = typeof DELETE_ATTACHMENT;
