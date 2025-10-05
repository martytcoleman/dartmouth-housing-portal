"use client";

import { PRE_ARRIVAL_STEPS } from "@/data/seed";
import { Progress } from "@/components/ui/progress";
import { Check } from "lucide-react";

type PreArrivalProgressProps = {
  currentStep: number;
  onStepClick: (stepIndex: number) => void;
};

export function PreArrivalProgress({
  currentStep,
  onStepClick,
}: PreArrivalProgressProps) {
  const progressPercent = (currentStep / (PRE_ARRIVAL_STEPS.length - 1)) * 100;

  return (
    <div className="border-b bg-white px-4 py-4">
      <div className="mx-auto max-w-7xl">
        <h2 className="mb-3 text-sm font-semibold text-gray-700">
          Pre-Arrival Tasks
        </h2>
        <div className="relative">
          <Progress value={progressPercent} className="h-2 mb-4" />
          <div className="flex justify-between">
            {PRE_ARRIVAL_STEPS.map((step, index) => {
              const isCompleted = index < currentStep;
              const isCurrent = index === currentStep;
              const isClickable = index < currentStep;

              return (
                <div key={step} className="flex flex-col items-center flex-1">
                  <button
                    onClick={() => isClickable && onStepClick(index)}
                    disabled={!isClickable}
                    aria-current={isCurrent ? "step" : undefined}
                    className={`
                      flex h-11 w-11 items-center justify-center rounded-full
                      border-2 transition-all
                      ${
                        isCompleted
                          ? "bg-green-700 border-green-700 text-white cursor-pointer hover:bg-green-800"
                          : isCurrent
                          ? "bg-green-700 border-green-700 text-white"
                          : "bg-gray-100 border-gray-300 text-gray-400"
                      }
                      ${isClickable ? "focus:ring-2 focus:ring-green-600 focus:ring-offset-2" : ""}
                    `}
                    aria-label={`${step}${isCurrent ? " (current)" : ""}${isCompleted ? " (completed)" : ""}`}
                  >
                    {isCompleted ? (
                      <Check className="h-5 w-5" />
                    ) : (
                      <span className="text-sm font-semibold">{index + 1}</span>
                    )}
                  </button>
                  <span
                    className={`mt-2 text-xs text-center max-w-[100px] ${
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
      </div>
    </div>
  );
}

