'use client';

import { Alert, Box, Button, CircularProgress, Paper, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { accountLinks, usePublicAuth } from './PublicAuthProvider';
import { AccountHistory } from './AccountHistory';

const copy = {
  profile: { title: 'My Profile', message: 'Your Ticketwale account details.' },
  bookings: { title: 'My Bookings' },
  tickets: { title: 'My Tickets' },
} as const;

export function AccountPage({ section, id }: { section: keyof typeof copy; id?: string }) {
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
    if (!checking && !user && !error) router.replace('/login?' + new URLSearchParams({ next: '/account/' + section }));
  }, [checking, error, router, section, user]);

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
          {section === 'profile' ? <Paper variant="outlined" sx={{ p: { xs: 2, sm: 3 } }}>
            <Stack spacing={1.5}>
              <Typography color="text.secondary">{copy.profile.message}</Typography>
              <Typography sx={{ overflowWrap: 'anywhere' }}><strong>Name</strong> {user.name}</Typography>
              <Typography sx={{ overflowWrap: 'anywhere' }}><strong>Email address</strong> {user.email}</Typography>
            </Stack>
          </Paper> : <AccountHistory key={section + (id ?? '')} section={section} id={id} userKey={user.email} />}
        </Stack>}
  </Box>;
}
