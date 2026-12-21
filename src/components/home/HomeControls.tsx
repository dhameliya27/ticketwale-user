'use client';

import { Box, IconButton, Stack, SvgIcon } from '@mui/material';
import { Children, useEffect, useRef, useState, type ReactNode } from 'react';

const iconPaths = {
  left: 'm15 18-6-6 6-6',
  right: 'm9 18 6-6-6-6',
  forward: 'M4 12h15m-6-6 6 6-6 6',
  back: 'M20 12H5m6 6-6-6 6-6',
  pin: 'M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Zm-5 0a3 3 0 1 0-6 0 3 3 0 0 0 6 0Z',
  calendar: 'M8 3v4m8-4v4M4 10h16m-14-5h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2Z',
  users: 'M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2m20 0v-2a4 4 0 0 0-3-3.9m-5-8.2a4 4 0 0 1 0 7.6M13 8a4 4 0 1 1-8 0 4 4 0 0 1 8 0Z',
};

export function HomeIcon({ name, size = 17 }: { name: keyof typeof iconPaths; size?: number }) {
  return <SvgIcon aria-hidden="true" sx={{ fontSize: size, flexShrink: 0 }}>
    <path d={iconPaths[name]} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" />
  </SvgIcon>;
}

export const lightBorderButton = { border: 1, borderColor: 'divider', borderRadius: '6px', color: 'text.primary' };

export function CarouselDots({ count, active }: { count: number; active: number }) {
  return (
    <Stack direction="row" aria-hidden="true" sx={{ alignItems: 'center', gap: 0.75 }}>
      {Array.from({ length: count }, (_, index) =>
        <Box key={index} sx={{ width: index === active ? 12 : 5, height: 5, borderRadius: 3, bgcolor: index === active ? 'text.primary' : 'text.disabled' }} />)}
    </Stack>
  );
}

interface CarouselProps {
  label: string;
  columns: { phone: number; tablet: number; desktop: number };
  children: ReactNode;
}

export function HomeCarousel({ label, columns, children }: CarouselProps) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ active: 0, count: 1 });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    const updatePosition = () => {
      const viewport = element.clientWidth;
      if (!viewport) return;
      const distance = element.scrollWidth - viewport;
      const count = Math.ceil(Math.max(0, distance - 2) / viewport) + 1;
      const active = distance - element.scrollLeft <= 2 ? count - 1 : Math.round(element.scrollLeft / viewport);
      setPosition((prior) => prior.active === active && prior.count === count ? prior : { active, count });
    };
    const observer = new ResizeObserver(updatePosition);
    observer.observe(element);
    element.addEventListener('scroll', updatePosition, { passive: true });
    updatePosition();
    return () => {
      observer.disconnect();
      element.removeEventListener('scroll', updatePosition);
    };
  }, [children]);

  function shift(direction: number) {
    const element = track.current;
    if (!element) return;
    element.scrollBy({
      left: direction * element.clientWidth,
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
    });
  }

  return (
    <Box role="region" aria-roledescription="carousel" aria-label={label}>
      <Box ref={track} tabIndex={0} sx={{
        '--home-columns': columns.phone,
        '--home-gap': '14px',
        '@media (min-width: 768px)': { '--home-columns': columns.tablet, '--home-gap': columns.desktop === 5 ? '16px' : '24px' },
        '@media (min-width: 1200px)': { '--home-columns': columns.desktop },
        display: 'flex', gap: 'var(--home-gap)', overflowX: 'auto', scrollSnapType: 'x mandatory', scrollbarWidth: 'none',
        '&::-webkit-scrollbar': { display: 'none' },
      }}>
        {Children.map(children, (child) => <Box sx={{
          minWidth: 0, flex: '0 0 calc((100% + var(--home-gap)) / var(--home-columns) - var(--home-gap))',
          scrollSnapAlign: 'start',
        }}>{child}</Box>)}
      </Box>
      <Stack direction="row" sx={{ gap: 1.25, mt: 3, alignItems: 'center', justifyContent: 'center' }}>
        <IconButton size="small" sx={lightBorderButton} aria-label={`Previous ${label.toLowerCase()}`}
          onClick={() => shift(-1)} disabled={position.active === 0}><HomeIcon name="back" /></IconButton>
        <CarouselDots count={position.count} active={position.active} />
        <IconButton size="small" sx={lightBorderButton} aria-label={`Next ${label.toLowerCase()}`}
          onClick={() => shift(1)} disabled={position.active >= position.count - 1}><HomeIcon name="forward" /></IconButton>
      </Stack>
    </Box>
  );
}
