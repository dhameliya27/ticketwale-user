import { Box, Button, Stack, Typography } from '@mui/material';
import Image from 'next/image';
import Link from 'next/link';
import { BrandLogo } from '../theme/BrandLogo';
import { brand, footerColumns, footerPerks, legalLinks, organizerHref, siteWidth } from '../data/site';

const frame = { width: '100%', maxWidth: siteWidth, mx: 'auto', px: { xs: 2, md: 3 }, position: 'relative' } as const;
const linksStyle = { '& a': { color: 'text.secondary', textDecoration: 'none' }, '& a:hover': { color: 'primary.main', textDecoration: 'underline' } };

export function SiteFooter() {
  return (
    <Box component="footer" sx={{ position: 'relative', isolation: 'isolate', overflow: 'hidden', mt: 7, pt: { xs: 5, md: 8 },
      background: 'linear-gradient(180deg, var(--mui-palette-site-footerStart) 0%, var(--mui-palette-site-footerMiddle) 55%, var(--mui-palette-site-footerEnd) 100%)',
      '&::before': { content: '""', position: 'absolute', inset: '0 0 auto', height: 28, bgcolor: 'background.default', borderRadius: '0 0 65% 65% / 0 0 28px 28px' } }}>
      <Box sx={{ background: 'url(/images/ui/footer-pattern.png) center top / cover no-repeat' }}>
        <Box sx={{ ...frame, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 1fr) 360px' }, alignItems: 'center', gap: { xs: 3, md: 6 }, py: 2 }}>
          <Box>
            <Link href="/" aria-label="Ticketwale home"><BrandLogo width={94} height={28} /></Link>
            <Box sx={{ my: 1.5, '& img': { maxWidth: '100%', height: 'auto' } }}>
              <Image src="/images/ui/fcoin.png" alt="FCOIN" width={240} height={48} />
            </Box>
            <Typography sx={{ mb: 3 }}>Earn FCOIN when you book through the Ticketwale app.</Typography>
            <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' }, maxWidth: 650, borderRadius: 1, overflow: 'hidden' }}>
              {footerPerks.map(([label, description]) => <Box key={label} sx={{ p: 1.75, bgcolor: 'site.footerPerk', border: 1, borderColor: 'site.footerBorder' }}>
                <Typography component="strong" sx={{ fontWeight: 700 }} variant="body2">{label}</Typography>
                <Typography variant="caption" component="p" color="text.secondary">{description}</Typography>
              </Box>)}
            </Box>
          </Box>
          <Stack spacing={1} sx={{ minWidth: 0, alignItems: { xs: 'flex-start', sm: 'center' } }}>
            <Box sx={{ bgcolor: '#fff', p: 1.25, borderRadius: 2, display: 'inline-flex' }}>
              <Image src="/images/misc/qr.webp" alt="Ticketwale app download QR from the supplied design" width={170} height={170} />
            </Box>
            <Typography sx={{ fontWeight: 750 }}>Download the App</Typography>
            <Typography variant="body2" color="text.secondary">Scan to get Ticketwale</Typography>
          </Stack>
        </Box>
      </Box>
      <Box sx={frame}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}
          sx={{ alignItems: { xs: 'flex-start', sm: 'center' }, my: 4, px: { xs: 2, md: 3 }, py: 2, borderRadius: 2, border: 1, borderColor: 'site.footerBorder', bgcolor: 'site.footerPanel' }}>
          <Image src={brand.icon} alt="" width={40} height={40} />
          <Box sx={{ flex: 1 }}>
            <Typography component="h2" variant="h6">Have something worth sharing?</Typography>
            <Typography color="text.secondary" variant="body2">List your event on Ticketwale and reach your audience.</Typography>
          </Box>
          <Button href={organizerHref} variant="contained">Become an Organizer</Button>
        </Stack>
      </Box>
      <Box sx={{ ...frame, ...linksStyle, py: 2, display: 'grid', gap: 3.5, gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, 1fr)', lg: '1.35fr repeat(4, 1fr)' } }}>
        <Stack spacing={1} sx={{ gridColumn: { xs: '1 / -1', lg: 'auto' } }}>
          <Typography>{brand.description}</Typography>
          <Typography color="text.secondary" variant="body2">Your next great story starts with a ticket.</Typography>
          <Typography variant="body2"><a href={brand.socialHome} target="_blank" rel="noreferrer">Ticketwale on the web</a></Typography>
        </Stack>
        {footerColumns.map(({ title, links }) => <Box component="nav" key={title} aria-label={title}>
          <Typography component="h2" variant="subtitle1" sx={{ mb: 1 }}>{title}</Typography>
          <Stack component="ul" spacing={.65} sx={{ m: 0, p: 0, listStyle: 'none', fontSize: 14 }}>
            {links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}
          </Stack>
        </Box>)}
      </Box>
      <Box sx={{ position: 'relative', mt: 3, background: 'url(/images/ui/footer-pattern-new.png) center top / cover no-repeat' }}>
        <Box sx={{ ...frame, ...linksStyle }}>
          <Stack direction={{ xs: 'column', md: 'row' }} spacing={1.5}
            sx={{ justifyContent: 'space-between', borderTop: 1, borderColor: 'site.footerBorder', py: 2, fontSize: 12, color: 'text.secondary' }}>
            <span>© 2026 Ticketwale. All rights reserved.</span>
            <Stack component="nav" aria-label="Legal links" direction="row" sx={{ flexWrap: 'wrap', gap: 1.4 }}>
              {legalLinks.map(([label, href]) => <Link href={href} key={label}>{label}</Link>)}
            </Stack>
          </Stack>
          <Typography aria-hidden="true" sx={{ fontWeight: 900, fontSize: 'clamp(1.4rem, 6.5vw, 6rem)', letterSpacing: '-.06em',
            textTransform: 'uppercase', color: 'site.footerMark', opacity: .34, lineHeight: 1, textAlign: 'center', pb: 2 }}>Made for moments that matter</Typography>
        </Box>
      </Box>
    </Box>
  );
}
