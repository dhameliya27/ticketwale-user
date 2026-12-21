'use client';

import Button from '@mui/material/Button';
import Link from 'next/link';
import type { ReactNode } from 'react';
import { InfoIcon } from './InfoIcon';

export function InfoButton({ href, children, tone = 'lime' }: {
  href: string;
  children: ReactNode;
  tone?: 'lime' | 'white' | 'outlined';
}) {
  return (
    <Button component={Link} href={href} variant={tone === 'outlined' ? 'outlined' : 'contained'}
      endIcon={<InfoIcon name="ArrowUpRight" size={14} />}
      sx={{
        borderRadius: '999px', px: 2.5, minHeight: 40, fontSize: '0.8rem', fontWeight: 700,
        ...(tone === 'white' && { bgcolor: '#fff', color: '#161815', '&:hover': { bgcolor: '#e9ece2' } }),
        ...(tone === 'outlined' && { borderColor: '#161815', color: '#161815', '&:hover': { bgcolor: '#161815', color: '#fff' } }),
      }}>
      {children}
    </Button>
  );
}
