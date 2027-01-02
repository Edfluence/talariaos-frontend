import { createTheme, type Theme } from '@mui/material/styles';

import { talariaTheme, talariaThemeOptions } from './talariaTheme';

const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
const isValidHex = (value: unknown): value is string => typeof value === 'string' && HEX_COLOR.test(value);

export const buildTheme = (branding?: TClientBranding | null): Theme => {
  const primary = isValidHex(branding?.primaryColor) ? branding!.primaryColor! : undefined;
  const secondary = isValidHex(branding?.accentColor) ? branding!.accentColor! : undefined;

  if (!primary && !secondary) return talariaTheme;

  const options = {
    ...talariaThemeOptions,
    palette: {
      ...(talariaThemeOptions.palette ?? {}),
      ...(primary ? { primary: { main: primary } } : {}),
      ...(secondary ? { secondary: { main: secondary } } : {})
    }
  };

  return createTheme(options);
};

export default buildTheme;
