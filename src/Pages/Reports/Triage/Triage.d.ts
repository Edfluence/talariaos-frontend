type TDialogState = {
  open: boolean;
  mode: 'approve' | 'reject';
  report: TReportDetail | null;
};
