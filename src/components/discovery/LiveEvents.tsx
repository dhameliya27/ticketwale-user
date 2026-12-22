'use client';

import { Alert, Box, Button, Chip, LinearProgress, Pagination, Stack, Typography } from '@mui/material';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import { liveDate, liveImageUrl, readEvents, type LiveEventPage } from '../../data/liveEvents';
import { siteWidth } from '../../data/site';
import { summaryCard } from '../booking/BookingShell';
import { Icon } from './Icon';

export function LiveEvents() {
  const [page, setPage] = useState(1);
  const [retry, setRetry] = useState(0);
  const [result, setResult] = useState<{ page: number; retry: number; data?: LiveEventPage; error?: true }>();
  const current = result?.page === page && result.retry === retry ? result : undefined;
  useEffect(() => {
    const controller = new AbortController();
    readEvents<LiveEventPage>('?page=' + page + '&pageSize=12', controller.signal)
      .then(data => { if (!controller.signal.aborted) setResult({ page, retry, data }); })
      .catch(() => { if (!controller.signal.aborted) setResult({ page, retry, error: true }); });
    return () => controller.abort();
  }, [page, retry]);

  return <Stack component="section" spacing={2} aria-labelledby="published-events-heading"
    sx={{ width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto', pt: 3, pb: 3 }}>
    <Typography variant="h2" id="published-events-heading" sx={{ fontSize: '1.35rem' }}>Published Events</Typography>
    {!current && <LinearProgress aria-label="Loading published events" />}
    {current?.error && <Alert severity="error" action={<Button onClick={() => setRetry(value => value + 1)}>Retry</Button>}>
      Unable to load published events.
    </Alert>}
    {current?.data?.items.length === 0 && <Typography color="text.secondary">There are no published events to show.</Typography>}
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', sm: 'repeat(2, minmax(0, 1fr))', lg: 'repeat(3, minmax(0, 1fr))' }, gap: 2 }}>
      {current?.data?.items.map(event => <Stack key={event.id} component="article" sx={{ ...summaryCard, p: 0, overflow: 'hidden' }}>
        {liveImageUrl(event.mainImage) && <Box component="img" src={liveImageUrl(event.mainImage)} alt="" loading="lazy"
          sx={{ width: '100%', aspectRatio: '2 / 1', objectFit: 'cover' }} />}
        <Stack spacing={1} sx={{ p: 2, flex: 1, overflowWrap: 'anywhere' }}>
          {event.category && <Chip size="small" label={event.category} sx={{ alignSelf: 'flex-start' }} />}
          <Typography variant="subtitle1" component="h3">{event.name}</Typography>
          {event.startsAt && <Typography variant="body2" color="text.secondary">{liveDate(event.startsAt)}</Typography>}
          {(event.venue || event.city) && <Typography variant="body2" color="text.secondary">{[event.venue, event.city].filter(Boolean).join(', ')}</Typography>}
          <Button component={Link} href={'/events/' + event.id} aria-label={'View event ' + event.name} endIcon={<Icon name="right" />}
            sx={{ alignSelf: 'flex-start' }}>View Event</Button>
        </Stack>
      </Stack>)}
    </Box>
    {current?.data && current.data.total > current.data.pageSize && <Pagination color="primary" page={page}
      count={Math.ceil(current.data.total / current.data.pageSize)} onChange={(_event, value) => setPage(value)} />}
  </Stack>;
}
