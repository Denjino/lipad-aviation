// Single source for contact details, navigation and shared lists.
// Anything in [brackets] is a placeholder the business still has to supply.

export const contact = {
  phone: '+44 20 [NUMBER]',
  whatsapp: '+44 7[NUMBER]',
  wechat: '[WeChat ID]',
  email: '[brokers@lipadaviation.com]',
  company: 'Lipad Aviation [Ltd, company no.]',
};

export const nav = [
  { href: '/private-jets/', label: 'Private jets' },
  { href: '/helicopters/', label: 'Helicopters' },
  { href: '/empty-legs/', label: 'Empty legs' },
  { href: '/membership/', label: 'Membership' },
  { href: '/journey/', label: 'The journey' },
  { href: '/routes/', label: 'Routes' },
];

export const footerNav = [
  {
    title: 'Fly',
    links: [
      ['/private-jets/', 'Private jets'],
      ['/helicopters/', 'Helicopters'],
      ['/empty-legs/', 'Empty legs'],
      ['/membership/', 'Membership'],
      ['/private-jets/#categories', 'Aircraft categories'],
    ],
  },
  {
    title: 'The journey',
    links: [
      ['/journey/#chauffeur', 'Chauffeur'],
      ['/journey/#cars', 'Cars to drive'],
      ['/journey/#hotels', 'Hotels'],
      ['/journey/#villas', 'Villas and residences'],
      ['/journey/#experiences', 'Experiences'],
    ],
  },
  {
    title: 'Where we fly',
    links: [
      ['/routes/london-to-geneva/', 'London to Geneva'],
      ['/routes/london-to-new-york/', 'London to New York'],
      ['/routes/london-to-dubai/', 'London to Dubai'],
      ['/routes/london-to-hong-kong/', 'London to Hong Kong'],
      ['/routes/', 'All routes'],
    ],
  },
  {
    title: 'The house',
    links: [
      ['/about/', 'About Lipad'],
      ['/standards/', 'How we vet operators'],
      ['/private-jets/#cost', 'What charter costs'],
      ['/contact/', 'Contact'],
      ['/brand/', 'Brand guidelines'],
    ],
  },
];

export const services = [
  { stage: 'Fly', name: 'Private jets', href: '/private-jets/', line: 'Point to point from the London airports, sized to the group and the distance rather than a fleet we own.' },
  { stage: 'Fly', name: 'Helicopters', href: '/helicopters/', line: 'Over the last hour of traffic: city to aircraft, aircraft to estate, or into a site with no runway.' },
  { stage: 'Arrive', name: 'Chauffeur', href: '/journey/#chauffeur', line: 'A car at the steps at both ends, so a delay moves the car instead of stranding you.' },
  { stage: 'Arrive', name: 'Cars to drive', href: '/journey/#cars', line: 'A saloon, an estate or something rarer, waiting for the days you are there.' },
  { stage: 'Stay', name: 'Hotels', href: '/journey/#hotels', line: 'A short collection at the places we fly to most, approached directly, not through a booking engine.' },
  { stage: 'Stay', name: 'Villas and residences', href: '/journey/#villas', line: 'Whole properties taken privately, staffed and stocked through partners who know them.' },
  { stage: 'Experience', name: 'Private experiences', href: '/journey/#experiences', line: 'The table, the mountain, the berth, the paddock. The reason you went.' },
];

export type Airport = { code: string; city: string; airport: string };
export type Route = {
  slug: string;
  from: Airport;
  to: Airport;
  km: number;
  block: string;
  category: string;
  examples: string;
  seats: string;
  timeChange: string;
  title: string;
  lead: string;
  image?: string;
  featured?: boolean;
};

const EGLF: Airport = { code: 'EGLF', city: 'London', airport: 'Farnborough' };

// Distances are great-circle, measured airport to airport. Block times are typical and rounded;
// the broker confirms aircraft, routing and any technical stop for each date.
export const routes: Route[] = [
  { slug: 'london-to-geneva', from: EGLF, to: { code: 'LSGG', city: 'Geneva', airport: 'Geneva' }, km: 750, block: 'c. 1h 30m', category: 'Light jet', examples: 'Phenom 300, Citation CJ4', seats: '6 to 8 seats', timeChange: 'Geneva is 1h ahead', title: 'London to Geneva, in time for lunch.', lead: 'The most-asked route on our books: a day trip for a meeting, or the first leg of a winter in the Alps. The aircraft is the easy part; the road from Geneva is where the time goes.', image: 'chalet', featured: true },
  { slug: 'london-to-nice', from: EGLF, to: { code: 'LFMN', city: 'Nice', airport: 'Côte d’Azur' }, km: 1040, block: 'c. 2h', category: 'Light or midsize jet', examples: 'Citation XLS+, Praetor 500', seats: '6 to 9 seats', timeChange: 'Nice is 1h ahead', title: 'London to Nice, for the whole coast.', lead: 'Monaco, Cannes and Saint-Tropez all start at Nice. We hold the car, or the helicopter, against the landing time.', image: 'terrace', featured: true },
  { slug: 'london-to-new-york', from: EGLF, to: { code: 'KTEB', city: 'New York', airport: 'Teterboro' }, km: 5530, block: 'c. 7h 45m westbound', category: 'Heavy or ultra-long-range jet', examples: 'Challenger 650, Gulfstream G650ER', seats: '10 to 16 seats', timeChange: 'New York is 5h behind', title: 'London to New York, non-stop to Teterboro.', lead: 'Twenty minutes from Midtown rather than an hour from JFK. Westbound flights land before they left, and the car is already waiting.', image: 'hero', featured: true },
  { slug: 'london-to-dubai', from: EGLF, to: { code: 'OMDB', city: 'Dubai', airport: 'Dubai International' }, km: 5520, block: 'c. 7h', category: 'Heavy jet', examples: 'Falcon 7X, Challenger 650', seats: '10 to 14 seats', timeChange: 'Dubai is 4h ahead in winter', title: 'London to Dubai, overnight or by day.', lead: 'A route clients fly both ways through the year. We weigh the arrival airport against where you are staying before we quote.', image: 'window', featured: true },
  { slug: 'london-to-hong-kong', from: EGLF, to: { code: 'VHHH', city: 'Hong Kong', airport: 'Chek Lap Kok' }, km: 9660, block: 'c. 11h 30m eastbound', category: 'Ultra-long-range jet', examples: 'Gulfstream G650ER, Global 7500', seats: 'Typically 13 to 17 seats', timeChange: 'Hong Kong is 8h ahead in winter', title: 'London to Hong Kong, overnight and non-stop.', lead: 'Leave Farnborough after dinner, sleep in a flat bed, and land at the Business Aviation Centre in time for the evening. One broker holds both cars and the aircraft.', image: 'harbour', featured: true },
  { slug: 'london-to-singapore', from: EGLF, to: { code: 'WSSL', city: 'Singapore', airport: 'Seletar' }, km: 10890, block: 'c. 12h 45m', category: 'Ultra-long-range jet', examples: 'Gulfstream G650ER, Global 7500', seats: 'Typically 13 to 17 seats', timeChange: 'Singapore is 8h ahead in winter', title: 'London to Singapore, without the stop.', lead: 'Only the longest-range aircraft fly it non-stop. We set out the non-stop option against a one-stop routing so the choice is yours.', image: 'window' },
  { slug: 'london-to-paris', from: EGLF, to: { code: 'LFPB', city: 'Paris', airport: 'Le Bourget' }, km: 340, block: 'c. 1h', category: 'Very light or light jet', examples: 'Citation M2, Phenom 300', seats: '4 to 8 seats', timeChange: 'Paris is 1h ahead', title: 'London to Paris, there and back by dinner.', lead: 'Le Bourget is the business-aviation field for the city, and the day trip is the shape most people want.', image: 'hangar' },
  { slug: 'london-to-ibiza', from: EGLF, to: { code: 'LEIB', city: 'Ibiza', airport: 'Ibiza' }, km: 1390, block: 'c. 2h 15m', category: 'Midsize jet', examples: 'Citation XLS+, Praetor 500', seats: '7 to 9 seats', timeChange: 'Ibiza is 1h ahead', title: 'London to Ibiza, before the island wakes up.', lead: 'Summer slots fill early. Asking sooner gives more aircraft to choose from.', image: 'terrace' },
  { slug: 'london-to-mykonos', from: EGLF, to: { code: 'LGMK', city: 'Mykonos', airport: 'Mykonos' }, km: 2560, block: 'c. 3h 45m', category: 'Midsize or super-midsize jet', examples: 'Praetor 600, Challenger 350', seats: '8 to 10 seats', timeChange: 'Mykonos is 2h ahead', title: 'London to Mykonos, non-stop.', lead: 'A short runway and a busy summer apron shape which aircraft can go. We check both before quoting.', image: 'resort' },
  { slug: 'london-to-milan', from: EGLF, to: { code: 'LIML', city: 'Milan', airport: 'Linate' }, km: 980, block: 'c. 1h 45m', category: 'Light jet', examples: 'Phenom 300, Citation CJ4', seats: '6 to 8 seats', timeChange: 'Milan is 1h ahead', title: 'London to Milan, city-centre to city-centre.', lead: 'Linate sits inside the city. Design week and fashion weeks book up well ahead.', image: 'hangar' },
];

export const tiers = [
  {
    id: 'access',
    name: 'Access',
    price: '£500',
    terms: 'per year',
    who: 'Open to anyone',
    summary: 'For clients who fly a few times a year and want to hear about the right empty legs first.',
    benefits: [
      'Curated empty-leg alerts on the routes you choose',
      'Member-only offers from operators and partners',
      'The full Lipad service on every booking',
    ],
  },
  {
    id: 'priority',
    name: 'Priority',
    price: '£1,500',
    terms: 'per year',
    who: 'Open to anyone',
    summary: 'For regular flyers who want earlier sight of availability and a booking line that knows them.',
    benefits: [
      'Everything in Access',
      'Alerts before they reach Access members',
      'Route, aircraft and cabin preferences kept on file',
      'A dedicated booking line with a named broker',
    ],
  },
  {
    id: 'patron',
    name: 'Patron',
    price: '£5,000',
    terms: 'per year, by invitation',
    who: 'Earned through flying with us',
    summary: 'Offered to clients who already fly with us often. Patron is earned, not bought.',
    benefits: [
      'Everything in Priority',
      'Personal sourcing, including aircraft not on the open market',
      'Short-notice opportunities offered to you first',
      'Guest privileges for family and travelling companions',
      'Broader private aviation advice: jet cards, fractional ownership, buying an aircraft',
    ],
  },
];
