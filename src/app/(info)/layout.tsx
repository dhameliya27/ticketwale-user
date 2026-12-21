import Box from '@mui/material/Box';
import type { ReactNode } from 'react';
import { InfoSidebar } from '../../components/info/InfoSidebar';

export default function InfoLayout({ children }: { children: ReactNode }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', md: '248px minmax(0, 1fr)' },
      minHeight: 'calc(100vh - 72px)' }}>
      <InfoSidebar />
      <Box sx={{ minWidth: 0, pt: { xs: 4, md: 6 }, px: { xs: '15px', sm: 'clamp(20px, 4vw, 48px)' }, pb: { xs: 7, md: 10 } }}>
        {children}
      </Box>
    </Box>
  );
}
