import type { DayOutPackage } from './types';

/**
 * ✅ CONFIRMED by management, 19 Aug 2026. All prices exclusive of 5% GST.
 * Two packages only — there is no third tier and no minimum group size.
 * Prices are the same on weekdays and weekends.
 *
 * Note: the sales team's WhatsApp quotes described ₹1,799 as the
 * "with breakfast" package; management defines the difference as the
 * adventure games. Both are reflected: Adventure Retreat includes breakfast
 * AND the adventure games. ⚠️ Confirm this merge with the sales team.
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
    headline: 'The full day: lunch, hi-tea, the pool and every standard game.',
    inclusions: [
      'Buffet lunch, veg and non-veg',
      'Evening hi-tea with snacks',
      'Swimming pool access',
      'Rain dance session (3:30 – 4:30 PM)',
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
    pricePerAdultINR: 1799,
    pricePerChildINR: 899,
    gstIncluded: false,
    childAgeBand: '6 to 10 years. Children below 5 are free.',
    headline: 'Everything in Premium, plus breakfast and the adventure zone.',
    inclusions: [
      'Everything in the Premium Day Outing',
      'Breakfast on arrival',
      'Zipline',
      'Sky cycling',
      '20 rope activities',
      'Wall climbing',
    ],
    extras: [],
    minGroupSize: 1,
  },
];
