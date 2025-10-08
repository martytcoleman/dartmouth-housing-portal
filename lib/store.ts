import { create } from "zustand";
import { persist } from "zustand/middleware";
import { TermCode, PRE_ARRIVAL, DINING } from "@/data/seed";

export type EventLogEntry = {
  timestamp: string;
  action: string;
  meta?: Record<string, unknown>;
};

type Store = {
  // Pre-arrival progress per term
  preArrivalByTerm: Record<TermCode, number>;
  setPreArrivalStep: (term: TermCode, step: number) => void;

  // Additional pre-arrival tasks (not in progress bar)
  greekHousingCompleted: Record<TermCode, boolean>;
  setGreekHousingCompleted: (term: TermCode, completed: boolean) => void;

  mealPlanCompleted: Record<TermCode, boolean>;
  setMealPlanCompleted: (term: TermCode, completed: boolean) => void;

  // Dining plans per term
  diningByTerm: Record<TermCode, string>;
  setDiningPlan: (term: TermCode, plan: string) => void;

  // Event log
  eventLog: EventLogEntry[];
  addEvent: (action: string, meta?: Record<string, unknown>) => void;

  // Live region message
  liveMessage: string;
  setLiveMessage: (message: string) => void;
};

export const useStore = create<Store>()(
  persist(
    (set) => ({
      // Initialize from seed data
      preArrivalByTerm: PRE_ARRIVAL.byTerm,
      setPreArrivalStep: (term, step) =>
        set((state) => ({
          preArrivalByTerm: { ...state.preArrivalByTerm, [term]: step },
        })),

      greekHousingCompleted: {
        "2025-09": false,
        "2026-01": false,
        "2026-03": false,
      },
      setGreekHousingCompleted: (term, completed) =>
        set((state) => ({
          greekHousingCompleted: { ...state.greekHousingCompleted, [term]: completed },
        })),

      mealPlanCompleted: {
        "2025-09": false,
        "2026-01": false,
        "2026-03": false,
      },
      setMealPlanCompleted: (term, completed) =>
        set((state) => ({
          mealPlanCompleted: { ...state.mealPlanCompleted, [term]: completed },
        })),

      diningByTerm: {
        "2025-09": DINING["2025-09"].plan,
        "2026-01": DINING["2026-01"].plan,
        "2026-03": DINING["2026-03"].plan,
      },
      setDiningPlan: (term, plan) =>
        set((state) => ({
          diningByTerm: { ...state.diningByTerm, [term]: plan },
        })),

      eventLog: [],
      addEvent: (action, meta) =>
        set((state) => ({
          eventLog: [
            ...state.eventLog,
            {
              timestamp: new Date().toLocaleTimeString("en-US", {
                hour12: false,
              }),
              action,
              meta,
            },
          ].slice(-50), // Keep last 50
        })),

      liveMessage: "",
      setLiveMessage: (message) => set({ liveMessage: message }),
    }),
    {
      name: "dartmouth-housing-store",
    }
  )
);

