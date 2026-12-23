'use client';

import { Avatar, Button, Divider, Menu, MenuItem, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState, type MouseEvent } from 'react';
import { accountLinks, usePublicAuth } from './PublicAuthProvider';
import { useSnackbar } from '../../components/feedback/SnackbarProvider';

export function AuthHeaderActions() {
  const organizer = usePathname() === '/about';
  const { user, loading, openAuth, signOut } = usePublicAuth();
  const [anchor, setAnchor] = useState<HTMLElement | null>(null);
  const [busy, setBusy] = useState(false);
  const notify = useSnackbar();

  const showMenu = (event: MouseEvent<HTMLElement>) => {
    setAnchor(event.currentTarget);
  };

  async function logout() {
    setBusy(true);
    try {
      await signOut();
      setAnchor(null);
    } catch (error) {
      notify({ severity: 'error', message: error instanceof Error ? error.message : 'Logout failed. Please try again.' });
    } finally {
      setBusy(false);
    }
  }

  if (loading && !user) return null;
  if (!user) return <Button variant="outlined" size="small"
    sx={{ borderRadius: '999px', whiteSpace: 'nowrap', bgcolor: 'site.accent', borderColor: 'site.accentBorder', px: { xs: 1, sm: 2 } }}
    onClick={() => openAuth({ context: organizer ? 'organizer' : 'user' })}>Sign In</Button>;

  return <>
    <Button variant="outlined" size="small" aria-label="Open profile menu" aria-haspopup="menu" aria-expanded={Boolean(anchor)}
      onClick={showMenu} sx={{ gap: .9, borderRadius: '999px', whiteSpace: 'nowrap', minWidth: 0, px: { xs: .6, sm: 1.25 } }}>
      <Avatar sx={{ width: 23, height: 23, bgcolor: 'primary.main', color: 'primary.contrastText', fontSize: 13 }}>
        {user.name.trim().charAt(0).toUpperCase()}
      </Avatar>
      <Typography component="span" variant="body2" sx={{ display: { xs: 'none', sm: 'inline' }, maxWidth: 110, textOverflow: 'ellipsis', overflow: 'hidden' }}>
        {user.name}
      </Typography>
    </Button>
    <Menu anchorEl={anchor} open={Boolean(anchor)} onClose={() => { if (!busy) setAnchor(null); }}
      slotProps={{ paper: { sx: { maxWidth: 'min(320px, 92vw)', minWidth: 185, border: 1, borderColor: 'divider' } } }}>
      <Stack sx={{ px: 2, pt: .8, pb: 1 }}>
        <Typography sx={{ fontWeight: 750, overflowWrap: 'anywhere' }}>{user.name}</Typography>
        <Typography variant="body2" color="text.secondary" sx={{ overflowWrap: 'anywhere' }}>{user.email}</Typography>
      </Stack>
      <Divider />
      {accountLinks.map(({ label, href }) => <MenuItem key={href} component={Link} href={href} onClick={() => setAnchor(null)}>{label}</MenuItem>)}
      <MenuItem onClick={() => void logout()} disabled={busy}>{busy ? 'Logging out…' : 'Logout'}</MenuItem>
    </Menu>
  </>;
}
