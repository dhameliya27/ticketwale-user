'use client';

import { Alert, Box, Button, Chip, Divider, LinearProgress, MenuItem, Stack, TextField, Typography } from '@mui/material';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { liveDate, liveImageUrl, PublicEventError, readEvents, type LiveEvent, type LiveTicket, type LiveZone } from '../../data/liveEvents';
import { siteWidth } from '../../data/site';
import { BookingShell, selectionHeading, summaryCard } from '../booking/BookingShell';
import { Stepper } from '../booking/BookingFlow';
import { Icon } from './Icon';

const availability = { open: 'Available', upcoming: 'Booking opens soon', closed: 'Booking closed', sold_out: 'Sold out', unavailable: 'Unavailable' };
const categoryKey = (ticket: LiveTicket) => ticket.categoryCode ?? ticket.type;
function categoryLabel(ticket: LiveTicket) {
  if (ticket.categoryCode && ticket.categoryCode !== ticket.type) return ticket.categoryCode;
  return ticket.type?.toLowerCase().split('_').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ');
}
const previewLimit = 29;
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const formatPrice = (value: number) => currency.format(value);
const keyFor = (zone: LiveZone, ticket: LiveTicket) => zone.id + '-' + ticket.id;
const panel = { width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto', py: { xs: 2, md: 4 } } as const;

function PublicTicketCard({ zone, ticket, quantity, maximum, onChange }: {
  zone: LiveZone; ticket: LiveTicket; quantity: number; maximum: number; onChange: (value: number) => void;
}) {
  const ticketLabel = 'quantity for ' + ticket.name + ' in ' + zone.name;
  const category = categoryLabel(ticket);
  return <Stack direction="row" sx={{ ...summaryCard, overflow: 'hidden', p: 0 }}>
    <Stack spacing={0.5} sx={{ flex: 1, minWidth: 0, overflowWrap: 'anywhere', p: { xs: 1.1, sm: 1.7 } }}>
      <Typography component="h4" sx={{ fontWeight: 700 }}>{ticket.name}</Typography>
      {category && <Typography variant="caption" color="text.secondary">{category}</Typography>}
      {ticket.description && <Typography variant="body2">{ticket.description}</Typography>}
      <Typography variant="body2" sx={{ fontWeight: 700 }}>
        {ticket.price === null ? 'Price unavailable' : formatPrice(ticket.price)}
        {ticket.personsPerTicket !== null && ' · ' + ticket.personsPerTicket + (ticket.personsPerTicket === 1 ? ' person per ticket' : ' persons per ticket')}
      </Typography>
      {ticket.state === 'open' && ticket.availableQuantity !== null && <Typography variant="caption" color="text.secondary">
        {ticket.availableQuantity} available
      </Typography>}
      {ticket.bookingStart && <Typography variant="caption" color="text.secondary">Booking starts {liveDate(ticket.bookingStart)}</Typography>}
      {ticket.bookingEnd && <Typography variant="caption" color="text.secondary">Booking ends {liveDate(ticket.bookingEnd)}</Typography>}
      {ticket.seasonPass?.validFrom && ticket.seasonPass.validUntil &&
        <Typography variant="caption" color="text.secondary">Season Pass valid {liveDate(ticket.seasonPass.validFrom)} – {liveDate(ticket.seasonPass.validUntil)}</Typography>}
      {quantity > 0 && ticket.price !== null && <Typography variant="caption">Subtotal {formatPrice(quantity * ticket.price)}</Typography>}
    </Stack>
    <Stack sx={{ alignItems: 'center', justifyContent: 'center', minWidth: { xs: 100, sm: 116 }, maxWidth: { xs: 100, sm: 130 },
      flexShrink: 0, p: 0.75, borderLeft: '1px dashed', borderColor: 'divider', position: 'relative', textAlign: 'center',
      '&::before, &::after': { content: '""', position: 'absolute', left: -5, width: 9, height: 9, borderRadius: '50%', bgcolor: 'background.default' },
      '&::before': { top: -5 }, '&::after': { bottom: -5 } }}>
      {ticket.state !== 'open' ? <Typography variant="body2" color="text.secondary">{availability[ticket.state]}</Typography> :
        quantity > 0 ? <Stepper label={ticketLabel} value={quantity} min={0} max={maximum} onChange={onChange} /> :
          <Button variant="outlined" size="small" disabled={!maximum} sx={{ borderRadius: '24px' }}
            aria-label={'Add ' + ticket.name + ' in ' + zone.name} onClick={() => onChange(1)}>Add Ticket</Button>}
    </Stack>
  </Stack>;
}

function TicketSelection({ event, zones, standalone }: { event: LiveEvent; zones: LiveZone[]; standalone: boolean }) {
  const [selected, setSelected] = useState<Record<string, number>>({});
  const [category, setCategory] = useState('');
  const [zoneFilter, setZoneFilter] = useState('');
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const zone = zones.find(candidate => candidate.id === query.get('zone'));
    if (!zone) return;
    let remaining = Math.min(previewLimit, zone.availableSeats ?? previewLimit);
    const restored: Record<string, number> = {};
    for (const value of query.getAll('item')) {
      const [id, raw] = value.split(':');
      const ticket = zone.tickets.find(candidate => candidate.id === id && candidate.state === 'open');
      const count = Number(raw);
      if (!ticket || !Number.isSafeInteger(count) || count < 1) continue;
      const amount = Math.min(remaining, ticket.availableQuantity ?? 0, count);
      const key = keyFor(zone, ticket);
      if (restored[key] !== undefined) continue;
      restored[key] = amount;
      remaining -= amount;
    }
    setSelected(restored);
  }, [zones]);
  const categories = new Map<string, string>();
  for (const zone of zones) {
    for (const ticket of zone.tickets) {
      const key = categoryKey(ticket);
      const label = categoryLabel(ticket);
      if (key && label) categories.set(key, label);
    }
  }
  const choices = zones.flatMap(zone => zone.tickets.map(ticket => ({ zone, ticket, qty: selected[keyFor(zone, ticket)] ?? 0 })));
  const selectedCount = choices.reduce((total, item) => total + item.qty, 0);
  const selectedPeople = choices.reduce((total, item) => total + (item.ticket.personsPerTicket ?? 0) * item.qty, 0);
  const subtotal = choices.reduce((total, item) => total + Math.round((item.ticket.price ?? 0) * 100) * item.qty, 0) / 100;
  const picked = choices.filter(item => item.qty > 0);
  const pickedZones = new Set(picked.map(item => item.zone.id));
  const checkout = new URLSearchParams();
  if (pickedZones.size === 1) {
    checkout.set('zone', picked[0].zone.id);
    picked.forEach(item => checkout.append('item', item.ticket.id + ':' + item.qty));
  }
  const navZones = zones.filter(zone => (!zoneFilter || zoneFilter === zone.id) &&
    (!category || zone.tickets.some(ticket => categoryKey(ticket) === category)));
  const summary = <Stack component="aside" aria-label="Selected tickets" spacing={1} sx={{ ...summaryCard,
    position: 'sticky', top: { md: 96 }, bottom: { xs: 0, md: 'auto' }, zIndex: 1 }}>
    <Typography variant="subtitle1" sx={selectionHeading}>Selected Tickets</Typography>
    {!selectedCount && <Typography color="text.secondary" variant="body2">Choose a ticket to see the estimate.</Typography>}
    {picked.map(({ zone, ticket, qty }) => <Stack direction="row" key={keyFor(zone, ticket)} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
      <Typography variant="body2" sx={{ overflowWrap: 'anywhere' }}>{qty} × {ticket.name} · {zone.name}</Typography>
      <Button size="small" aria-label={'Remove ' + ticket.name + ' in ' + zone.name}
        onClick={() => setSelected(previous => ({ ...previous, [keyFor(zone, ticket)]: 0 }))}>Remove</Button>
    </Stack>)}
    <Divider />
    <Stack direction="row" spacing={1} sx={{ justifyContent: 'space-between' }} aria-live="polite">
      <Typography variant="body2">{selectedCount} ticket{selectedCount !== 1 && 's'} · {selectedPeople} {selectedPeople === 1 ? 'person' : 'persons'}</Typography>
      <Typography sx={{ fontWeight: 700 }}>{formatPrice(subtotal)}</Typography>
    </Stack>
    {pickedZones.size > 1 && <Alert severity="info">Choose tickets from one zone per booking.</Alert>}
    {pickedZones.size === 1 ? <Button component={Link} href={'/book/' + event.id + '/checkout?' + checkout} variant="contained">
      Continue to Checkout
    </Button> : <Button variant="contained" disabled>Continue to Checkout</Button>}
  </Stack>;
  const ticketList = <Stack component="section" id="tickets" aria-labelledby="tickets-title" spacing={1.5} sx={{ scrollMarginTop: 90, minWidth: 0 }}>
    <Typography id="tickets-title" component={standalone ? 'h1' : 'h2'} variant="subtitle1" sx={selectionHeading}>Choose Tickets</Typography>
    {zones.length === 0 && <Alert severity="info">No ticket options are published for this event.</Alert>}
    {zones.length > 1 && <TextField select label="Zone" size="small" value={zoneFilter} onChange={e => setZoneFilter(e.target.value)}
      slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}>
      <MenuItem value="">All zones</MenuItem>
      {zones.map(zone => <MenuItem key={zone.id} value={zone.id}>{zone.name}</MenuItem>)}
    </TextField>}
    {categories.size > 0 && <TextField select label="Ticket Category" size="small" value={category} onChange={e => setCategory(e.target.value)}
      slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}>
      <MenuItem value="">All categories</MenuItem>
      {[...categories].map(([code, label]) => <MenuItem key={code} value={code}>{label}</MenuItem>)}
    </TextField>}
    {navZones.length > 1 && <Stack component="nav" aria-label="Ticket zones" direction="row" useFlexGap sx={{ flexWrap: 'wrap', gap: 0.75 }}>
      {navZones.map(zone => <Chip key={zone.id} component="a" clickable href={'#zone-' + zone.id} label={zone.name} variant="outlined" />)}
    </Stack>}
    {zones.length > 0 && navZones.length === 0 && <Typography color="text.secondary">No ticket options match these filters.</Typography>}
    {navZones.map(zone => <Stack key={zone.id} component="section" id={'zone-' + zone.id} spacing={1.1} sx={{ scrollMarginTop: 100 }}>
      <Typography variant="subtitle1" component="h3">{zone.name}</Typography>
      {zone.description && <Typography variant="body2" color="text.secondary">{zone.description}</Typography>}
      {zone.legacy && <Stack sx={summaryCard} spacing={0.5}><Typography>{formatPrice(zone.legacy.price)}</Typography>
        <Typography variant="body2" color="text.secondary">{availability[zone.legacy.state]}</Typography></Stack>}
      {zone.tickets.filter(ticket => !category || categoryKey(ticket) === category).map(ticket => {
        const key = keyFor(zone, ticket);
        const quantity = selected[key] ?? 0;
        const selectedInZone = zone.tickets.reduce((count, other) => count + (selected[keyFor(zone, other)] ?? 0), 0);
        const maximum = Math.max(0, Math.min(ticket.availableQuantity ?? 0, previewLimit - selectedCount + quantity,
          zone.availableSeats === null ? previewLimit : zone.availableSeats - selectedInZone + quantity));
        return <PublicTicketCard key={key} zone={zone} ticket={ticket} quantity={quantity} maximum={maximum}
          onChange={value => setSelected(previous => ({ ...previous, [key]: Math.min(maximum, Math.max(0, value)) }))} />;
      })}
    </Stack>)}
  </Stack>;
  if (standalone) return <BookingShell backHref={'/events/' + event.id} summary={<>
    <Typography component="h2" variant="subtitle1">{event.name}</Typography>
    {event.startsAt && <Typography color="text.secondary" variant="body2">{liveDate(event.startsAt)}</Typography>}{summary}
  </>}>{ticketList}</BookingShell>;
  return <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) minmax(240px,336px)' },
    alignItems: 'start', gap: 2.5 }}>{ticketList}{summary}</Box>;
}

export function LiveEventDetail({ id, standalone = false }: { id: string; standalone?: boolean }) {
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ id: string; retry: number; event?: LiveEvent; zones?: LiveZone[]; error?: string }>();
  const current = result?.id === id && result.retry === retry ? result : undefined;
  useEffect(() => {
    const controller = new AbortController();
    Promise.all([readEvents<LiveEvent>('/' + id, controller.signal), readEvents<{ zones: LiveZone[] }>('/' + id + '/tickets', controller.signal)])
      .then(([event, data]) => { if (!controller.signal.aborted) setResult({ id, retry, event, zones: data.zones }); })
      .catch((error: unknown) => {
        if (!controller.signal.aborted) setResult({ id, retry, error: error instanceof PublicEventError ? error.message : 'Unable to load this event. Try again.' });
      });
    return () => controller.abort();
  }, [id, retry]);

  const event = current?.event;
  if (!event || !current.zones) return <Stack sx={panel} spacing={2}>
    <Button component={Link} href="/events" startIcon={<Icon name="back" />} sx={{ alignSelf: 'flex-start' }}>Events</Button>
    {current?.error ? <Alert severity="error" action={<Button onClick={() => setRetry(value => value + 1)}>Retry</Button>}>
      {current.error}</Alert> : <LinearProgress aria-label="Loading event tickets" />}
  </Stack>;
  if (standalone) return <TicketSelection key={event.id} event={event} zones={current.zones} standalone />;
  const banner = liveImageUrl(event.mainImage);
  return <Stack sx={panel} spacing={3}>
    <Button component={Link} href="/events" startIcon={<Icon name="back" />} sx={{ alignSelf: 'flex-start' }}>Events</Button>
    {banner && <Box component="img" src={banner} alt="" sx={{ width: '100%', maxHeight: 400, objectFit: 'cover', borderRadius: '12px' }} />}
    <Stack component="article" spacing={1}>
      {event.category && <Chip size="small" label={event.category} sx={{ alignSelf: 'start' }} />}
      <Typography variant="h1" sx={{ fontSize: { xs: '1.55rem', md: '2rem' }, overflowWrap: 'anywhere' }}>{event.name}</Typography>
      {event.startsAt && <Typography color="text.secondary">{liveDate(event.startsAt)}{event.endsAt && ' – ' + liveDate(event.endsAt)}</Typography>}
      {(event.venue || event.address || event.city) && <Typography color="text.secondary">{[event.venue, event.address, event.city, event.state].filter(Boolean).join(', ')}</Typography>}
      {event.organizer && <Typography variant="body2">Organized by {event.organizer.name}</Typography>}
      {event.bookingStart && <Typography variant="body2" color="text.secondary">Booking opens {liveDate(event.bookingStart)}</Typography>}
      {event.bookingEnd && <Typography variant="body2" color="text.secondary">Booking closes {liveDate(event.bookingEnd)}</Typography>}
      {event.startingPrice !== null && <Typography sx={{ fontWeight: 750 }}>From {formatPrice(event.startingPrice)}</Typography>}
      {event.locationLink && (event.locationLink.startsWith('https://') || event.locationLink.startsWith('http://')) && <Button component="a" href={event.locationLink}
        target="_blank" rel="noopener noreferrer" sx={{ alignSelf: 'flex-start' }}>View location</Button>}
      {event.description && <Typography sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{event.description}</Typography>}
      <Button component={Link} href={'/book/' + event.id} variant="contained" sx={{ alignSelf: 'flex-start' }}>Book Tickets</Button>
    </Stack>
    {event.gallery.length > 0 && <Stack component="section" spacing={1}>
      <Typography component="h2" variant="h6">Gallery</Typography>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, minmax(0,1fr))' }, gap: 1 }}>
        {event.gallery.map((reference, index) => <Box component="img" key={reference + index} src={liveImageUrl(reference)}
          alt={event.name + ' gallery ' + (index + 1)} loading="lazy" sx={{ width: '100%', aspectRatio: '16 / 9', objectFit: 'cover', borderRadius: 2 }} />)}
      </Box>
    </Stack>}
    {(event.terms || event.refundPolicy) && <Stack component="section" spacing={1}>
      <Typography component="h2" variant="h6">Terms and Refunds</Typography>
      {event.refundPolicy && <Typography variant="body2">{event.refundPolicy === 'refundable' ? 'Refundable' : 'Non-refundable'}</Typography>}
      {event.terms && <Typography variant="body2" sx={{ whiteSpace: 'pre-line', overflowWrap: 'anywhere' }}>{event.terms}</Typography>}
    </Stack>}
    <TicketSelection key={event.id} event={event} zones={current.zones} standalone={false} />
  </Stack>;
}
