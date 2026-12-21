import SvgIcon from '@mui/material/SvgIcon';

const paths = {
  ArrowUpRight: 'M7 5h12v12h-2V8.41L6.41 19 5 17.59 15.59 7H7z',
  MapPin: 'M12 2a7 7 0 0 0-7 7c0 5 7 13 7 13s7-8 7-13a7 7 0 0 0-7-7zm0 9.5A2.5 2.5 0 1 1 12 6a2.5 2.5 0 0 1 0 5.5z',
  CalendarCheck: 'M19 3h-1V1h-2v2H8V1H6v2H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V5a2 2 0 0 0-2-2zm0 16H5V8h14zM11 17l5-5-1.4-1.4L11 14.2l-1.6-1.6L8 14z',
  Shapes: 'M12 2 6.5 11h11zM7 13a4 4 0 1 0 0 8 4 4 0 0 0 0-8zm7 0v8h8v-8z',
  Pencil: 'm3 17.25 10.6-10.6 3.75 3.75L6.75 21H3zm16.7-9.2-3.75-3.75 1.8-1.8a1 1 0 0 1 1.42 0l2.33 2.33a1 1 0 0 1 0 1.42z',
  Ticket: 'M2 6a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v4a2 2 0 0 0 0 4v4a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2v-4a2 2 0 0 0 0-4zm10 0v2h2V6zm0 5v2h2v-2zm0 5v2h2v-2z',
  Megaphone: 'M3 9v6h4l7 4V5L7 9zm14 1v4a2 2 0 0 0 0-4zM7 16l2 5H7l-2-5z',
  Zap: 'M13 2 4 14h7l-1 8 9-12h-7z',
  ShieldCheck: 'm12 2 9 4v6c0 5-4 9-9 10-5-1-9-5-9-10V6zm-1 14 5-5-1.4-1.4-3.6 3.6-1.6-1.6L8 13z',
  PartyPopper: 'M2 22l4-14 10 10zM16 2h2v5h-2zm4 7h4v2h-4zM7 2h2v4H7zm11 13 4 2-1 2-4-2z',
  Compass: 'M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm4 6-2.6 5.4L8 16l2.6-5.4z',
  Users: 'M16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm-8 0a3 3 0 1 0 0-6 3 3 0 0 0 0 6zm0 2c-2 0-6 1-6 3v3h12v-3c0-2-4-3-6-3zm8 0c-.4 0-.8 0-1.2.1 1.2.8 2.2 1.8 2.2 2.9v3h5v-3c0-2-4-3-6-3z',
  Heart: 'M12 21 3.5 12.5a5.3 5.3 0 0 1 7.5-7.5l1 1 1-1a5.3 5.3 0 0 1 7.5 7.5z',
  Trophy: 'M7 2h10v3h4v3a5 5 0 0 1-5 5h-.4A6 6 0 0 1 13 15v3h4v2H7v-2h4v-3a6 6 0 0 1-2.6-2H8a5 5 0 0 1-5-5V5h4zm0 5H5v1a3 3 0 0 0 2.4 2.9A6 6 0 0 1 7 9zm10 0v2c0 .7-.1 1.3-.4 1.9A3 3 0 0 0 19 8V7z',
  ChevronRight: 'm9.3 6.7 1.4-1.4 6.7 6.7-6.7 6.7-1.4-1.4 5.3-5.3z',
};

export type InfoIconName = keyof typeof paths;

export function InfoIcon({ name, size = 16 }: { name: InfoIconName; size?: number }) {
  return <SvgIcon aria-hidden="true" sx={{ fontSize: size }}><path d={paths[name]} /></SvgIcon>;
}
