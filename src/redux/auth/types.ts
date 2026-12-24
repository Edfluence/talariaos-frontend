/* eslint-disable @typescript-eslint/naming-convention */
export const AUTH = 'auth';
export type AUTH = typeof AUTH;

export const LOGIN = `${AUTH}/loginAction`;
export type LOGIN = typeof LOGIN;

export const FETCH_PROFILE = `${AUTH}/fetchProfileAction`;
export type FETCH_PROFILE = typeof FETCH_PROFILE;
