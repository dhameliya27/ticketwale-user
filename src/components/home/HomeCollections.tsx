'use client';

import { Box, Button, Chip, IconButton, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { bookingHref, itemHref, type CatalogItem } from '../../data/catalog';
import { formatPrice } from '../../data/site';
import { DiscoveryCard } from '../discovery/DiscoveryCard';
import { Favorite } from '../discovery/DiscoveryActions';
import { CarouselDots, HomeIcon, lightBorderButton } from './HomeControls';
import { HomeHeading, sections } from './HomeFrame';
import { upcoming, upcomingPoster, venues, venueSports } from './homeData';

const titleLink = {
  color: 'inherit',
  textDecoration: 'none',
  '&:hover': { textDecoration: 'underline', textUnderlineOffset: 3 },
};

function OrganizerTag({ item }: { item: CatalogItem }) {
  return (
    <Chip
      size="small"
      variant="outlined"
      icon={item.organizerLogo ? <Image src={item.organizerLogo} alt="" width={14} height={14} /> : undefined}
      label={<Stack direction="row" sx={{ alignItems: 'center', gap: 0.25 }}>By {item.organizer} <HomeIcon name="right" size={11} /></Stack>}
      sx={{ maxWidth: '100%', height: 22, fontSize: 10, '& .MuiChip-icon': { ml: 0.75, width: 14, height: 14, borderRadius: 10, objectFit: 'cover' } }}
    />
  );
}

function DateBadge({ value }: { value: string }) {
  const pieces = new Intl.DateTimeFormat('en-IN', { weekday: 'short', day: '2-digit', month: 'short',
    year: '2-digit', timeZone: 'Asia/Kolkata' }).formatToParts(new Date(value));
  const parts = Object.fromEntries(pieces.map(({ type, value }) => [type, value]));

  return (
    <Stack component="time" dateTime={value} sx={{
      border: 1, borderColor: 'divider', minWidth: 40, p: '4px 5px', textAlign: 'center',
      borderRadius: '6px', bgcolor: 'background.paper', textTransform: 'uppercase', lineHeight: 1.1,
    }}>
      <Typography component="span" sx={{ fontWeight: 600, fontSize: 9 }}>{parts.weekday}</Typography>
      <Typography component="strong" sx={{ fontWeight: 700, fontSize: 18, lineHeight: 1.05 }}>{parts.day}</Typography>
      <Typography component="span" sx={{ fontSize: 8 }}>{parts.month} {parts.year}</Typography>
    </Stack>
  );
}

function EventMeta({ type, value }: { type: 'pin' | 'calendar'; value: string }) {
  return (
    <Stack direction="row" sx={{ gap: 0.75, alignItems: 'center', color: 'text.secondary' }}>
      <HomeIcon name={type} size={14} />
      <Typography component="span" sx={{ fontSize: 13 }}>{value}</Typography>
    </Stack>
  );
}

function BookEventButton({ item }: { item: CatalogItem }) {
  if (!item.available) return <Button size="small" variant="contained" disabled>Sold out</Button>;

  return <Button component={Link} href={bookingHref(item)} size="small" variant="contained"
    sx={{ minHeight: 35, whiteSpace: 'nowrap', px: 1.25, fontWeight: 650 }}>
    Book Tickets
  </Button>;
}

export function TrendingCard({ item, poster }: { item: CatalogItem; poster: string }) {
  return (
    <Box component="article" sx={{
      display: 'grid', gridTemplateColumns: { xs: 'minmax(75px, 25%) minmax(0, 1fr)', sm: 'minmax(100px, 28%) minmax(0, 1fr)', lg: '150px minmax(0, 1fr)' },
      gap: { xs: 1.25, md: 2 },
    }}>
      <Box sx={{ position: 'relative', aspectRatio: '3 / 4', '& img': { objectFit: 'cover' }, bgcolor: 'background.paper' }}>
        <Image src={poster} alt={`${item.title} poster`} fill sizes="150px" />
      </Box>
      <Stack sx={{ minWidth: 0, py: 0.25 }}>
        <Stack direction="row" sx={{ alignItems: 'start', justifyContent: 'space-between', gap: 0.5 }}>
          <Stack sx={{ alignItems: 'start', gap: 0.75, minWidth: 0 }}>
            <Chip size="small" label={item.category} variant="outlined"
              sx={{ textTransform: 'uppercase', fontSize: 9, height: 20, bgcolor: 'background.paper' }} />
            <OrganizerTag item={item} />
          </Stack>
          <DateBadge value={item.startsAt} />
        </Stack>
        <Typography component="h3" variant="subtitle1" sx={{
          fontSize: { xs: 19, lg: 26 }, fontWeight: 700, lineHeight: 1.1, letterSpacing: '-0.025em', mt: 1.5, mb: 1,
        }}>
          <Box component={Link} href={itemHref(item)} sx={titleLink}>{item.title}</Box>
        </Typography>
        <EventMeta type="pin" value={item.venue} />
        <Stack direction={{ xs: 'column', lg: 'row' }} sx={{ justifyContent: 'space-between', alignItems: { xs: 'start', lg: 'end' }, mt: 'auto', pt: 1.5, gap: 0.75 }}>
          <Box>
            <Typography sx={{ fontSize: 9, letterSpacing: '0.05em', textTransform: 'uppercase', color: 'text.secondary' }}>Starting at</Typography>
            <Typography component="b" sx={{ fontSize: 18, fontWeight: 700 }}>{formatPrice(item.price)}</Typography>
            <Typography component="span" sx={{ fontSize: 11, color: 'text.secondary', ml: 0.5 }}>/ person</Typography>
          </Box>
          <Stack direction="row" sx={{ alignItems: 'center', gap: 0.75 }}>
            <BookEventButton item={item} />
            <Favorite title={item.title} />
          </Stack>
        </Stack>
      </Stack>
    </Box>
  );
}

function FilterButton({ active, label, onClick }: { active: boolean; label: string; onClick: () => void }) {
  return <Button type="button" size="small" variant={active ? 'contained' : 'outlined'}
    color={active ? 'primary' : 'inherit'} onClick={onClick} aria-pressed={active}
    sx={{ borderRadius: 16, minHeight: 34, fontWeight: 650, borderColor: 'divider', px: 1.5 }}>{label}</Button>;
}

export function VenuesSection() {
  const [sport, setSport] = useState(venueSports[0]);
  const list = venues.filter((venue) => [venue.category, ...venue.tags].some((value) => value.toLowerCase() === sport.toLowerCase()));

  return (
    <Box component="section" aria-labelledby="venues-heading" sx={sections}>
      <HomeHeading id="venues-heading" title="Sports Venues in Surat" subtitle="Find a turf, court or game near you." href="/sports" />
      <Stack direction="row" role="group" aria-label="Filter venues by sport" sx={{ flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
        {venueSports.map((entry) => <FilterButton key={entry} active={entry === sport} label={entry} onClick={() => setSport(entry)} />)}
      </Stack>
      {list.length ? (
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(4, minmax(0, 1fr))' }, gap: 2 }}>
          {list.map((venue) => <DiscoveryCard key={venue.id} item={venue} />)}
        </Box>
      ) : (
        <Stack role="status" sx={{ alignItems: 'center', gap: 1.5, border: 1, borderColor: 'divider', borderRadius: '12px', p: 3 }}>
          <Typography>No {sport.toLowerCase()} venues are listed in Surat yet.</Typography>
          <Button component={Link} href="/sports" variant="outlined">Browse sports venues</Button>
        </Stack>
      )}
    </Box>
  );
}

export function ComingUp() {
  const [tab, setTab] = useState(0);
  const [page, setPage] = useState(0);
  const collection = upcoming[tab];
  const count = collection.items.length;

  function move(offset: number) {
    if (count) setPage((previous) => (previous + offset + count) % count);
  }

  return (
    <Box component="section" aria-labelledby="coming-heading" sx={{
      ...sections, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 3fr) minmax(0, 2fr)' }, gap: 2.5,
    }}>
      <Box sx={{ minWidth: 0 }}>
        <HomeHeading id="coming-heading" title="Coming up in Surat" subtitle="Your next few plans, sorted." href="/events" />
        <Stack direction="row" role="group" aria-label="When" sx={{ gap: 1, flexWrap: 'wrap' }}>
          {upcoming.map((entry, index) => <FilterButton key={entry.label} active={index === tab} label={entry.label}
            onClick={() => { setTab(index); setPage(0); }} />)}
        </Stack>
        <Stack sx={{ gap: 0.75, mt: 2.25 }} aria-label={collection.label}>
          {collection.items.map((item, index) => {
            const selected = index === page;
            return (
              <Stack component="article" key={item.id} direction="row" onMouseEnter={() => setPage(index)}
                onFocusCapture={() => setPage(index)}
                sx={{
                  position: 'relative', p: { xs: '14px 12px', sm: '16px 18px' }, gap: 1.5, justifyContent: 'space-between',
                  alignItems: { xs: 'start', sm: 'end' }, flexWrap: { xs: 'wrap', sm: 'nowrap' },
                  border: 1, borderColor: selected ? 'divider' : 'transparent', borderRadius: '12px', overflow: 'hidden',
                  bgcolor: selected ? 'background.paper' : 'transparent', boxShadow: selected ? 1 : 0,
                  '&::after': selected ? { position: 'absolute', content: '""', height: 2,
                    width: '38%', bottom: 0, left: 0, bgcolor: 'text.primary' } : undefined,
                }}>
                <Box sx={{ minWidth: 0 }}>
                  <OrganizerTag item={item} />
                  <Typography component="h3" variant="subtitle1" sx={{ fontSize: { xs: 20, sm: 24 }, lineHeight: 1.15, fontWeight: 700, my: 1 }}>
                    <Box component={Link} href={itemHref(item)} sx={titleLink}>{item.title}</Box>
                  </Typography>
                  <Stack sx={{ gap: 0.5 }}>
                    <EventMeta type="pin" value={item.venue} />
                    <EventMeta type="calendar" value={item.when} />
                  </Stack>
                </Box>
                {selected && <Stack direction="row" sx={{ alignItems: 'center', gap: 0.75 }}>
                  <BookEventButton item={item} />
                  <Favorite title={item.title} />
                </Stack>}
              </Stack>
            );
          })}
          {!count && <Typography role="status" color="text.secondary">No experiences are listed for this selection.</Typography>}
        </Stack>
        {count > 1 && (
          <Stack direction="row" sx={{ gap: 1.25, mt: 2.75, alignItems: 'center' }}>
            <IconButton size="small" sx={lightBorderButton} aria-label="Previous plan" onClick={() => move(-1)}><HomeIcon name="back" /></IconButton>
            <CarouselDots count={count} active={page} />
            <IconButton size="small" sx={lightBorderButton} aria-label="Next plan" onClick={() => move(1)}><HomeIcon name="forward" /></IconButton>
          </Stack>
        )}
      </Box>
      <Box sx={{
        width: '100%', maxWidth: 540, alignSelf: 'center', justifySelf: 'center', pl: { xs: 0, lg: 4 },
        '& img': { width: '100%', height: 'auto', display: 'block', borderRadius: '12px' },
      }}>
        <Image src={upcomingPoster} alt="Shubh Arambh Disco Dandiya festival poster" width={600} height={800}
          sizes="(max-width: 899px) 100vw, 38vw" />
      </Box>
    </Box>
  );
}
