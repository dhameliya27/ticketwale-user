'use client';

import { createTheme } from '@mui/material/styles';

const titleFont = '"Bricolage Grotesque Variable", "Figtree Variable", system-ui, sans-serif';

export const theme = createTheme({
  palette: {
    primary: { main: '#A8D938', dark: '#99C92C', contrastText: '#161815' },
    background: { default: '#FFFFFF', paper: '#FFFFFF' },
    text: { primary: '#161815', secondary: '#62665F' },
    divider: '#E7E7E7',
  },
  typography: {
    fontFamily: '"Figtree Variable", system-ui, sans-serif',
    h1: { fontFamily: titleFont, fontSize: 'clamp(2rem, 6vw, 3.5rem)', fontWeight: 700, lineHeight: 1.15 },
    subtitle1: { fontFamily: titleFont, fontWeight: 700 },
    button: { textTransform: 'none' },
  },
  shape: { borderRadius: 12 },
  components: {
    MuiButton: { defaultProps: { disableElevation: true } },
  },
});
