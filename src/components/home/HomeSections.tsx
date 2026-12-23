'use client';

import { Box, Button, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { LiveEvents } from '../discovery/LiveEvents';
import { siteWidth } from '../../data/site';
import { experienceShortcuts } from './homeData';

export function HomeSections() {
  return <>
    <Stack component="section" spacing={2} sx={{ width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto', py: 4 }}>
      <Typography component="h2" variant="h5">Explore Experiences</Typography>
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
        {experienceShortcuts.map(shortcut => <Button key={shortcut.href} component={Link} href={shortcut.href}
          variant="outlined" color="inherit" sx={{ px: 2, gap: 1, borderColor: 'divider' }}>
          <Box component="img" src={shortcut.image} alt="" width={34} height={34} />
          {shortcut.label}
        </Button>)}
      </Stack>
    </Stack>
    <Box id="trending" sx={{ mx: { xs: 1, md: 2 }, bgcolor: 'site.muted', borderRadius: 4 }}>
      <LiveEvents title="Featured Events" featured />
    </Box>
    <LiveEvents title="Coming Up" upcoming />
    <LiveEvents />
  </>;
}
