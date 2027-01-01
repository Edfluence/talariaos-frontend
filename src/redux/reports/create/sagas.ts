import type { PayloadAction } from '@reduxjs/toolkit';
import { call, put } from 'redux-saga/effects';

import attachmentsService from '@/services/attachments';
import reportsService from '@/services/reports';
import { extractError } from '@/utils/extractError';

import { createErrorAction, createSuccessAction, filesUploadErrorAction, filesUploadSuccessAction } from './slice';

export function* createReportSaga(action: PayloadAction<TCreateReportActionPayload>) {
  const { payload, files } = action.payload;

  try {
    const report: TReportDetail = yield call(reportsService.createReport, payload);

    const hasFiles = !!files && files.length > 0;

    yield put(createSuccessAction({ report, isUploadingFiles: hasFiles }));

    if (!hasFiles) return;

    try {
      yield call(attachmentsService.uploadAttachments, report.id, files);
      yield put(filesUploadSuccessAction());
    } catch (uploadError) {
      yield put(filesUploadErrorAction(extractError(uploadError)));
    }
  } catch (error) {
    yield put(createErrorAction(extractError(error)));
  }
}
