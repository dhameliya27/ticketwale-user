import { ListingRoute } from '../../components/discovery/ListingRoute';
import { listingContent } from '../../data/discovery';

export const metadata = { title: 'Events in Surat', description: listingContent.events.description };

export default function EventsPage() { return <ListingRoute section="events" />; }
