import Image from 'next/image';
import Link from 'next/link';
import { Box, Button, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import type { CatalogItem } from '../../data/catalog';
import { BrandLogo } from '../../theme/BrandLogo';
import { ThemeToggle } from '../../theme/ThemeToggle';
import { Icon } from '../discovery/Icon';

export const selectionHeading = { fontSize: { xs: '1.15rem', md: '1rem' }, fontWeight: 800 } as const;
export const summaryCard = { p: 2, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '12px' } as const;

export function BookingShell({ backHref, children, summary }: { backHref: string; children: ReactNode; summary: ReactNode }) {
  return <Stack sx={{ minHeight: '100vh', overflow: 'hidden' }}>
    <Box sx={{ flexGrow: 1, display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'repeat(2,minmax(0,1fr))' } }}>
      <Box sx={{ px: { xs: 2, md: 4, lg: 7 }, pt: { xs: 2, md: 3.5 }, pb: 4 }}>
        <Stack sx={{ gap: 3, width: '100%', maxWidth: 494, ml: { md: 'auto' }, mr: { xs: 'auto', md: 0 } }}>
          <Stack sx={{ alignItems: "center", gap: 1 }} direction="row">
            <Button component={Link} href={backHref} aria-label="Go back" color="inherit" sx={{ minWidth: 40, width: 40 }}><Icon name="back" /></Button>
            <Link href="/" aria-label="Ticketwale home"><BrandLogo width={95} height={28} /></Link>
            <Box sx={{ ml: 'auto' }}><ThemeToggle /></Box>
          </Stack>
          {children}
        </Stack>
      </Box>
      <Box component="aside" aria-label="Order summary" sx={{ bgcolor: 'background.paper', px: 2, py: { xs: 3, md: 3.5 }, borderTop: { xs: '1px solid', md: 'none' }, borderLeft: { md: '1px solid' }, borderColor: 'divider' }}>
        <Stack sx={{ gap: 1.25, width: '100%', maxWidth: { xs: 494, md: 565 }, mx: { xs: 'auto', md: 0 } }}>{summary}</Stack>
      </Box>
    </Box>
    <Stack component="footer" direction="row" useFlexGap sx={{ alignItems: "center", justifyContent: "center", flexWrap: "wrap", gap: 2,  borderTop: '1px solid', borderColor: 'divider', py: 2, px: 2, textAlign: 'center' }}>
      <Stack sx={{ alignItems: "center", gap: 0.7 }} direction="row"><Icon name="shield" color="primary" sx={{ fontSize: 17 }} /><Typography variant="caption">Booking preview</Typography></Stack>
      {[['Privacy', '/privacy-policy'], ['Terms & Conditions', '/terms-of-service'], ['Refund Policy', '/refund-policy']].map(([label, href]) =>
        <Box key={href} component={Link} href={href} sx={{ fontSize: '0.75rem', color: 'text.secondary', '&:hover': { color: 'primary.main' } }}>{label}</Box>)}
    </Stack>
  </Stack>;
}

export function Estimate({ item, date }: { item: CatalogItem; date?: string }) {
  return <Stack sx={{ ...summaryCard, gap: 1.2 }}>
    <Stack sx={{ gap: 1.2, justifyContent: "space-between" }} direction="row">
      <Box sx={{ overflowWrap: 'anywhere' }}><Typography variant="caption" color="text.secondary">By {item.organizer}</Typography><Typography component="h2" variant="subtitle1">{item.title}</Typography></Box>
      <Box sx={{ position: 'relative', width: 100, height: 70, flexShrink: 0, overflow: 'hidden', borderRadius: '8px' }}>
        <Image src={item.poster} alt="" fill sizes="100px" style={{ objectFit: 'cover' }} />
      </Box>
    </Stack>
    <Stack sx={{ gap: 0.7,  borderTop: '1px dashed', borderColor: 'divider', pt: 1 }}>
      {date && <Stack sx={{ alignItems: "center", gap: 0.75 }} direction="row"><Icon name="calendar" sx={{ fontSize: 16 }} /><Typography variant="caption">{date}</Typography></Stack>}
      <Stack sx={{ alignItems: "center", gap: 0.75 }} direction="row"><Icon name="map" sx={{ fontSize: 16, flexShrink: 0 }} /><Typography variant="caption">{item.address}</Typography></Stack>
    </Stack>
  </Stack>;
}
