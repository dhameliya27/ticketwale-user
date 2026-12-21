'use client';

import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { bookingHref, itemHref } from '../../data/catalog';
import { formatPrice, siteWidth } from '../../data/site';
import { featuredSlides } from './homeData';
import { HomeIcon } from './HomeControls';

const fullFrame = { maxWidth: siteWidth + 30, px: '15px', mx: 'auto', width: '100%' };

export function FeaturedHero() {
  const [active, setActive] = useState(0);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const count = featuredSlides.length;
  const slide = featuredSlides[active];

  useEffect(() => {
    if (count < 2 || hovered || focused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const timer = window.setInterval(() => setActive((position) => (position + 1) % count), 6000);
    return () => window.clearInterval(timer);
  }, [count, hovered, focused]);

  if (!slide) return null;

  function shift(offset: number) {
    setActive((position) => (position + offset + count) % count);
  }

  return (
    <Box
      component="section"
      aria-roledescription="carousel"
      aria-label="Featured events"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget)) setFocused(false);
      }}
      sx={{ position: 'relative', overflow: 'hidden', bgcolor: '#2282d1', color: '#fff' }}
    >
      <Box sx={{ position: 'relative', minHeight: { xs: 520, md: 636 }, display: 'flex', alignItems: 'end' }}>
        {featuredSlides.map((entry, index) => (
          <Box
            key={entry.item.id}
            aria-hidden={index !== active}
            sx={{
              position: 'absolute',
              inset: 0,
              opacity: index === active ? 1 : 0,
              transition: 'opacity 360ms ease',
              '@media (prefers-reduced-motion: reduce)': { transition: 'none' },
              '& img': { objectFit: 'cover', objectPosition: 'top center' },
            }}
          >
            <Image src={entry.image} alt={entry.alt} fill preload={index === 0} sizes="100vw" />
          </Box>
        ))}
        <Box aria-hidden="true" sx={{
          position: 'absolute',
          inset: 'auto 0 0',
          height: { xs: 245, md: 220 },
          background: 'linear-gradient(180deg, #2282d100, #2282d133 10%, #2282d166 30%, #2282d1a6 65%, #2282d1e6 85%, #2282d1)',
          backdropFilter: 'blur(2px)',
        }} />
        <Box sx={{ ...fullFrame, position: 'relative', zIndex: 1, pb: { xs: 3, md: 4.5 } }}>
          <Box sx={{ maxWidth: { md: 'calc(100% - 325px)' } }}>
            <Stack direction="row" sx={{
              flexWrap: 'wrap', alignItems: 'center', gap: { xs: 0.8, md: 1.4 }, mb: 1,
              '& > :not(:first-of-type)': { borderLeft: '1px solid #fff9', pl: 1 },
            }}>
              {slide.tags.map((tag) => <Typography key={tag} component="span" sx={{ fontSize: { xs: 13, sm: 18 }, fontWeight: 500 }}>{tag}</Typography>)}
            </Stack>
            <Typography component="h1" sx={{
              fontSize: { xs: 'clamp(2rem, 7.8vw, 3rem)', md: '3.5rem' }, fontWeight: 700,
              lineHeight: 1.1, mb: 1.75, letterSpacing: '-0.01em', textWrap: 'balance',
            }}>
              {slide.item.title}
            </Typography>
            <Stack direction="row" sx={{ alignItems: 'center', flexWrap: 'wrap', gap: '8px 16px' }}>
              <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                <Image src="/images/icons/location-two.svg" alt="" width={18} height={18} />
                <Typography component="span" sx={{ fontSize: 13 }}>{slide.item.venue}, {slide.item.city}</Typography>
              </Stack>
              <Box aria-hidden="true" sx={{ width: 3, height: 3, borderRadius: '50%', bgcolor: '#ffffffb7', display: { xs: 'none', sm: 'block' } }} />
              <Stack direction="row" sx={{ alignItems: 'center', gap: 1 }}>
                <Image src="/images/icons/date.svg" alt="" width={18} height={18} />
                <Typography component="span" sx={{ fontSize: 13 }}>
                  {slide.item.when.replace(/, (?=\d{1,2}:)/, ' at ').replace(/\b[ap]m\b/i, (period) => period.toUpperCase())}
                </Typography>
              </Stack>
            </Stack>
            {count > 1 && <Stack direction="row" sx={{ mt: 2, alignItems: 'center', gap: 0.5 }}>
              <IconButton size="small" aria-label="Previous slide" onClick={() => shift(-1)} sx={{ color: 'inherit' }}><HomeIcon name="left" /></IconButton>
              {featuredSlides.map((entry, index) => (
                <Box
                  component="button"
                  type="button"
                  key={entry.item.id}
                  aria-label={`Go to slide ${index + 1}`}
                  aria-current={index === active}
                  onClick={() => setActive(index)}
                  sx={{
                    cursor: 'pointer', color: '#fff', bgcolor: 'transparent', border: 0, p: 0, height: 24,
                    width: index === active ? 24 : 14, display: 'grid', placeItems: 'center',
                    '&::before': { content: '""', height: 4, width: index === active ? 18 : 4, bgcolor: index === active ? '#fff' : '#ffffff88', borderRadius: 9 },
                  }}
                />
              ))}
              <IconButton size="small" aria-label="Next slide" onClick={() => shift(1)} sx={{ color: 'inherit' }}><HomeIcon name="right" /></IconButton>
            </Stack>}
          </Box>
        </Box>
      </Box>
      <Box component="aside" aria-label="Pricing" sx={{
        position: { xs: 'relative', md: 'absolute' }, zIndex: 2, bottom: 0,
        right: { md: `max(15px, calc((100% - ${siteWidth}px) / 2))` },
        width: { xs: 'calc(100% - 30px)', sm: 350, md: 297 }, maxWidth: { xs: 345, md: 'none' },
        ml: 'auto', mr: { xs: '15px', md: 0 },
        aspectRatio: { xs: '387 / 248', md: 'auto' }, height: { md: 170 }, color: '#161815',
        background: 'url(/images/icons/Subtract.png) top center / 100% auto no-repeat',
        display: 'grid', gridTemplateRows: { xs: '49% 51%', md: '94px 76px' }, alignItems: 'center',
      }}>
        <Box sx={{ px: { xs: 2, sm: 2.5 } }}>
          <Typography sx={{ fontSize: 10, fontWeight: 700, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Starting at</Typography>
          <Typography component="strong" sx={{ fontSize: 23, fontWeight: 700, lineHeight: 1.2 }}>{formatPrice(slide.item.price)}</Typography>
          <Typography component="span" sx={{ ml: 0.75, fontSize: 12, color: '#62665f' }}>/ person</Typography>
        </Box>
        <Stack direction="row" sx={{ gap: 1, px: { xs: 2, sm: 2.5 }, minWidth: 0, alignSelf: { md: 'start' }, pt: { md: '12px' } }}>
          <Button component={Link} href={bookingHref(slide.item)} variant="contained" endIcon={<HomeIcon name="forward" />}
            sx={{ fontWeight: 650, flex: 1, minHeight: 44, whiteSpace: 'nowrap', px: 1, fontSize: 13, borderRadius: 999 }}>
            Book Tickets
          </Button>
          <Button component={Link} href={itemHref(slide.item)} variant="contained"
            sx={{ color: '#fff', bgcolor: '#161815', fontWeight: 650, whiteSpace: 'nowrap', fontSize: 13,
              px: { xs: 1.5, md: 3 }, borderRadius: 999, '&:hover': { bgcolor: '#30342c' },
            }}>
            View Details
          </Button>
        </Stack>
      </Box>
    </Box>
  );
}
