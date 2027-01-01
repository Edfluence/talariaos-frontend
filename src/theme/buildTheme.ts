import { createTheme, type Theme } from '@mui/material/styles';

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;

const isValidHex = (value: unknown): value is string => typeof value === 'string' && HEX_COLOR.test(value);

export const buildTheme = (branding?: TClientBranding | null): Theme => {
  const primaryRaw = branding?.primaryColor;
  const secondaryRaw = branding?.accentColor;
  const primary = isValidHex(primaryRaw) ? primaryRaw : undefined;
  const secondary = isValidHex(secondaryRaw) ? secondaryRaw : undefined;

  return createTheme({
    ...(primary || secondary
      ? {
          palette: {
            ...(primary ? { primary: { main: primary } } : {}),
            ...(secondary ? { secondary: { main: secondary } } : {})
          }
        }
      : {}),
    shape: { borderRadius: 8 },
    components: {
      MuiAppBar: {
        defaultProps: { elevation: 0 },
        styleOverrides: {
          root: { boxShadow: '0 1px 3px rgba(0, 0, 0, 0.12)' }
        }
      }
    }
  });
};

export default buildTheme;
