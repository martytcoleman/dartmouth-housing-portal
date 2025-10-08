export type TermCode = "2025-09" | "2026-01" | "2026-03";

export const TERMS: Record<
  TermCode,
  { label: string; start: string; end: string }
> = {
  "2025-09": { label: "Fall 2025", start: "2025-09-13", end: "2025-11-26" },
  "2026-01": { label: "Winter 2026", start: "2026-01-03", end: "2026-03-17" },
  "2026-03": { label: "Spring 2026", start: "2026-03-31", end: "2026-06-06" },
};

export const USER = {
  id: "u_mcoleman",
  name: "Martin (Marty) Coleman",
  house: "West House",
  email: "Residential.Life@Dartmouth.edu",
  phone: "603-646-3093",
};

export type HousingAssignment = {
  building: string;
  room: string;
  roomType: string;
  dates: { start: string; end: string };
  cancelDeadline: string;
  notes: string;
} | null;

export const HOUSING: Record<TermCode, HousingAssignment> = {
  "2025-09": {
    building: "01 Webster Avenue",
    room: "012",
    roomType: "SGL 1RM",
    dates: { start: "2025-09-13", end: "2025-11-26" },
    cancelDeadline: "2025-11-14",
    notes:
      "If you are assigned to a multiple-occupancy room and a vacancy is filled, you will be notified by email.",
  },
  "2026-01": {
    building: "01 Webster Avenue",
    room: "012",
    roomType: "SGL 1RM",
    dates: { start: "2026-01-03", end: "2026-03-17" },
    cancelDeadline: "2025-11-14",
    notes:
      "If you live in a multiple-occupancy room and a vacancy is filled, you will be notified by email.",
  },
  "2026-03": null, // unknown yet
};

export const DINING: Record<TermCode, { plan: string }> = {
  "2025-09": { plan: "Ivy Unlimited Meal Plan" },
  "2026-01": { plan: "Ivy Unlimited Meal Plan" },
  "2026-03": { plan: "TBD" },
};

export const PRE_ARRIVAL_STEPS = [
  "Confirm Contact Info",
  "Select Time Slot",
  "Sign Contracts",
  "Done",
] as const;

export type PreArrivalState = {
  // index into PRE_ARRIVAL_STEPS (0..3) for each term
  byTerm: Record<TermCode, number>;
};

export const PRE_ARRIVAL: PreArrivalState = {
  byTerm: { "2025-09": 3, "2026-01": 1, "2026-03": 0 },
};

export const DINING_PLANS = [
  { id: "unlimited", name: "Ivy Unlimited Meal Plan", description: "Unlimited meals" },
  { id: "115", name: "115 Block Plan", description: "115 meals per term" },
  { id: "80", name: "80 Block Plan", description: "80 meals per term" },
] as const;

