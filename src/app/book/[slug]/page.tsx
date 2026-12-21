import { bookingParams, BookingRoute, type BookingRouteProps } from '../../../components/booking/BookingRoute';

export const metadata = { title: 'Select date, time & tickets', robots: { index: false } };
export const generateStaticParams = () => bookingParams(false);
export default function BookPage(props: BookingRouteProps) { return <BookingRoute {...props} />; }
