'use client';

import { Box } from '@mui/material';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import { PublicAuthProvider } from '../features/auth/PublicAuthProvider';
import { SiteHeader } from './SiteHeader';

const infoSections = new Set(['blog', 'contact-us', 'faq', 'privacy-policy', 'terms-of-service', 'refund-policy']);

export function SiteLayout({ children, footer }: { children: ReactNode; footer: ReactNode }) {
  const [, section, , action] = usePathname().split('/');
  const booking = section === 'book' || (section === 'sports' && (action === 'book' || action === 'checkout'));
  const auth = section === 'login' || section === 'verify-otp';
  const plain = infoSections.has(section) || section === 'about';
  return (
    <PublicAuthProvider>
      <Box component="a" href="#main" sx={{ position: 'fixed', top: 8, left: 8, p: 1, transform: 'translateY(-160%)',
        zIndex: 2000, bgcolor: 'primary.main', color: 'primary.contrastText', '&:focus': { transform: 'none' } }}>Skip to content</Box>
      {!booking && !auth && <SiteHeader plain={plain} />}
      <Box component="main" id="main" sx={{ minHeight: '60vh', minWidth: 0 }}>{children}</Box>
      {!booking && !auth && !infoSections.has(section) && footer}
    </PublicAuthProvider>
  );
}
