/**
 * SINGLE SOURCE OF TRUTH for all business data.
 * Nothing in this codebase may hardcode a phone number, address, email or price.
 * Import from here, always.
 *
 * Values marked  // ⚠️ CONFIRM  were gathered from the old website or third-party
 * listings and MUST be verified by Gold Coins management before go-live.
 * The pre-flight gate (scripts/check-build.mjs) lists every one of them.
 */

export const PENDING = '__PENDING__' as const;
export type Pending = typeof PENDING;
/** Use for any value awaiting real data. Components must not render PENDING. */
export const isPending = (v: unknown): boolean =>
  v === PENDING || v === undefined || v === null || v === '' || v === 0;

export const SITE = {
  url: 'https://goldcoinsresort.in',
  /** The ONE canonical brand string. Never vary it. */
  name: 'Gold Coins Club & Resort',
  shortName: 'Gold Coins',
  legalName: 'Gold Coins Club & Resort',
  tagline: 'Leave the city behind',
  positioning: 'Resort in Electronic City, Bangalore',
  locale: 'en_IN',
  lang: 'en-IN',
  currency: 'INR',
  currencySymbol: '₹',
  themeColor: '#0D3802',
} as const;

export const CONTACT = {
  phonePrimary: '+919035800200',
  phonePrimaryDisplay: '+91 90358 00200',
  phoneSecondary: '+917676217245',
  phoneSecondaryDisplay: '+91 76762 17245',
  /** International format. NO plus sign, NO spaces. wa.me requires exactly this. */
  whatsapp: '919606748729',
  whatsappDisplay: '+91 96067 48729',
  emailBookings: 'bookings@goldcoinsresort.in',
  emailEnquiries: 'enquiries@goldcoinsresort.in',
  responsePromise: 'We reply within 2 hours, 9 AM – 10 PM',
  officeHours: '9:00 AM – 10:00 PM, all days',
  /** ⚠️ A second WhatsApp line for corporate and wedding enquiries was
   *  requested. Add the number here once it exists. */
  whatsappEvents: PENDING as string | Pending,
} as const;

export const ADDRESS = {
  streetAddress: 'No. 45/1, Andapura, Off Huskur Road',
  locality: 'Electronic City Phase II',
  subLocality: 'Anekal Taluk',
  city: 'Bengaluru',
  region: 'Karnataka',
  postalCode: '560100',
  country: 'IN',
  countryName: 'India',
  full: 'No. 45/1, Andapura, Off Huskur Road, Electronic City Phase II, Anekal Taluk, Bengaluru, Karnataka 560100',
  // ⚠️ CONFIRM — replace with the exact GPS pin of the property gate
  latitude: PENDING as number | Pending,
  longitude: PENDING as number | Pending,
  mapsUrl:
    'https://www.google.com/maps/search/?api=1&query=Gold+Coins+Club+%26+Resort+Electronic+City+Bengaluru',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=Gold+Coins+Club+%26+Resort+Electronic+City+Bengaluru',
} as const;

export const PROPERTY = {
  establishedYear: 1994,          // ✅ confirmed by management (matches the logo, "SINCE 1994")
  rooms: 59,                      // ⚠️ CONFIRM — from a third-party listing
  acres: PENDING as number | Pending,               // ⚠️ still needed
  eventSpaceSqft: 22000,
  restaurants: PENDING as number | Pending,         // ⚠️ still needed
  guestsHostedPerYear: PENDING as number | Pending, // ⚠️ still needed
  checkIn: '14:00',
  checkInDisplay: '2:00 PM',
  checkOut: '12:00',
  checkOutDisplay: '12:00 noon',
  graceHours: 1,
  earlyCheckInFeeINR: 1000,       // + 5% GST
  lateCheckOutFeeINR: 1000,       // + 5% GST
  minCheckInAge: 18,              // ⚠️ CONFIRM — carried over from the old site
  dayOutTimings: PENDING as string | Pending,  // ⚠️ "24/7" was given; needs a real guest-facing window
  parking: 'Free on-site parking',
  wheelchairAccessible: true,
  petsAllowed: true,              // ✅ confirmed
  gstPercent: 5,
} as const;

/** ✅ Confirmed policies. */
export const POLICIES = {
  cancellation: [
    { window: 'More than 48 hours before arrival', refund: '75% refund' },
    { window: 'Within 24 hours of arrival',        refund: '50% refund' },
  ],
  advancePercent: 40,
  childFreeUnder: 5,
  childChargeableFrom: 6,
  childChargeableTo: 10,
  outsideFoodAllowed: false,      // for day guests and room guests
  outsideCateringAllowed: true,   // for events
  outsideCateringRoyaltyPercent: 25,
  outsideDecoratorAllowed: true,
  musicCurfew: '11:00 PM',
  barLicenceHours: '11:00 AM – 11:00 PM',
  nonResidentsWelcomeToDine: true,
  jainFoodAvailable: true,
  generatorBackup: '24/7 power backup',
  rightsOfAdmissionReserved: true,
} as const;

/** ✅ Confirmed meal service times. */
export const MEAL_TIMES = {
  breakfast: '8:00 AM – 10:00 AM',
  lunch: '1:00 PM – 2:30 PM',
  hiTea: '4:30 PM – 5:30 PM',
  sundayBrunch: '11:30 AM – 3:30 PM',
} as const;

/** ✅ Confirmed Sunday brunch. */
export const BRUNCH = {
  pricePerAdultINR: 1499,
  gstIncluded: false,
  childFreeUnder: 5,
  timings: '11:30 AM – 3:30 PM',
  poolAccessIncluded: true,
  alcoholAvailable: true,
  alcoholChargedSeparately: true,
  bookingRequired: true,
} as const;

/** ✅ Confirmed corporate capability. */
export const CORPORATE = {
  meetingTheatrePax: 120,
  meetingClusterPax: 70,
  teamActivityMaxPax: 90,
  av: true, generator: true, wifi: true, airConditioning: true, breakoutSpaces: true,
  transportArranged: true,
  advanceNoticeDays: 3,
  sampleAgendaAvailable: true,
} as const;

/**
 * Event spaces.
 * AREAS are ✅ confirmed by management. SEATED/FLOATING head counts are still
 * ⚠️ UNCONFIRMED (they come from the WedMeGood listing) — management confirmed
 * "3 wedding venues open" and asked to hold the Banquet Hall figures for now.
 */
export const VENUES = [
  { slug: 'main-lawn',    name: 'Main Lawn',    seated: 1000, floating: 2000, areaSqft: 10000,
    suitableFor: ['Weddings', 'Receptions', 'Large corporate events', 'Sangeet'] },
  { slug: 'poolside',     name: 'Poolside',     seated: 250,  floating: 350,  areaSqft: 15000,
    suitableFor: ['Cocktail evenings', 'Pool parties', 'Birthdays', 'Mehendi'] },
  { slug: 'patio-lawn',   name: 'Patio Lawn',   seated: 300,  floating: 500,  areaSqft: 5000,
    suitableFor: ['Haldi', 'Mehendi', 'Intimate weddings', 'Team lunches'] },
  { slug: 'banquet-hall', name: 'Banquet Hall', seated: 600,  floating: 800,
    areaSqft: PENDING as number | Pending,
    suitableFor: ['Weddings', 'Conferences', 'Birthday parties', 'Air-conditioned events'] },
] as const;

/** What the venue permits — decision-critical, currently only documented on WedMeGood. */
export const VENUE_POLICIES = [
  { label: 'Outside catering permitted', allowed: true,  note: '25% royalty applies' },
  { label: 'Outside decorators',         allowed: true,  note: '' },
  { label: 'DJ and live music',          allowed: true,  note: 'Music until 11:00 PM' },
  { label: 'Bar and alcohol service',    allowed: true,  note: 'Licensed 11:00 AM – 11:00 PM' },
  { label: '24/7 power backup',          allowed: true,  note: '' },
  { label: 'Wheelchair access',          allowed: true,  note: '' },
  { label: 'Ample free parking',         allowed: true,  note: '' },
] as const;

/** ✅ Confirmed per-plate catering rates. GST is extra at 5%. */
export const CATERING = {
  vegPerPlate: 1199,
  nonVegPerPlate: 1599,
  gstIncluded: false,
  gstPercent: 5,
  minimumGuests: null,             // confirmed: no minimum
  outsideCateringRoyaltyPercent: 25,
} as const;

export const SOCIAL = {
  instagram: 'https://www.instagram.com/goldcoinsclubresort',  // ✅ from the tariff card
  facebook: 'https://www.facebook.com/goldcoinsclub',          // ✅ from the tariff card
  youtube: PENDING as string | Pending,                        // ⚠️ still needed
} as const;

/** Third-party profiles — used for sameAs schema and the reviews page. */
export const PROFILES = {
  tripadvisor:
    'https://www.tripadvisor.in/Hotel_Review-g297628-d1143912-Reviews-Gold_Coins_Club_Resort-Bengaluru_Bangalore_District_Karnataka.html',
  wedmegood: 'https://www.wedmegood.com/wedding-venues/Gold-Coin-Club-and-Resort-749549',
  justdial: PENDING as string | Pending,
  googleBusiness: PENDING as string | Pending,
} as const;

export const ANALYTICS = {
  ga4Id: PENDING as string | Pending,     // e.g. 'G-XXXXXXXXXX'
  clarityId: PENDING as string | Pending,
} as const;

export const FORMS = {
  /** Web3Forms access key (free). Get one at https://web3forms.com — no backend needed. */
  accessKey: PENDING as string | Pending,
  endpoint: 'https://api.web3forms.com/submit',
} as const;

/* ------------------------------------------------------------------ */
/* WhatsApp — the primary conversion surface                           */
/* ------------------------------------------------------------------ */

export type WaContext =
  | 'general' | 'day-outing' | 'corporate' | 'wedding' | 'birthday'
  | 'family' | 'brunch' | 'photoshoot' | 'stay';

const WA_MESSAGES: Record<WaContext, string> = {
  general:      `Hi ${SITE.name}, I'd like to know more about the resort.`,
  'day-outing': `Hi ${SITE.name}, I'd like day outing details.\nDate: \nAdults: \nKids: `,
  corporate:    `Hi ${SITE.name}, enquiring about a corporate team outing.\nDate: \nTeam size: \nCompany: `,
  wedding:      `Hi ${SITE.name}, enquiring about a wedding.\nDate: \nGuests: \nFunction: `,
  birthday:     `Hi ${SITE.name}, enquiring about a birthday party.\nDate: \nGuests: \nAge: `,
  family:       `Hi ${SITE.name}, enquiring about a family get-together.\nDate: \nGuests: `,
  brunch:       `Hi ${SITE.name}, I'd like to book Sunday brunch.\nDate: \nAdults: \nKids: `,
  photoshoot:   `Hi ${SITE.name}, enquiring about a photoshoot at the resort.\nDate: \nType: `,
  stay:         `Hi ${SITE.name}, checking availability for a stay.\nCheck-in: \nNights: \nGuests: `,
};

/** Build a wa.me deep link with a URL-encoded, context-specific pre-filled message. */
export function waLink(context: WaContext = 'general', override?: string): string {
  const text = override ?? WA_MESSAGES[context] ?? WA_MESSAGES.general;
  return `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}`;
}

/** Room-specific WhatsApp pre-fill. */
export function waRoomLink(roomName: string): string {
  return waLink(
    'stay',
    `Hi ${SITE.name}, checking availability for the ${roomName}.\nCheck-in: \nNights: \nGuests: `,
  );
}

/** Package-specific WhatsApp pre-fill. */
export function waPackageLink(packageName: string): string {
  return waLink(
    'day-outing',
    `Hi ${SITE.name}, I'd like to book the ${packageName} day outing package.\nDate: \nAdults: \nKids: `,
  );
}

/** Area-specific WhatsApp pre-fill for the hyperlocal pages. */
export function waAreaLink(area: string): string {
  return waLink(
    'general',
    `Hi ${SITE.name}, I'm coming from ${area}. I'd like details on a day outing.\nDate: \nAdults: \nKids: `,
  );
}


/* ------------------------------------------------------------------ */
/* Meal plans                                                          */
/* These four abbreviations appear on every tariff in Indian           */
/* hospitality and almost no guest knows them. They must NEVER appear  */
/* on the website without their meaning stated alongside.              */
/* ------------------------------------------------------------------ */

export interface MealPlan {
  code: 'EP' | 'CP' | 'MAP' | 'AP';
  name: string;
  short: string;
  includes: string;
  meals: string[];
}

export const MEAL_PLANS: MealPlan[] = [
  { code: 'EP',  name: 'European Plan',
    short: 'Room only',
    includes: 'The room only. No meals are included.',
    meals: [] },
  { code: 'CP',  name: 'Continental Plan',
    short: 'Room and breakfast',
    includes: 'The room plus breakfast.',
    meals: ['Breakfast'] },
  { code: 'MAP', name: 'Modified American Plan',
    short: 'Room, breakfast and one main meal',
    includes: 'The room plus breakfast, and either lunch or dinner — your choice.',
    meals: ['Breakfast', 'Lunch or dinner'] },
  { code: 'AP',  name: 'American Plan',
    short: 'Room and all meals',
    includes: 'The room plus breakfast, lunch and dinner. Everything is covered.',
    meals: ['Breakfast', 'Lunch', 'Dinner'] },
];

export const mealPlan = (code: MealPlan['code']): MealPlan =>
  MEAL_PLANS.find((p) => p.code === code)!;

/** "CP (Continental Plan) — room and breakfast" */
export const mealPlanLabel = (code: MealPlan['code']): string => {
  const p = mealPlan(code);
  return `${p.code} (${p.name}) — ${p.short.toLowerCase()}`;
};

export const formatINR = (n: number): string =>
  `₹${n.toLocaleString('en-IN')}`;
