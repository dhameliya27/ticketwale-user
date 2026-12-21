'use client';

import { createTheme } from '@mui/material/styles';

const titleFont = '"Bricolage Grotesque Variable", "Figtree Variable", system-ui, sans-serif';

export const theme = createTheme({
  palette: {
    mode: 'dark',
    primary: { main: '#A8D938', dark: '#99C92C', contrastText: '#161815' },
    background: { default: '#0f100e', paper: '#181a17' },
    text: { primary: '#f3f4ef', secondary: '#b9bdb2' },
    divider: '#30342c',
  },
  typography: {
    fontFamily: '"Figtree Variable", system-ui, sans-serif',
    h1: { fontFamily: titleFont, fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15 },
    h2: { fontFamily: titleFont, fontWeight: 750, lineHeight: 1.1 },
    h3: { fontFamily: titleFont, fontWeight: 750, lineHeight: 1.13 },
    h4: { fontFamily: titleFont, fontWeight: 700, lineHeight: 1.16 },
    h5: { fontFamily: titleFont, fontWeight: 700 },
    h6: { fontFamily: titleFont, fontWeight: 700 },
    subtitle1: { fontFamily: titleFont, fontWeight: 700 },
    button: { textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: { root: { fontWeight: 650 } } },
    MuiCssBaseline: { styleOverrides: {
      html: { scrollPaddingTop: '88px' },
      ':focus-visible': { outline: '2px solid #A8D938', outlineOffset: 3 },
      '@media (prefers-reduced-motion: reduce)': { html: { scrollBehavior: 'auto' } },
    } },
  },
});
