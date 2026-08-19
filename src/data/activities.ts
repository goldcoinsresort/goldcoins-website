// ⚠️ CONFIRM this list against the resort's actual activity inventory before go-live.
import type { Activity } from './types';

export const ACTIVITIES: Activity[] = [
  // --- Water ---------------------------------------------------------------
  {
    name: "Swimming Pool",
    category: "water",
    included: true,
    note: "Large pool with a separate shallow section. Changing rooms and showers alongside. Fixed timings for lifeguard cover.",
  },
  {
    name: "Rain Dance",
    category: "water",
    included: true,
    note: "Runs in scheduled sessions with music, not continuously through the day.",
  },
  {
    name: "Kids Splash Pool",
    category: "water",
    included: true,
    note: "Shallow water area for small children. Adult supervision required at all times.",
  },
  {
    name: "Pool Volleyball",
    category: "water",
    included: true,
    note: "Net set up in the pool on request, popular with corporate groups.",
  },
  {
    name: "Bumper Boats",
    category: "water",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Charged per ride. Availability and rate to be confirmed with the resort team.",
  },

  // --- Outdoor -------------------------------------------------------------
  {
    name: "Cricket",
    category: "outdoor",
    included: true,
    note: "Played on the main lawn. Bat and ball provided at the activity desk.",
  },
  {
    name: "Volleyball",
    category: "outdoor",
    included: true,
    note: "Court on the lawn. A staple for corporate team outings.",
  },
  {
    name: "Badminton",
    category: "outdoor",
    included: true,
    note: "Rackets and shuttles issued against a deposit at the activity desk.",
  },
  {
    name: "Throwball",
    category: "outdoor",
    included: true,
    note: "Set up on the lawn on request, good for mixed-age family groups.",
  },
  {
    name: "Tug of War",
    category: "outdoor",
    included: true,
    note: "Arranged for groups as part of team games. Needs a minimum number of players.",
  },

  // --- Indoor --------------------------------------------------------------
  {
    name: "Carrom",
    category: "indoor",
    included: true,
    note: "Boards available in the indoor games area.",
  },
  {
    name: "Chess",
    category: "indoor",
    included: true,
    note: "Sets issued at the activity desk.",
  },
  {
    name: "Table Tennis",
    category: "indoor",
    included: true,
    note: "Bats and balls provided. Play is on a turn basis when the resort is busy.",
  },
  {
    name: "Foosball",
    category: "indoor",
    included: true,
    note: "In the indoor games area, popular with teenagers and office groups.",
  },
  {
    name: "Snooker and Pool Table",
    category: "indoor",
    included: true,
    note: "Cues and balls issued at the desk. Availability may be limited during large events.",
  },

  // --- Kids ----------------------------------------------------------------
  {
    name: "Kids Play Area",
    category: "kids",
    included: true,
    note: "Swings, slides and climbing frames on the lawn. Parental supervision required.",
  },
  {
    name: "Trampoline",
    category: "kids",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Operated in timed slots with a staff member present. Rate to be confirmed.",
  },
  {
    name: "Bouncy Castle",
    category: "kids",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Usually added on for birthday parties and family functions. Charged per event.",
  },

  // --- Adventure -----------------------------------------------------------
  {
    name: "Zorbing",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Charged per ride, with height and weight limits. Confirm availability on your date.",
  },
  {
    name: "ATV Ride",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Supervised ride on a marked track. Minimum age applies. Rate to be confirmed.",
  },
  {
    name: "Archery",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Charged per set of arrows and run under staff supervision.",
  },
  {
    name: "Bull Ride",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Mechanical bull, charged per ride. Not suitable for young children.",
  },
  {
    name: "Paintball",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Booked in advance for groups. Charged per player and per set of paintballs.",
  },
  {
    name: "Rifle Shooting",
    category: "adventure",
    included: false,
    extraCostINR: "__PENDING__",
    note: "Air rifle target shooting under supervision. Charged per set of pellets.",
  },
];
