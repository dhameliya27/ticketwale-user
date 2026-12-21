'use client';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { accountLinks, usePublicAuth } from './PublicAuthProvider';

const copy = {
  profile: { title: 'My Profile', message: 'Your Ticketwale account details.' },
  bookings: { title: 'My Bookings', message: 'Bookings will appear here once booking services are available.' },
  tickets: { title: 'My Tickets', message: 'Issued tickets will appear here once ticket services are available.' },
} as const;

export function AccountPage({ section }: { section: keyof typeof copy }) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, loading, error, refresh } = usePublicAuth();
  const [checkedPath, setCheckedPath] = useState('');
  const checking = loading || checkedPath !== pathname;
  useEffect(() => {
    let mounted = true;
    void refresh().then(() => { if (mounted) setCheckedPath(pathname); });
    return () => { mounted = false; };
  }, [pathname, refresh]);
  useEffect(() => {
    if (!checking && !user && !error) router.replace('/login?' + new URLSearchParams({ next: pathname }));
  }, [checking, error, pathname, router, user]);

  return <Box sx={{ mx: 'auto', maxWidth: 930, px: 2, py: { xs: 4, md: 7 } }}>
    {checking ? <CircularProgress aria-label="Checking your session" size={24} /> :
      error ? <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
        <Alert severity="error">{error}</Alert><Button onClick={() => void refresh()}>Try Again</Button>
      </Stack> : !user ? <Typography role="status">Sign in to view your account.</Typography> :
        <Stack spacing={2.5}>
          <Stack component="nav" aria-label="Account navigation" direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 1 }}>
            {accountLinks.map(({ label, href }) => <Button key={href} component={Link} href={href}
              variant={pathname === href ? 'contained' : 'outlined'} aria-current={pathname === href ? 'page' : undefined}>{label}</Button>)}
          </Stack>
          <Typography component="h1" variant="h3">{copy[section].title}</Typography>
          <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack spacing={1.5}>
              <Typography color="text.secondary">{copy[section].message}</Typography>
              {section === 'profile' && <>
                <Typography sx={{ overflowWrap: 'anywhere' }}><strong>Name</strong> {user.name}</Typography>
                <Typography sx={{ overflowWrap: 'anywhere' }}><strong>Email address</strong> {user.email}</Typography>
              </>}
            </Stack>
          </Paper>
        </Stack>}
  </Box>;
}
