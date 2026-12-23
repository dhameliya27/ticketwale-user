'use client';

import { Alert, Box, Button, Chip, LinearProgress, MenuItem, Pagination, Paper, Stack, TextField, Typography } from '@mui/material';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import { QRCodeCanvas } from 'qrcode.react';
import { liveDate, liveImageUrl } from '../../data/liveEvents';
import { request } from '../../features/auth/authApi';

type EventInfo = { id: string; name: string; date: string | null; image: string | null; venue?: string };
type Entry = { id: string; reference: string | null; event: EventInfo | null; zone?: string | null };
type Booking = Entry & { createdAt: string; eventDate: string | null; amount?: number; subtotal?: number; discount?: number;
  bookingStatus?: string; paymentStatus?: string; expiresAt?: string;
  lines: { name: string | null; quantity?: number; price?: number; season?: boolean }[];
  verifiedPayment?: { reference: string; amount: number } | null;
  tickets?: { id: string; reference: string | null; scanStatus?: string }[] };
type Ticket = Entry & { category?: string; remainingPersons?: number; season?: boolean;
  scanStatus?: string; validUntil?: string; bookingId?: string; qrAvailable?: boolean };
type History = { items: (Booking | Ticket)[]; total: number; pageSize: number };
type Section = 'bookings' | 'tickets';
const statuses = { bookings: [['', 'All bookings'], ['upcoming', 'Upcoming'], ['past', 'Past'], ['pending', 'Pending payment'], ['failed', 'Failed or cancelled']],
  tickets: [['', 'All tickets'], ['upcoming', 'Upcoming'], ['past', 'Past'], ['used', 'Used']] } as const;
const statusText: Record<string, string> = {
  initialisation: 'Pending payment', created: 'Pending payment', pending: 'Pending payment', processing: 'Payment verification pending',
  paid: 'Paid', failed: 'Failed', expired: 'Expired', cancelled: 'Cancelled', refunded: 'Refunded',
  reconciliation_required: 'Payment under review',
  NOT_SCANNED: 'Ready to scan', SCANNED: 'Used', CANCELLED: 'Cancelled',
};
const label = (status?: string) => status ? statusText[status] ?? status : 'Status unavailable';
const pendingPayment = (status?: string) => ['initialisation', 'processing', 'pending', 'created'].includes(status ?? '');
const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR' });

function TicketQr({ ticket }: { ticket: Ticket }) {
  const [code, setCode] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const canvas = useRef<HTMLCanvasElement>(null);
  async function open() {
    setLoading(true);
    setError('');
    try {
      const result = await request<{ payload: string }>('/account/tickets/' + ticket.id + '/qr', { signal: AbortSignal.timeout(8000) });
      setCode(result.payload);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not load the ticket code.');
    } finally {
      setLoading(false);
    }
  }

  function download() {
    if (!canvas.current) return;
    const link = document.createElement('a');
    link.href = canvas.current.toDataURL('image/png');
    link.download = 'ticketwale-' + ticket.id + '.png';
    link.click();
  }

  if (!ticket.qrAvailable) return <Typography variant="body2" color="text.secondary">No QR code is available for this ticket.</Typography>;
  return <Stack spacing={1} sx={{ alignItems: 'flex-start' }}>
    {error && <Alert severity="error">{error}</Alert>}
    {!code ? <Button variant="contained" disabled={loading} onClick={() => void open()}>Show Ticket QR</Button> : <>
      <Box sx={{ bgcolor: 'common.white', p: 1, width: 'fit-content' }}>
        <QRCodeCanvas ref={canvas} value={code} size={224} marginSize={4} title="Ticket entry QR code" />
      </Box>
      <Button variant="outlined" onClick={download}>Download Ticket QR</Button>
    </>}
  </Stack>;
}

function EntryCard({ section, item, detail }: { section: Section; item: Booking | Ticket; detail: boolean }) {
  const booking = section === 'bookings' ? item as Booking : undefined;
  const ticket = section === 'tickets' ? item as Ticket : undefined;
  const banner = liveImageUrl(item.event?.image ?? null);
  const date = booking?.eventDate ?? item.event?.date;
  return <Paper component="article" variant="outlined" sx={{ p: { xs: 1.5, md: 2.5 }, borderRadius: 3, overflowWrap: 'anywhere' }}>
    <Stack spacing={1.25}>
      <Stack component="header" direction="row" spacing={1.5} sx={{ alignItems: 'center' }}>
        {banner && <Box component="img" src={banner} alt="" sx={{ width: { xs: 58, sm: 100 }, aspectRatio: '4/3', objectFit: 'cover', borderRadius: 1 }} />}
        <Box sx={{ minWidth: 0 }}>
          <Typography component="h2" variant="h6">{item.event?.name ?? 'Event details unavailable'}</Typography>
          {item.reference && <Typography variant="body2" color="text.secondary">{item.reference}</Typography>}
        </Box>
      </Stack>
      {(item.zone || item.event?.venue) && <Typography variant="body2">{[item.zone, item.event?.venue].filter(Boolean).join(' · ')}</Typography>}
      {date && <Typography variant="body2">{liveDate(date)}</Typography>}
      {booking?.createdAt && <Typography variant="caption" color="text.secondary">Booked {liveDate(booking.createdAt)}</Typography>}
      <Stack direction="row" sx={{ flexWrap: 'wrap', gap: 1 }}>
        <Chip label={label(booking?.paymentStatus ?? ticket?.scanStatus)} />
        {booking?.bookingStatus && <Chip label={label(booking.bookingStatus)} variant="outlined" />}
      </Stack>
      {booking && <>
        {booking.lines.map((line, index) => <Typography variant="body2" key={index}>{line.quantity ?? '—'} × {line.name ?? 'Ticket'}</Typography>)}
        {typeof booking.amount === 'number' && <Typography variant="body2">Booking total {currency.format(booking.amount)}</Typography>}
        {detail && booking.verifiedPayment && <Typography variant="body2">Verified payment {currency.format(booking.verifiedPayment.amount)} · {booking.verifiedPayment.reference}</Typography>}
        {detail && pendingPayment(booking.paymentStatus) && <Alert severity="info">
          {booking.expiresAt && Date.parse(booking.expiresAt) <= Date.now()
            ? 'The reservation window ended. Check the latest payment status before booking again.'
            : 'Check the latest status before attempting another payment.'}
        </Alert>}
        {detail && item.event && <Button component={Link} href={'/events/' + item.event.id} sx={{ alignSelf: 'flex-start' }}>View Event</Button>}
        {detail && booking.tickets?.map(row => <Button key={row.id} component={Link} href={'/account/tickets/' + row.id}
          sx={{ alignSelf: 'flex-start' }}>View ticket {row.reference}</Button>)}
      </>}
      {ticket && <>
        {ticket.category && <Typography variant="body2">{ticket.category}</Typography>}
        {typeof ticket.remainingPersons === 'number' && <Typography variant="body2">Remaining admissions {ticket.remainingPersons}</Typography>}
        {ticket.season && <Typography variant="body2">Season Pass {ticket.validUntil && 'valid until ' + liveDate(ticket.validUntil)}</Typography>}
        {detail && <TicketQr key={ticket.id} ticket={ticket} />}
        {detail && ticket.bookingId && <Button component={Link} href={'/account/bookings/' + ticket.bookingId}
          sx={{ alignSelf: 'flex-start' }}>View Booking</Button>}
      </>}
      {!detail && <Button component={Link} href={'/account/' + section + '/' + item.id} sx={{ alignSelf: 'flex-start' }}>
        View {section === 'bookings' ? 'Booking' : 'Ticket'}
      </Button>}
    </Stack>
  </Paper>;
}

export function AccountHistory({ section, id, userKey }: { section: Section; id?: string; userKey: string }) {
  const [status, setStatus] = useState('');
  const [page, setPage] = useState(1);
  const [refresh, setRefresh] = useState(0);
  const polls = useRef(0);
  const [result, setResult] = useState<{ key: string; data?: Entry; history?: History; error?: string }>();
  const endpoint = '/account/' + section + (id ? '/' + id : '?' + new URLSearchParams({ page: String(page), ...(status && { status }) }));
  const key = userKey + endpoint + refresh;
  const current = result?.key === key ? result : undefined;
  useEffect(() => {
    const controller = new AbortController();
    request<Entry | History>(endpoint, { signal: controller.signal }).then(data => {
      if (!controller.signal.aborted) setResult({ key, ...('items' in data ? { history: data } : { data }) });
    }).catch(cause => {
      if (!controller.signal.aborted) setResult({ key, error: cause instanceof Error ? cause.message : 'Unable to load your account.' });
    });
    return () => controller.abort();
  }, [endpoint, key]);
  const paymentPending = section === 'bookings' && id && current?.data && pendingPayment((current.data as Booking).paymentStatus);
  useEffect(() => {
    if (!paymentPending || polls.current >= 6) return;
    const timer = window.setTimeout(() => { polls.current += 1; setRefresh(value => value + 1); }, 10_000);
    return () => window.clearTimeout(timer);
  }, [paymentPending]);

  return <Stack spacing={2}>
    <Stack direction="row" sx={{ gap: 1, flexWrap: 'wrap', alignItems: 'center' }}>
      {id ? <Button component={Link} href={'/account/' + section}>All {section}</Button> :
        <TextField select label="Status" size="small" value={status} onChange={e => { setStatus(e.target.value); setPage(1); }}
          sx={{ minWidth: 150 }} slotProps={{ select: { displayEmpty: true }, inputLabel: { shrink: true } }}>
          {statuses[section].map(([value, text]) => <MenuItem key={value} value={value}>{text}</MenuItem>)}
        </TextField>}
      <Button onClick={() => setRefresh(value => value + 1)}>Refresh status</Button>
    </Stack>
    {!current && <LinearProgress aria-label={'Loading ' + section} />}
    {current?.error && <Alert severity="error">{current.error}</Alert>}
    {current?.history?.items.length === 0 && <Typography color="text.secondary">No {section} match this filter.</Typography>}
    {current?.history?.items.map(item => <EntryCard key={item.id} item={item} section={section} detail={false} />)}
    {current?.data && <EntryCard key={current.data.id} item={current.data} section={section} detail />}
    {!!current?.history && current.history.total > current.history.pageSize &&
      <Pagination page={page} count={Math.ceil(current.history.total / current.history.pageSize)} onChange={(_event, value) => setPage(value)} />}
  </Stack>;
}
