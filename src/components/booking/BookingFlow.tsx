'use client';

import { Alert, Box, Button, Chip, Collapse, IconButton, Stack, TextField, Tooltip, Typography } from '@mui/material';
import { useRouter } from 'next/navigation';
import { type FormEvent, useState } from 'react';
import { bookingDates, courts, offers } from '../../data/booking';
import { bookingHref, itemHref, type CatalogItem } from '../../data/catalog';
import { formatPrice } from '../../data/site';
import { Icon } from '../discovery/Icon';
import { BookingShell, Estimate, selectionHeading, summaryCard } from './BookingShell';

export function Stepper({ label, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (value: number) => void }) {
  return <Stack role="group" aria-label={label} direction="row" sx={{ alignItems: "center",  border: '1px solid', borderColor: 'divider', borderRadius: '8px', flexShrink: 0 }}>
    <IconButton size="small" aria-label={`Decrease ${label}`} disabled={value <= min} onClick={() => onChange(value - 1)}><Icon name="minus" sx={{ fontSize: 15 }} /></IconButton>
    <Typography component="output" aria-live="polite" sx={{ px: 0.8, textAlign: 'center', minWidth: 20 }}>{value}</Typography>
    <IconButton size="small" aria-label={`Increase ${label}`} disabled={value >= max} onClick={() => onChange(value + 1)}><Icon name="add" sx={{ fontSize: 15 }} /></IconButton>
  </Stack>;
}

function OfferPreview() {
  const [expanded, setExpanded] = useState<'offers' | 'promo' | null>(null);
  const [code, setCode] = useState('');
  const [message, setMessage] = useState('');
  function check(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const offer = offers.find((entry) => entry.code === code.trim().toUpperCase());
    setMessage(offer ? `${offer.code} is a sample offer. No discount has been applied.` : code.trim() ? 'This sample code was not found.' : 'Enter a promo code.');
  }
  return <Stack sx={{ gap: 0.3,  ...summaryCard, p: 0.6 }}>
    <Button color="inherit" startIcon={<Icon name="percent" />} endIcon={<Icon name="right" />} aria-expanded={expanded === 'offers'} onClick={() => setExpanded(expanded === 'offers' ? null : 'offers')}>Offers &amp; deals</Button>
    <Collapse in={expanded === 'offers'}>
      <Stack sx={{ gap: 0.7, px: 1.1, pb: 1 }}>
        {offers.map((offer) => <Stack sx={{ alignItems: "center", gap: 0.6 }} direction="row" key={offer.code}><Chip size="small" label={offer.code} onClick={() => { setCode(offer.code); setMessage(''); setExpanded('promo'); }} /><Typography variant="caption">{offer.label}</Typography></Stack>)}
      </Stack>
    </Collapse>
    <Button color="inherit" startIcon={<Icon name="percent" />} endIcon={<Icon name="right" />} aria-expanded={expanded === 'promo'} onClick={() => setExpanded(expanded === 'promo' ? null : 'promo')}>Add promo code</Button>
    <Collapse in={expanded === 'promo'}>
      <Stack sx={{ gap: 0.6, px: 0.9, pb: 1 }} component="form" onSubmit={check}>
        <Stack sx={{ gap: 0.8 }} direction="row"><TextField label="Promo code" size="small" margin="dense" value={code} onChange={(event) => { setCode(event.target.value); setMessage(''); }} sx={{ minWidth: 0, flexGrow: 1 }} /><Button type="submit">Apply</Button></Stack>
        {message && <Typography role="status" variant="caption" color="text.secondary">{message}</Typography>}
      </Stack>
    </Collapse>
  </Stack>;
}

export function BookingFlow({ item }: { item: CatalogItem }) {
  const router = useRouter();
  const dates = bookingDates(item);
  const sports = item.section === 'sports';
  const [day, setDay] = useState(0);
  const [time, setTime] = useState(dates[0].times[0]);
  const [qty, setQty] = useState<Record<string, number>>({});
  const [slots, setSlots] = useState<string[]>([]);
  const [hours, setHours] = useState(2);
  const [court, setCourt] = useState('');
  const selectedDate = dates[day];
  const count = Object.values(qty).reduce((sum, value) => sum + value, 0);
  const total = sports ? slots.length * item.price : item.ticketOptions.reduce((sum, option) => sum + option.price * (qty[option.id] || 0), 0);
  const ready = item.available && (sports ? Boolean(slots.length && court) : count > 0);

  function proceed() {
    if (!ready) return;
    const params = new URLSearchParams({ date: selectedDate.id });
    if (sports) {
      params.set('court', court);
      selectedDate.times.filter((slot) => slots.includes(slot)).forEach((slot) => params.append('slot', slot));
    } else {
      params.set('time', time);
      Object.entries(qty).filter(([, value]) => value > 0).forEach(([key, value]) => params.set(`qty-${key}`, String(value)));
    }
    const path = sports ? itemHref(item) : bookingHref(item);
    router.push(`${path}/checkout?${params}`);
  }

  return <BookingShell backHref={itemHref(item)} summary={<>
    <Estimate item={item} date={selectedDate.label} />
    <OfferPreview />
    {total > 0 && <Stack direction="row" aria-live="polite" sx={{ ...summaryCard, justifyContent: "space-between" }}><Typography>{sports ? `${slots.length} selected hours` : `${count} ticket${count === 1 ? '' : 's'}`}</Typography><Typography sx={{ fontWeight: 700 }}>{formatPrice(total)}</Typography></Stack>}
    <Button variant="contained" size="large" endIcon={<Icon name="arrow" />} disabled={!ready} onClick={proceed}>Continue to checkout</Button>
    <Typography sx={{ textAlign: "center" }} variant="caption" color="text.secondary">Preview only. No tickets or courts are reserved.</Typography>
  </>}>
    <Stack sx={{ gap: 1.5 }}>
      <Typography component="h1" variant="subtitle1" sx={selectionHeading}>Select Date &amp; Time</Typography>
      <Stack sx={{ gap: 0.8, alignItems: "stretch", flexWrap: "wrap" }} direction="row" useFlexGap aria-label="Select a date" role="group">
        <Stack sx={{ alignItems: "center", justifyContent: "center",  ...summaryCard, px: 1.1, py: 0.75, minWidth: 49 }}><Typography variant="caption" sx={{ fontWeight: 800,  textTransform: 'uppercase' }}>{selectedDate.month}</Typography><Typography variant="caption" color="text.secondary">{selectedDate.year}</Typography></Stack>
        {dates.map((date, index) => <Button key={date.id} variant={day === index ? 'contained' : 'outlined'} color={day === index ? 'primary' : 'inherit'} aria-pressed={day === index}
          aria-label={date.label} onClick={() => { setDay(index); setTime(date.times[0]); setSlots([]); setCourt(''); }} sx={{ px: 1, py: 0.65, minWidth: 47, lineHeight: 1.15, flexDirection: 'column' }}>
          <Typography sx={{ fontWeight: 800 }} component="span">{date.day}</Typography><Typography component="span" variant="caption">{date.weekday}</Typography>
        </Button>)}
      </Stack>
      {!sports && <Stack sx={{ gap: 1 }} direction="row" aria-label="Select a time" role="group">
        {selectedDate.times.map((option) => <Button key={option} size="small" aria-pressed={option === time} variant={option === time ? 'contained' : 'outlined'} color={option === time ? 'primary' : 'inherit'} onClick={() => setTime(option)}>{option}</Button>)}
      </Stack>}
    </Stack>
    {!item.available && <Alert severity="info">This listing is unavailable.</Alert>}
    {item.available && (sports ? <Stack sx={{ gap: 1.5 }}>
      <Stack sx={{ gap: 1, justifyContent: "space-between", alignItems: "center" }} direction="row"><Typography component="h2" variant="subtitle1" sx={selectionHeading}>Available timeslots</Typography>
        <Stepper label="duration" value={hours} min={1} max={selectedDate.times.length} onChange={(next) => { setHours(next); setSlots((current) => current.slice(0, next)); }} />
      </Stack>
      {selectedDate.times.map((slot) => <Button variant={slots.includes(slot) ? 'contained' : 'outlined'} color={slots.includes(slot) ? 'primary' : 'inherit'} key={slot} aria-pressed={slots.includes(slot)}
        onClick={() => setSlots((current) => current.includes(slot) ? current.filter((value) => value !== slot) : [...current, slot].slice(-hours))} sx={{ justifyContent: 'space-between', px: 2, py: 1 }} endIcon={slots.includes(slot) ? <Icon name="check" /> : undefined}>{slot}</Button>)}
      {slots.length > 0 && <Stack sx={{ gap: 1 }}>
        <Typography component="h2" variant="subtitle1" sx={selectionHeading}>Select court</Typography>
        <Stack sx={{ gap: 1, flexWrap: "wrap" }} direction="row" useFlexGap aria-label="Select court" role="group">
          {courts.map((option) => <Button key={option.id} variant={court === option.id ? 'contained' : 'outlined'} color={court === option.id ? 'primary' : 'inherit'} aria-pressed={court === option.id} onClick={() => setCourt(option.id)} sx={{ flexDirection: 'column', p: 1.3 }}>
            <Typography sx={{ fontWeight: 700 }} component="span">{option.label}</Typography><Typography component="span" variant="caption">{option.description}</Typography>
          </Button>)}
        </Stack>
      </Stack>}
    </Stack> : <Stack sx={{ gap: 1.2 }}>
      <Typography component="h2" variant="subtitle1" sx={selectionHeading}>Choose Tickets</Typography>
      {item.ticketOptions.map((option) => <Stack key={option.id} direction="row" sx={{ ...summaryCard, overflow: 'hidden', p: 0 }}>
        <Box sx={{ flex: 1, overflowWrap: 'anywhere', p: { xs: 1.1, sm: 1.7 } }}><Stack sx={{ alignItems: "center", gap: 0.6, flexWrap: "wrap" }} direction="row"><Typography sx={{ fontWeight: 700 }}>{option.name}</Typography>
          <Tooltip title={`Up to ${Math.min(10, option.quantity)} tickets in this preview`}><IconButton aria-label={`About ${option.name}`} size="small"><Icon name="info" sx={{ fontSize: 15 }} /></IconButton></Tooltip>
        </Stack><Typography variant="body2" color="text.secondary">{formatPrice(option.price)}</Typography></Box>
        <Stack sx={{ alignItems: 'center', justifyContent: 'center', minWidth: { xs: 102, sm: 114 }, p: 0.75, borderLeft: '1px dashed', borderColor: 'divider', position: 'relative',
          '&::before, &::after': { content: '""', position: 'absolute', left: -5, width: 9, height: 9, borderRadius: '50%', bgcolor: 'background.default' },
          '&::before': { top: -5 }, '&::after': { bottom: -5 } }}>
          {option.quantity === 0 ? <Typography variant="body2" color="text.secondary">Sold out</Typography> : qty[option.id] > 0 ?
            <Stepper label={`quantity for ${option.name}`} value={qty[option.id]} min={0} max={Math.min(10, option.quantity)} onChange={(value) => setQty({ ...qty, [option.id]: value })} />
            : <Button variant="outlined" size="small" sx={{ flexShrink: 0, borderRadius: '24px' }} onClick={() => setQty({ ...qty, [option.id]: 1 })}>Add Ticket</Button>}
        </Stack>
      </Stack>)}
    </Stack>)}
  </BookingShell>;
}
