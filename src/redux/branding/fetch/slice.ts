import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

import { BRANDING } from '../types';

const initialState: TBrandingFetchState = {
  data: null,
  isLoading: false,
  error: null,
  success: false,
  slug: null
};

export const brandingFetchSlice = createSlice({
  name: BRANDING,
  initialState,
  reducers: {
    fetchBrandingAction: (state: TBrandingFetchState, action: PayloadAction<string>) => {
      return { ...state, isLoading: true, error: null, success: false, slug: action.payload };
    },
    fetchBrandingSuccessAction: (state: TBrandingFetchState, action: PayloadAction<TPublicClient>) => {
      return { ...state, data: action.payload, isLoading: false, success: true, error: null };
    },
    fetchBrandingErrorAction: (state: TBrandingFetchState, action: PayloadAction<string>) => {
      return { ...state, isLoading: false, error: action.payload, success: false };
    },
    resetBrandingAction: () => initialState
  }
});

export const { fetchBrandingAction, fetchBrandingSuccessAction, fetchBrandingErrorAction, resetBrandingAction } =
  brandingFetchSlice.actions;

export default brandingFetchSlice.reducer;
