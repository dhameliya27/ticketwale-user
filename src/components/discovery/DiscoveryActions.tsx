'use client';

import { Box, Button, IconButton, Stack, Typography } from '@mui/material';
import { useId, useState } from 'react';
import { Icon } from './Icon';

export function Favorite({ title }: { title: string }) {
  const [favorite, setFavorite] = useState(false);
  return <IconButton size="small" aria-label={favorite ? `Remove ${title} from favorites` : `Favorite ${title}`} aria-pressed={favorite}
    onClick={() => setFavorite(!favorite)} sx={{ color: favorite ? 'primary.main' : 'text.primary', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
    <Icon name="heart" filled={favorite} sx={{ fontSize: 17 }} />
  </IconButton>;
}

export function ShareActions({ title }: { title: string }) {
  const [message, setMessage] = useState('');
  async function share() {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, url });
      else {
        await navigator.clipboard.writeText(url);
        setMessage('Link copied');
      }
    } catch (error) {
      if (!(error instanceof DOMException && error.name === 'AbortError')) setMessage('Copy the address from your browser to share.');
    }
  }
  return <Stack sx={{ gap: 0.5 }}>
    <Stack sx={{ gap: 1, alignItems: "center" }} direction="row">
      <Button size="small" color="inherit" variant="outlined" endIcon={<Icon name="share" />} onClick={() => void share()}>Share</Button>
      <Favorite title={title} />
    </Stack>
    {message && <Typography variant="caption" role="status">{message}</Typography>}
  </Stack>;
}

export function ReadMore({ paragraphs }: { paragraphs: string[] }) {
  const [expanded, setExpanded] = useState(false);
  const id = useId();
  return <Stack sx={{ gap: 1 }}>
    {paragraphs.slice(0, 1).map((paragraph) => <Typography key={paragraph} color="text.secondary">{paragraph}</Typography>)}
    {paragraphs.length > 1 && <>
      <Box id={id} hidden={!expanded}>{paragraphs.slice(1).map((paragraph) => <Typography sx={{ mb: 2 }} key={paragraph} color="text.secondary">{paragraph}</Typography>)}</Box>
      <Button sx={{ alignSelf: 'start', p: 0 }} aria-expanded={expanded} aria-controls={id} onClick={() => setExpanded(!expanded)} endIcon={<Icon name="down" />}>{expanded ? 'Read less' : 'Read more'}</Button>
    </>}
  </Stack>;
}

export function ReportListing() {
  const [open, setOpen] = useState(false);
  return <Stack sx={{ gap: 0.5, alignItems: "center",  pt: 1 }}>
    <Button color="inherit" size="small" onClick={() => setOpen(!open)} aria-expanded={open}>Report this listing</Button>
    {open && <Typography sx={{ textAlign: "center" }} variant="caption" color="text.secondary">Reporting is unavailable in this preview. <a href="/contact-us">Contact us</a></Typography>}
  </Stack>;
}
