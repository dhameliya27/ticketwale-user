import { Stack, Typography } from '@mui/material';

export default function HomePage() {
  return (
    <Stack
      component="section"
      spacing={2}
      sx={{ bgcolor: 'background.paper', border: 1, borderColor: 'divider', borderRadius: 1, p: { xs: 3, sm: 5 } }}
    >
      <Typography variant="h1">Ticketing website</Typography>
      <Typography color="text.secondary">The public site is ready for setup review.</Typography>
    </Stack>
  );
}
