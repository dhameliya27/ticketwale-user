import { bookingParams, BookingRoute, type BookingRouteProps } from '../../../../components/booking/BookingRoute';

export const metadata = { title: 'Select date, time & court', robots: { index: false } };
export const generateStaticParams = () => bookingParams(true);
export default function SportBookPage(props: BookingRouteProps) { return <BookingRoute {...props} sports />; }
