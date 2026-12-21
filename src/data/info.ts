export type PolicyId = 'privacy-policy' | 'terms-of-service' | 'refund-policy';

interface FaqSection {
  id: string;
  title: string;
  items: [question: string, answer: string][];
}

interface BlogSection {
  h: string;
  p: string[];
  list?: string[];
  after?: string;
}

export interface BlogPost {
  slug: string;
  category: string;
  title: string;
  excerpt: string;
  intro: string[];
  body: BlogSection[];
}

interface PolicyBlock {
  sub?: string;
  p?: string;
  list?: string[];
  note?: string;
}

interface Policy {
  title: string;
  intro: string[];
  sections: { h: string; blocks: PolicyBlock[] }[];
}
/* ------------------------------ Info sidebar ------------------------------ */

export const INFO_NAV = [
  {
    title: 'Help & Support',
    links: [
      ['Contact Us', '/contact-us'],
      ['FAQs', '/faq'],
    ],
  },
  { title: 'Discover & Read', links: [['Blog', '/blog']] },
  {
    title: 'Policies & Terms',
    links: [
      ['Privacy Policy', '/privacy-policy'],
      ['Terms of Service', '/terms-of-service'],
      ['Refund Policy', '/refund-policy'],
      ['Organizer Terms', '/about'],
      ['Cookie Policy', '/about'],
      ['Turf Terms & Conditions', '/about'],
    ],
  },
];

/* ---------------------------------- Contact ---------------------------------- */

export const CONTACT_TOPICS = [
  { icon: 'ticket', title: 'Event & Ticket Assistance', text: 'Questions about tickets, booking confirmations, event details or entry information.' },
  { icon: 'trophy', title: 'Sports & Venue Bookings', text: 'Need help with turf reservations, court availability or a sports facility booking?' },
  { icon: 'handshake', title: 'Organizers & Partnerships', text: 'Want to list an event, promote an experience or collaborate with Ticketwale?' },
];

export const CONTACT_REASONS = ['Booking & Tickets', 'Sports & Venue Bookings', 'Payments & Refunds', 'Account & Login', 'Organizers & Partnerships', 'Something else'];

/* ----------------------------------- FAQ ----------------------------------- */

export const FAQ_SECTIONS: FaqSection[] = [
  {
    id: 'getting-started',
    title: 'Getting Started',
    items: [
      ['What is Ticketwale?', 'Ticketwale helps you discover events, sports experiences and activities. Explore what’s happening in your city and find experiences that interest you.'],
      ['How do I find events near me?', 'Select your city and browse the available events and experiences. You can explore categories, open event details and review the information provided before booking.'],
      ['Do I need an account to browse Ticketwale?', 'You can explore available experiences without signing in. Some actions, including booking, may require you to sign in or verify your account.'],
      ['How can I contact Ticketwale?', 'Visit the Contact Us page and select the topic that best matches your question. Include your booking reference when relevant so the support team can understand your enquiry.'],
    ],
  },
  {
    id: 'event-tickets',
    title: 'Event Tickets',
    items: [
      ['How do I book event tickets?', 'Open an event, review its date, time, location and other details, select an available ticket category and quantity, then follow the booking steps to complete your purchase.'],
      ['Where can I find my booked tickets?', 'Sign in to the account used for the booking and open My Tickets or My Bookings. Your confirmed booking details and available ticket information should be displayed there.'],
      ['What should I do if I don’t receive my ticket confirmation?', 'Check your booking status and any confirmation messages. If your payment was deducted but the booking remains unconfirmed, contact support with your booking reference before attempting another purchase.'],
      ['Can I transfer or cancel my ticket?', 'Transfers and cancellations depend on the terms of the specific event. Review the event details and our Refund Policy before booking.'],
    ],
  },
  {
    id: 'sports-turf-bookings',
    title: 'Sports & Turf Bookings',
    items: [
      ['How do I book a turf or court?', 'Open the Sports section, choose a venue, select your sport, date and time slot, and complete the booking steps.'],
      ['Can I change or cancel a slot?', 'Rescheduling and cancellation depend on the venue’s conditions shown during booking and on our Turf Terms & Conditions.'],
      ['What if the venue is unavailable when I arrive?', 'Contact Ticketwale support with your booking reference as soon as possible so the team can look into the issue with the venue.'],
    ],
  },
  {
    id: 'payments-refunds',
    title: 'Payments & Refunds',
    items: [
      ['Which payment methods are supported?', 'Available payment options are shown at checkout and may include UPI, cards and net banking, depending on the booking.'],
      ['My payment was deducted but I have no booking. What now?', 'Payment confirmations can occasionally be delayed. Wait a few minutes, check your booking status, and contact support with your transaction details if it is still unconfirmed.'],
      ['How do refunds work?', 'Refund eligibility depends on the type of booking and the event or venue terms. Please read the Refund Policy for details.'],
    ],
  },
  {
    id: 'account-login',
    title: 'Account & Login',
    items: [
      ['How do I sign in?', 'Enter your mobile number and the one-time password (OTP) sent to it. No password is required.'],
      ['I did not receive an OTP. What should I do?', 'Check that your mobile number is correct and that you have network coverage, then request a new OTP after the timer ends.'],
      ['How do I update my account details?', 'Sign in and open your account settings to review and update your details.'],
    ],
  },
  {
    id: 'organizers',
    title: 'Organizers',
    items: [
      ['How can I list my event on Ticketwale?', 'Use the Become an Organizer option, share your event details and our team will help you get started.'],
      ['Who do I contact for partnerships?', 'Use the Contact Us page and choose Organizers & Partnerships as the topic.'],
    ],
  },
  {
    id: 'restrictions-terms',
    title: 'Restrictions & Terms',
    items: [
      ['Are there age or entry restrictions?', 'Some events and venues have age limits or entry requirements. These are shown on the event page and you are responsible for checking them before booking.'],
      ['Where can I read the full terms?', 'See our Terms of Service, Privacy Policy and Refund Policy from the Policies & Terms menu.'],
    ],
  },
];

/* ----------------------------------- Blog ----------------------------------- */

export const BLOG_CATEGORIES = ['All articles', 'Events & Concerts', 'Sports & Fitness', 'Things to Do', 'Local Discoveries', 'Organizer Guides'];

const SHARED_BODY = [
  { h: 'Start with what you enjoy', p: ['The best experience doesn’t have to be the biggest or most popular one. Start with the things you already enjoy, or think about something you’ve always wanted to try.'], list: ['Music lovers: Look for live concerts, music performances and intimate gigs.', 'Comedy fans: Explore stand-up shows and comedy nights.', 'Creative minds: Try art sessions, pottery, craft workshops or hands-on classes.', 'Sports enthusiasts: Find sports events, friendly matches or bookable facilities for your next game.', 'Curious explorers: Look for theatre, cultural experiences and activities that introduce you to something new.'], after: 'Keep an open mind, too. Sometimes the most memorable plan is the one you hadn’t considered before.' },
  { h: 'Explore what’s happening near you', p: ['Location can make a big difference when planning an outing. An interesting event nearby may be easier to fit into your schedule than something across the city.', 'Start by selecting your city and exploring the available events and experiences. Check the location, date and start time before deciding, especially if you’re planning to attend with friends or family.'] },
  { h: 'Check the details before you book', p: ['Take a minute to review the event description, ticket categories, age or entry requirements and any venue information. Knowing what to expect makes the day smoother for everyone.'] },
  { h: 'Plan around your budget and time', p: ['Compare the options available and pick the plan that fits your schedule and spending comfort. Many cities offer something for every budget, from free community events to premium live shows.'] },
];

export const BLOG_POSTS: BlogPost[] = [
  { slug: 'guide-to-discovering-live-events', category: 'Events & Concerts', title: 'Your Guide to Discovering Live Events and Experiences in Your City', excerpt: 'From live music and comedy shows to creative workshops and sporting experiences, discover how to find events that match your interests, budget and free time.', intro: ['There’s something special about stepping out and experiencing something new. It could be singing along at a live concert, laughing through a comedy show, learning a creative skill at a workshop or playing a friendly game with your favourite people.', 'Your city offers more ways to spend your free time than you might expect. The trick is knowing what to look for and finding experiences that fit your plans.', 'Here’s how to make discovering your next outing easier.'], body: SHARED_BODY },
  { slug: 'turf-booking-tips', category: 'Sports & Fitness', title: 'How to Book the Perfect Turf for Game Night', excerpt: 'Slots, surfaces and team sizes: a quick checklist to help you reserve the right venue for your next match.', intro: ['A good game starts with the right venue. Whether it’s football, cricket, badminton or pickleball, a little planning goes a long way.'], body: [{ h: 'Pick the right surface and size', p: ['Check the sport options and venue details shown on the listing so the pitch suits your team size and style of play.'] }, { h: 'Book early for peak hours', p: ['Evening and weekend slots tend to fill up quickly. Booking ahead gives you more choice of timing.'] }, { h: 'Confirm the venue conditions', p: ['Review cancellation and rescheduling conditions before you pay, so there are no surprises later.'] }] },
  { slug: 'weekend-things-to-do', category: 'Things to Do', title: '10 Easy Weekend Plans That Aren’t Dinner and a Movie', excerpt: 'Workshops, markets, live gigs and open-air experiences: fresh ideas to fill your next free weekend.', intro: ['Weekends go quickly. These ideas help you turn a free afternoon into something you’ll actually remember.'], body: [{ h: 'Try something hands-on', p: ['Pottery, painting and craft sessions are great for beginners and for groups.'] }, { h: 'Catch something live', p: ['Local gigs and comedy nights are often more affordable than you think.'] }, { h: 'Explore a new neighbourhood', p: ['Pair an event with a short walk around an area you rarely visit.'] }] },
  { slug: 'local-hidden-gems', category: 'Local Discoveries', title: 'Hidden Gems: Small Events Worth Seeking Out', excerpt: 'Not every great plan is a headline show. Here’s how to spot the smaller, local experiences people love.', intro: ['Some of the best evenings come from smaller, community-driven events.'], body: [{ h: 'Follow local organizers', p: ['Organizers who run regular events often announce new dates first, so keep an eye on their listings.'] }, { h: 'Look beyond the first page', p: ['Browse categories and dates to uncover plans that might not be trending yet.'] }] },
  { slug: 'organizer-guide-first-event', category: 'Organizer Guides', title: 'Listing Your First Event: A Simple Organizer Checklist', excerpt: 'From event details to ticket setup, here’s what to prepare before you reach your audience.', intro: ['Launching your first event can feel big. A clear checklist keeps things simple.'], body: [{ h: 'Prepare the essentials', p: ['Have your event name, description, date, venue and artwork ready.'] }, { h: 'Set up your ticketing', p: ['Decide your ticket categories, quantities and pricing before you publish.'] }, { h: 'Share and promote', p: ['Share your event page with your audience and keep details up to date.'] }] },
  { slug: 'comedy-night-guide', category: 'Events & Concerts', title: 'First Time at a Stand-up Show? What to Expect', excerpt: 'Seating, timing and etiquette: everything that makes a comedy night more enjoyable.', intro: ['Stand-up is one of the easiest live experiences to try. A few tips make it even better.'], body: [{ h: 'Arrive a little early', p: ['Settling in before the show begins helps you enjoy the opening act.'] }, { h: 'Know the venue rules', p: ['Check the event page for age limits and entry requirements.'] }] },
];

/* --------------------------------- Policies --------------------------------- */

export const POLICIES: Record<PolicyId, Policy> = {
  'privacy-policy': {
    title: 'Privacy Policy',
    intro: ['At Ticketwale, your privacy matters. This Privacy Policy explains how we collect, use, store and share information when you use our website, discover events, book tickets, reserve sports facilities or interact with our services.', 'Please read this policy to understand your choices and how your information is handled.'],
    sections: [
      { h: 'Introduction', blocks: [{ p: 'Ticketwale (“Ticketwale”, “we”, “our” or “us”) is committed to respecting your privacy and handling your personal information responsibly.' }, { p: 'This Privacy Policy applies when you access or use Ticketwale’s website, mobile application, booking services, sports venue discovery features, organizer services and related customer support channels.' }, { p: 'It explains what information may be collected, why it may be used, when it may be shared, how it may be protected and what choices may be available to you.' }, { p: 'By using our services, you acknowledge that you have had the opportunity to read this Privacy Policy. Where applicable law requires consent for a particular activity, we will seek that consent separately.' }] },
      { h: 'Information We Collect', blocks: [{ p: 'The information we collect depends on how you use Ticketwale and which features you choose to access.' }, { sub: 'Information You Provide', p: 'You may provide information such as:', list: ['Account information: Your name, phone number, email address and other details requested when creating or updating an account.', 'Booking information: Event selections, ticket categories, booking references, sports facility reservations, selected time slots and booking status.', 'Payment-related information: Transaction references, payment status and other information needed to process or reconcile a booking. Payment card or banking details may be handled by the relevant payment provider, depending on the payment method.', 'Support communications: Information you include in contact forms, support requests, feedback or other communications with us.', 'Organizer information: Organization details, contact information, event listings and other information submitted through organizer services.', 'Other information: Any additional information you choose to provide while using our services.'], note: 'Please avoid submitting passwords, one-time passwords, full payment credentials or other sensitive information through general contact forms.' }, { sub: 'Information Collected Through Use', p: 'When you access Ticketwale, certain technical or usage information may be collected, depending on the features and technologies in use. This may include:', list: ['Device type, browser type and operating system.', 'IP address and basic connection information.', 'Pages, categories or features accessed.', 'Approximate location, where you choose a city or allow location access.'] }] },
      { h: 'How We Use Information', blocks: [{ p: 'We may use information to:', list: ['Create and manage your account and verify your identity.', 'Process bookings, send confirmations and provide customer support.', 'Show events, venues and experiences that are relevant to you.', 'Maintain the security and reliability of our services and prevent misuse.', 'Improve our services and understand how they are used.', 'Comply with legal obligations.'] }] },
      { h: 'How We Share Information', blocks: [{ p: 'We may share information with event organizers and venue partners to fulfil your booking, with payment and technology service providers that help us operate Ticketwale, and with authorities where required by law. We do not sell your personal information.' }] },
      { h: 'Data Retention and Security', blocks: [{ p: 'We retain information for as long as needed to provide our services, meet legal requirements and resolve disputes. We use reasonable safeguards to protect information, but no method of transmission or storage is completely secure.' }] },
      { h: 'Your Choices', blocks: [{ p: 'Subject to applicable law, you may request access to, correction of or deletion of your personal information by contacting us through the Contact Us page.' }] },
      { h: 'Changes to This Policy', blocks: [{ p: 'We may update this Privacy Policy from time to time. The latest version will always be available on this page.' }] },
    ],
  },
  'terms-of-service': {
    title: 'Terms of Service',
    intro: ['Welcome to Ticketwale. These Terms of Service explain the rules and conditions that apply when you access our website, discover events, book tickets, reserve sports facilities or use other services available through our platform.', 'By using Ticketwale, you agree to comply with the applicable terms described below. Please read them carefully before making a booking or using our services.'],
    sections: [
      { h: 'Introduction', blocks: [{ p: 'These Terms of Service (“Terms”) govern your access to and use of Ticketwale’s website, mobile application, booking features and related services.' }, { p: 'In these Terms, “Ticketwale”, “we”, “our” or “us” refers to the legal entity that operates the Ticketwale platform. “You” or “your” refers to any person who accesses or uses our services.' }, { p: 'Ticketwale enables users to discover events, explore experiences, find sports facilities and, where supported, book event tickets or reserve sports venues through the platform.' }, { p: 'By accessing or using Ticketwale, you agree to these Terms to the extent permitted by applicable law. If you do not agree, please discontinue use of the relevant services.' }, { p: '[Legal entity name and registered address to be inserted before publication.]' }] },
      { h: 'Eligibility and Account Registration', blocks: [{ p: 'You may use Ticketwale only where you are legally permitted to do so under applicable law and the requirements of the relevant service.' }, { p: 'Some events, facilities or booking features may have specific age restrictions or eligibility requirements. You are responsible for checking these requirements before making a booking.' }, { p: 'Where an account is required, you agree to:', list: ['Provide accurate and current information.', 'Keep your account details up to date.', 'Protect your login credentials and verification codes.', 'Notify us through an appropriate support channel if you suspect unauthorized access.', 'Use your account only for lawful purposes.'] }, { p: 'You are responsible for activity carried out through your account, subject to applicable law and any circumstances beyond your reasonable control.' }, { p: 'We may require additional verification where reasonably necessary for security, booking validation or compliance purposes.' }] },
      { h: 'Services Provided by Ticketwale', blocks: [{ p: 'Ticketwale provides a platform for discovering and accessing events, entertainment, sports activities and related experiences.' }, { p: 'Depending on the service, Ticketwale may provide:', list: ['Event discovery and event information.', 'Ticket booking for supported events.', 'Sports venue discovery and facility reservations.', 'Account, booking and customer support features.'] }, { p: 'Events and venues are operated by third-party organizers and venue partners, who remain responsible for the event or facility itself.' }] },
      { h: 'Bookings and Payments', blocks: [{ p: 'A booking is confirmed only once you receive confirmation from Ticketwale. Prices, availability and fees are shown during the booking process and may change until the booking is completed.' }] },
      { h: 'Acceptable Use', blocks: [{ p: 'You agree not to misuse the platform, including by attempting to gain unauthorized access, interfere with its operation, resell tickets in breach of event terms, or use automated means to book in bulk.' }] },
      { h: 'Limitation of Liability', blocks: [{ p: 'To the extent permitted by law, Ticketwale is not liable for indirect or consequential loss arising from your use of the platform or from events and venues operated by third parties.' }] },
      { h: 'Changes to These Terms', blocks: [{ p: 'We may update these Terms from time to time. Continued use of Ticketwale after changes take effect means you accept the updated Terms.' }] },
    ],
  },
  'refund-policy': {
    title: 'Refund Policy',
    intro: ['At Ticketwale, we want you to book with confidence. This Refund Policy explains how cancellations, booking changes and refund requests are handled for event tickets and sports facility reservations made through our platform.', 'Refund eligibility depends on the type of booking, the applicable event or venue conditions, and the circumstances of the cancellation. Please review this policy and your booking details before making a reservation.'],
    sections: [
      { h: 'Introduction', blocks: [{ p: 'This Refund Policy explains the conditions under which refunds may be available for bookings made through Ticketwale.' }, { p: 'It applies to event tickets and sports facility bookings made through the platform, subject to any additional terms displayed for a particular event, venue or reservation.' }, { p: 'In this policy, “Ticketwale”, “we”, “our” or “us” refers to the legal entity operating the Ticketwale platform.' }, { p: 'Please review the conditions that apply to your specific booking before completing a purchase. If a booking has special cancellation or refund terms, those terms should be reviewed alongside this policy and applicable law.' }] },
      { h: 'Event Ticket Refunds', blocks: [{ p: 'Event tickets may be subject to event-specific cancellation, transfer and refund conditions.' }, { p: 'Before booking, review the event information and any refund conditions displayed during the booking process.' }, { sub: 'Customer-Requested Cancellations', p: 'If you can no longer attend an event, your ticket may or may not be eligible for a refund. Eligibility depends on the applicable event terms, the booking conditions and any rights available under applicable law.', list: ['If cancellation is permitted, follow the instructions provided with your booking or contact Ticketwale support for assistance.', 'Do not assume that every ticket can be cancelled or refunded after purchase.'] }, { sub: 'Event Cancellation', p: 'If an event is cancelled by its organizer or otherwise does not take place, the refund or other remedy available to you will depend on the circumstances, the event’s terms, the booking arrangements and applicable law.', list: ['Ticketwale or the relevant organizer should provide information about the available next steps when they are confirmed.', 'Where a refund is approved, the amount and any applicable charges will be determined in accordance with the relevant booking conditions and legal requirements.'] }, { sub: 'Event Rescheduling or Changes', p: 'If an event is rescheduled or its details change materially, you may be offered options depending on the event terms. Please check your booking communications for updates.' }] },
      { h: 'Sports Facility Bookings', blocks: [{ p: 'Cancellation, rescheduling and refund options for turf, court and other facility bookings depend on the venue’s conditions shown during booking and on the Turf Terms & Conditions.' }] },
      { h: 'How Refunds Are Processed', blocks: [{ p: 'Approved refunds are generally returned to the original payment method. The time taken depends on your bank or payment provider. Fees charged by third parties may not be refundable unless required by law.' }] },
      { h: 'How to Request a Refund', blocks: [{ p: 'Contact us through the Contact Us page and include your booking reference so the support team can review your request.' }] },
      { h: 'Changes to This Policy', blocks: [{ p: 'We may update this Refund Policy from time to time. The version in effect at the time of your booking will apply.' }] },
    ],
  },
};
