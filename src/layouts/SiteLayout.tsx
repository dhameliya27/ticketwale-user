import { Box, Container, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { appConfig } from '../config/app';

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Box component="header" sx={{ bgcolor: 'background.paper', borderBottom: 1, borderColor: 'divider' }}>
        <Container maxWidth="lg" sx={{ display: 'flex', alignItems: 'center', minHeight: { xs: 56, sm: 72 } }}>
          <Typography variant="subtitle1">{appConfig.name}</Typography>
        </Container>
      </Box>
      <Container component="main" maxWidth="lg" sx={{ py: { xs: 4, md: 8 } }}>
        {children}
      </Container>
    </>
  );
}
