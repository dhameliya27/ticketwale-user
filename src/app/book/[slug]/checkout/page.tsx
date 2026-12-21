import { bookingParams, BookingRoute, type BookingRouteProps } from '../../../../components/booking/BookingRoute';

export const metadata = { title: 'Checkout preview', robots: { index: false } };
export const generateStaticParams = () => bookingParams(false);
export default function CheckoutPage(props: BookingRouteProps) { return <BookingRoute {...props} checkout />; }
