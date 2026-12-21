'use client';

import { Button, Stack } from '@mui/material';
import { usePublicAuth } from './PublicAuthProvider';

export function OrganizerAuthActions() {
  const { openAuth } = usePublicAuth();
  return <Stack direction="row" useFlexGap sx={{ gap: 1.2, flexWrap: 'wrap' }}>
    <Button variant="contained" onClick={() => openAuth({ context: 'organizer', tab: 'signup' })}
      sx={{ borderRadius: '999px', px: 2.25 }}>Sign Up</Button>
    <Button variant="outlined" onClick={() => openAuth({ context: 'organizer' })}
      sx={{ borderRadius: '999px', px: 2.25 }}>Sign In</Button>
  </Stack>;
}
