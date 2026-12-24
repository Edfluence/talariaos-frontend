/* eslint-disable @typescript-eslint/naming-convention */
export const REPORTS = 'reports';

export const LIST_REPORTS = `${REPORTS}/listAction`;
export type LIST_REPORTS = typeof LIST_REPORTS;

export const CREATE_REPORT = `${REPORTS}/createAction`;
export type CREATE_REPORT = typeof CREATE_REPORT;

export const DETAIL_REPORT = `${REPORTS}/detailAction`;
export type DETAIL_REPORT = typeof DETAIL_REPORT;

export const REPROCESS_REPORT = `${REPORTS}/reprocessAction`;
export type REPROCESS_REPORT = typeof REPROCESS_REPORT;
