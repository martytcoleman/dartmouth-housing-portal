"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { TermCode, DINING_PLANS, TERMS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { Utensils } from "lucide-react";

type DiningCardProps = {
  term: TermCode;
};

export function DiningCard({ term }: DiningCardProps) {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [showOtherPlans, setShowOtherPlans] = useState(false);
  const [selectedPlan, setSelectedPlan] = useState("");
  const diningPlan = useStore((state) => state.diningByTerm[term]);
  const setDiningPlan = useStore((state) => state.setDiningPlan);
  const setLiveMessage = useStore((state) => state.setLiveMessage);
  const addEvent = useStore((state) => state.addEvent);
  const termInfo = TERMS[term];

  const handleOpenDialog = () => {
    setSelectedPlan(diningPlan);
    setShowOtherPlans(false);
    setDialogOpen(true);
    addEvent("dining_open", { term });
  };

  const handleConfirm = () => {
    setDiningPlan(term, selectedPlan);
    setLiveMessage(
      `Meal plan updated to ${selectedPlan} for ${termInfo.label}`
    );
    addEvent("dining_confirm", { term, plan: selectedPlan });
    setDialogOpen(false);
  };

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
            onClick={handleOpenDialog}
            className="w-full min-h-[44px]"
            variant="outline"
          >
            Change plan
          </Button>
        </div>
      </Card>

      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle>Change Dining Plan</DialogTitle>
            <DialogDescription>
              Select your dining plan for {termInfo.label}
            </DialogDescription>
          </DialogHeader>

          <div className="py-4">
            <RadioGroup value={selectedPlan} onValueChange={setSelectedPlan}>
              <div className="space-y-3">
                {/* Show current plan first */}
                {DINING_PLANS.filter((p) => p.name === diningPlan).map(
                  (plan) => (
                    <div
                      key={plan.id}
                      className="flex items-start space-x-3 rounded-lg border p-4"
                    >
                      <RadioGroupItem value={plan.name} id={plan.id} />
                      <Label
                        htmlFor={plan.id}
                        className="flex-1 cursor-pointer"
                      >
                        <div className="font-semibold">{plan.name}</div>
                        <div className="text-sm text-gray-600">
                          {plan.description}
                        </div>
                      </Label>
                    </div>
                  )
                )}

                {/* Toggle for other plans */}
                {!showOtherPlans && (
                  <button
                    onClick={() => setShowOtherPlans(true)}
                    className="text-sm text-blue-600 hover:text-blue-800 underline"
                  >
                    See other plans
                  </button>
                )}

                {showOtherPlans &&
                  DINING_PLANS.filter((p) => p.name !== diningPlan).map(
                    (plan) => (
                      <div
                        key={plan.id}
                        className="flex items-start space-x-3 rounded-lg border p-4"
                      >
                        <RadioGroupItem value={plan.name} id={plan.id} />
                        <Label
                          htmlFor={plan.id}
                          className="flex-1 cursor-pointer"
                        >
                          <div className="font-semibold">{plan.name}</div>
                          <div className="text-sm text-gray-600">
                            {plan.description}
                          </div>
                        </Label>
                      </div>
                    )
                  )}
              </div>
            </RadioGroup>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleConfirm}>Confirm</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

