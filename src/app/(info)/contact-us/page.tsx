import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import type { Metadata } from 'next';
import { ContactForm } from '../../../components/info/ContactForm';
import { InfoHeading } from '../../../components/info/InfoHeading';
import { InfoIcon } from '../../../components/info/InfoIcon';
import { CONTACT_TOPICS } from '../../../data/info';

export const metadata: Metadata = { title: 'Contact Us', description: 'Explore Ticketwale support and organizer partnership inquiries.' };

export default function ContactPage() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 1fr) minmax(0, .85fr)' },
      gap: { xs: 4, lg: 6 }, alignItems: 'start', maxWidth: 1030 }}>
      <Box>
        <InfoHeading eyebrow="Let’s talk">Contact us</InfoHeading>
        <Typography color="text.secondary" sx={{ mb: 3.5, maxWidth: 540 }}>
          Have a question about an event, ticket or sports booking? Our team is here to help you find the right solution.
        </Typography>
        <Stack component="ul" spacing={2.5} sx={{ listStyle: 'none', p: 0, m: 0 }}>
          {CONTACT_TOPICS.map(({ icon, title, text }) => (
            <Stack component="li" direction="row" key={title} spacing={1.5}>
              <Box sx={{ display: 'grid', placeItems: 'center', width: 36, height: 36, flex: '0 0 36px',
                borderRadius: '50%', color: 'primary.main', bgcolor: 'site.accent' }}>
                <InfoIcon name={icon === 'ticket' ? 'Ticket' : icon === 'trophy' ? 'Trophy' : 'Users'} size={16} />
              </Box>
              <Box>
                <Typography sx={{ fontWeight: 700 }}>{title}</Typography>
                <Typography variant="body2" color="text.secondary">{text}</Typography>
              </Box>
            </Stack>
          ))}
        </Stack>
      </Box>
      <ContactForm />
    </Box>
  );
}
