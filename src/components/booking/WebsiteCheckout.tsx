'use client';

import { Alert, Box, Button, Divider, LinearProgress, Stack, TextField, Typography } from '@mui/material';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useCallback, useEffect, useRef, useState, type FormEvent } from 'react';
import { request } from '../../features/auth/authApi';
import { usePublicAuth } from '../../features/auth/PublicAuthProvider';
import { useSnackbar } from '../feedback/SnackbarProvider';
import { liveDate, readEvents, type LiveEvent } from '../../data/liveEvents';
import { BookingShell, summaryCard } from './BookingShell';

const money = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
const id = /^[a-f0-9]{24}$/i;
type Quote = {
  quantity: number; persons: number; zoneName: string; subtotal: number; fees: number; tax: number; discount: number; payable: number;
  customer: { name: string; email: string; phone: string | null };
  promoCode: string | null; canPay: boolean; paymentMessage: string | null; zoneId: string;
  lines: { categoryId: string; name: string; quantity: number; personsPerTicket: number; subtotal: number }[];
};
type PaymentOrder = { bookingId: string; orderId: string; amount: number; currency: string; keyId: string; paid: boolean };
type RazorpayResult = { razorpay_order_id: string; razorpay_payment_id: string; razorpay_signature: string };
type RazorpayOptions = {
  key: string; order_id: string; amount: number; currency: string; name: string;
  prefill: { name: string; email: string; contact?: string };
  handler: (result: RazorpayResult) => void; modal: { ondismiss: () => void };
};
type RazorpayConstructor = new (options: RazorpayOptions) => { open: () => void };
const checkoutWindow = () => window as Window & { Razorpay?: RazorpayConstructor };

async function loadRazorpay(): Promise<RazorpayConstructor> {
  if (checkoutWindow().Razorpay) return checkoutWindow().Razorpay!;
  return new Promise((resolve, reject) => {
    const script = document.createElement('script');
    const onError = () => { script.remove(); reject(new Error('The payment window could not load. Try again.')); };
    const timeout = window.setTimeout(onError, 15_000);
    script.async = true;
    script.src = 'https://checkout.razorpay.com/v1/checkout.js';
    script.onload = () => {
      window.clearTimeout(timeout);
      const Razorpay = checkoutWindow().Razorpay;
      if (Razorpay) resolve(Razorpay);
      else onError();
    };
    script.onerror = () => { window.clearTimeout(timeout); onError(); };
    document.head.append(script);
  });
}

export function WebsiteCheckout({ eventId }: { eventId: string }) {
  const params = useSearchParams();
  const router = useRouter();
  const selection = params.toString();
  const { user, loading, openAuth, error: authError, refresh } = usePublicAuth();
  const notify = useSnackbar();
  const [promo, setPromo] = useState('');
  const [event, setEvent] = useState<LiveEvent>();
  const [result, setResult] = useState<{ selection: string; quote: Quote }>();
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const [paying, setPaying] = useState(false);
  const [paymentBooking, setPaymentBooking] = useState<string>();
  const paymentInProgress = useRef(false);
  const paymentAttempt = useRef<{ selection: string; key: string }>(undefined);
  const shownAuth = useRef(false);
  const bookingHref = '/book/' + eventId;

  useEffect(() => {
    const controller = new AbortController();
    readEvents<LiveEvent>('/' + eventId, controller.signal).then(setEvent).catch(() => {});
    return () => controller.abort();
  }, [eventId]);
  useEffect(() => {
    if (!loading && !user && !authError && !shownAuth.current) {
      shownAuth.current = true;
      openAuth({ context: 'user' });
    }
  }, [authError, loading, openAuth, user]);

  const getQuote = useCallback(async (promoCode?: string, signal?: AbortSignal) => {
    const query = new URLSearchParams(selection);
    const zoneId = query.get('zone') ?? '';
    const items = query.getAll('item').map(value => {
      const [categoryId, quantity] = value.split(':');
      return { categoryId, quantity: Number(quantity) };
    });
    if (!id.test(zoneId) || !items.length || items.length > 29 ||
        items.some(item => !id.test(item.categoryId) || !Number.isInteger(item.quantity) || item.quantity < 1 || item.quantity > 29)) {
      setError('Choose tickets from one zone before continuing to checkout.');
      return;
    }
    setBusy(true);
    setError('');
    try {
      const quote = await request<Quote>('/checkout/quote', { method: 'POST', signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ eventId, zoneId, items, ...(promoCode && { promoCode }) }) });
      if (signal?.aborted) return;
      setResult({ selection, quote });
      if (promoCode) notify({ message: 'Promo code applied.', severity: 'success' });
    } catch (cause) {
      if (!signal?.aborted) setError(cause instanceof Error ? cause.message : 'Checkout quote unavailable.');
    } finally {
      if (!signal?.aborted) setBusy(false);
    }
  }, [eventId, notify, selection]);

  useEffect(() => {
    if (!user || loading) return;
    const controller = new AbortController();
    void getQuote(undefined, controller.signal);
    return () => controller.abort();
  }, [getQuote, loading, user]);

  const quote = user && result?.selection === selection ? result.quote : undefined;
  const pay = async () => {
    if (!quote?.canPay || paymentInProgress.current) return;
    paymentInProgress.current = true;
    setPaying(true);
    setError('');
    const stop = () => { paymentInProgress.current = false; setPaying(false); };
    const post = <T,>(path: string, body: object) => request<T>('/checkout/' + path, {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body),
    });
    try {
      const Razorpay = await loadRazorpay();
      const attemptSelection = JSON.stringify([eventId, selection, quote.promoCode, quote.payable]);
      if (paymentAttempt.current?.selection !== attemptSelection) {
        paymentAttempt.current = { selection: attemptSelection, key: crypto.randomUUID() };
      }
      const order = await post<PaymentOrder>('create-order', {
        eventId, zoneId: quote.zoneId, items: quote.lines.map(({ categoryId, quantity }) => ({ categoryId, quantity })),
        ...(quote.promoCode && { promoCode: quote.promoCode }), expectedAmount: quote.payable, attempt: paymentAttempt.current.key,
      });
      setPaymentBooking(order.bookingId);
      const bookingPath = '/account/bookings/' + order.bookingId;
      if (order.paid) { router.push(bookingPath); return; }
      const payment = new Razorpay({
        key: order.keyId, order_id: order.orderId, amount: order.amount, currency: order.currency, name: 'Ticketwale',
        prefill: { name: quote.customer.name, email: quote.customer.email, contact: quote.customer.phone ?? undefined },
        handler: async (response) => {
          try {
            const verification = await post<{ confirmed: boolean; message: string }>('verify-payment', {
              bookingId: order.bookingId, orderId: response.razorpay_order_id,
              paymentId: response.razorpay_payment_id, signature: response.razorpay_signature,
            });
            notify({ message: verification.message, severity: verification.confirmed ? 'success' : 'info' });
          } catch (cause) {
            notify({ message: cause instanceof Error ? cause.message : 'Check My Bookings for your payment status.', severity: 'error' });
          } finally {
            router.push(bookingPath);
            stop();
          }
        },
        modal: { ondismiss: stop },
      });
      payment.open();
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : 'Could not start payment.');
      stop();
    }
  };
  return <BookingShell backHref={bookingHref + (selection ? '?' + selection : '')} summary={<Stack spacing={1.25} sx={{ ...summaryCard, position: { md: 'sticky' }, top: 24 }}>
    <Typography component="h2" variant="h6">Order Summary</Typography>
    {event && <><Typography sx={{ fontWeight: 750 }}>{event.name}</Typography>
      <Typography variant="body2" color="text.secondary">{[liveDate(event.startsAt), event.venue].filter(Boolean).join(' · ')}</Typography></>}
    {quote && <>
      <Typography variant="body2">{quote.zoneName} · {quote.quantity} {quote.quantity === 1 ? 'ticket' : 'tickets'} · {quote.persons} eligible {quote.persons === 1 ? 'person' : 'persons'}</Typography>
      <Divider />
      {([['Ticket subtotal', quote.subtotal], ['Discount', -quote.discount], ['Convenience fee', quote.fees],
        ['Tax', quote.tax], ['Total payable', quote.payable]] as const).map(([label, value]) =>
        <Stack key={label} direction="row" sx={{ justifyContent: 'space-between', gap: 1 }}>
          <Typography variant="body2">{label}</Typography><Typography variant="body2" sx={{ fontWeight: label === 'Total payable' ? 800 : 500 }}>
            {money.format(value / 100)}</Typography>
        </Stack>)}
      <Button variant="contained" disabled={!quote.canPay || busy || paying} onClick={pay} fullWidth
        sx={{ display: { xs: 'none', md: 'inline-flex' } }}>Proceed to Pay</Button>
      {quote.paymentMessage && <Alert severity="info">{quote.paymentMessage}</Alert>}
      <Box sx={{ display: { xs: 'block', md: 'none' }, height: 72 }} />
    </>}
  </Stack>}>
    <Typography variant="h5" component="h1">Checkout</Typography>
    {(loading || busy || paying) && <LinearProgress aria-label="Checking checkout" />}
    {authError && <Alert severity="error" action={<Button onClick={() => void refresh()}>Retry</Button>}>{authError}</Alert>}
    {!loading && !user && !authError && <Button variant="contained" onClick={() => openAuth({ context: 'user' })}>Sign In to Continue</Button>}
    {error && user && <Alert severity="error">{error}</Alert>}
    {paymentBooking && <Button component={Link} href={'/account/bookings/' + paymentBooking}>View Booking Status</Button>}
    {quote && <>
      <Stack spacing={1} sx={summaryCard}><Typography component="h2" variant="subtitle1">Customer Details</Typography>
        <Typography><strong>Name</strong> {quote.customer.name}</Typography>
        <Typography sx={{ overflowWrap: 'anywhere' }}><strong>Email</strong> {quote.customer.email}</Typography>
        {quote.customer.phone && <Typography><strong>Mobile Number</strong> {quote.customer.phone}</Typography>}
      </Stack>
      <Stack spacing={1} sx={summaryCard}>
        <Typography component="h2" variant="subtitle1">Selected Tickets</Typography>
        {quote.lines.map(line => <Typography key={line.categoryId} variant="body2">
          {line.quantity} × {line.name} · {line.quantity * line.personsPerTicket} persons · {money.format(line.subtotal / 100)}
        </Typography>)}
      </Stack>
      <Stack spacing={1} sx={summaryCard} component="form" onSubmit={(e: FormEvent) => {
        e.preventDefault();
        if (!busy && promo.trim()) void getQuote(promo.trim().toUpperCase());
      }}>
        <Typography component="h2" variant="subtitle1">Promo Code</Typography>
        <TextField label="Promo Code" size="small" value={promo} disabled={paying || !!paymentBooking} onChange={e => setPromo(e.target.value)}
          slotProps={{ htmlInput: { maxLength: 32 } }} />
        <Stack direction="row" spacing={1}>
          <Button type="submit" variant="outlined" disabled={busy || paying || !!paymentBooking || !promo.trim()}>Apply</Button>
          {quote.promoCode && <Button disabled={busy || paying || !!paymentBooking} onClick={() => { setPromo(''); void getQuote(); }}>Remove {quote.promoCode}</Button>}
        </Stack>
      </Stack>
      {event?.terms && <Stack spacing={1} sx={summaryCard}>
        <Typography component="h2" variant="subtitle1">Event Terms</Typography>
        <Typography variant="body2" sx={{ whiteSpace: 'pre-wrap', overflowWrap: 'anywhere' }}>{event.terms}</Typography>
      </Stack>}
      <Stack direction="row" aria-label="Mobile payment summary" sx={{ display: { xs: 'flex', md: 'none' },
        position: 'fixed', inset: 'auto 0 0', zIndex: 3, bgcolor: 'background.paper', borderTop: 1, borderColor: 'divider',
        gap: 1, px: 2, py: 1, pb: 'max(8px, env(safe-area-inset-bottom))', justifyContent: 'space-between', alignItems: 'center' }}>
        <Box><Typography variant="caption" color="text.secondary">Total payable</Typography>
          <Typography sx={{ fontWeight: 800 }}>{money.format(quote.payable / 100)}</Typography></Box>
        <Button variant="contained" disabled={!quote.canPay || busy || paying} onClick={pay}>Proceed to Pay</Button>
      </Stack>
    </>}
  </BookingShell>;
}
