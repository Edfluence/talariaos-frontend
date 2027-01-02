import { alpha, createTheme, type ThemeOptions } from '@mui/material/styles';
import type {} from '@mui/x-data-grid/themeAugmentation';

export const talariaPalette = {
  midnight: '#0B1220',
  indigo: '#1E2A5A',
  indigoLight: '#3B4A7A',
  indigoDark: '#0F1A3A',
  gold: '#C9A227',
  goldLight: '#E8C547',
  goldDark: '#8C6D14',
  sky: '#2F80B9',
  skyLight: '#6BB3D9',
  mist: '#F4F6FA',
  cloud: '#FFFFFF',
  ink: '#101828',
  slate: '#667085',
  success: '#2E7D5B',
  warning: '#B7791F',
  error: '#C0392B'
} as const;

export const talariaThemeOptions: ThemeOptions = {
  palette: {
    mode: 'light',
    primary: {
      main: talariaPalette.indigo,
      light: talariaPalette.indigoLight,
      dark: talariaPalette.indigoDark,
      contrastText: '#FFFFFF'
    },
    secondary: {
      main: talariaPalette.gold,
      light: talariaPalette.goldLight,
      dark: talariaPalette.goldDark,
      contrastText: talariaPalette.ink
    },
    info: {
      main: talariaPalette.sky,
      light: talariaPalette.skyLight
    },
    success: { main: talariaPalette.success },
    warning: { main: talariaPalette.warning },
    error: { main: talariaPalette.error },
    background: {
      default: talariaPalette.mist,
      paper: talariaPalette.cloud
    },
    text: {
      primary: talariaPalette.ink,
      secondary: talariaPalette.slate
    },
    divider: 'rgba(16, 24, 40, 0.10)'
  },
  shape: { borderRadius: 12 },
  typography: {
    fontFamily: 'Roboto, system-ui, -apple-system, "Segoe UI", sans-serif',
    h4: { fontWeight: 700, letterSpacing: '-0.02em' },
    h3: { fontWeight: 700, fontSize: 'clamp(2rem, 5vw, 3rem)', lineHeight: 1.1 },
    h5: { fontWeight: 700 },
    h6: { fontWeight: 600 },
    button: { textTransform: 'none', fontWeight: 600, letterSpacing: 0 },
    overline: { fontWeight: 700, letterSpacing: '0.08em' }
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        html: { WebkitTextSizeAdjust: '100%' },
        body: {
          backgroundColor: talariaPalette.mist,
          color: talariaPalette.ink,
          WebkitFontSmoothing: 'antialiased'
        },
        '#root': { minHeight: '100dvh' },
        '*::-webkit-scrollbar': { width: 10, height: 10 },
        '*::-webkit-scrollbar-thumb': {
          backgroundColor: 'rgba(16, 24, 40, 0.18)',
          borderRadius: 8
        }
      }
    },
    MuiAppBar: {
      defaultProps: { elevation: 0, color: 'primary' },
      styleOverrides: {
        root: ({ theme }) => {
          const contrastText =
            theme.palette.primary.contrastText ?? theme.palette.getContrastText(theme.palette.primary.main);

          return {
            backgroundImage: `linear-gradient(135deg, ${
              theme.palette.primary.dark ?? theme.palette.primary.main
            } 0%, ${theme.palette.primary.main} 100%)`,
            color: contrastText,
            boxShadow: '0 8px 24px rgba(11, 18, 32, 0.12)',
            '& .MuiTypography-root': { color: 'inherit' }
          };
        }
      }
    },
    MuiPaper: {
      styleOverrides: { root: { backgroundImage: 'none' } }
    },
    MuiCard: {
      styleOverrides: {
        root: {
          borderRadius: 16,
          border: '1px solid rgba(16, 24, 40, 0.08)',
          boxShadow: '0 6px 24px rgba(11, 18, 32, 0.06)',
          backgroundImage: 'none'
        }
      }
    },
    MuiCardHeader: {
      styleOverrides: {
        title: { fontWeight: 600 },
        subheader: { color: talariaPalette.slate }
      }
    },
    MuiButton: {
      styleOverrides: {
        root: { borderRadius: 10, fontWeight: 600, boxShadow: 'none' },
        contained: ({ theme }) => ({
          boxShadow: `0 6px 16px ${alpha(theme.palette.primary.main, 0.22)}`,
          '&:hover': {
            boxShadow: `0 8px 20px ${alpha(theme.palette.primary.main, 0.28)}`
          }
        }),
        outlined: { borderColor: 'rgba(16, 24, 40, 0.18)' }
      }
    },
    MuiChip: {
      styleOverrides: { root: { borderRadius: 8, fontWeight: 600 } }
    },
    MuiOutlinedInput: {
      styleOverrides: { root: { borderRadius: 10, backgroundColor: '#FFFFFF' } }
    },
    MuiDataGrid: {
      styleOverrides: {
        root: {
          border: '1px solid rgba(16, 24, 40, 0.08)',
          borderRadius: 14,
          backgroundColor: '#FFFFFF',
          '& .MuiDataGrid-columnHeaderTitle': {
            fontWeight: 700,
            fontSize: 12,
            letterSpacing: '0.02em',
            textTransform: 'uppercase'
          },
          '& .MuiDataGrid-row:hover': {
            backgroundColor: alpha(talariaPalette.indigo, 0.04)
          }
        },
        columnHeaders: {
          backgroundColor: '#F8FAFC',
          borderBottom: '1px solid rgba(16, 24, 40, 0.10)'
        }
      }
    },
    MuiDrawer: {
      styleOverrides: {
        paper: {
          borderRight: '1px solid rgba(16, 24, 40, 0.08)',
          backgroundImage: 'none'
        }
      }
    },
    MuiListItemButton: {
      styleOverrides: {
        root: ({ theme }) => ({
          borderRadius: 10,
          margin: '2px 8px',
          '&.Mui-selected': {
            backgroundColor: alpha(theme.palette.primary.main, 0.1),
            color: theme.palette.primary.main,
            '& .MuiListItemIcon-root': { color: theme.palette.primary.main }
          },
          '&.Mui-selected:hover': {
            backgroundColor: alpha(theme.palette.primary.main, 0.14)
          }
        })
      }
    },
    MuiDialog: {
      styleOverrides: {
        paper: {
          borderRadius: 18,
          '&.MuiDialog-paperFullScreen': { borderRadius: 0 }
        }
      }
    },
    MuiAlert: { styleOverrides: { root: { borderRadius: 10 } } },
    MuiTooltip: {
      styleOverrides: { tooltip: { borderRadius: 8, fontSize: 12 } }
    }
  }
};

export const talariaTheme = createTheme(talariaThemeOptions);
