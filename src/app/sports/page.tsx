import { ListingRoute } from '../../components/discovery/ListingRoute';
import { listingContent } from '../../data/discovery';

export const metadata = { title: 'Sports in Surat', description: listingContent.sports.description };

export default function SportsPage() { return <ListingRoute section="sports" />; }
