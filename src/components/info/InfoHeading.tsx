import Typography from '@mui/material/Typography';
import type { ReactNode } from 'react';

export function InfoHeading({ eyebrow, children }: { eyebrow?: string; children: ReactNode }) {
  return (
    <>
      {eyebrow && <Typography component="p" sx={{ color: 'primary.main', fontSize: '0.6875rem', fontWeight: 700,
        letterSpacing: '.14em', textTransform: 'uppercase', mb: 1.5 }}>{eyebrow}</Typography>}
      <Typography component="h1" variant="h1" sx={{ fontSize: 'clamp(2.25rem, 6.2vw, 4rem)', fontWeight: 800, lineHeight: 1.02,
        letterSpacing: '-.035em', mb: 3.5, overflowWrap: 'anywhere' }}>{children}</Typography>
    </>
  );
}
