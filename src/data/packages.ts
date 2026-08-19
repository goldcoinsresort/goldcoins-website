import type { DayOutPackage } from './types';

/**
 * ✅ Premium and Adventure Retreat prices CONFIRMED by management (18 Aug 2026):
 *    Premium          ₹1,499 adult / ₹799 child   (without adventure games)
 *    Adventure Retreat ₹1,799 adult / ₹899 child   (with adventure games)
 *    GST is extra at 5%. Children below 5 are free; 6–10 charged the child rate.
 *    Included: lunch and hi-tea with snacks.
 * ⚠️ A third group/corporate tier is still to be supplied.
 */
export const PACKAGES: DayOutPackage[] = [
  {
    slug: 'premium',
    name: 'Premium Day Outing',
    tier: 1,
    pricePerAdultINR: 1499,
    pricePerChildINR: 799,
    gstIncluded: false,
    childAgeBand: '6 to 10 years. Children below 5 are free.',
    headline: 'The full day, with everything most groups actually use.',
    inclusions: [
      'Welcome drink on arrival',
      'Breakfast',
      'Buffet lunch, veg and non-veg',
      'Evening hi-tea',
      'Swimming pool access',
      'Rain dance',
      'Indoor games',
      'Outdoor games',
      'Free parking',
    ],
    extras: [],
    minGroupSize: 1,
  },
  {
    slug: 'adventure-retreat',
    name: 'Adventure Retreat',
    tier: 2,
    pricePerAdultINR: 1799,
    pricePerChildINR: 899,
    gstIncluded: false,
    childAgeBand: '6 to 10 years. Children below 5 are free.',
    headline: 'Everything in Premium, plus the adventure games.',
    inclusions: [
      'Everything in the Premium Day Outing',
      'Adventure games',
    ],
    extras: ['Adventure activity inventory — see the activities list'],
    minGroupSize: 1,
  },
  {
    slug: 'group-corporate',
    name: 'Group & Corporate Day Outing',
    tier: 3,
    pricePerAdultINR: '__PENDING__',
    pricePerChildINR: '__PENDING__',
    gstIncluded: false,
    childAgeBand: '__PENDING__',
    headline: 'Built around a group. Rates by headcount, with a dedicated coordinator.',
    inclusions: [
      'Everything in the Adventure Retreat',
      'Dedicated event coordinator',
      'Reserved seating and dining area',
      'Team activity facilitation',
      'GST invoice for your finance team',
    ],
    extras: ['Meeting space', 'AV equipment', 'Transport coordination'],
    minGroupSize: 20,
  },
];
