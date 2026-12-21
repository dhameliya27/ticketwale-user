import { ListingRoute } from '../../components/discovery/ListingRoute';
import { listingContent } from '../../data/discovery';

export const metadata = { title: 'Experiences in Surat', description: listingContent.experiences.description };

export default function ExperiencesPage() { return <ListingRoute section="experiences" />; }
