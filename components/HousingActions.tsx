"use client";

import { useState } from "react";
import { Separator } from "@/components/ui/separator";
import {
  Home,
  Bed,
  Clock,
  CheckSquare,
  Wrench,
  Users,
} from "lucide-react";
import { TermCode } from "@/data/seed";
import { InterimDrawer } from "./InterimDrawer";
import { PreArrivalDrawer } from "./PreArrivalDrawer";
import { HousingApplicationDrawer } from "./HousingApplicationDrawer";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

/**
 * Housing Actions Component
 * 
 * HCI Design Principles Applied:
 * 
 * 1. Fitts' Law Optimization:
 *    - Edge-anchored buttons that extend to viewport edge
 *    - Effectively infinite width target on one axis
 *    - Reduces pointing time: MT = a + b * log2(D/W + 1)
 *    - Full-width buttons dramatically increase W, reducing ID
 * 
 * 2. Hick-Hyman Law Optimization:
 *    - Reduces decision time through visual grouping
 *    - Separates 6 options into 2 clear categories (Applications/Self-Service)
 *    - Lowers entropy: H = Σ p(i) * log2(1/p(i))
 *    - Usage-based ordering skews probabilities toward likely choices
 * 
 * 3. Recognition over Recall:
 *    - 4-6 word descriptors for each action
 *    - Clear visual affordances (icons + border feedback)
 *    - No need to remember what each option does
 * 
 * 4. Minimum Touch Targets:
 *    - All buttons meet 44x44px minimum (WCAG 2.1 AA)
 *    - Ensures accessibility on touch devices
 */

type Action = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  onClick?: () => void;
};

type HousingActionsProps = {
  term: TermCode;
};

export function HousingActions({ term }: HousingActionsProps) {
  const [interimDrawerOpen, setInterimDrawerOpen] = useState(false);
  const [preArrivalDrawerOpen, setPreArrivalDrawerOpen] = useState(false);
  const [housingAppDrawerOpen, setHousingAppDrawerOpen] = useState(false);
  const [placeholderDialog, setPlaceholderDialog] = useState<{
    open: boolean;
    title: string;
    description: string;
  }>({ open: false, title: "", description: "" });

  const openPlaceholder = (title: string, description: string) => {
    setPlaceholderDialog({ open: true, title, description });
  };

  const applications: Action[] = [
    {
      id: "housing-app",
      title: "Housing Application",
      description: "Apply for on-term housing",
      icon: Home,
      onClick: () => setHousingAppDrawerOpen(true),
    },
    {
      id: "interim-app",
      title: "Interim Application",
      description: "Interim housing for breaks",
      icon: Bed,
      onClick: () => setInterimDrawerOpen(true),
    },
    {
      id: "temp-housing",
      title: "Temporary Housing",
      description: "Short stay during moves",
      icon: Clock,
      onClick: () =>
        openPlaceholder(
          "Temporary Housing",
          "Request temporary housing during transition periods, such as between terms or during building moves. Temporary housing is typically available for 1-5 days. Submit requests at least 2 weeks in advance when possible."
        ),
    },
  ];

  const selfService: Action[] = [
    {
      id: "pre-arrival",
      title: "Pre-Arrival Tasks",
      description: "Finish remaining steps",
      icon: CheckSquare,
      onClick: () => setPreArrivalDrawerOpen(true),
    },
    {
      id: "self-service",
      title: "Housing Self-Service",
      description: "Storage, maintenance, forms",
      icon: Wrench,
      onClick: () =>
        openPlaceholder(
          "Housing Self-Service",
          "Access self-service tools including: submit maintenance requests, schedule storage pickup/delivery, request room changes, update emergency contacts, download housing forms, and view your housing history."
        ),
    },
    {
      id: "learning-communities",
      title: "Learning Communities",
      description: "Programs and placements",
      icon: Users,
      onClick: () =>
        openPlaceholder(
          "Learning Communities",
          "Explore and apply to residential learning communities including: Language Houses (French, German, Spanish, Russian, Chinese, Arabic), Sustainability Living, First-Year Clusters, Affinity Housing, and Special Interest Communities. Applications typically open in the spring for the following academic year."
        ),
    },
  ];

  return (
    <>
      <div className="bg-white border-r border-gray-200">
        <div className="px-6 py-4 border-b">
          <h2 className="text-xl font-bold">Housing actions</h2>
        </div>

        <div className="py-2">
          <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide px-6 py-2">
            Applications
          </h3>
          <div className="space-y-0">
            {applications.map((action) => (
              <ActionRow key={action.id} action={action} />
            ))}
          </div>
        </div>

        <Separator className="my-2" />

        <div className="py-2">
          <h3 className="text-xs font-semibold text-gray-600 uppercase tracking-wide px-6 py-2">
            Self-Service
          </h3>
          <div className="space-y-0">
            {selfService.map((action) => (
              <ActionRow key={action.id} action={action} />
            ))}
          </div>
        </div>
      </div>

      <HousingApplicationDrawer
        open={housingAppDrawerOpen}
        onOpenChange={setHousingAppDrawerOpen}
        defaultTerm={term}
      />

      <InterimDrawer
        open={interimDrawerOpen}
        onOpenChange={setInterimDrawerOpen}
        defaultTerm={term}
      />

      <PreArrivalDrawer
        open={preArrivalDrawerOpen}
        onOpenChange={setPreArrivalDrawerOpen}
        term={term}
      />

      <Dialog
        open={placeholderDialog.open}
        onOpenChange={(open) =>
          setPlaceholderDialog({ ...placeholderDialog, open })
        }
      >
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{placeholderDialog.title}</DialogTitle>
            <DialogDescription>{placeholderDialog.description}</DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    </>
  );
}

function ActionRow({ action }: { action: Action }) {
  const Icon = action.icon;

  return (
    <button
      onClick={action.onClick}
      className="
        flex w-full items-center gap-4 px-6 py-3
        text-left transition-all
        hover:bg-green-50 focus:bg-green-100
        focus:outline-none focus:ring-2 focus:ring-inset focus:ring-green-700
        border-l-4 border-transparent hover:border-green-700
        min-h-[44px] group cursor-pointer
      "
    >
      <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg bg-green-100 group-hover:bg-green-200 transition-colors">
        <Icon className="h-5 w-5 text-green-800" />
      </div>
      <div className="flex-1 min-w-0">
        <div className="font-semibold text-gray-900 group-hover:text-green-900">{action.title}</div>
        <div className="text-sm text-gray-600 group-hover:text-gray-700">{action.description}</div>
      </div>
    </button>
  );
}

