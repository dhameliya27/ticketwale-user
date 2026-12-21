'use client';

import Alert from '@mui/material/Alert';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import MenuItem from '@mui/material/MenuItem';
import Stack from '@mui/material/Stack';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import { useState } from 'react';
import type { FormEvent } from 'react';
import { CONTACT_REASONS } from '../../data/info';

type ContactErrors = Partial<Record<'first' | 'last' | 'email' | 'message', string>>;
const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function ContactForm() {
  const [errors, setErrors] = useState<ContactErrors>({});
  const [previewReady, setPreviewReady] = useState(false);

  function previewMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const next: ContactErrors = {};
    if (!String(fields.get('first') ?? '').trim()) next.first = 'Please enter your first name.';
    if (!String(fields.get('last') ?? '').trim()) next.last = 'Please enter your last name.';
    if (!emailPattern.test(String(fields.get('email') ?? '').trim())) next.email = 'Please enter a valid email address.';
    if (String(fields.get('message') ?? '').trim().length < 10) next.message = 'Please enter at least 10 characters.';
    setErrors(next);
    setPreviewReady(Object.keys(next).length === 0);
  }

  return (
    <Box component="form" noValidate onSubmit={previewMessage} onChange={() => setPreviewReady(false)} sx={{ minWidth: 0 }}>
      <Typography variant="h2" component="h2" sx={{ fontSize: '1.25rem', fontWeight: 700, mb: .75 }}>Send us a message</Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2.75 }}>Fill in the details below and tell us how we can help.</Typography>
      <Stack spacing={2}>
        <TextField required name="first" label="First name" placeholder="Enter your first name" autoComplete="given-name"
          error={Boolean(errors.first)} helperText={errors.first} size="small" />
        <TextField required name="last" label="Last name" placeholder="Enter your last name" autoComplete="family-name"
          error={Boolean(errors.last)} helperText={errors.last} size="small" />
        <TextField required name="email" type="email" label="Email address" placeholder="you@example.com" autoComplete="email"
          error={Boolean(errors.email)} helperText={errors.email} size="small" />
        <TextField select name="topic" label="What can we help you with?" defaultValue={CONTACT_REASONS[0]} size="small">
          {CONTACT_REASONS.map((reason) => <MenuItem key={reason} value={reason}>{reason}</MenuItem>)}
        </TextField>
        <TextField name="reference" label="Booking reference (optional)" placeholder="Enter your booking ID, if applicable" size="small" />
        <TextField required multiline minRows={4} name="message" label="Your message" placeholder="Tell us a little about how we can help…"
          error={Boolean(errors.message)} helperText={errors.message} size="small" />
        <Button type="submit" variant="contained" size="large">Preview message</Button>
        {previewReady && <Alert severity="info" role="status">Your details are ready for review. This preview did not send a message.</Alert>}
      </Stack>
    </Box>
  );
}
