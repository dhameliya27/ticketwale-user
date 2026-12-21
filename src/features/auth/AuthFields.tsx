'use client';

import { Box, IconButton, InputAdornment, Stack, SvgIcon, TextField, ToggleButton, ToggleButtonGroup } from '@mui/material';
import { useState } from 'react';
import type { LoginMethod } from './authApi';

export function PasswordField({ name, label, autoComplete = 'new-password', disabled, error }: {
  name: string; label: string; autoComplete?: 'new-password' | 'current-password'; disabled?: boolean; error?: string;
}) {
  const [visible, setVisible] = useState(false);
  return <TextField name={name} label={label} type={visible ? 'text' : 'password'} autoComplete={autoComplete}
    required fullWidth disabled={disabled} error={Boolean(error)} helperText={error}
    slotProps={{ input: { endAdornment: <InputAdornment position="end">
      <IconButton aria-label={(visible ? 'Hide ' : 'Show ') + label.toLowerCase()} edge="end"
        onClick={() => setVisible(value => !value)} aria-pressed={visible}>
        <SvgIcon sx={{ fontSize: 19 }}>
          <path d="M2 12s3.5-6 10-6 10 6 10 6-3.5 6-10 6-10-6-10-6zm10-2a2 2 0 1 0 0 4 2 2 0 0 0 0-4z" fill="none" stroke="currentColor" strokeWidth={1.6} />
          {visible && <path d="M4 4l16 16" stroke="currentColor" strokeWidth={1.6} />}
        </SvgIcon>
      </IconButton>
    </InputAdornment> } }} />;
}

export function IdentifierField({ method, onMethodChange, disabled, error, email }: {
  method: LoginMethod; onMethodChange: (method: LoginMethod) => void; disabled: boolean; error?: string; email?: string;
}) {
  return <Stack spacing={1.5}>
    <ToggleButtonGroup fullWidth exclusive color="primary" size="small" value={method} disabled={disabled}
      aria-label="Login method" onChange={(_event, next: LoginMethod | null) => { if (next) onMethodChange(next); }}>
      <ToggleButton value="email" sx={{ textTransform: 'none' }}>Email</ToggleButton>
      <ToggleButton value="phone" sx={{ textTransform: 'none' }}>Mobile Number</ToggleButton>
    </ToggleButtonGroup>
    <Box>
      <TextField key={method} fullWidth required disabled={disabled} name="identifier" label={method === 'email' ? 'Email Address' : 'Mobile Number'}
        type={method === 'email' ? 'email' : 'tel'} autoComplete={method === 'email' ? 'email' : 'tel-national'}
        defaultValue={method === 'email' ? email : undefined} error={Boolean(error)} helperText={error}
        slotProps={{ htmlInput: { maxLength: method === 'email' ? 100 : 26 } }} />
    </Box>
  </Stack>;
}
