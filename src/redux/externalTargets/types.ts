/* eslint-disable @typescript-eslint/naming-convention */
export const EXTERNAL_TARGETS = 'externalTargets';

export const LIST_TARGETS = `${EXTERNAL_TARGETS}/listTargetsAction`;
export type LIST_TARGETS = typeof LIST_TARGETS;

export const CREATE_TARGET = `${EXTERNAL_TARGETS}/createTargetAction`;
export type CREATE_TARGET = typeof CREATE_TARGET;

export const UPDATE_TARGET = `${EXTERNAL_TARGETS}/updateTargetAction`;
export type UPDATE_TARGET = typeof UPDATE_TARGET;

export const DELETE_TARGET = `${EXTERNAL_TARGETS}/deleteTargetAction`;
export type DELETE_TARGET = typeof DELETE_TARGET;
