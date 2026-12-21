import { Box, Typography } from '@mui/material';
import Link from 'next/link';
import { siteWidth } from '../../data/site';
import { HomeIcon } from './HomeControls';

export const frame = { maxWidth: siteWidth + 30, mx: 'auto', width: '100%', px: '15px' };
export const sections = { ...frame, py: { xs: 4.5, md: 5 } };

interface HeadingProps {
  id: string;
  title: string;
  subtitle: string;
  href?: string;
  arrow?: boolean;
}

export function HomeHeading({ id, title, subtitle, href, arrow }: HeadingProps) {
  return (
    <Box sx={{
      mb: 2.5,
      '& a': { color: 'inherit', textDecoration: 'none' },
      '& a:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
    }}>
      <Typography id={id} component="h2" sx={{
        display: 'flex', alignItems: 'center', gap: 0.5, fontWeight: 650,
        fontSize: { xs: 24, sm: 28 }, lineHeight: 1.15, letterSpacing: '-0.01em', mb: 0.5,
      }}>
        {href ? <Link href={href}>{title}</Link> : title}
        {(href || arrow) && <HomeIcon name="right" />}
      </Typography>
      <Typography sx={{ color: 'text.secondary', fontSize: { xs: 15, sm: 18 } }}>{subtitle}</Typography>
    </Box>
  );
}
