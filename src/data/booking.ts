import type { CatalogItem } from './catalog';

export const courts = [
  { id: 'court-1', label: 'Court 1', description: 'Outdoor · Synthetic' },
  { id: 'court-2', label: 'Court 2', description: 'Outdoor · Synthetic' },
];

export const sportSlots = ['3–4 PM', '4–5 PM', '5–6 PM', '6–7 PM', '7–8 PM'];

export const offers = [
  { code: 'UPI15', label: '15% off up to ₹2,250', description: 'Illustrative UPI offer' },
  { code: 'FIRST100', label: '₹100 off a first booking', description: 'Illustrative offer on orders above ₹999' },
];

const calendar = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kolkata', weekday: 'short', month: 'short', year: 'numeric', day: 'numeric' });
const showTime = new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Kolkata', hour: 'numeric', minute: '2-digit', hour12: true });

export function bookingDates(item: CatalogItem) {
  const start = new Date(item.startsAt);
  const sport = item.section === 'sports';
  return (sport ? [0, 1, 2, 3, 4] : [0, 1, 2]).map((offset) => {
    const date = new Date(start.valueOf() + offset * 86_400_000);
    const parts = calendar.formatToParts(date);
    const get = (type: Intl.DateTimeFormatPartTypes) => parts.find((part) => part.type === type)?.value ?? '';
    return {
      id: String(offset), weekday: get('weekday'), day: get('day'), month: get('month'), year: get('year'), label: calendar.format(date),
      times: sport ? sportSlots : [showTime.format(date), showTime.format(new Date(date.valueOf() + 2 * 3_600_000))],
    };
  });
}

export function reviewBooking(item: CatalogItem, params: URLSearchParams) {
  const sports = item.section === 'sports';
  const date = bookingDates(item).find(({ id }) => id === params.get('date'));
  const requestedTime = params.get('time') || '';
  const time = date?.times.includes(requestedTime) ? requestedTime : '';
  const slots = date?.times.filter((slot) => params.getAll('slot').includes(slot)) ?? [];
  const court = courts.find(({ id }) => id === params.get('court'));
  const lines = item.ticketOptions.flatMap((option) => {
    const qty = Number(params.get(`qty-${option.id}`));
    return Number.isSafeInteger(qty) && qty > 0 && qty <= Math.min(10, option.quantity) ? [{ ...option, qty }] : [];
  });
  const total = sports ? slots.length * item.price : lines.reduce((sum, line) => sum + line.price * line.qty, 0);
  return { date, time, slots, court, lines, total, valid: Boolean(date && (sports ? slots.length > 0 && court : time && lines.length > 0)) };
}
