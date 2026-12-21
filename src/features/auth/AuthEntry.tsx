'use client';

import { Box, Button, Paper, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useRef } from 'react';
import { usePublicAuth } from './PublicAuthProvider';

export function AuthEntry({ next }: { next?: string }) {
  const { openAuth } = usePublicAuth();
  const opened = useRef(false);
  useEffect(() => {
    if (opened.current) return;
    opened.current = true;
    openAuth({ context: 'user', returnTo: next, exitToHome: true, restore: true });
  }, [next, openAuth]);

  return <Box sx={{ minHeight: '100svh', display: 'grid', placeItems: 'center', position: 'relative', p: 2 }}>
    <Image src="/images/hero/navratri.webp" alt="" fill priority sizes="100vw" style={{ objectFit: 'cover' }} />
    <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(15,16,14,.76)' }} />
    <Paper sx={{ position: 'relative', p: 3, width: '100%', maxWidth: 390 }}>
      <Stack spacing={2}>
        <Typography component="h1" variant="h5">Welcome to Ticketwale</Typography>
        <Button variant="contained" onClick={() => openAuth({ context: 'user', returnTo: next, exitToHome: true })}>Sign In</Button>
        <Button component={Link} href="/">Return to Website</Button>
      </Stack>
    </Paper>
  </Box>;
}
