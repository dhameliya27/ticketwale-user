import Image from 'next/image';
import { Box, Button, Card, Stack, Typography } from '@mui/material';
import { bookingHref, itemHref, type CatalogItem } from '../../data/catalog';
import { Favorite } from './DiscoveryActions';
import { ClientLink as Link } from './ClientLink';
import { Icon } from './Icon';

function DateBadge({ date }: { date: string }) {
  const parsed = new Date(date);
  if (Number.isNaN(parsed.valueOf())) return null;
  const text = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat('en-IN', { ...options, timeZone: 'Asia/Kolkata' }).format(parsed);
  return <Stack component="time" dateTime={date} sx={{ flexShrink: 0, minWidth: 65, textAlign: 'center', lineHeight: 1, textTransform: 'uppercase', border: '1px solid', borderColor: 'divider', borderRadius: '6px', overflow: 'hidden' }}>
    <Typography component="span" sx={{ fontSize: 13, fontWeight: 800, bgcolor: 'action.selected', px: 0.7, py: 0.3 }}>{text({ weekday: 'short' })}</Typography>
    <Typography component="span" sx={{ fontSize: 22, fontWeight: 800, lineHeight: 1, pt: 1 }}>{text({ day: '2-digit' })}</Typography>
    <Typography component="span" sx={{ fontSize: 13, fontWeight: 700, color: 'text.secondary', pb: 0.8 }}>{text({ month: 'short', year: '2-digit' })}</Typography>
  </Stack>;
}

export function DiscoveryCard({ item }: { item: CatalogItem }) {
  const movie = item.section === 'movies';
  const sport = item.section === 'sports';
  const image = movie ? item.poster : item.banner;
  const href = itemHref(item);
  return <Card variant="outlined" component="article" sx={{ display: 'flex', flexDirection: 'column', overflow: 'hidden', height: '100%', minWidth: 0, borderRadius: '12px', transition: 'box-shadow 180ms ease', '&:hover': { boxShadow: 4 } }}>
    <Box sx={{ m: '4px 4px 0', position: 'relative' }}>
      <Box component={Link} href={href} aria-label={`Details for ${item.title}`} sx={{ position: 'relative', display: 'block', aspectRatio: movie ? '4/5' : '2/1', borderRadius: '8px', overflow: 'hidden' }}>
        <Image src={image || '/images/events/shubh-arambh-banner.webp'} alt={`${item.title} ${movie ? 'poster' : 'banner'}`} fill sizes="(max-width: 600px) 90vw, (max-width: 1000px) 48vw, 30vw" style={{ objectFit: 'cover' }} />
      </Box>
      <Box sx={{ position: 'absolute', right: 9, top: 9 }}><Favorite title={item.title} /></Box>
    </Box>
    <Stack sx={{ gap: 0.65,  p: '12px 16px 16px', flex: 1 }}>
      {item.section === 'events' && item.organizer && <Stack sx={{ gap: 0.75, alignItems: "center" }} direction="row">
        {item.organizerLogo && <Image src={item.organizerLogo} alt="" width={15} height={15} />}
        <Typography variant="body2">By {item.organizer}</Typography><Icon name="right" sx={{ fontSize: 12 }} />
      </Stack>}
      {item.section === 'experiences' && <Typography variant="caption" color="text.secondary">{item.tags.join(' · ')}</Typography>}
      <Typography component="h3" variant="subtitle1" sx={{ lineHeight: 1.2, fontSize: '1.18rem', overflowWrap: 'anywhere' }}>
        <Box component={Link} href={href} sx={{ textDecoration: 'none', color: 'text.primary', '&:hover': { textDecoration: 'underline' } }}>{item.title}</Box>
      </Typography>
      {movie ? <Typography variant="body2" color="text.secondary">{[item.language, item.category].filter(Boolean).join(' · ')}</Typography>
        : <Stack sx={{ gap: 0.6, alignItems: "center", color: "text.secondary" }} direction="row"><Icon name="map" sx={{ fontSize: 15, flexShrink: 0 }} /><Typography variant="body2">{item.venue}</Typography></Stack>}
      {sport && <Typography variant="caption" color="text.secondary">{item.tags.join(' · ')}</Typography>}
    </Stack>
    <Stack direction="row" sx={{ justifyContent: 'space-between', alignItems: 'end', gap: 1, position: 'relative', p: '12px 16px', borderTop: '2px dashed', borderColor: 'divider',
      '&::before, &::after': { position: 'absolute', content: '""', top: -10, height: 20, width: 20, borderRadius: '50%', bgcolor: 'background.default' }, '&::before': { left: -10 }, '&::after': { right: -10 } }}>
      {item.available ? <Button component={Link} href={sport ? href : bookingHref(item)} variant="contained" size="small" sx={{ borderRadius: '24px', py: 1, px: { xs: 2, sm: 3 } }}>{sport ? 'Book Now' : 'Book Tickets'}</Button>
        : <Typography variant="body2" color="text.secondary">Unavailable</Typography>}
      {!movie && !sport && <DateBadge date={item.startsAt} />}
      {movie && item.format && <Typography variant="caption" color="text.secondary">{item.format}</Typography>}
    </Stack>
  </Card>;
}
