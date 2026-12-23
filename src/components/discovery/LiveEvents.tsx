'use client';

import { Alert, Box, Button, Chip, Drawer, IconButton, LinearProgress, MenuItem, Pagination, Stack, TextField, Typography } from '@mui/material';
import Link from 'next/link';
import { usePathname, useRouter, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { liveDate, liveImageUrl, livePrice, readEvents, type LiveEvent, type LiveEventPage } from '../../data/liveEvents';
import { siteWidth } from '../../data/site';
import { listingContent, type ListingSection } from '../../data/discovery';
import { summaryCard } from '../booking/BookingShell';
import { Icon } from './Icon';

const panel = { width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto' } as const;
const grid = { display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2,minmax(0,1fr))', lg: 'repeat(3,minmax(0,1fr))' }, gap: 2 } as const;
const filterNames = { city: 'City', category: 'Category', date: 'Event date', minPrice: 'Minimum price', maxPrice: 'Maximum price',
  availability: 'Availability', sort: 'Sort by' } as const;
type Filter = keyof typeof filterNames;
const filters = Object.keys(filterNames) as Filter[];

function Card({ event }: { event: LiveEvent }) {
  const image = liveImageUrl(event.mainImage);
  return <Stack component="article" sx={{ ...summaryCard, p: 0, overflow: 'hidden' }}>
    {image && <Box component="img" src={image} alt="" loading="lazy" sx={{ width: '100%', aspectRatio: '2/1', objectFit: 'cover' }} />}
    <Stack spacing={1} sx={{ p: 2, flex: 1, overflowWrap: 'anywhere' }}>
      {event.category && <Chip size="small" label={event.category} sx={{ alignSelf: 'flex-start' }} />}
      <Typography variant="subtitle1" component="h3">{event.name}</Typography>
      {event.startsAt && <Typography variant="body2" color="text.secondary">{liveDate(event.startsAt)}</Typography>}
      {(event.venue || event.city) && <Typography variant="body2" color="text.secondary">{[event.venue, event.city].filter(Boolean).join(', ')}</Typography>}
      {event.startingPrice !== null && <Typography sx={{ fontWeight: 750 }}>From {livePrice(event.startingPrice)}</Typography>}
      <Button component={Link} href={'/events/' + event.id} aria-label={'View event ' + event.name} endIcon={<Icon name="right" />}
        sx={{ alignSelf: 'flex-start' }}>View Event</Button>
    </Stack>
  </Stack>;
}

function useEvents(query: string) {
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ query: string; retry: number; data?: LiveEventPage; error?: true }>();
  const current = result?.query === query && result.retry === retry ? result : undefined;
  useEffect(() => {
    const controller = new AbortController();
    readEvents<LiveEventPage>('?' + query, controller.signal)
      .then(data => { if (!controller.signal.aborted) setResult({ query, retry, data }); })
      .catch(() => { if (!controller.signal.aborted) setResult({ query, retry, error: true }); });
    return () => controller.abort();
  }, [query, retry]);
  return { current, retry: () => setRetry(value => value + 1) };
}

export function LiveEvents({ title = 'Published Events', featured = false, upcoming = false }: {
  title?: string; featured?: boolean; upcoming?: boolean;
}) {
  const { current, retry } = useEvents('pageSize=6' + (featured ? '&featured=true' : '') + (upcoming ? '&availability=upcoming' : ''));
  if (current?.data?.items.length === 0 && featured) return null;
  return <Stack component="section" spacing={2} sx={{ ...panel, py: { xs: 3, md: 4 } }}>
    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'center' }}>
      <Typography component="h2" variant="h5">{title}</Typography>
      <Button component={Link} href={upcoming ? '/events?availability=upcoming' : '/events'} endIcon={<Icon name="right" />}>View all</Button>
    </Stack>
    {!current && <LinearProgress aria-label="Loading published events" />}
    {current?.error && <Alert severity="error" action={<Button onClick={retry}>Retry</Button>}>Unable to load published events.</Alert>}
    {current?.data?.items.length === 0 && <Typography color="text.secondary">No published events are available here.</Typography>}
    <Box sx={grid}>{current?.data?.items.map(event => <Card key={event.id} event={event} />)}</Box>
  </Stack>;
}

export function LiveCatalogue({ section }: { section: ListingSection }) {
  const pathname = usePathname();
  const router = useRouter();
  const search = useSearchParams();
  const [filterOpen, setFilterOpen] = useState(false);
  const searchField = useRef<HTMLInputElement>(null);
  const content = listingContent[section];
  const params = new URLSearchParams({ section, pageSize: '12' });
  for (const key of ['q', ...filters, 'page']) {
    const value = search.get(key);
    if (value) params.set(key, value);
  }
  const { current, retry } = useEvents(params.toString());
  useEffect(() => { if (search.get('focus') === 'search') searchField.current?.focus(); }, [search]);

  function set(key: Filter | 'q' | 'page', value: string) {
    const next = new URLSearchParams(search);
    if (value) next.set(key, value);
    else next.delete(key);
    if (key !== 'page') next.delete('page');
    next.delete('focus');
    router.replace(pathname + (next.size ? '?' + next : ''), { scroll: false });
  }

  const category = search.get('category') ?? '';
  const city = search.get('city') ?? '';
  const filterControls = <Stack spacing={1.5}>
    {(['city', 'category'] as const).map((key) => {
      const value = key === 'city' ? city : category;
      const options = current?.data?.options[key === 'city' ? 'cities' : 'categories'] ?? [];
      return <TextField select key={key} label={filterNames[key]} size="small" value={value} onChange={e => set(key, e.target.value)}
        slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
        <MenuItem value="">All {key === 'city' ? 'cities' : 'categories'}</MenuItem>
        {[...new Set([...options, ...(value ? [value] : [])])].map(option => <MenuItem key={option} value={option}>{option}</MenuItem>)}
      </TextField>;
    })}
    <TextField type="date" label="Event date" size="small" value={search.get('date') ?? ''}
      slotProps={{ inputLabel: { shrink: true } }} onChange={e => set('date', e.target.value)} />
    <Stack direction="row" spacing={1}>
      {(['minPrice', 'maxPrice'] as const).map(key => <TextField fullWidth key={key} type="number" size="small"
        label={filterNames[key]} value={search.get(key) ?? ''} slotProps={{ htmlInput: { min: 0, step: 1 } }}
        onChange={e => set(key, e.target.value)} />)}
    </Stack>
    <TextField select label="Availability" size="small" value={search.get('availability') ?? ''}
      onChange={e => set('availability', e.target.value)} slotProps={{ inputLabel: { shrink: true }, select: { displayEmpty: true } }}>
      <MenuItem value="">Any availability</MenuItem><MenuItem value="available">Available now</MenuItem><MenuItem value="upcoming">Upcoming</MenuItem>
    </TextField>
    <TextField select label="Sort by" size="small" value={search.get('sort') ?? 'date'} onChange={e => set('sort', e.target.value)}>
      <MenuItem value="date">Event date</MenuItem><MenuItem value="price-asc">Price low to high</MenuItem>
      <MenuItem value="price-desc">Price high to low</MenuItem><MenuItem value="recent">Recently added</MenuItem>
    </TextField>
  </Stack>;
  return <>
    <Box sx={{ background: theme => 'linear-gradient(180deg,' + content.tint + ', ' + theme.palette.background.default + ')', py: { xs: 3, md: 5 } }}>
      <Box sx={panel}><Typography variant="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.25rem' } }}>{content.label}</Typography>
        <Typography color="text.secondary" variant="body2">{content.description}</Typography></Box>
    </Box>
    <Box sx={{ ...panel, display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(200px,250px) minmax(0,1fr)' },
      gap: { xs: 2, md: 4 }, pt: 2, pb: 5 }}>
      <Box component="aside" aria-label="Event filters" sx={{ display: { xs: 'none', md: 'block' }, position: 'sticky', top: 100, alignSelf: 'start' }}>{filterControls}</Box>
      <Stack spacing={2}>
        <Stack direction="row" spacing={1}>
          <TextField fullWidth inputRef={searchField} type="search" size="small" label="Search events" value={search.get('q') ?? ''}
            slotProps={{ htmlInput: { maxLength: 100 } }} onChange={e => set('q', e.target.value)} />
          <Button variant="outlined" onClick={() => setFilterOpen(true)} sx={{ display: { xs: 'inline-flex', md: 'none' } }}>Filters</Button>
        </Stack>
        {filters.some(key => search.has(key)) && <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap' }} aria-label="Active filters">
          {filters.filter(key => search.has(key)).map(key => <Chip key={key} label={filterNames[key] + ': ' + search.get(key)} onDelete={() => set(key, '')} />)}
          <Button size="small" onClick={() => router.replace(pathname, { scroll: false })}>Clear all</Button>
        </Stack>}
        {!current && <LinearProgress aria-label="Loading published events" />}
        {current?.error && <Alert severity="error" action={<Button onClick={retry}>Retry</Button>}>Unable to load events with these filters.</Alert>}
        {!!current?.data && <Typography variant="body2" color="text.secondary" aria-live="polite">{current.data.total} events found</Typography>}
        {current?.data?.items.length === 0 && <Stack spacing={1} sx={summaryCard}>
          <Typography>No events match these filters.</Typography><Button sx={{ alignSelf: 'flex-start' }}
            onClick={() => router.replace(pathname, { scroll: false })}>Clear filters</Button>
        </Stack>}
        <Box sx={grid}>{current?.data?.items.map(event => <Card key={event.id} event={event} />)}</Box>
        {!!current?.data && current.data.total > current.data.pageSize &&
          <Pagination page={current.data.page} count={Math.ceil(current.data.total / current.data.pageSize)}
            onChange={(_event, page) => { set('page', String(page)); searchField.current?.scrollIntoView({ block: 'center' }); }} />}
      </Stack>
    </Box>
    <Drawer anchor="right" open={filterOpen} onClose={() => setFilterOpen(false)} slotProps={{ paper: { sx: { width: 'min(380px, 100vw)', p: 2 } } }}>
      <Stack direction="row" sx={{ pb: 2, justifyContent: 'space-between', alignItems: 'center' }}>
        <Typography component="h2" variant="h6">Event filters</Typography>
        <IconButton aria-label="Close event filters" onClick={() => setFilterOpen(false)}>×</IconButton>
      </Stack>
      {filterControls}
      <Button sx={{ mt: 2 }} variant="contained" onClick={() => setFilterOpen(false)}>Show events</Button>
    </Drawer>
  </>;
}
