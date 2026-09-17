import type { Activity } from './types';

/**
 * ✅ CONFIRMED activity inventory, updated 17 Sep 2026.
 * Nothing on the property costs extra once you are on a package.
 * Adventure activities require a minimum age of 12 and are part of the
 * Adventure Retreat and Corporate Day Out packages.
 * Rain dance runs as a session, 3:30 – 4:00 PM.
 */
export const ACTIVITIES: Activity[] = [
  // Included in every day-outing package
  { name: 'Swimming pool',       category: 'water',   included: true, note: 'Open 8:00 AM – 6:00 PM. Proper swimwear (nylon or polyester) is mandatory; changing rooms available.' },
  { name: 'Rain dance',          category: 'water',   included: true, note: 'Daily session 3:30 – 4:00 PM with music.' },
  { name: 'Cricket',             category: 'outdoor', included: true, note: 'On a proper ground.' },
  { name: 'Football',            category: 'outdoor', included: true },
  { name: 'Basketball',          category: 'outdoor', included: true },
  { name: 'Indoor badminton',    category: 'indoor',  included: true },
  { name: 'Pickleball',          category: 'outdoor', included: true },
  { name: 'Table tennis',        category: 'indoor',  included: true },
  { name: 'Chess',               category: 'indoor',  included: true },
  { name: 'Carrom',              category: 'indoor',  included: true },
  { name: 'Tug of war',          category: 'outdoor', included: true },
  // Adventure zone — included in the Adventure Retreat and Corporate Day Out packages. Minimum age 12.
  { name: 'Zipline',             category: 'adventure', included: true, note: 'Adventure Retreat and Corporate Day Out packages. Minimum age 12.' },
  { name: 'Sky cycling',         category: 'adventure', included: true, note: 'Adventure Retreat and Corporate Day Out packages. Minimum age 12.' },
  { name: '20 rope activities',  category: 'adventure', included: true, note: 'Adventure Retreat and Corporate Day Out packages. Minimum age 12.' },
  { name: 'Wall climbing',       category: 'adventure', included: true, note: 'Adventure Retreat and Corporate Day Out packages. Minimum age 12.' },
];
