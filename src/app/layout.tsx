import '@fontsource-variable/bricolage-grotesque';
import '@fontsource-variable/figtree';
import { AppRouterCacheProvider } from '@mui/material-nextjs/v16-appRouter';
import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { appConfig } from '../config/app';
import { SiteLayout } from '../layouts/SiteLayout';
import { ThemeRegistry } from '../theme/ThemeRegistry';

export const metadata: Metadata = {
  title: appConfig.name,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <AppRouterCacheProvider>
          <ThemeRegistry>
            <SiteLayout>{children}</SiteLayout>
          </ThemeRegistry>
        </AppRouterCacheProvider>
      </body>
    </html>
  );
}
