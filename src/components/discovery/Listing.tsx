'use client';

import { Box, Button, Chip, MenuItem, Skeleton, Stack, TextField, Typography } from '@mui/material';
import { usePathname, useSearchParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { siteWidth } from '../../data/site';
import { cities, type CatalogItem } from '../../data/catalog';
import { listingContent, type FilterKey, type ListingSection } from '../../data/discovery';
import { DiscoveryCard } from './DiscoveryCard';
import { Icon } from './Icon';
import { LiveEvents } from './LiveEvents';

const panel = { width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto' } as const;
const grid = { display: 'grid', gap: { xs: 2, md: '24px 16px' }, gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' } } as const;
const inIndia = new Intl.DateTimeFormat('en-CA', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Kolkata' });
const dayInMs = 86_400_000;

function dayStamp(value: Date) {
  const parts = inIndia.formatToParts(value);
  const get = (type: 'year' | 'month' | 'day') => Number(parts.find((part) => part.type === type)?.value);
  return Date.UTC(get('year'), get('month') - 1, get('day'));
}

function dateMatches(startsAt: string, selected: string, now: Date) {
  const base = dayStamp(now);
  const offset = (dayStamp(new Date(startsAt)) - base) / dayInMs;
  if (selected === 'Today') return offset === 0;
  if (selected === 'This week') return offset >= 0 && offset <= 6;
  if (selected === 'This weekend') {
    const thisDay = new Date(base).getUTCDay();
    const saturday = thisDay === 0 ? -1 : 6 - thisDay;
    return offset === saturday || offset === saturday + 1;
  }
  return true;
}

function includes(value: string | undefined, selected: string) {
  return value?.toLowerCase() === selected.toLowerCase();
}

function filterMatches(item: CatalogItem, key: FilterKey, selected: string, now: Date) {
  if (!selected) return true;
  if (key === 'price') {
    if (selected === 'Under ₹500') return item.price < 500;
    if (selected === '₹500–₹1,000') return item.price >= 500 && item.price <= 1000;
    if (selected === '₹1,000+') return item.price > 1000;
    return true;
  }
  if (key === 'date') return dateMatches(item.startsAt, selected, now);
  return includes(item[key], selected);
}

export function ListingSkeleton() {
  return <Stack component="section" role="status" aria-label="Loading listings" sx={{ gap: 3,  ...panel, py: 4 }}>
    <Skeleton variant="rounded" width="60%" height={85} />
    <Box sx={grid}>{Array.from({ length: 6 }, (_, index) => <Skeleton key={index} variant="rounded" height={260} />)}</Box>
  </Stack>;
}

export function Listing({ section, items }: { section: ListingSection; items: CatalogItem[] }) {
  const pathname = usePathname();
  const params = useSearchParams();
  const content = listingContent[section];
  const [open, setOpen] = useState(false);
  const input = useRef<HTMLInputElement>(null);
  const filters = [...content.filters, { key: 'city' as const, title: 'City', options: cities.map(({ name }) => name) }];
  const query = params.get('q') || '';
  const selectedCity = params.get('city') ?? '';
  const cityLabel = selectedCity || 'Surat';
  const currentDate = new Date();
  const fallbackDate = items.map(({ startsAt }) => startsAt).sort()[0];
  const demoDate = Boolean(fallbackDate && items.every(({ startsAt }) => dayStamp(new Date(startsAt)) < dayStamp(currentDate)));
  const now = demoDate ? new Date(fallbackDate) : currentDate;

  useEffect(() => {
    if (params.get('focus') === 'search') input.current?.focus();
  }, [params]);

  function change(key: string, value: string) {
    const next = new URLSearchParams(window.location.search);
    if (value) next.set(key, value);
    else next.delete(key);
    next.delete('focus');
    window.history.replaceState(null, '', pathname + (next.size ? `?${next}` : ''));
  }

  const normalized = query.trim().toLowerCase();
  const filtered = items.filter((item) => {
    const haystack = [item.title, item.venue, item.city, item.organizer, item.category, ...item.tags].join(' ').toLowerCase();
    return haystack.includes(normalized) && filters.every(({ key }) => filterMatches(item, key, params.get(key) || '', now));
  });
  const sort = params.get('sort') || '';
  if (sort === 'price-low') filtered.sort((a, b) => a.price - b.price);
  if (sort === 'price-high') filtered.sort((a, b) => b.price - a.price);
  if (sort === 'soonest') filtered.sort((a, b) => a.startsAt.localeCompare(b.startsAt));
  const extra = section === 'events' ? filtered.slice(6) : [];
  const first = section === 'events' ? filtered.slice(0, 6) : filtered;

  return <>
    <Box sx={{ background: (theme) => `linear-gradient(180deg, ${content.tint} 0%, ${theme.palette.background.default} 100%)`, py: { xs: 3, md: '42px' } }}>
      <Box sx={panel}>
        <Typography variant="h1" sx={{ fontSize: { xs: '1.9rem', md: '2.25rem' }, letterSpacing: '-.025em', mb: 0.4 }}>{content.label} in {cityLabel}</Typography>
        <Typography color="text.secondary" variant="body2">{content.description}</Typography>
      </Box>
    </Box>
    {section === 'events' && <LiveEvents />}
    <Box sx={{ ...panel, display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: 'minmax(200px, 260px) minmax(0, 1fr)' }, gap: { xs: 3, md: 4 }, pt: 2, pb: 6 }}>
      <Stack component="aside" aria-label="Filters" spacing={1.4} sx={{ alignSelf: 'start', position: { md: 'sticky' }, top: 84, minWidth: 0 }}>
        <Typography component="h2" variant="subtitle1" sx={{ fontSize: '1.12rem' }}>{content.sidebar}</Typography>
        <TextField value={query} inputRef={input} onChange={(event) => change('q', event.target.value)} type="search" placeholder={content.search} size="small" fullWidth
          slotProps={{ htmlInput: { 'aria-label': content.search }, input: { startAdornment: <Icon name="search" sx={{ fontSize: 16, mr: 0.8 }} /> } }}
          sx={{ '& .MuiOutlinedInput-root': { borderRadius: 20 } }} />
        <Button size="small" variant="outlined" color="inherit" startIcon={<Icon name="filter" />} sx={{ display: { xs: 'inline-flex', md: 'none' }, alignSelf: 'start' }}
          aria-expanded={open} aria-controls="catalog-filters" onClick={() => setOpen(!open)}>Filters</Button>
        <Stack id="catalog-filters" sx={{ display: { xs: open ? 'flex' : 'none', md: 'flex' } }}>
          {filters.map(({ key, title, options }) => {
            const active = params.get(key) || '';
            const available = [...new Set([...options, ...items.flatMap((item) => key !== 'date' && key !== 'price' && item[key] ? [item[key]] : [])])];
            const allLabel = { date: 'Any date & time', price: 'Any price', city: 'All cities', category: `All ${content.label.toLowerCase()}` }[key as 'date' | 'price' | 'city' | 'category'] || 'All';
            return <Stack key={key} role="group" aria-label={title} sx={{ gap: 1,  py: 1.7, '&:not(:first-of-type)': { borderTop: '1px solid', borderColor: 'divider' } }}>
              <Typography sx={{ fontWeight: 700 }} component="h3" variant="caption">{title}{key === 'date' && demoDate ? ' (demo)' : ''}</Typography>
              <Stack direction="row" useFlexGap sx={{ gap: 0.7,  flexWrap: 'wrap' }}>
                {['', ...available].map((option) => {
                  const selected = active.toLowerCase() === option?.toLowerCase();
                  return <Chip key={option} size="small" label={option || allLabel} aria-pressed={selected} onClick={() => change(key, selected ? '' : option || '')}
                    variant={selected ? 'filled' : 'outlined'} color={selected ? 'primary' : 'default'} sx={{ height: 28, fontSize: 12 }} />;
                })}
              </Stack>
            </Stack>;
          })}
        </Stack>
      </Stack>
      <Box sx={{ minWidth: 0 }}>
        {section === 'events' && <Typography component="h2" variant="subtitle1" sx={{ mb: 1 }}>Sample Events</Typography>}
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1,  mb: 2 }}>
          <Typography variant="body2" color="text.secondary" aria-live="polite">{filtered.length} {content.label.toLowerCase()} found</Typography>
          <TextField select size="small" value={sort} onChange={(event) => change('sort', event.target.value)} label="Sort by" sx={{ minWidth: 125 }}>
            <MenuItem value="">Featured</MenuItem><MenuItem value="soonest">Soonest</MenuItem><MenuItem value="price-low">Price low to high</MenuItem><MenuItem value="price-high">Price high to low</MenuItem>
          </TextField>
        </Stack>
        {first.length ? <Box sx={grid}>{first.map((item) => <DiscoveryCard item={item} key={item.id} />)}</Box> :
          <Stack sx={{ alignItems: "center", gap: 1,  px: 2, py: 6, textAlign: 'center', border: '1px dashed', borderColor: 'divider', borderRadius: '12px' }}>
            <Typography sx={{ fontWeight: 700 }}>No {content.label.toLowerCase()} match your filters</Typography>
            <Typography variant="body2" color="text.secondary">Try a different search or clear the filters.</Typography>
            <Button variant="contained" onClick={() => window.history.replaceState(null, '', pathname)}>Clear filters</Button>
          </Stack>}
        <Stack direction="row" sx={{ alignItems: "center", gap: 1.4,  p: 1.8, mt: 3, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '8px' }}>
          <Icon name="shield" color="primary" /><Box><Typography sx={{ fontWeight: 700 }} variant="body2">Secure booking</Typography><Typography variant="caption" color="text.secondary">Preview prices and selections before booking.</Typography></Box>
        </Stack>
        {extra.length > 0 && <Stack component="section" sx={{ gap: 1.5,  mt: 4, pt: 3, borderTop: '1px dashed', borderColor: 'divider' }}>
          <Typography variant="subtitle1" component="h2" sx={{ fontSize: '1.2rem' }}>Where to Next?</Typography>
          <Typography variant="body2" color="text.secondary">Pick a city and discover what’s happening there.</Typography>
          <Box sx={grid}>{extra.map((item) => <DiscoveryCard item={item} key={item.id} />)}</Box>
        </Stack>}
      </Box>
    </Box>
  </>;
}
