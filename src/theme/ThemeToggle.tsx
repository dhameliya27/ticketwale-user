'use client';

import { IconButton, SvgIcon, Tooltip } from '@mui/material';
import { useColorScheme } from '@mui/material/styles';

function LightModeOutlined() {
  return <SvgIcon fontSize="small"><path d="M6.76 4.84 4.96 3.05 3.55 4.46l1.79 1.79 1.42-1.41zM1 11h3v2H1zm10-9h2v3h-2zm9.45 2.46-1.41-1.41-1.79 1.79 1.41 1.41zM17.24 19.16l1.8 1.79 1.41-1.41-1.79-1.79zM20 11h3v2h-3zm-8-5a6 6 0 1 0 0 12 6 6 0 0 0 0-12zm0 10a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm-1 3h2v3h-2zm-7.45.54 1.41 1.41 1.79-1.8-1.41-1.41z" /></SvgIcon>;
}

function DarkModeOutlined() {
  return <SvgIcon fontSize="small"><path d="M20.8 15.2A9 9 0 0 1 8.8 3.2 9 9 0 1 0 20.8 15.2Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" /></SvgIcon>;
}

export function ThemeToggle() {
  const { mode, setMode } = useColorScheme();
  const dark = mode !== 'light';
  const label = dark ? 'Switch to Light Mode' : 'Switch to Dark Mode';
  return <Tooltip title={label}>
    <IconButton aria-label={label} size="small" onClick={() => setMode(dark ? 'light' : 'dark')}>
      <span className="ticketwale-show-dark" style={{ lineHeight: 0 }}><LightModeOutlined /></span>
      <span className="ticketwale-show-light" style={{ lineHeight: 0 }}><DarkModeOutlined /></span>
    </IconButton>
  </Tooltip>;
}
