'use client';

import { Alert, Box, Button, IconButton, MenuItem, Paper, Stack, SvgIcon, TextField, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState, type SubmitEvent } from 'react';
import { brand } from '../../data/site';

const countryCodes = [
  { label: 'India', code: '+91' },
  { label: 'United States', code: '+1' },
  { label: 'United Kingdom', code: '+44' },
  { label: 'United Arab Emirates', code: '+971' },
];

const bannerTiles = ['/images/categories/sports.webp', '/images/categories/concerts.webp', '/images/categories/movies.webp'];

export function SignInPreview({ verification = false }: { verification?: boolean }) {
  const router = useRouter();
  const [phone, setPhone] = useState('');
  const [countryCode, setCountryCode] = useState('+91');
  const [message, setMessage] = useState('');
  function continuePreview(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!/^\d{10}$/.test(phone)) {
      setMessage('Enter a valid 10-digit mobile number.');
      return;
    }
    router.push('/verify-otp');
  }

  return (
    <Box sx={{ minHeight: '100svh', display: 'grid', placeItems: 'center', overflow: 'hidden', position: 'relative', px: 2, py: { xs: 8, sm: 6 } }}>
      <Image src="/images/hero/navratri.webp" alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', objectPosition: '50% 30%' }} />
      <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(15,16,14,.76)' }} />
      <IconButton component={Link} href="/" aria-label="Close and return home"
        sx={{ position: 'absolute', top: 16, right: 16, bgcolor: 'background.paper' }}>
        <SvgIcon><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth={2} /></SvgIcon>
      </IconButton>
      <Paper sx={{ overflow: 'hidden', position: 'relative', width: '100%', maxWidth: 430, border: 1, borderColor: 'divider', borderRadius: '20px' }} elevation={12}>
        <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', height: { xs: 125, sm: 155 },
          '&::after': { content: '""', position: 'absolute', inset: 0, bgcolor: '#10100e70' } }}>
          {bannerTiles.map((src) => <Box key={src} sx={{ position: 'relative' }}><Image src={src} alt="" fill sizes="145px" style={{ objectFit: 'cover' }} /></Box>)}
          <Box sx={{ zIndex: 1, position: 'absolute', inset: 0, display: 'grid', placeItems: 'center' }}>
            <Image src={brand.logo} alt={brand.name} width={134} height={43} style={{ objectFit: 'contain' }} />
          </Box>
        </Box>
        {verification ? (
          <Stack spacing={2} sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Typography component="h1" variant="h4">Enter OTP</Typography>
            <Alert severity="info">This screen previews verification. No code was sent and sign-in is unavailable here.</Alert>
            <Stack role="group" aria-label="One-time password preview" direction="row" spacing={.65}>
              {[1, 2, 3, 4, 5, 6].map((digit) => <TextField disabled key={digit} size="small"
                slotProps={{ htmlInput: { 'aria-label': 'Digit ' + digit } }} sx={{ flex: 1, minWidth: 0 }} />)}
            </Stack>
            <Button component={Link} href="/login" variant="contained">Back to Sign In</Button>
          </Stack>
        ) : (
          <Stack component="form" onSubmit={continuePreview} noValidate spacing={2} sx={{ p: { xs: 2.5, sm: 4 } }}>
            <Typography component="h1" variant="h4">Welcome to Ticketwale</Typography>
            <Typography color="text.secondary">Preview the sign-in flow with a sample mobile number. No SMS is sent.</Typography>
            <Stack direction="row" spacing={1}>
              <TextField select label="Country code" value={countryCode} onChange={(event) => setCountryCode(event.target.value)}
                size="small" sx={{ width: { xs: 90, sm: 115 }, flexShrink: 0 }}>
                {countryCodes.map(({ label, code }) => <MenuItem key={code} value={code} aria-label={label + ' ' + code}>{code}</MenuItem>)}
              </TextField>
              <TextField type="tel" label="Mobile number" size="small" fullWidth value={phone}
                onChange={(event) => { setPhone(event.target.value.replace(/\D/g, '').slice(0, 10)); setMessage(''); }}
                error={Boolean(message)} helperText={message} slotProps={{ htmlInput: { inputMode: 'numeric', autoComplete: 'off' } }} />
            </Stack>
            <Button variant="contained" type="submit" size="large">Continue</Button>
            <Typography variant="caption" color="text.secondary" sx={{ '& a': { color: 'primary.main' } }}>
              <Link href="/terms-of-service">Terms of Service</Link> and <Link href="/privacy-policy">Privacy Policy</Link>
            </Typography>
          </Stack>
        )}
      </Paper>
    </Box>
  );
}
