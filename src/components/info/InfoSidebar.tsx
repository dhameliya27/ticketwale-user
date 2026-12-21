'use client';

import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { INFO_NAV } from '../../data/info';
import { InfoIcon } from './InfoIcon';

export function InfoSidebar() {
  const pathname = usePathname();
  return (
    <Box component="aside" sx={{ minWidth: 0, display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
      bgcolor: 'background.default', borderColor: 'divider', borderRight: { md: '1px solid' }, borderBottom: { xs: '1px solid', md: 0 },
      borderRightColor: 'divider', borderBottomColor: 'divider', py: { xs: 1.25, md: 3.5 }, px: 2,
      position: { xs: 'static', md: 'sticky' }, top: 72, alignSelf: 'start', height: { md: 'calc(100vh - 72px)' },
      overflowY: { md: 'auto' } }}>
      <Box component="nav" aria-label="Help, reading and policies"
        sx={{ display: { xs: 'flex', md: 'block' }, gap: 1, overflowX: { xs: 'auto', md: 'visible' }, scrollbarWidth: 'none' }}>
        {INFO_NAV.map(({ title, links }) => (
          <Box key={title} sx={{ display: { xs: 'contents', md: 'block' }, '& + &': { mt: { md: 3.25 } } }}>
            <Typography component="h2" sx={{ display: { xs: 'none', md: 'block' }, color: 'text.secondary', ml: 1, mb: 1,
              textTransform: 'uppercase', letterSpacing: '.14em', fontSize: '0.6875rem' }}>{title}</Typography>
            <Box component="ul" sx={{ display: { xs: 'contents', md: 'grid' }, gap: .25, listStyle: 'none', m: 0, p: 0 }}>
              {links.map(([label, href]) => {
                const current = pathname === href || pathname.startsWith(href + '/');
                return (
                  <Box component="li" key={label}>
                    <Box component={Link} href={href} aria-current={current ? 'page' : undefined}
                      sx={{ px: 1.5, height: { xs: 34, md: 38 }, display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                        border: '1px solid', color: 'text.primary', borderColor: current ? 'site.accentBorder' : { xs: 'divider', md: 'transparent' },
                        bgcolor: current ? 'site.accent' : undefined, whiteSpace: 'nowrap', textDecoration: 'none',
                        borderRadius: { xs: '999px', md: '8px' }, fontSize: '0.8125rem', fontWeight: 500,
                        '&:hover': { bgcolor: 'background.paper' }, transition: 'background-color 140ms',
                        '& svg': { display: { xs: 'none', md: 'block' } } }}>
                      {label}<InfoIcon name="ChevronRight" size={13} />
                    </Box>
                  </Box>
                );
              })}
            </Box>
          </Box>
        ))}
      </Box>
      <Typography sx={{ ml: 1, mt: 3, color: 'text.secondary', fontSize: '0.6875rem', display: { xs: 'none', md: 'block' } }}>
        © 2026 Ticketwale. All rights reserved.
      </Typography>
    </Box>
  );
}
