import type { DayOutPackage } from './types';

/**
 * ✅ CONFIRMED by management, 17 Sep 2026. All prices exclusive of GST.
 * Three tiers. No minimum group size. Prices are the same on weekdays
 * and weekends.
 *
 * Children: below 5 years complimentary; 5 years and above chargeable.
 * The child rate is confirmed on enquiry, so no number is published here.
 * Breakfast is part of the Corporate Day Out package only.
 * Rain dance session: 3:30 – 4:00 PM.
 */
export const PACKAGES: DayOutPackage[] = [
  {
    slug: 'premium',
    name: 'Premium Day Out',
    tier: 1,
    pricePerAdultINR: 1499,
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: 'children below 5 years are complimentary; 5 and above are chargeable',
    headline: 'The full day: lunch, hi-tea, the pool and every standard game.',
    inclusions: [
      'Welcome drink on arrival',
      'Buffet lunch, veg and non-veg',
      'Evening hi-tea with snacks',
      'Swimming pool access',
      'Rain dance session (3:30 – 4:00 PM)',
      'Cricket, football and basketball',
      'Indoor badminton and pickleball',
      'Table tennis, chess and carrom',
      'Tug of war',
      'Free parking',
    ],
    extras: [],
    minGroupSize: 1,
  },
  {
    slug: 'adventure-retreat',
    name: 'Adventure Retreat',
    tier: 2,
    pricePerAdultINR: 1699,
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: 'children below 5 years are complimentary; 5 and above are chargeable',
    headline: 'Everything in Premium, plus the full adventure zone.',
    inclusions: [
      'Welcome drink on arrival',
      'Buffet lunch, veg and non-veg',
      'Evening hi-tea with snacks',
      'Swimming pool access',
      'Rain dance session (3:30 – 4:00 PM)',
      'Cricket, football and basketball',
      'Indoor badminton and pickleball',
      'Table tennis, chess and carrom',
      'Adventure games',
      'Zipline',
      'Sky cycling',
      'Tug of war',
      '20 rope activities',
      'Wall climbing',
      'Free parking',
    ],
    extras: [],
    minGroupSize: 1,
  },
  {
    slug: 'corporate',
    name: 'Corporate Day Out',
    tier: 3,
    pricePerAdultINR: 1999,
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: 'children below 5 years are complimentary; 5 and above are chargeable',
    headline: 'Everything in Adventure, plus buffet breakfast.',
    inclusions: [
      'Welcome drink on arrival',
      'Buffet breakfast',
      'Buffet lunch, veg and non-veg',
      'Evening hi-tea with snacks',
      'Swimming pool access',
      'Rain dance session (3:30 – 4:00 PM)',
      'Cricket, football and basketball',
      'Indoor badminton and pickleball',
      'Table tennis, chess and carrom',
      'Adventure games',
      'Zipline',
      'Sky cycling',
      'Tug of war',
      '20 rope activities',
      'Wall climbing',
      'Free parking',
    ],
    extras: [],
    minGroupSize: 1,
  },
];
