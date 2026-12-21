import { ListingRoute } from '../../components/discovery/ListingRoute';
import { listingContent } from '../../data/discovery';

export const metadata = { title: 'Movies in Surat', description: listingContent.movies.description };

export default function MoviesPage() { return <ListingRoute section="movies" />; }
