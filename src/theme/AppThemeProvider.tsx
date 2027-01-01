import { type ReactNode, useEffect, useMemo } from 'react';

import { CssBaseline } from '@mui/material';
import { ThemeProvider } from '@mui/material/styles';

import { useAuth } from '@/hooks/useAuth';
import { fetchBrandingAction, resetBrandingAction } from '@/redux/branding/slice';
import { useAppDispatch, useAppSelector } from '@/redux/store';
import { normalizeBranding } from '@/utils/branding';

import { buildTheme } from './buildTheme';

type TAppThemeProviderProps = {
  children: ReactNode;
};

const AppThemeProvider = ({ children }: TAppThemeProviderProps) => {
  const dispatch = useAppDispatch();
  const { isAgency, clientSlug } = useAuth();
  const { data, slug, isLoading } = useAppSelector((state) => state.branding.fetch);

  const shouldUseBranding = !isAgency && !!clientSlug;

  useEffect(() => {
    if (!shouldUseBranding) {
      if (slug) dispatch(resetBrandingAction());

      return;
    }

    if (clientSlug && slug !== clientSlug && !isLoading) {
      dispatch(fetchBrandingAction(clientSlug));
    }
  }, [shouldUseBranding, clientSlug, slug, isLoading, dispatch]);

  const rawBranding = shouldUseBranding && slug === clientSlug ? (data?.branding ?? null) : null;
  const branding = useMemo(() => normalizeBranding(rawBranding), [rawBranding]);
  const theme = useMemo(() => buildTheme(branding), [branding]);

  useEffect(() => {
    document.title = branding?.companyName ? `${branding.companyName} · TalariaOS` : 'TalariaOS';
  }, [branding]);

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      {children}
    </ThemeProvider>
  );
};

export default AppThemeProvider;
