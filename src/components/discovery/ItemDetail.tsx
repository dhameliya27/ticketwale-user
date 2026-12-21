import Image from 'next/image';
import { Box, Button, Chip, Divider, Stack, Typography } from '@mui/material';
import type { Metadata } from 'next';
import { bookingHref, getCatalog, type CatalogItem } from '../../data/catalog';
import { eventGuidance } from '../../data/discovery';
import { formatPrice, siteWidth } from '../../data/site';
import { ReadMore, ReportListing, ShareActions } from './DiscoveryActions';
import { ClientLink as Link } from './ClientLink';
import { Icon } from './Icon';

export function detailMetadata(item?: CatalogItem): Metadata {
  if (!item) return { title: 'Listing not found' };
  const description = item.description[0];
  return { title: item.title, description, openGraph: { title: item.title, description, type: 'website' } };
}

const blockHeading = { fontWeight: 800, mb: 1.5, fontSize: '1.35rem' } as const;

export function ItemDetail({ item }: { item: CatalogItem }) {
  const sport = item.section === 'sports';
  const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(item.address)}`;
  const banner = item.detailBanner || item.banner;
  const second = item.gallery.find((asset) => asset !== banner && asset.endsWith('poster.png')) ?? item.poster;
  return <Box sx={{ width: 'calc(100% - 32px)', maxWidth: siteWidth, mx: 'auto', pt: { xs: 2, md: 3 }, pb: 6 }}>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,2.06fr) minmax(0,1fr)' }, gap: 1 }}>
      <Box sx={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', aspectRatio: { xs: '1.55', md: '1.97' } }}>
        <Image src={banner} alt={`${item.title} banner`} preload fill sizes="(max-width: 900px) 100vw, 67vw" style={{ objectFit: 'cover' }} />
      </Box>
      <Box sx={{ position: 'relative', borderRadius: '12px', overflow: 'hidden', display: { xs: 'none', md: 'block' }, minHeight: 0 }}>
        <Image src={second} alt={`${item.title} poster`} loading="eager" fill sizes="33vw" style={{ objectFit: 'cover' }} />
      </Box>
    </Box>
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', md: 'minmax(0,1fr) minmax(245px,336px)' }, gap: { xs: 3, md: 4 }, pt: 3 }}>
      <Stack sx={{ gap: 0 }} component="article">
        <Stack sx={{ gap: 2, justifyContent: "space-between", alignItems: { xs: 'start', sm: 'center' } }} direction={{ xs: 'column', sm: 'row' }}>
          <Box>
            <Stack sx={{ gap: 0.7, flexWrap: "wrap" }} direction="row" useFlexGap>{item.tags.map((tag) => <Chip key={tag} label={tag} size="small" />)}</Stack>
            <Typography variant="h1" sx={{ mt: 1.2, fontSize: { xs: 'clamp(1.4rem, 6.5vw, 1.6rem)', md: '1.55rem' }, overflowWrap: 'anywhere' }}>{item.title}</Typography>
            {item.reviews > 0 && <Stack direction="row" sx={{ alignItems: "center", gap: 0.75,  mt: 0.8 }}>
              <Icon name="star" filled sx={{ color: '#f5b301', fontSize: 17 }} /><Typography sx={{ fontWeight: 700 }}>{item.rating}</Typography><Typography variant="body2" color="text.secondary">{item.reviews} reviews</Typography>
            </Stack>}
          </Box>
          <ShareActions title={item.title} />
        </Stack>
        <Stack component="ul" sx={{ gap: 1.25, p: 0, m: 0, listStyle: 'none', mt: 2.5, mb: 1.5 }}>
          {([['map', item.address], ['calendar', item.when], ['clock', item.duration]] as const).map(([icon, value]) =>
            <Stack sx={{ alignItems: "center", gap: 0.6, color: "text.secondary" }} component="li" key={icon} direction="row"><Icon name={icon} color="primary" sx={{ fontSize: 18, flexShrink: 0 }} /><Typography variant="body2">{value}</Typography></Stack>)}
        </Stack>
        {!sport && <Stack component="section" direction="row" sx={{ gap: 1.6, alignItems: "center",  py: 2, borderBottom: '1px solid', borderColor: 'divider' }}>
          {item.organizerLogo && <Image src={item.organizerLogo} alt="" width={60} height={60} loading="eager" style={{ objectFit: 'contain', borderRadius: 9 }} />}
          <Box><Typography variant="caption" color="text.secondary">Organized by</Typography><Typography sx={{ fontWeight: 700 }}>{item.organizer}</Typography></Box>
        </Stack>}
        <Box component="section" sx={{ py: 3 }}>
          <Typography variant="subtitle1" component="h2" sx={blockHeading}>{sport ? `About ${item.title}` : 'About this event'}</Typography>
          <ReadMore paragraphs={item.description} />
        </Box>
        {item.gallery.some((asset) => asset !== banner && asset !== second) && <Stack component="section" sx={{ pb: 3 }}>
          <Typography variant="subtitle1" component="h2" sx={blockHeading}>Gallery</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2, minmax(0, 1fr))' }, gap: 1.5 }}>
            {item.gallery.filter((asset) => asset !== banner && asset !== second).map((image) => <Box key={image} sx={{ position: 'relative', aspectRatio: '2/1', overflow: 'hidden', borderRadius: '12px' }}>
              <Image src={image} alt={`${item.title} gallery`} fill sizes="(max-width: 600px) 100vw, 35vw" style={{ objectFit: 'cover' }} />
            </Box>)}
          </Box>
        </Stack>}
        <Divider />
        <Box component="section" sx={{ py: 3 }}>
          <Typography variant="subtitle1" component="h2" sx={blockHeading}>Venue Location</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'minmax(0,1fr) minmax(0,1.3fr)' }, gap: 2, p: 2, bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', borderRadius: '12px', alignItems: 'center' }}>
            <Stack sx={{ gap: 1 }}>
              <Stack component="address" direction="row" sx={{ gap: 0.6,  fontStyle: 'normal' }}><Icon name="map" color="primary" /><Typography>{item.address}</Typography></Stack>
              <Button size="small" component="a" href={mapLink} target="_blank" rel="noopener noreferrer" endIcon={<Icon name="upRight" />} sx={{ alignSelf: 'start' }}>View on maps</Button>
            </Stack>
            <Box sx={{ position: 'relative', aspectRatio: '2.4/1', borderRadius: '8px', overflow: 'hidden' }}>
              <Image src="/images/misc/map.webp" alt="Illustrative map" fill sizes="(max-width: 600px) 90vw, 40vw" style={{ objectFit: 'cover' }} />
            </Box>
          </Box>
        </Box>
        <Divider />
        <Box component="section" sx={{ pt: 3 }}>
          <Typography variant="subtitle1" component="h2" sx={blockHeading}>{sport ? 'Sports & facilities' : 'Things to know'}</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0,1fr)', sm: 'repeat(2, minmax(0,1fr))', lg: 'repeat(3,minmax(0,1fr))' }, gap: 1.5 }}>
            {sport ? item.tags.map((tag) => <Stack key={tag} direction="row" sx={{ gap: 1,  p: 1.4, borderRadius: '8px', bgcolor: 'background.paper' }}><Icon name="check" color="primary" /><Typography>{tag}</Typography></Stack>) :
              eventGuidance.map(({ heading, text, icon }) => <Stack key={heading} sx={{ gap: 0.5,  p: 1.5, border: '1px solid', borderColor: 'divider', borderRadius: '10px', bgcolor: 'background.paper' }}>
                <Icon name={icon} color="primary" /><Typography sx={{ fontWeight: 700 }} component="h3">{heading}</Typography><Typography variant="body2" color="text.secondary">{text}</Typography>
              </Stack>)}
          </Box>
        </Box>
      </Stack>
      <Stack component="aside" aria-label="Booking" sx={{ gap: 1.5,  position: { md: 'sticky' }, alignSelf: 'start', top: 92, gridRow: { xs: 1, md: 'auto' }, gridColumn: { md: 2 } }}>
        <Stack sx={{ overflow: 'hidden', bgcolor: 'background.paper', borderRadius: '12px', border: '1px solid', borderColor: 'divider' }}>
          <Stack sx={{ gap: 1,  p: 2 }}>
            <Typography variant="caption" color="text.secondary">Starting at</Typography>
            <Stack sx={{ gap: 1, alignItems: "baseline" }} direction="row"><Typography variant="subtitle1" sx={{ fontSize: '2rem', lineHeight: 1 }}>{formatPrice(item.price)}</Typography><Typography variant="caption" color="text.secondary">{sport ? 'per court / hour' : '/ person'}</Typography></Stack>
            {item.available ? <Button component={Link} variant="contained" href={bookingHref(item)} sx={{ mt: 1, minHeight: 45, borderRadius: '24px' }}>{sport ? 'Book Court' : 'Book Tickets'}</Button>
              : <Button variant="contained" disabled>Unavailable</Button>}
          </Stack>
          <Stack direction="row" sx={{ gap: 1.2, alignItems: "center",  p: 2, position: 'relative', borderTop: '2px dashed', borderColor: 'divider',
            '&::before, &::after': { position: 'absolute', content: '""', width: 18, height: 18, borderRadius: '50%', top: -9, bgcolor: 'background.default' }, '&::before': { left: -9 }, '&::after': { right: -9 } }}>
            <Icon name="shield" color="primary" /><Box><Typography sx={{ fontWeight: 700 }} variant="body2">Secure booking</Typography><Typography variant="caption" color="text.secondary">Preview your selection before booking.</Typography></Box>
          </Stack>
        </Stack>
        {item.available && <Stack component={Link} href={bookingHref(item)} direction="row" sx={{ gap: 1.1, alignItems: "center",  p: 1.5, borderRadius: '10px', color: 'text.primary', textDecoration: 'none', bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider', '&:hover': { borderColor: 'primary.main' } }}>
          <Icon name="percent" color="primary" /><Box sx={{ flexGrow: 1 }}><Typography sx={{ fontWeight: 700 }} variant="body2">Offers & deals</Typography><Typography variant="caption" color="text.secondary">View sample offers during booking.</Typography></Box><Icon name="right" sx={{ fontSize: 16 }} />
        </Stack>}
        <ReportListing />
      </Stack>
    </Box>
  </Box>;
}

export const detailSlugs = (sport: boolean) => getCatalog().filter(({ section }) => (section === 'sports') === sport).map(({ slug }) => ({ slug }));
