export const siteWidth = 1390;
export const organizerHref = '/about#get-started';
export const brand = {
  name: 'Ticketwale',
  description: "India's platform for discovering events, sports and experiences.",
  logo: '/images/brand/logo-dark.png',
  icon: '/images/brand/ticket-icon.png',
  socialHome: 'https://www.ticketwale.com',
};

export const navigation = [
  { label: 'Explore', href: '/' },
  { label: 'Events', href: '/events' },
  { label: 'Movies', href: '/movies' },
  { label: 'Sports', href: '/sports' },
  { label: 'Experiences', href: '/experiences' },
];

export const footerColumns = [
  { title: 'Explore', links: [['Events', '/events'], ['Sports', '/sports'], ['Offers', '/events'], ['Explore Experience', '/experiences'], ['Popular events', '/events'], ['Trending near you', '/#trending']] },
  { title: 'Discover', links: [['Music & Concerts', '/events?category=Music'], ['Comedy', '/events?category=Comedy'], ['Workshops', '/events?category=Workshops'], ['Theatre & Shows', '/events?category=Theater'], ['Artists', '/#artists'], ['Cities', '/events']] },
  { title: 'For Organizers', links: [['List Your Event', organizerHref], ['List Your Show', organizerHref], ['Partner With Us', organizerHref], ['One Stop Solution', organizerHref], ['Organizer Login', organizerHref]] },
  { title: 'Help & Information', links: [['About Us', '/about'], ['Contact Us', '/contact-us'], ['FAQs', '/faq'], ['Blog', '/blog'], ['Support', '/contact-us']] },
];

export const legalLinks = [
  ['Privacy Policy', '/privacy-policy'], ['Terms of Service', '/terms-of-service'], ['Refund Policy', '/refund-policy'],
  ['Organizer Terms', '/about'], ['Cookie Policy', '/about'], ['Turf Terms & Conditions', '/about'],
];

export const footerPerks = [
  ['Earn FCOIN', 'Get 10% FCOIN on every eligible app booking.'],
  ['Instant Rewards', 'FCOIN is automatically added after a successful booking.'],
  ['Keep Earning', 'Get up to 5% FCOIN on eligible ticket purchases.'],
];

const currency = new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', maximumFractionDigits: 0 });
export const formatPrice = (price: number) => currency.format(price);
