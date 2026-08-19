import type { Testimonial } from './types';

/**
 * ⚠️ EMPTY BY DESIGN.
 *
 * The old website published a single unattributed testimonial. Unattributed
 * testimonials read as fabricated and convert worse than none at all.
 *
 * Add real ones here — each needs a quote, a real name, the occasion, the
 * month and year, and the platform it came from. Ask guests directly, or pull
 * from Google, Thrillophilia (4.6 from 414 reviews) and WedMeGood with
 * permission.
 *
 * Target: at least 12, spread across day outing, wedding, corporate, birthday
 * and stay. Components that consume this array render nothing while it is
 * empty, and the pre-flight gate blocks go-live below 6 entries.
 */
export const TESTIMONIALS: Testimonial[] = [];
