"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { TermCode, TERMS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { Utensils } from "lucide-react";

type DiningCardProps = {
  term: TermCode;
  onChangePlanClick: () => void;
};

export function DiningCard({ term, onChangePlanClick }: DiningCardProps) {
  const diningPlan = useStore((state) => state.diningByTerm[term]);
  const termInfo = TERMS[term];

  return (
    <>
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">Dining Plan Selections</h2>

        <div className="space-y-4">
          <div className="flex items-start gap-3">
            <Utensils className="h-5 w-5 text-gray-500 mt-0.5" />
            <div className="flex-1">
              <div className="text-sm font-semibold text-gray-700">Term</div>
              <div className="text-sm text-gray-900">{termInfo.label}</div>
            </div>
          </div>

          <div className="rounded-lg bg-green-50 p-4 border border-green-200">
            <div className="text-sm font-semibold text-green-900 mb-1">
              Current Dining Plan
            </div>
            <div className="text-lg font-bold text-green-900">{diningPlan}</div>
          </div>

          <Button
            onClick={onChangePlanClick}
            className="w-full min-h-[44px]"
            variant="outline"
          >
            Change plan
          </Button>
        </div>
      </Card>
    </>
  );
}

