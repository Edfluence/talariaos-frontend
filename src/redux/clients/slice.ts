import { combineReducers } from '@reduxjs/toolkit';

import listReducer, { listAction, listErrorAction, listSuccessAction } from './list/slice';

export const clientsReducer = combineReducers({
  list: listReducer
});

export { listAction, listSuccessAction, listErrorAction };

export default clientsReducer;
