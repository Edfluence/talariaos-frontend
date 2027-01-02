import { StrictMode } from 'react';

import { createRoot } from 'react-dom/client';

import { LocalizationProvider } from '@mui/x-date-pickers';
import { AdapterLuxon } from '@mui/x-date-pickers/AdapterLuxon';
import { SnackbarProvider } from 'notistack';
import { Provider } from 'react-redux';
import { RouterProvider } from 'react-router';
import { PersistGate } from 'redux-persist/integration/react';

import { setDispatch } from '@/core/storeInjector';
import { tokenProvider } from '@/core/tokenProvider';
import { persistor, store } from '@/redux/store';
import router from '@/routes';
import AppThemeProvider from '@/theme/AppThemeProvider';

import '@fontsource/roboto/300.css';
import '@fontsource/roboto/400.css';
import '@fontsource/roboto/500.css';
import '@fontsource/roboto/700.css';
import './index.css';

store.subscribe(() => {
  const state = store.getState();
  tokenProvider.setTokens(state.auth.login.accessToken, state.auth.login.refreshToken);
});

setDispatch(store.dispatch);

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Provider store={store}>
      <PersistGate loading={null} persistor={persistor}>
        <LocalizationProvider dateAdapter={AdapterLuxon}>
          <SnackbarProvider
            maxSnack={3}
            autoHideDuration={4000}
            anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
            preventDuplicate
          >
            <AppThemeProvider>
              <RouterProvider router={router} />
            </AppThemeProvider>
          </SnackbarProvider>
        </LocalizationProvider>
      </PersistGate>
    </Provider>
  </StrictMode>
);
