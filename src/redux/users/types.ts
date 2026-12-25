/* eslint-disable @typescript-eslint/naming-convention */
export const USERS = 'users';

export const LIST_USERS = `${USERS}/listUsersAction`;
export type LIST_USERS = typeof LIST_USERS;

export const CREATE_USER = `${USERS}/createUserAction`;
export type CREATE_USER = typeof CREATE_USER;

export const DETAIL_USER = `${USERS}/detailUserAction`;
export type DETAIL_USER = typeof DETAIL_USER;

export const UPDATE_USER = `${USERS}/updateUserAction`;
export type UPDATE_USER = typeof UPDATE_USER;
