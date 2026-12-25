import { takeEvery } from 'redux-saga/effects';

import { createProjectSaga } from './create/sagas';
import { detailProjectSaga } from './detail/sagas';
import { listProjectsSaga } from './list/sagas';
import { CREATE_PROJECT, DETAIL_PROJECT, LIST_PROJECTS, UPDATE_PROJECT } from './types';
import { updateProjectSaga } from './update/sagas';

export function* watchListProjects() {
  yield takeEvery(LIST_PROJECTS, listProjectsSaga);
}

export function* watchCreateProject() {
  yield takeEvery(CREATE_PROJECT, createProjectSaga);
}

export function* watchDetailProject() {
  yield takeEvery(DETAIL_PROJECT, detailProjectSaga);
}

export function* watchUpdateProject() {
  yield takeEvery(UPDATE_PROJECT, updateProjectSaga);
}
