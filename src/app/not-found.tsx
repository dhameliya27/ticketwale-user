import { Box, Button, Stack, Typography } from '@mui/material';

export default function NotFound() {
  return <Box sx={{ maxWidth: 560, mx: 'auto', py: 12, px: 2 }}>
    <Stack spacing={2} sx={{ alignItems: 'flex-start' }}>
      <Typography component="h1" variant="h3">This page is unavailable</Typography>
      <Typography color="text.secondary">Check the address or return to Explore.</Typography>
      <Button variant="contained" href="/">Back to Explore</Button>
    </Stack>
  </Box>;
}
