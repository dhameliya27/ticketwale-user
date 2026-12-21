'use client';

import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Accordion, AccordionDetails, AccordionSummary, Alert, Box, Button, Dialog, DialogActions, DialogContent, DialogContentText, DialogTitle, Divider, Stack, TextField, Typography } from '@mui/material';
import { type FormEvent, useState } from 'react';
import { reviewBooking } from '../../data/booking';
import { bookingHref, type CatalogItem } from '../../data/catalog';
import { formatPrice } from '../../data/site';
import { Icon } from '../discovery/Icon';
import { BookingShell, Estimate, selectionHeading, summaryCard } from './BookingShell';

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function Checkout({ item }: { item: CatalogItem }) {
  const params = useSearchParams();
  const review = reviewBooking(item, new URLSearchParams(params.toString()));
  const sports = item.section === 'sports';
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [checked, setChecked] = useState({ name: false, email: false });
  const [contactOpen, setContactOpen] = useState(true);
  const [preview, setPreview] = useState(false);
  const nameError = checked.name && name.trim().length < 2;
  const emailError = checked.email && !EMAIL.test(email.trim());
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setChecked({ name: true, email: true });
    if (name.trim().length >= 2 && EMAIL.test(email.trim())) setPreview(true);
    else setContactOpen(true);
  }

  if (!review.valid || !item.available) {
    return <Stack sx={{ alignItems: "center", gap: 1.6,  minHeight: '60vh', textAlign: 'center', py: 7, px: 2 }}>
      <Typography variant="h1" sx={{ fontSize: '2rem' }}>{!item.available ? 'This listing is unavailable' : sports ? 'No slot selected' : 'Your cart is empty'}</Typography>
      <Typography color="text.secondary">{sports ? 'Choose a date, timeslot and court to continue.' : 'Choose a date and add tickets to continue.'}</Typography>
      <Button variant="contained" component={Link} href={bookingHref(item)}>{sports ? 'Choose timeslots' : 'Choose tickets'}</Button>
    </Stack>;
  }
  return <BookingShell backHref={bookingHref(item)} summary={<>
    <Estimate item={item} />
    <Accordion disableGutters variant="outlined" sx={{ '&:before': { display: 'none' }, bgcolor: 'background.default' }}>
      <AccordionSummary expandIcon={<Icon name="down" />} id="billing-heading" aria-controls="billing-details">
        <Stack direction="row" sx={{ justifyContent: "space-between", alignItems: "center", gap: 1,  width: '100%', pr: 1 }}>
          <Box><Typography sx={{ fontWeight: 700 }}>Estimated total</Typography><Typography variant="caption" color="text.secondary">Preview pricing</Typography></Box>
          <Typography sx={{ fontWeight: 800 }}>{formatPrice(review.total)}</Typography>
        </Stack>
      </AccordionSummary>
      <AccordionDetails>
        <Stack sx={{ gap: 0.9 }}>{sports ? <Stack sx={{ justifyContent: "space-between" }} direction="row"><Typography variant="body2">{review.slots.length} × hourly court rate</Typography><Typography variant="body2">{formatPrice(review.total)}</Typography></Stack> :
          review.lines.map((line) => <Stack sx={{ justifyContent: "space-between", gap: 1 }} direction="row" key={line.id}><Typography variant="body2">{line.qty} × {line.name}</Typography><Typography variant="body2">{formatPrice(line.price * line.qty)}</Typography></Stack>)}
          <Divider /><Typography variant="caption" color="text.secondary">No payment can be made in this preview.</Typography>
        </Stack>
      </AccordionDetails>
    </Accordion>
    <Button type="submit" form="preview-contact" variant="contained" size="large" endIcon={<Icon name="arrow" />}>Review booking preview</Button>
  </>}>
    <Typography variant="subtitle1" component="h1" sx={selectionHeading}>Checkout</Typography>
    <Alert severity="info">Booking preview only. Contact details are used for local validation and are never submitted.</Alert>
    <Accordion expanded={contactOpen} onChange={(_, expanded) => setContactOpen(expanded)} disableGutters variant="outlined" sx={{ '&:before': { display: 'none' } }}>
      <AccordionSummary expandIcon={<Icon name="down" />} id="contact-heading" aria-controls="contact-details">
        <Stack><Typography sx={{ fontWeight: 700 }}>Contact details</Typography><Typography variant="caption" color="text.secondary">Enter sample details to preview checkout.</Typography></Stack>
      </AccordionSummary>
      <AccordionDetails>
        <Stack sx={{ gap: 1.5 }} component="form" id="preview-contact" onSubmit={submit} noValidate>
          <TextField label="Full name" autoComplete="off" value={name} required onChange={(event) => setName(event.target.value)} error={nameError}
            onBlur={() => setChecked((current) => ({ ...current, name: true }))} helperText={nameError ? 'Enter your full name.' : undefined} slotProps={{ htmlInput: { maxLength: 100 } }} />
          <TextField label="Email address" autoComplete="off" value={email} type="email" required onChange={(event) => setEmail(event.target.value)} error={emailError}
            onBlur={() => setChecked((current) => ({ ...current, email: true }))} helperText={emailError ? 'Enter a valid email address.' : undefined} slotProps={{ htmlInput: { maxLength: 254 } }} />
        </Stack>
      </AccordionDetails>
    </Accordion>
    <Stack sx={{ gap: 1.1 }}>
      <Typography variant="subtitle1" component="h2" sx={selectionHeading}>Selected Date &amp; Time</Typography>
      <Stack direction="row" sx={{ ...summaryCard, alignItems: "center", gap: 1 }}><Icon name="calendar" color="primary" />
        <Box><Typography variant="caption" color="text.secondary">{review.date?.label}</Typography><Typography sx={{ fontWeight: 700 }}>{sports ? review.slots.join(', ') : review.time}</Typography></Box>
      </Stack>
    </Stack>
    <Stack sx={{ gap: 1.1 }}>
      <Typography variant="subtitle1" component="h2" sx={selectionHeading}>{sports ? 'Selected Court' : 'Selected Tickets'}</Typography>
      {sports ? <Stack direction="row" sx={{ ...summaryCard, justifyContent: "space-between" }}><Typography>{review.court?.label}</Typography><Typography sx={{ fontWeight: 700 }}>{formatPrice(review.total)}</Typography></Stack> :
        review.lines.map((line) => <Stack key={line.id} direction="row" sx={{ ...summaryCard, justifyContent: "space-between", gap: 1 }}><Typography>{line.name}</Typography><Typography sx={{ fontWeight: 700 }}>×{line.qty}</Typography></Stack>)}
    </Stack>
    <Dialog open={preview} onClose={() => setPreview(false)} fullWidth maxWidth="xs">
      <DialogTitle>Booking preview</DialogTitle>
      <DialogContent><DialogContentText>{item.title} · {formatPrice(review.total)} estimated total. No payment was collected and no booking or ticket was created.</DialogContentText></DialogContent>
      <DialogActions><Button onClick={() => setPreview(false)}>Close preview</Button></DialogActions>
    </Dialog>
  </BookingShell>;
}
