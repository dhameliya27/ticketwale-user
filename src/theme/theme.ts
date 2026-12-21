'use client';

import { createTheme } from '@mui/material/styles';

const titleFont = '"Bricolage Grotesque Variable", "Figtree Variable", system-ui, sans-serif';
const lime = '#A8D938';
const onLime = '#161815';

interface SitePalette {
  muted: string;
  story: string;
  feature: string;
  accent: string;
  accentBorder: string;
  avatar: string;
  footerStart: string;
  footerMiddle: string;
  footerEnd: string;
  footerPanel: string;
  footerPerk: string;
  footerBorder: string;
  footerMark: string;
  lime: string;
  onLime: string;
  limeHover: string;
}

declare module '@mui/material/styles' {
  interface Palette { site: SitePalette }
  interface PaletteOptions { site?: SitePalette }
}

export const theme = createTheme({
  cssVariables: { colorSchemeSelector: 'class' },
  defaultColorScheme: 'dark',
  colorSchemes: {
    dark: { palette: {
      primary: { main: lime, dark: '#99C92C', contrastText: onLime },
      background: { default: '#0f100e', paper: '#181a17' },
      text: { primary: '#f3f4ef', secondary: '#b9bdb2' },
      divider: '#30342c',
      site: { muted: '#141613', story: '#0a0b09', feature: '#1b1c14', accent: '#1d2615', accentBorder: '#34441f',
        avatar: '#24311a', footerStart: '#111310', footerMiddle: '#131611', footerEnd: '#1a2a0c', footerPanel: '#212b19',
        footerPerk: '#2c3b1d', footerBorder: '#3a4b27', footerMark: '#b1d474', lime, onLime, limeHover: '#99C92C' },
    } },
    light: { palette: {
      primary: { main: '#476513', dark: '#304709', contrastText: '#fff' },
      background: { default: '#f6f8f1', paper: '#fff' },
      text: { primary: '#171b13', secondary: '#4f5946' },
      divider: '#d1d9c6',
      site: { muted: '#edf1e6', story: '#edf2e6', feature: '#ebf0df', accent: '#edf4de', accentBorder: '#b9c9a3',
        avatar: '#e4efcf', footerStart: '#f5f7ef', footerMiddle: '#eef3e6', footerEnd: '#e3edce', footerPanel: '#eef5e1',
        footerPerk: '#e7f0d7', footerBorder: '#c4d3ae', footerMark: '#65863f', lime, onLime, limeHover: '#99C92C' },
    } },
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
    MuiButton: { defaultProps: { disableElevation: true }, styleOverrides: {
      root: { fontWeight: 650, '&.MuiButton-contained.MuiButton-colorPrimary:not(.Mui-disabled)': {
        backgroundColor: 'var(--mui-palette-site-lime)', color: 'var(--mui-palette-site-onLime)',
        '&:hover': { backgroundColor: 'var(--mui-palette-site-limeHover)' },
      } },
    } },
    MuiOutlinedInput: { styleOverrides: { root: { backgroundColor: 'var(--mui-palette-background-paper)' } } },
    MuiCssBaseline: { styleOverrides: {
      html: { scrollPaddingTop: '88px' },
      '.ticketwale-show-light, .light .ticketwale-show-dark': { display: 'none' },
      '.light .ticketwale-show-light': { display: 'inline-flex' },
      ':focus-visible': { outline: '2px solid var(--mui-palette-primary-main)', outlineOffset: 3 },
      '@media (prefers-reduced-motion: reduce)': { html: { scrollBehavior: 'auto' } },
    } },
  },
});
