/* eslint-disable @typescript-eslint/naming-convention */
export const CLIENTS = 'clients';

export const LIST_CLIENTS = `${CLIENTS}/listAction`;
export type LIST_CLIENTS = typeof LIST_CLIENTS;

export const CREATE_CLIENT = `${CLIENTS}/createClientAction`;
export type CREATE_CLIENT = typeof CREATE_CLIENT;
export const DETAIL_CLIENT = `${CLIENTS}/detailClientAction`;
export type DETAIL_CLIENT = typeof DETAIL_CLIENT;

export const UPDATE_CLIENT = `${CLIENTS}/updateClientAction`;
export type UPDATE_CLIENT = typeof UPDATE_CLIENT;
