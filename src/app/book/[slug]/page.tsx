import { bookingParams, BookingRoute, type BookingRouteProps } from '../../../components/booking/BookingRoute';
import { LiveEventDetail } from '../../../components/discovery/LiveEventDetail';
import { isLiveEventId } from '../../../data/liveEvents';

export const metadata = { title: 'Select date, time & tickets', robots: { index: false } };
export const generateStaticParams = () => bookingParams(false);
export default async function BookPage(props: BookingRouteProps) {
  const { slug } = await props.params;
  return isLiveEventId(slug) ? <LiveEventDetail id={slug} standalone /> : <BookingRoute {...props} />;
}
