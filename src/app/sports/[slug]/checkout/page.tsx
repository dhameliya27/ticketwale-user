import { bookingParams, BookingRoute, type BookingRouteProps } from '../../../../components/booking/BookingRoute';

export const metadata = { title: 'Court checkout preview', robots: { index: false } };
export const generateStaticParams = () => bookingParams(true);
export default function SportCheckoutPage(props: BookingRouteProps) { return <BookingRoute {...props} sports checkout />; }
