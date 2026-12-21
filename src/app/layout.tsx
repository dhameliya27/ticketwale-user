import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import InitColorSchemeScript from '@mui/material/InitColorSchemeScript';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { brand } from '../data/site';
import { SiteFooter } from '../layouts/SiteFooter';
import { SiteLayout } from '../layouts/SiteLayout';
import { ThemeRegistry } from '../theme/ThemeRegistry';
import { themePreference } from '../theme/preference';

export const metadata: Metadata = {
  title: { default: 'Ticketwale – Events, movies, sports & experiences', template: '%s | Ticketwale' },
  description: brand.description,
  icons: brand.icon,
  openGraph: { type: 'website', siteName: brand.name, title: brand.name, description: brand.description },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <InitColorSchemeScript attribute="class" {...themePreference} />
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <SiteLayout footer={<SiteFooter />}>{children}</SiteLayout>
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
