import { Box, Divider, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { siteWidth } from '../../data/site';
import { DiscoveryCard } from '../discovery/DiscoveryCard';
import { HomeCarousel, HomeIcon } from './HomeControls';
import { artists, experienceFeatures, experienceShortcuts, hotEvents, organizers, trending } from './homeData';
import { ComingUp, TrendingCard, VenuesSection } from './HomeCollections';
import { frame, HomeHeading, sections } from './HomeFrame';
const featureLink = {
  position: 'relative', display: 'flex', flexDirection: 'column', justifyContent: 'space-between',
  minHeight: { xs: 176, md: 212 }, p: { xs: '22px 20px 18px', md: '26px 28px 22px' },
  borderRadius: '16px', overflow: 'hidden', color: 'white', isolation: 'isolate', textDecoration: 'none',
  '& img': { objectFit: 'cover', objectPosition: 'center 62%', zIndex: -2, transition: 'transform 400ms ease' },
  '&:hover img': { transform: 'scale(1.04)' },
  '&:hover svg': { transform: 'translateX(4px)' },
  '@media (prefers-reduced-motion: reduce)': { '& img, & svg': { transition: 'none', transform: 'none' } },
};

function ExperienceSection() {
  return (
    <Box component="section" aria-labelledby="experience-heading" sx={{ ...sections, pt: { xs: 4.5, md: 6 } }}>
      <HomeHeading id="experience-heading" title="Find your next experience"
        subtitle="From live events to your next game, discover experiences worth going out for." />
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' }, gap: 2.5 }}>
        {experienceFeatures.map((feature) => (
          <Box key={feature.key} sx={{ '& a': featureLink }}>
            <Link href={feature.href}>
              <Image src={feature.image} alt="" fill sizes="(max-width: 899px) 100vw, 50vw" />
              <Box aria-hidden="true" sx={{ position: 'absolute', inset: 0, zIndex: -1, background: feature.key === 'events'
                ? 'linear-gradient(90deg, #261402ad, #3c1e022c 75%)'
                : 'linear-gradient(90deg, #072a30eb, #0a3c3e8c 45%, #0000000d)' }} />
              <Typography component="span" variant="subtitle1" sx={{
                display: 'grid', gap: 0.25, fontSize: { xs: '2rem', md: '2.5rem' }, lineHeight: 1.1,
                letterSpacing: '-0.02em', fontWeight: 700,
              }}>
                {feature.title}
                <Box component="span" sx={{ color: feature.color }}>{feature.accent}</Box>
              </Typography>
              <Stack component="span" direction="row" sx={{ alignItems: 'center', gap: 0.75, fontSize: 18, fontWeight: 500,
                '& svg': { transition: 'transform 140ms ease' } }}>
                {feature.cta} <HomeIcon name="forward" size={24} />
              </Stack>
            </Link>
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, mt: 1.5, gap: { xs: 1.25, md: 2.5 } }}>
        {experienceShortcuts.map((shortcut) => (
          <Box key={shortcut.label} sx={{ minWidth: 0,
            '& a': {
              display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 0.75, p: '0 10px 0 14px',
              minHeight: { xs: 64, md: 76 }, borderRadius: '12px', textDecoration: 'none', color: shortcut.color,
              background: `color-mix(in srgb, ${shortcut.color} 7%, var(--mui-palette-background-paper))`,
              border: `1px solid color-mix(in srgb, ${shortcut.color} 18%, var(--mui-palette-background-paper))`,
              fontWeight: 650, fontSize: { xs: 13, md: 15 }, transition: 'transform 170ms ease',
              '& img': { width: { xs: 36, md: 52 }, height: { xs: 36, md: 52 }, flex: 'none' },
              '&:hover': { transform: 'translateY(-2px)' },
              '@media (prefers-reduced-motion: reduce)': { transition: 'none', '&:hover': { transform: 'none' } },
            },
          }}>
            <Link href={shortcut.href}>
              {shortcut.label}
              <Image src={shortcut.image} alt="" width={52} height={52} />
            </Link>
          </Box>
        ))}
      </Box>
    </Box>
  );
}

function TrendingSection() {
  const edge = 'radial-gradient(circle at 50% 50%, var(--mui-palette-background-default) 0 3.5px, transparent 4px)';

  return (
    <Box component="section" id="trending" aria-labelledby="trending-heading" sx={{
      mx: '15px', my: 3, py: { xs: 3.5, md: 5.5 }, px: { xs: 2, md: 8 }, bgcolor: 'site.muted', borderRadius: '20px',
      backgroundImage: `${edge}, ${edge}`, backgroundSize: '16px 8px', backgroundPosition: '0 -4px, 0 calc(100% + 4px)',
      backgroundRepeat: 'repeat-x',
    }}>
      <Box sx={{ maxWidth: siteWidth, mx: 'auto' }}>
        <HomeHeading id="trending-heading" title="Trending in Surat" subtitle="What people are checking out right now." href="/events" />
        <HomeCarousel label="Trending events" columns={{ phone: 1, tablet: 2, desktop: 2 }}>
          {trending.map(({ item, poster }) => <TrendingCard key={item.id} item={item} poster={poster} />)}
        </HomeCarousel>
      </Box>
    </Box>
  );
}

function ImageTile({ href, image, tone, artist = false, children }: {
  href: string;
  image: string;
  tone?: string;
  artist?: boolean;
  children: React.ReactNode;
}) {
  return (
    <Box sx={{
      '& a': {
        position: 'relative', display: 'block', aspectRatio: artist ? '1 / 1.08' : '1', borderRadius: '12px',
        overflow: 'hidden', color: '#fff', bgcolor: '#222', isolation: 'isolate', textDecoration: 'none',
        '& img': { objectFit: 'cover', zIndex: -2, transition: 'transform 400ms ease' },
        '&:hover img': { transform: 'scale(1.04)' },
        '@media (prefers-reduced-motion: reduce)': { '& img': { transition: 'none' } },
        '&::after': { content: '""', position: 'absolute', inset: 0, zIndex: -1,
          background: `linear-gradient(180deg, transparent 40%, ${tone ?? '#000c'} 100%)` },
      },
    }}>
      <Link href={href}>
        <Image src={image} alt="" fill sizes="(max-width: 575px) 50vw, (max-width: 1000px) 33vw, 20vw" />
        <Stack component="span" sx={{ position: 'absolute', left: 1.5, right: 1.5, bottom: 1.5, lineHeight: 1.15 }}>{children}</Stack>
      </Link>
    </Box>
  );
}

function OrganizerSection() {
  return (
    <Box component="section" aria-labelledby="organizer-heading" sx={sections}>
      <HomeHeading id="organizer-heading" title="Discover by organizer" subtitle="Explore upcoming experiences from popular organizers." arrow />
      <HomeCarousel label="Organizers" columns={{ phone: 1.6, tablet: 3, desktop: 5 }}>
        {organizers.map((organizer) => (
          <ImageTile key={organizer.name} href={`/events?q=${encodeURIComponent(organizer.name)}`} image={organizer.image}>
            <Typography component="small" sx={{ fontSize: 10, fontWeight: 650, opacity: 0.9, letterSpacing: '0.04em', textTransform: 'uppercase' }}>Events by</Typography>
            <Typography component="strong" sx={{ fontWeight: 700, fontSize: { xs: 15, sm: 18 }, lineHeight: 1.15 }}>
              {organizer.name} <HomeIcon name="forward" size={12} />
            </Typography>
            <Typography component="span" sx={{ fontSize: 10, opacity: 0.9 }}>{organizer.count} live &amp; upcoming events</Typography>
          </ImageTile>
        ))}
      </HomeCarousel>
    </Box>
  );
}

function ArtistSection() {
  return (
    <Box component="section" id="artists" aria-labelledby="artists-heading" sx={sections}>
      <HomeHeading id="artists-heading" title="Artists worth seeing live" subtitle="Catch your favorite performers near you." arrow />
      <HomeCarousel label="Artists" columns={{ phone: 1.6, tablet: 3, desktop: 5 }}>
        {artists.map((artist) => (
          <ImageTile key={artist.name} href="/events" image={artist.image} tone={artist.tone} artist>
            <Typography component="strong" variant="subtitle1" sx={{ fontWeight: 700, fontSize: { xs: 16, sm: 20 }, lineHeight: 1.1 }}>{artist.name}</Typography>
            <Typography component="small" sx={{ fontSize: 10, opacity: 0.9, mt: 0.5 }}>{artist.genre}</Typography>
            <Stack component="span" direction="row" sx={{ alignItems: 'center', gap: 0.5, fontSize: 10, opacity: 0.9, mt: 0.4 }}>
              <HomeIcon name="users" size={12} /> {artist.followers} followers
            </Stack>
          </ImageTile>
        ))}
      </HomeCarousel>
    </Box>
  );
}

function HotThisWeek() {
  return (
    <Box component="section" aria-labelledby="hot-heading" sx={{
      position: 'relative', my: 4.5, py: { xs: 4.5, md: 5.5 }, bgcolor: 'site.feature',
      backgroundImage: 'url(/images/ui/hot-pattern.png)', backgroundSize: 'cover', backgroundPosition: 'center', backgroundBlendMode: 'soft-light',
      '&::before, &::after': { content: '""', position: 'absolute', inset: '0 0 auto', height: 10,
        background: 'radial-gradient(circle at 10px 0, var(--mui-palette-background-default) 0 4px, transparent 4.5px) 0 0 / 20px 10px repeat-x' },
      '&::after': { inset: 'auto 0 0', transform: 'scaleY(-1)' },
    }}>
      <Box sx={frame}>
        <HomeHeading id="hot-heading" title="What’s hot this week" subtitle="Popular events, fresh drops and plans worth booking." href="/events" />
        <HomeCarousel label="Hot events this week" columns={{ phone: 1.2, tablet: 2, desktop: 3 }}>
          {hotEvents.map((item) => <DiscoveryCard key={item.id} item={item} />)}
        </HomeCarousel>
      </Box>
    </Box>
  );
}

function SectionDivider() {
  return <Box sx={frame}><Divider /></Box>;
}

export function HomeSections() {
  return (
    <>
      <ExperienceSection />
      <TrendingSection />
      <OrganizerSection />
      <SectionDivider />
      <VenuesSection />
      <HotThisWeek />
      <ArtistSection />
      <SectionDivider />
      <ComingUp />
    </>
  );
}
