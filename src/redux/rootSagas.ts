import { all } from 'redux-saga/effects';

import { watchDeleteAttachment, watchListAttachments, watchUploadAttachments } from './attachments/sagas';
import { watchFetchProfile, watchLogin, watchMagicLinkConsume, watchMagicLinkRequest } from './auth/sagas';
import { watchFetchBranding } from './branding/sagas';
import { watchCreateClient, watchDetailClient, watchListClients, watchUpdateClient } from './clients/sagas';
import { watchFetchAdminDashboard, watchFetchDashboard } from './dashboard/sagas';
import { watchCreateTarget, watchDeleteTarget, watchListTargets, watchUpdateTarget } from './externalTargets/sagas';
import { watchCreateProject, watchDetailProject, watchListProjects, watchUpdateProject } from './projects/sagas';
import {
  watchCreateReport,
  watchDetailReport,
  watchListReports,
  watchReprocessReport,
  watchTriageAction,
  watchTriageList
} from './reports/sagas';
import { watchFetchOllamaModels, watchFetchOllamaSettings, watchUpdateOllamaSettings } from './settings/sagas';
import { watchCreateUser, watchDetailUser, watchListUsers, watchUpdateUser } from './users/sagas';

const rootSagas = function* () {
  yield all([
    watchLogin(),
    watchFetchProfile(),
    watchMagicLinkRequest(),
    watchMagicLinkConsume(),
    watchFetchBranding(),
    watchListClients(),
    watchCreateClient(),
    watchDetailClient(),
    watchUpdateClient(),
    watchListProjects(),
    watchCreateProject(),
    watchDetailProject(),
    watchUpdateProject(),
    watchListUsers(),
    watchCreateUser(),
    watchDetailUser(),
    watchUpdateUser(),
    watchListTargets(),
    watchCreateTarget(),
    watchUpdateTarget(),
    watchDeleteTarget(),
    watchListReports(),
    watchCreateReport(),
    watchDetailReport(),
    watchReprocessReport(),
    watchTriageList(),
    watchTriageAction(),
    watchFetchDashboard(),
    watchFetchAdminDashboard(),
    watchListAttachments(),
    watchUploadAttachments(),
    watchDeleteAttachment(),
    watchFetchOllamaModels(),
    watchFetchOllamaSettings(),
    watchUpdateOllamaSettings()
  ]);
};

export default rootSagas;
