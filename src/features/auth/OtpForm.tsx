'use client';

import { Button, Stack, TextField, Typography } from '@mui/material';
import { useEffect, useRef, useState, type ClipboardEvent, type FocusEvent, type KeyboardEvent, type SubmitEvent } from 'react';
import type { Challenge, VerificationFlow } from './authApi';
import { useSnackbar } from '../../components/feedback/SnackbarProvider';

const blankCode = () => Array<string>(6).fill('');

export function OtpForm({ challenge, flow, busy, onVerify, onResend, onChangeDestination }: {
  challenge: Challenge;
  flow: VerificationFlow;
  busy: boolean;
  onVerify: (code: string) => void;
  onResend: () => void;
  onChangeDestination: () => void;
}) {
  const [digits, setDigits] = useState(blankCode);
  const notify = useSnackbar();
  const [now, setNow] = useState(Date.now);
  const inputs = useRef<(HTMLInputElement | null)[]>([]);
  const remaining = Math.max(0, Math.ceil((challenge.resendAt - now) / 1000));
  const expired = challenge.expiresAt <= now;
  const code = digits.join('');

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 500);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (expired) notify({ severity: 'warning', message: 'This code has expired. Request a new code.' });
  }, [expired, notify]);

  function putDigits(index: number, raw: string) {
    const typed = raw.replace(/\D/g, '').slice(0, 6);
    const start = typed.length === 6 ? 0 : index;
    if (!typed && raw) return;
    setDigits(current => {
      const next = [...current];
      if (!typed) next[index] = '';
      else [...typed.slice(0, 6 - start)].forEach((digit, offset) => { next[start + offset] = digit; });
      return next;
    });
    if (typed) inputs.current[Math.min(start + typed.length, 5)]?.focus();
  }

  function paste(event: ClipboardEvent<HTMLInputElement>, index: number) {
    event.preventDefault();
    putDigits(index, event.clipboardData.getData('text'));
  }

  function submit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (/^\d{6}$/.test(code) && !expired && !busy) onVerify(code);
  }

  return <Stack component="form" spacing={2} onSubmit={submit} noValidate>
    <Typography variant="body2" color="text.secondary">
      {flow === 'recovery' ? 'If an account matches, a recovery code is sent to ' : 'Enter the six-digit code sent to '}
      <strong>{challenge.destination}</strong>.
    </Typography>
    <Stack role="group" aria-label="Six-digit verification code" direction="row" spacing={.7}>
      {digits.map((digit, index) => <TextField key={index} size="small" value={digit}
        inputRef={(element: HTMLInputElement | null) => { inputs.current[index] = element; }}
        autoFocus={index === 0} disabled={busy}
        onChange={event => putDigits(index, event.target.value)}
        slotProps={{ htmlInput: {
          'aria-label': 'Digit ' + (index + 1), inputMode: 'numeric', autoComplete: index === 0 ? 'one-time-code' : 'off', maxLength: 6,
          onPaste: (event: ClipboardEvent<HTMLInputElement>) => paste(event, index),
          onFocus: (event: FocusEvent<HTMLInputElement>) => event.currentTarget.select(),
          onKeyDown: (event: KeyboardEvent<HTMLInputElement>) => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              inputs.current[index + (event.key === 'ArrowRight' ? 1 : -1)]?.focus();
            }
            if (event.key === 'Backspace' && !digit && index > 0) {
              event.preventDefault();
              putDigits(index - 1, '');
              inputs.current[index - 1]?.focus();
            }
          },
        } }}
        sx={{ flex: 1, minWidth: 0, '& input': { px: 0, textAlign: 'center', fontVariantNumeric: 'tabular-nums' } }} />)}
    </Stack>
    {expired && <Typography role="status" variant="body2" color="warning.main">This code has expired. Request a new code.</Typography>}
    <Button type="submit" variant="contained" size="large" disabled={busy || expired || code.length !== 6}>
      Verify OTP
    </Button>
    <Stack direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1, justifyContent: 'space-between' }}>
      <Button onClick={onResend} disabled={busy || remaining > 0} size="small">
        {remaining > 0 ? 'Resend OTP in ' + remaining + 's' : 'Resend OTP'}
      </Button>
      <Button onClick={onChangeDestination} disabled={busy} size="small">
        {flow === 'registration' ? 'Edit registration details' : 'Change email or mobile'}
      </Button>
    </Stack>
  </Stack>;
}
