'use client';

import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { liveDate, liveImageUrl, livePrice, readEvents, type LiveEvent, type LiveEventPage } from '../../data/liveEvents';
import { siteWidth } from '../../data/site';
import { HomeIcon } from './HomeControls';

export function FeaturedHero() {
  const [events, setEvents] = useState<LiveEvent[]>([]);
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);
  const slide = events[active];
  const count = events.length;

  useEffect(() => {
    const controller = new AbortController();
    readEvents<LiveEventPage>('?featured=true&pageSize=5', controller.signal)
      .then(result => setEvents(result.items)).catch(() => {});
    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (count < 2 || paused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive(index => (index + 1) % count), 6000);
    return () => window.clearInterval(timer);
  }, [count, paused]);

  return <Box component="section" aria-label="Featured events" aria-roledescription="carousel"
    onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
    onFocusCapture={() => setPaused(true)} onBlurCapture={e => { if (!e.currentTarget.contains(e.relatedTarget)) setPaused(false); }}
    sx={{ position: 'relative', color: 'common.white', bgcolor: 'site.feature', minHeight: { xs: 520, md: 636 }, display: 'grid', alignItems: 'end', overflow: 'hidden' }}>
    {slide?.mainImage && <Box component="img" src={liveImageUrl(slide.mainImage)} alt="" sx={{ position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover' }} />}
    <Box aria-hidden sx={{ position: 'absolute', inset: 0, background: slide?.mainImage ?
      'linear-gradient(0deg,rgba(11,21,16,.94),transparent 85%)' : 'linear-gradient(132deg,#153c38,#255ca5)' }} />
    <Stack spacing={1.5} sx={{ position: 'relative', width: 'calc(100% - 32px)', mx: 'auto', maxWidth: siteWidth, pb: { xs: 3, md: 4.5 } }}>
      {slide?.category && <Typography sx={{ fontWeight: 650 }}>{slide.category}</Typography>}
      <Typography component="h1" sx={{ fontSize: { xs: 'clamp(2rem,7.8vw,3rem)', md: '3.5rem' }, fontWeight: 750, lineHeight: 1.1 }}>
        {slide?.name ?? 'Find your next event'}
      </Typography>
      <Typography>{slide ? [slide.startsAt && liveDate(slide.startsAt), slide.venue,
        slide.startingPrice !== null && 'From ' + livePrice(slide.startingPrice)].filter(Boolean).join(' · ') :
        'Discover events, movies, sports and experiences on Ticketwale.'}</Typography>
      <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', alignItems: 'center' }}>
        <Button variant="contained" component={Link} href={slide ? '/events/' + slide.id : '/events'}>{slide ? 'View Event' : 'Explore Events'}</Button>
        {count > 1 && <Box sx={{ ml: 'auto' }}>
          <IconButton color="inherit" aria-label="Previous featured event" onClick={() => setActive(index => (index + count - 1) % count)}><HomeIcon name="back" size={20} /></IconButton>
          <IconButton color="inherit" aria-label="Next featured event" onClick={() => setActive(index => (index + 1) % count)}><HomeIcon name="forward" size={20} /></IconButton>
        </Box>}
      </Stack>
    </Stack>
  </Box>;
}
