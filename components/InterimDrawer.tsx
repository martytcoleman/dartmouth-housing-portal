"use client";

import { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TermCode, TERMS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { Check } from "lucide-react";

type InterimDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTerm: TermCode;
};

const STEPS = ["Select break period", "Choose dates", "Review", "Submit"] as const;

export function InterimDrawer({
  open,
  onOpenChange,
  defaultTerm,
}: InterimDrawerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [term, setTerm] = useState<TermCode>(defaultTerm);
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [dateError, setDateError] = useState("");
  const addEvent = useStore((state) => state.addEvent);
  const setLiveMessage = useStore((state) => state.setLiveMessage);

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset when closing
      setCurrentStep(0);
      setTerm(defaultTerm);
      setStartDate("");
      setEndDate("");
      setDateError("");
    }
    onOpenChange(newOpen);
    if (newOpen) {
      addEvent("interim_open", { term: defaultTerm });
    }
  };

  const validateDates = (): boolean => {
    if (!startDate || !endDate) {
      setDateError("Both dates are required");
      return false;
    }
    if (new Date(endDate) <= new Date(startDate)) {
      setDateError("End date must be after start date");
      return false;
    }
    setDateError("");
    return true;
  };

  const handleNext = () => {
    if (currentStep === 1) {
      if (!validateDates()) return;
    }

    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      addEvent("interim_next", { step: currentStep + 1 });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      addEvent("interim_back", { step: currentStep - 1 });
    }
  };

  const handleSubmit = () => {
    const termLabel = TERMS[term].label;
    setLiveMessage(
      `Interim request submitted for ${termLabel}: ${startDate} → ${endDate}`
    );
    addEvent("interim_submit", { term, startDate, endDate });
    onOpenChange(false);
  };

  const isLastStep = currentStep === STEPS.length - 1;

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle>Interim Application</SheetTitle>
          <SheetDescription>
            Apply for interim housing during break periods
          </SheetDescription>
        </SheetHeader>

        {/* Stepper */}
        <div className="mt-6 mb-8 px-2">
          <div className="flex justify-between">
            {STEPS.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;

              return (
                <div key={step} className="flex flex-col items-center flex-1">
                  <div
                    className={`
                      flex h-10 w-10 items-center justify-center rounded-full
                      border-2 transition-all text-sm font-semibold
                      ${
                        isCompleted
                          ? "bg-green-700 border-green-700 text-white"
                          : isCurrent
                          ? "bg-green-700 border-green-700 text-white"
                          : "bg-gray-100 border-gray-300 text-gray-400"
                      }
                    `}
                  >
                    {isCompleted ? <Check className="h-5 w-5" /> : index + 1}
                  </div>
                  <span
                    className={`mt-2 text-xs text-center ${
                      isCurrent ? "font-semibold text-green-800" : "text-gray-600"
                    }`}
                  >
                    {step}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Step content */}
        <div className="space-y-6">
          {currentStep === 0 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="term">Which break period?</Label>
                <Select
                  value={term}
                  onValueChange={(value) => setTerm(value as TermCode)}
                >
                  <SelectTrigger id="term" className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(TERMS).map(([code, termInfo]) => (
                      <SelectItem key={code} value={code}>
                        {termInfo.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>Break period:</strong> After {TERMS[term].label} term
                </div>
                <div className="text-xs text-green-800 mt-1">
                  Housing available during winter, spring, or summer breaks
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="start-date">Start date</Label>
                <Input
                  id="start-date"
                  type="date"
                  value={startDate}
                  onChange={(e) => {
                    setStartDate(e.target.value);
                    setDateError("");
                  }}
                  className="mt-2"
                />
              </div>
              <div>
                <Label htmlFor="end-date">End date</Label>
                <Input
                  id="end-date"
                  type="date"
                  value={endDate}
                  onChange={(e) => {
                    setEndDate(e.target.value);
                    setDateError("");
                  }}
                  className="mt-2"
                />
              </div>
              {dateError && (
                <div className="text-sm text-red-600 font-semibold">
                  {dateError}
                </div>
              )}
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div className="rounded-lg border p-4 space-y-3">
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Term
                  </div>
                  <div className="text-sm text-gray-900">
                    {TERMS[term].label}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Start date
                  </div>
                  <div className="text-sm text-gray-900">
                    {formatDate(startDate)}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    End date
                  </div>
                  <div className="text-sm text-gray-900">
                    {formatDate(endDate)}
                  </div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Expected charge
                  </div>
                  <div className="text-sm text-gray-900">$350 (estimated)</div>
                </div>
              </div>
              <div className="text-sm text-gray-600 italic">
                Review your information before submitting
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                <div className="text-sm text-green-900">
                  <strong>Ready to submit!</strong> Click Submit below to
                  complete your interim housing application.
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Sticky footer with buttons */}
        <div className="mt-8 flex justify-between border-t pt-4 -mx-6 px-6">
          <Button
            variant="outline"
            onClick={handleBack}
            disabled={currentStep === 0}
            className="min-h-[44px]"
          >
            Back
          </Button>
          {!isLastStep ? (
            <Button onClick={handleNext} className="min-h-[44px]">
              Continue
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="min-h-[44px]">
              Submit
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}

function formatDate(dateStr: string): string {
  if (!dateStr) return "";
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

