import type { UnknownAction } from '@reduxjs/toolkit';

type TDispatch = (action: UnknownAction) => unknown;

let _dispatch: TDispatch | null = null;

/**
 * Populated once from main.tsx after the store is created.
 * The axios response interceptor uses this to dispatch actions (refresh success,
 * logout) without importing the store module (circular dependency risk).
 */
export const setDispatch = (dispatch: TDispatch): void => {
  _dispatch = dispatch;
};

export const getDispatch = (): TDispatch | null => _dispatch;
