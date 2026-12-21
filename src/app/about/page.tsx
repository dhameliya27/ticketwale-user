import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Metadata } from 'next';
import Image from 'next/image';
import type { ReactNode } from 'react';
import { InfoButton } from '../../components/info/InfoButton';
import { InfoIcon } from '../../components/info/InfoIcon';
import { OrganizerAuthActions } from '../../features/auth/OrganizerAuthActions';
import { DIFF, PRINCIPLES, STATS, STEPS, WHY } from '../../data/about';

export const metadata: Metadata = {
  title: 'More Moments – About Ticketwale',
  description: 'Discover Ticketwale and learn how to bring your event to more people.',
  openGraph: { title: 'About Ticketwale', description: 'Discover Ticketwale and see how organizers can list their events.' },
};

const wrap = { mx: 'auto', width: '100%', maxWidth: 840, px: '15px' };
const heading = { fontSize: 'clamp(1.875rem, 4vw, 2.75rem)', lineHeight: 1.08, letterSpacing: '-0.03em', mb: 1.5 };
const subtitle = { fontSize: '0.875rem', color: 'text.secondary', mb: 3.5 };
const columns = { xs: '1fr', md: 'repeat(3, minmax(0, 1fr))' };
const highlights = [
  ['Compass', 'Endless Experiences'], ['Users', 'Made for Everyone'], ['Heart', 'Moments Worth Sharing'],
] as const;

function Eyebrow({ children, tone }: { children: ReactNode; tone?: string }) {
  return <Typography component="p" sx={{ color: tone ?? 'primary.main', fontSize: '0.625rem', fontWeight: 700,
    letterSpacing: '.14em', textTransform: 'uppercase', mb: 1.25 }}>{children}</Typography>;
}

function Section({ children, id }: { children: ReactNode; id?: string }) {
  return (
    <Box component="section" id={id} sx={{ py: { xs: 5, md: 8 }, borderBottom: '1px solid', borderColor: 'divider' }}>
      <Box sx={wrap}>{children}</Box>
    </Box>
  );
}

export default function AboutPage() {
  return (
    <>
      <Box component="section" sx={{ position: 'relative', isolation: 'isolate', color: '#fff', bgcolor: '#05070b',
        textAlign: 'center', '& > img': { objectFit: 'cover', objectPosition: 'center top', zIndex: -2 },
        '&::after': { content: '""', position: 'absolute', inset: 0, zIndex: -1,
          background: 'linear-gradient(180deg, rgba(5,7,11,.15), rgba(22,24,21,.2) 60%, #0a0b09)' } }}>
        <Image src="/images/hero/more-moments.webp" alt="" fill preload sizes="100vw" />
        <Box sx={{ ...wrap, pt: { xs: 6, md: 9 }, pb: { xs: 10, md: '150px' } }}>
          <Typography component="h1" variant="h1" sx={{ fontSize: 'clamp(2.5rem, 6vw, 4.25rem)', fontStyle: 'italic',
            textTransform: 'uppercase', lineHeight: .95, mb: 1.5, fontWeight: 800 }}>More<br />Moments</Typography>
          <Typography sx={{ fontSize: '1.25rem', fontWeight: 500, mb: 3.5 }}>Discovered by you. Experienced together.</Typography>
          <Stack direction="row" spacing={{ xs: 1, sm: 7 }} sx={{ justifyContent: 'center', mb: 2.25 }}>
            {highlights.map(([icon, label]) => (
              <Stack key={label} spacing={0.75} sx={{ alignItems: 'center', width: 96, minWidth: 0 }}>
                <InfoIcon name={icon} size={14} />
                <Typography sx={{ fontSize: '0.75rem', lineHeight: 1.25 }}>{label}</Typography>
              </Stack>
            ))}
          </Stack>
          <InfoButton href="/">Discover Ticketwale</InfoButton>
        </Box>
      </Box>

      <Box component="section" sx={{ bgcolor: 'site.story', color: 'text.primary' }}>
        <Box sx={{ ...wrap, pt: 6, pb: 6.5, '& p:not(:first-of-type)': { fontSize: '0.875rem', mb: 1.5, lineHeight: 1.6 } }}>
          <Eyebrow>Our story</Eyebrow>
          <Typography component="h2" variant="h2" sx={heading}>Making every outing<br />worth remembering.</Typography>
          <Typography sx={{ mt: 3 }}>Some of life’s best moments happen when we step out — to watch a live performance, cheer for our favourite team, enjoy a movie or try something completely new.</Typography>
          <Typography>But finding the right experience isn’t always easy. What’s happening nearby? What should we explore? Where can we find the details and book our next outing?</Typography>
          <Typography>Ticketwale brings discovery and booking together, helping people explore events, movies, sports and experiences in one place. Because getting a ticket is only the beginning. The real magic is in the moments that follow.</Typography>
        </Box>
      </Box>
      <Box aria-hidden="true" sx={{ height: 0, position: 'relative', borderTop: '3px dashed', borderColor: 'background.default',
        '&::before, &::after': { content: '""', position: 'absolute', zIndex: 1, top: -11, width: 20, height: 20,
          borderRadius: '50%', bgcolor: 'background.default' }, '&::before': { left: 0 }, '&::after': { right: 0 } }} />

      <Section id="why">
        <Eyebrow>Why Ticketwale?</Eyebrow>
        <Typography component="h2" variant="h2" sx={heading}>Less scrolling.<br />More experiencing.</Typography>
        <Typography sx={subtitle}>Discover events, movies, sports and experiences worth stepping out for.</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: columns, gap: 2 }}>
          {WHY.map(([icon, title, text]) => (
            <Box key={title} sx={{ p: 2, border: 1, borderColor: 'site.accentBorder', borderRadius: '12px',
              background: 'linear-gradient(135deg,var(--mui-palette-site-accent), transparent 70%)' }}>
              <Box sx={{ display: 'grid', placeItems: 'center', width: 24, height: 24, borderRadius: '50%',
                color: 'primary.main', bgcolor: 'site.accentBorder', mb: 1.75 }}><InfoIcon name={icon} size={13} /></Box>
              <Typography component="h3" sx={{ fontWeight: 700, mb: .5 }}>{title}</Typography>
              <Typography variant="body2" color="text.secondary">{text}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Section>
        <Eyebrow>The Ticketwale difference</Eyebrow>
        <Typography component="h2" variant="h2" sx={heading}>More than a place<br />to book tickets.</Typography>
        <Typography sx={subtitle}>We’re bringing discovery and booking together to help people find more reasons to step out and experience something new.</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: 2 }}>
          {[[DIFF[0], DIFF[2]], [DIFF[1], DIFF[3]]].map((column) => (
            <Stack key={column[0][0]} spacing={2}>
              {column.map(([image, title, text, kind]) => (
                <Box component="figure" key={image} sx={{ m: 0, '& img': { display: 'block', width: '100%', height: 'auto',
                  borderRadius: '12px', aspectRatio: kind === 'is-tall' ? '1.58' : '2.17', objectFit: 'cover' } }}>
                  <Image src={'/images/illustrations/' + image + '.webp'} width={800} height={kind === 'is-tall' ? 506 : 369}
                    alt="" sizes="(max-width: 900px) 100vw, 410px" />
                  <Box component="figcaption" sx={{ mt: 1 }}>
                    <Typography component="p" sx={{ fontWeight: 700 }}>{title}</Typography>
                    <Typography variant="body2" color="text.secondary">{text}</Typography>
                  </Box>
                </Box>
              ))}
            </Stack>
          ))}
        </Box>
      </Section>

      <Box component="section" id="get-started" sx={{ bgcolor: 'site.story', color: 'text.primary' }}>
        <Box sx={{ ...wrap, display: 'grid', alignItems: 'center', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
          gap: { xs: 3, md: 7 }, py: { xs: 5, md: 7 } }}>
          <Box>
            <Eyebrow>Get started with Ticketwale</Eyebrow>
            <Typography component="h2" variant="h2" sx={heading}>Your event. Your audience. A simpler way to get started.</Typography>
            <Typography sx={{ ...subtitle, color: 'text.secondary', maxWidth: 330 }}>Bring your event to Ticketwale and take the next step towards reaching people who want to discover it.</Typography>
            <Stack direction="row" useFlexGap sx={{ gap: 2, alignItems: 'center', flexWrap: 'wrap' }}>
              <OrganizerAuthActions />
              <Typography component="a" href="#why" sx={{ color: 'primary.main', fontSize: '0.8rem', fontWeight: 600,
                textUnderlineOffset: 3 }}>Learn How It Works</Typography>
            </Stack>
          </Box>
          <Stack spacing={1}>
            {STEPS.map(([icon, title, text]) => (
              <Box key={title} sx={{ border: 1, borderColor: 'divider', bgcolor: 'background.paper', borderRadius: '12px', p: 2 }}>
                <Box sx={{ color: 'primary.main', mb: .75 }}><InfoIcon name={icon} size={14} /></Box>
                <Typography component="h3" sx={{ color: 'primary.main', fontSize: '0.875rem', fontWeight: 700 }}>{title}</Typography>
                <Typography sx={{ color: 'text.secondary', fontSize: '0.8rem' }}>{text}</Typography>
              </Box>
            ))}
          </Stack>
        </Box>
      </Box>

      <Section>
        <Eyebrow>What we stand for</Eyebrow>
        <Typography component="h2" variant="h2" sx={heading}>The principles behind<br />every experience.</Typography>
        <Typography sx={subtitle}>There’s always something new waiting beyond your usual routine.</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, bgcolor: 'divider', gap: '1px' }}>
          {PRINCIPLES.map(([icon, title, text]) => (
            <Box key={title} sx={{ p: 2.5, bgcolor: 'background.default' }}>
              <Box sx={{ display: 'inline-grid', placeItems: 'center', width: 26, height: 26, borderRadius: '50%',
                border: '1px solid', borderColor: 'divider', bgcolor: 'background.paper', mb: 1.75 }}>
                <InfoIcon name={icon} size={13} />
              </Box>
              <Typography component="h3" sx={{ fontWeight: 700, mb: .5 }}>{title}</Typography>
              <Typography variant="body2" color="text.secondary">{text}</Typography>
            </Box>
          ))}
        </Box>
      </Section>

      <Section>
        <Eyebrow>Out there, waiting for you</Eyebrow>
        <Typography component="h2" variant="h2" sx={heading}>Your city is full of stories<br />you haven’t lived yet.</Typography>
        <Typography sx={subtitle}>The little discoveries. The unexpected plans. The nights you’ll talk about long after they’re over.</Typography>
        <Box sx={{ p: 2, bgcolor: 'site.accent', border: 1, borderColor: 'site.accentBorder', borderRadius: '12px' }}>
          <Eyebrow>Ticketwale at a glance</Eyebrow>
          <Box sx={{ display: 'grid', gap: 1, gridTemplateColumns: columns }}>
            {STATS.map(([label, count, title, text, image]) => (
              <Stack key={label} sx={{ bgcolor: 'background.paper', borderRadius: '12px', border: '1px solid',
                borderColor: 'divider', overflow: 'hidden', '& img': { display: 'block', mt: 'auto', width: '100%',
                  height: 'auto', aspectRatio: '1.1', objectFit: 'cover', objectPosition: 'top' } }}>
                <Box sx={{ p: 1.75 }}>
                  <Typography sx={{ fontSize: '1.25rem', fontWeight: 800 }}>{count}</Typography>
                  <Typography variant="body2" color="text.secondary">{label}</Typography>
                  <Typography sx={{ fontWeight: 700, mt: 1 }}>{title}</Typography>
                  <Typography variant="body2" color="text.secondary">{text}</Typography>
                </Box>
                <Image src={'/images/illustrations/' + image + '.webp'} width={420} height={380} alt=""
                  sizes="(max-width: 900px) 100vw, 260px" />
              </Stack>
            ))}
          </Box>
        </Box>
        <Box sx={{ bgcolor: 'site.lime', color: 'site.onLime', borderRadius: '12px', p: { xs: 2.5, sm: 3.5 }, mt: 1.5 }}>
          <Eyebrow tone="#3b5a08">Your next moment starts here</Eyebrow>
          <Typography component="h2" variant="h2" sx={heading}>Ready to make your<br />next plan unforgettable?</Typography>
          <Typography sx={{ mb: 3, fontSize: '0.875rem' }}>Discover exciting events, find your next favourite experience, and make more moments matter.</Typography>
          <Stack direction="row" useFlexGap sx={{ gap: 1, flexWrap: 'wrap' }}>
            <InfoButton tone="white" href="/">Explore Ticketwale</InfoButton>
            <InfoButton tone="outlined" href="/about#get-started">List Your Event</InfoButton>
          </Stack>
        </Box>
      </Section>
    </>
  );
}
