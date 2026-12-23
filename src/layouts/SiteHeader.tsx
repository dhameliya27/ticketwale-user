'use client';

import {
  AppBar, Avatar, Box, Button, Divider, Drawer, IconButton, List, ListItemButton,
  Popover, Stack, SvgIcon, TextField, Typography,
} from '@mui/material';
import { BrandLogo } from '../theme/BrandLogo';
import { ThemeToggle } from '../theme/ThemeToggle';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useState, type MouseEvent } from 'react';
import { cities } from '../data/catalog';
import { navigation, organizerHref, siteWidth } from '../data/site';
import { AuthHeaderActions } from '../features/auth/AuthHeaderActions';
import { accountLinks, usePublicAuth } from '../features/auth/PublicAuthProvider';
import { useSnackbar } from '../components/feedback/SnackbarProvider';

const defaultCity = 'Surat';
const cityStorageKey = 'ticketwale-city';
const pill = { borderRadius: '999px', whiteSpace: 'nowrap' };

export function SiteHeader({ plain }: { plain: boolean }) {
  const pathname = usePathname();
  const { user, loading, openAuth, signOut } = usePublicAuth();
  const notify = useSnackbar();
  const authContext = pathname === '/about' ? 'organizer' : 'user';
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [cityAnchor, setCityAnchor] = useState<HTMLElement | null>(null);
  const [selectedCity, setSelectedCity] = useState('');
  const [cityQuery, setCityQuery] = useState('');
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(cityStorageKey);
      if (cities.some(({ name }) => name === saved)) setSelectedCity(saved ?? '');
    } catch { /* Preference storage can be unavailable. */ }
  }, []);
  const currentCity = cities.find((city) => city.name === selectedCity) ?? cities[0];
  const filteredCities = cities.filter(({ name, state }) => (name + ' ' + state).toLowerCase().includes(cityQuery.trim().toLowerCase()));
  const listing = navigation.slice(1).some(({ href }) => href === pathname);
  const showCity = (event: MouseEvent<HTMLElement>) => {
    setCityQuery('');
    setCityAnchor(event.currentTarget);
  };
  const storeCity = (city: string) => {
    setSelectedCity(city);
    setCityAnchor(null);
    try { window.localStorage.setItem(cityStorageKey, city); } catch { /* Preference storage can be unavailable. */ }
    if (listing) {
      const params = new URLSearchParams(window.location.search);
      params.set('city', city);
      router.replace(pathname + '?' + params, { scroll: false });
    }
  };
  const cityHref = (href: string) => selectedCity
    ? href + (href.includes('?') ? '&' : '?') + 'city=' + encodeURIComponent(selectedCity)
    : href;
  const isActive = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  const searchHref = cityHref('/events?focus=search');
  return (
    <AppBar component="header" position="sticky" color="transparent" elevation={0}
      sx={{ bgcolor: 'background.default', borderBottom: 1, borderColor: 'divider', zIndex: 1100 }}>
      <Stack direction="row" sx={{ width: '100%', maxWidth: siteWidth + 34, mx: 'auto', px: { xs: 1.5, sm: 2 },
        minHeight: { xs: 64, md: 72 }, alignItems: 'center', gap: { xs: 1, md: 2.5 } }}>
        <Box component={Link} href="/" aria-label="Ticketwale home" sx={{ display: 'inline-flex', flexShrink: 0,
          '@media (max-width: 360px)': { '& img': { width: 96, height: 'auto' } } }}>
          <BrandLogo width={113} height={34} />
        </Box>
        {!plain && <Stack component="nav" aria-label="Primary navigation" direction="row" spacing={0.5}
          sx={{ display: { xs: 'none', lg: 'flex' }, ml: 0.5 }}>
          {navigation.map(({ href, label }) => <Button key={href} component={Link} href={href === '/' ? href : cityHref(href)}
            color={isActive(href) ? 'primary' : 'inherit'} variant={isActive(href) ? 'contained' : 'text'}
            aria-current={isActive(href) ? 'page' : undefined} sx={{ ...pill, px: { lg: 1.9, xl: 3.2 },
              '@media (min-width: 1360px)': { px: 3.1 }, fontSize: 15 }}>
            {label}
          </Button>)}
        </Stack>}
        <Stack direction="row" sx={{ ml: 'auto', gap: { xs: 0.2, sm: 1, md: 1.5 }, alignItems: 'center', minWidth: 0 }}>
          {!plain && <>
            <IconButton component={Link} href={searchHref} aria-label="Search events" size="small" sx={{ display: { xs: 'none', sm: 'inline-flex' } }}>
              <Box component="img" src="/images/icons/search.svg" width={18} height={18} alt="" sx={{ filter: 'brightness(0) invert(1)', '.light &': { filter: 'brightness(0)' } }} />
            </IconButton>
            <Button color="inherit" onClick={showCity} aria-haspopup="dialog" aria-expanded={Boolean(cityAnchor)}
              aria-label={'Select city, current city ' + (currentCity?.name ?? defaultCity)}
              sx={{ ...pill, minWidth: 0, px: { xs: 0.5, sm: 1 }, gap: .4 }}>
              <Box component="img" src="/images/icons/location.svg" width={16} height={16} alt="" sx={{ filter: 'brightness(0) invert(1)', '.light &': { filter: 'brightness(0)' } }} />
              <Box component="span" sx={{ fontSize: { xs: 12, sm: 14 } }}>{currentCity?.name ?? defaultCity}</Box>
              <Box component="span" sx={{ display: 'none', '@media (min-width: 1360px)': { display: 'inline' }, color: 'text.secondary' }}>, {currentCity?.state}</Box>
              <SvgIcon sx={{ fontSize: 15 }} aria-hidden="true"><path d="m6 9 6 6 6-6" fill="none" stroke="currentColor" strokeWidth={2} /></SvgIcon>
            </Button>
            <Divider orientation="vertical" flexItem sx={{ my: 2, display: { xs: 'none', lg: 'block' } }} />
          </>}
          {!loading && !user && <Button component={Link} href={organizerHref} color="inherit" size="small"
            sx={{ ...pill, display: { xs: 'none', md: 'inline-flex' } }}>Become an Organizer</Button>}
          <AuthHeaderActions />
          <Box sx={{ display: 'none', '@media (min-width: 375px)': { display: 'inline-flex' } }}><ThemeToggle /></Box>
          <IconButton aria-label="Open menu" aria-expanded={menu} onClick={() => setMenu(true)}
            sx={{ display: { xs: 'inline-flex', lg: 'none' } }}>
            <SvgIcon><path d="M4 6h16M4 12h16M4 18h16" fill="none" stroke="currentColor" strokeWidth={2} /></SvgIcon>
          </IconButton>
        </Stack>
      </Stack>
      <Popover open={Boolean(cityAnchor)} anchorEl={cityAnchor} onClose={() => setCityAnchor(null)}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'right' }}
        transformOrigin={{ vertical: 'top', horizontal: 'right' }}
        slotProps={{ paper: { sx: { width: 340, maxWidth: 'calc(100vw - 32px)', p: 2, mt: 1, border: 1, borderColor: 'divider' } } }}>
        <Stack role="dialog" aria-label="Select your city" spacing={1}>
          <Typography component="h2" variant="h6">Select Your City</Typography>
          <TextField autoFocus type="search" label="Search by city name" value={cityQuery} onChange={(event) => setCityQuery(event.target.value)} size="small" />
          <List disablePadding sx={{ maxHeight: 306, overflowY: 'auto' }}>
            {filteredCities.map((city) =>
              <ListItemButton component="button" type="button" key={city.name} aria-label={city.name + ', ' + city.state}
                selected={currentCity?.name === city.name} onClick={() => storeCity(city.name)}
                sx={{ width: '100%', textAlign: 'left', gap: 1.25, borderRadius: 1 }}>
                <Avatar sx={{ width: 32, height: 32, fontSize: 14, bgcolor: 'site.avatar', color: 'primary.main' }}>{city.name[0]}</Avatar>
                <Box><Typography sx={{ fontWeight: 650 }}>{city.name}</Typography><Typography variant="body2" color="text.secondary">{city.state}</Typography></Box>
              </ListItemButton>)}
            {!filteredCities.length &&
              <Typography role="status" color="text.secondary" sx={{ p: 1 }}>No cities match your search.</Typography>}
          </List>
        </Stack>
      </Popover>
      <Drawer anchor="right" open={menu} onClose={() => setMenu(false)} slotProps={{ paper: { sx: { width: 'min(360px, 100vw)' } } }}>
        <Stack component="nav" aria-label="Mobile navigation" sx={{ p: 2 }} spacing={1}>
          <Stack direction="row" sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
            <BrandLogo width={113} height={34} />
            <Box sx={{ ml: 'auto' }}><ThemeToggle /></Box>
            <IconButton aria-label="Close menu" onClick={() => setMenu(false)}>
              <SvgIcon><path d="m6 6 12 12M18 6 6 18" fill="none" stroke="currentColor" strokeWidth={2} /></SvgIcon>
            </IconButton>
          </Stack>
          {navigation.map(({ href, label }) => <ListItemButton component={Link} key={href} href={href === '/' ? href : cityHref(href)}
            selected={isActive(href)} aria-current={isActive(href) ? 'page' : undefined}
            onClick={() => setMenu(false)} sx={{ borderRadius: 1 }}>{label}</ListItemButton>)}
          <ListItemButton component={Link} href={searchHref} onClick={() => setMenu(false)}>Search events</ListItemButton>
          {!loading && !user && <>
            <ListItemButton component={Link} href={organizerHref} onClick={() => setMenu(false)}>Become an Organizer</ListItemButton>
            <ListItemButton onClick={() => { setMenu(false); openAuth({ context: authContext }); }}>Sign In</ListItemButton>
          </>}
          {user && <>
            {accountLinks.map(({ label, href }) => <ListItemButton key={href} component={Link} href={href} onClick={() => setMenu(false)}>{label}</ListItemButton>)}
            <ListItemButton onClick={() => {
              setMenu(false);
              void signOut().catch(cause => notify({ severity: 'error', message: cause instanceof Error ? cause.message : 'Logout failed.' }));
            }}>Logout</ListItemButton>
          </>}
        </Stack>
      </Drawer>
    </AppBar>
  );
}
