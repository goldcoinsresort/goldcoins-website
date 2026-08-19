/**
 * Room tariff, per night, in INR. Excludes GST.
 *
 * SOURCE: ROOM TARIFF.docx supplied by management, 18 August 2026.
 * ⚠️ Two other tariff cards were also supplied and they disagree with this one.
 *    Management has been asked to confirm which is live. See
 *    05-Conflicts-and-Open-Questions.md.
 *
 * Note: the tariff prints EP and CP at the SAME price, i.e. breakfast is
 * effectively included at the base rate. That is reproduced faithfully here.
 * The same rate applies to single or double occupancy.
 */
import type { MealPlan } from '@config/site';

export interface RoomRate {
  roomSlug: string;
  /** Plans that share a price are grouped, e.g. ['EP','CP'] */
  plans: { codes: MealPlan['code'][]; priceINR: number | null }[];
  extraBedINR?: { codes: MealPlan['code'][]; priceINR: number }[];
  childINR?: { codes: MealPlan['code'][]; priceINR: number }[];
  note?: string;
}

export const ROOM_RATES: RoomRate[] = [
  {
    roomSlug: 'aqua-room',
    plans: [
      { codes: ['EP', 'CP'], priceINR: 3499 },
      { codes: ['MAP'],      priceINR: 5499 },
      { codes: ['AP'],       priceINR: 6999 },
    ],
    note: 'Same rate for single or double occupancy.',
  },
  {
    roomSlug: 'heritage-cottage',
    plans: [
      { codes: ['EP', 'CP'], priceINR: 4499 },
      { codes: ['MAP'],      priceINR: 6499 },
      { codes: ['AP'],       priceINR: 8499 },
    ],
    extraBedINR: [
      { codes: ['EP', 'CP'], priceINR: 1499 },
      { codes: ['MAP'],      priceINR: 2499 },
      { codes: ['AP'],       priceINR: 3499 },
    ],
    childINR: [
      { codes: ['CP'],  priceINR: 999 },
      { codes: ['MAP'], priceINR: 1499 },
      { codes: ['AP'],  priceINR: 1999 },
    ],
    note: 'Same rate for single or double occupancy.',
  },
  {
    roomSlug: 'suite-room',
    plans: [
      { codes: ['EP', 'CP'], priceINR: 6999 },
      { codes: ['MAP'],      priceINR: 8999 },
      { codes: ['AP'],       priceINR: 10999 },
    ],
    extraBedINR: [
      { codes: ['EP', 'CP'], priceINR: 1999 },
      { codes: ['MAP'],      priceINR: 2999 },
      { codes: ['AP'],       priceINR: 3999 },
    ],
    childINR: [
      { codes: ['CP'],  priceINR: 1499 },
      { codes: ['MAP'], priceINR: 1999 },
      { codes: ['AP'],  priceINR: 2499 },
    ],
    note: 'Same rate for single or double occupancy.',
  },
  {
    roomSlug: 'suite-room-with-private-pool',
    plans: [
      { codes: ['EP', 'CP'], priceINR: 9999 },
      { codes: ['MAP'],      priceINR: 11999 },
      { codes: ['AP'],       priceINR: 13999 },
    ],
    extraBedINR: [
      { codes: ['EP', 'CP'], priceINR: 1999 },
      { codes: ['MAP'],      priceINR: 2999 },
      { codes: ['AP'],       priceINR: 3999 },
    ],
    childINR: [
      { codes: ['CP'],  priceINR: 1499 },
      { codes: ['MAP'], priceINR: 1999 },
      { codes: ['AP'],  priceINR: 2499 },
    ],
    note: 'Same rate for single or double occupancy.',
  },
  {
    roomSlug: 'sky-room',
    plans: [{ codes: ['EP', 'CP'], priceINR: 10000 }],
    note: '⚠️ Management confirmed ₹10,000 per night. The meal plan and occupancy for this rate are still to be confirmed.',
  },
  {
    roomSlug: 'camping-room',
    plans: [{ codes: ['EP'], priceINR: null }],
    note: '⚠️ Not listed on the 2026 tariff. Confirm whether this room type is still offered.',
  },
];

export const rateFor = (slug: string) => ROOM_RATES.find((r) => r.roomSlug === slug);

/** Children below 5 stay free. The child rate covers ages 6 to 10 and
 *  includes the extra bed and food. */
export const CHILD_POLICY = {
  freeUnder: 5,
  chargeableFrom: 6,
  chargeableTo: 10,
  note: 'Children below 5 are complimentary. Children aged 6 to 10 are charged the rate below, which includes the extra bed and food.',
} as const;
