export type LiveEvent = {
  id: string; name: string; description?: string; category: string | null; venue?: string; address?: string;
  city: string | null; state: string | null; mainImage: string | null; gallery: string[];
  startsAt: string | null; endsAt: string | null; bookingStart: string | null; bookingEnd: string | null;
  organizer: { name: string; logo: string | null } | null; locationLink: string | null;
  terms: string | null; refundPolicy: string | null; startingPrice: number | null;
};
export type Availability = 'open' | 'upcoming' | 'closed' | 'sold_out' | 'unavailable';
export type LiveTicket = {
  id: string; name: string; description: string; type: string | null; categoryCode: string | null;
  price: number | null; personsPerTicket: number | null;
  availableQuantity: number | null; state: Availability; bookingStart: string | null; bookingEnd: string | null;
  seasonPass: { validFrom: string | null; validUntil: string | null } | null;
};
export type LiveZone = {
  id: string; name: string; description: string; mainImage: string | null; gallery: string[];
  availableSeats: number | null; tickets: LiveTicket[]; legacy: { price: number; state: Availability } | null;
};
export type LiveEventPage = { items: LiveEvent[]; page: number; pageSize: number; total: number;
  options: { cities: string[]; categories: string[] } };
export const isLiveEventId = (id: string) => /^[a-f0-9]{24}$/i.test(id);

export class PublicEventError extends Error {
  constructor(readonly status: number) { super(status === 404 ? 'Event unavailable.' : 'Unable to load events. Try again.'); }
}

export async function readEvents<T>(suffix: string, signal: AbortSignal) {
  const response = await fetch('/api/v1/public/events' + suffix, { cache: 'no-store', signal });
  if (!response.ok) throw new PublicEventError(response.status);
  const body: { success?: boolean; data?: T } = await response.json();
  if (!body.success || body.data === undefined) throw new PublicEventError(502);
  return body.data;
}

export function liveImageUrl(value: string | null) {
  if (!value) return undefined;
  const upload = /^(?:\/api\/|\/)?uploads\/((?:[\w-]+\/)*[\w-]+\.[\w]+)$/.exec(value);
  if (upload) return '/api/uploads/' + upload[1];
  return /^https?:\/\//i.test(value) ? value : undefined;
}

const dateFormat = new Intl.DateTimeFormat('en-IN', { timeZone: 'Asia/Kolkata', dateStyle: 'medium', timeStyle: 'short' });
export const liveDate = (value: string | null) => value ? dateFormat.format(new Date(value)) + ' IST' : '';
const priceFormat = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 2 });
export const livePrice = (value: number) => priceFormat.format(value);
