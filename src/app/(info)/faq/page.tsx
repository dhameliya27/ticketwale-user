import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import type { Metadata } from 'next';
import { FaqToc } from '../../../components/info/FaqToc';
import { InfoHeading } from '../../../components/info/InfoHeading';
import { FAQ_SECTIONS } from '../../../data/info';

export const metadata: Metadata = { title: 'Frequently Asked Questions', description: 'Find answers about Ticketwale events, bookings and organizers.' };

export default function FaqPage() {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: 'minmax(0, 1fr)', xl: 'minmax(0, 1fr) 188px' }, gap: 6 }}>
      <Box component="article" sx={{ maxWidth: 760 }}>
        <InfoHeading eyebrow="Got questions? We’ve got answers.">Frequently Asked Questions</InfoHeading>
        <Typography color="text.secondary" variant="body2">
          Booking, payments and account features are previews on this website.
        </Typography>
        {FAQ_SECTIONS.map(({ id, title, items }) => (
          <Box component="section" id={id} key={id} aria-labelledby={id + '-title'} sx={{ mt: 4.5 }}>
            <Typography component="h2" id={id + '-title'} sx={{ fontSize: '1.125rem', fontWeight: 700, mb: 1.75 }}>{title}</Typography>
            <Box component="ol" sx={{ pl: 2.5, fontSize: '.875rem', '& li': { mb: 2.25 }, '& li::marker': { fontWeight: 700 } }}>
              {items.map(([question, answer]) => (
                <li key={question}>
                  <Typography component="h3" sx={{ mb: .5, fontSize: '0.9375rem', fontWeight: 700 }}>{question}</Typography>
                  <Typography color="text.secondary" variant="body2">{answer}</Typography>
                </li>
              ))}
            </Box>
          </Box>
        ))}
      </Box>
      <FaqToc />
    </Box>
  );
}
