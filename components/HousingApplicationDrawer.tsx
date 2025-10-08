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
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { TermCode, TERMS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { Check } from "lucide-react";

type HousingApplicationDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultTerm: TermCode;
};

const STEPS = ["Select term", "Room preferences", "Roommate", "Review"] as const;

export function HousingApplicationDrawer({
  open,
  onOpenChange,
  defaultTerm,
}: HousingApplicationDrawerProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [term, setTerm] = useState<TermCode>(defaultTerm);
  const [roomType, setRoomType] = useState("");
  const [buildingPreference, setBuildingPreference] = useState("");
  const [roommateRequest, setRoommateRequest] = useState("");
  const [specialNeeds, setSpecialNeeds] = useState(false);
  const addEvent = useStore((state) => state.addEvent);
  const setLiveMessage = useStore((state) => state.setLiveMessage);

  const handleOpenChange = (newOpen: boolean) => {
    if (!newOpen) {
      // Reset when closing
      setCurrentStep(0);
      setTerm(defaultTerm);
      setRoomType("");
      setBuildingPreference("");
      setRoommateRequest("");
      setSpecialNeeds(false);
    }
    onOpenChange(newOpen);
    if (newOpen) {
      addEvent("housing_app_open", { term: defaultTerm });
    }
  };

  const handleNext = () => {
    if (currentStep < STEPS.length - 1) {
      setCurrentStep(currentStep + 1);
      addEvent("housing_app_next", { step: currentStep + 1 });
    }
  };

  const handleBack = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
      addEvent("housing_app_back", { step: currentStep - 1 });
    }
  };

  const handleSubmit = () => {
    const termLabel = TERMS[term].label;
    setLiveMessage(
      `Housing application submitted for ${termLabel}: ${roomType} in ${buildingPreference}`
    );
    addEvent("housing_app_submit", { term, roomType, buildingPreference });
    onOpenChange(false);
  };

  const isLastStep = currentStep === STEPS.length - 1;
  const canProceed = () => {
    if (currentStep === 1) return !!roomType;
    return true;
  };

  return (
    <Sheet open={open} onOpenChange={handleOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle>Housing Application</SheetTitle>
          <SheetDescription>
            Apply for on-campus housing for upcoming terms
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
                <Label htmlFor="term">Select term</Label>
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
                  <strong>Application for:</strong> {TERMS[term].label}
                </div>
                <div className="text-xs text-green-800 mt-1">
                  Application deadline: 6 weeks before term start
                </div>
              </div>
            </div>
          )}

          {currentStep === 1 && (
            <div className="space-y-4">
              <div>
                <Label>Room type preference</Label>
                <RadioGroup value={roomType} onValueChange={setRoomType} className="mt-3 space-y-3">
                  <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="single" id="single" />
                    <label htmlFor="single" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Single Room</div>
                      <div className="text-sm text-gray-600">Private room</div>
                    </label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="double" id="double" />
                    <label htmlFor="double" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Double Room</div>
                      <div className="text-sm text-gray-600">Shared with one roommate</div>
                    </label>
                  </div>
                  <div className="flex items-center space-x-3 p-3 border rounded-lg hover:bg-gray-50 cursor-pointer">
                    <RadioGroupItem value="triple" id="triple" />
                    <label htmlFor="triple" className="flex-1 cursor-pointer">
                      <div className="font-semibold">Triple Room</div>
                      <div className="text-sm text-gray-600">Shared with two roommates</div>
                    </label>
                  </div>
                </RadioGroup>
              </div>

              <div>
                <Label htmlFor="building">Building preference (optional)</Label>
                <Select value={buildingPreference} onValueChange={setBuildingPreference}>
                  <SelectTrigger id="building" className="mt-2">
                    <SelectValue placeholder="No preference" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="none">No preference</SelectItem>
                    <SelectItem value="webster">Webster Avenue</SelectItem>
                    <SelectItem value="mclaughlin">McLaughlin Cluster</SelectItem>
                    <SelectItem value="allen">Allen House</SelectItem>
                    <SelectItem value="fahey">Fahey House</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-start gap-3">
                <Checkbox
                  id="special-needs"
                  checked={specialNeeds}
                  onCheckedChange={(checked) => setSpecialNeeds(checked === true)}
                />
                <label htmlFor="special-needs" className="text-sm leading-relaxed cursor-pointer">
                  I have accessibility or medical accommodation needs
                </label>
              </div>
            </div>
          )}

          {currentStep === 2 && (
            <div className="space-y-4">
              <div>
                <Label htmlFor="roommate">Roommate request (optional)</Label>
                <Input
                  id="roommate"
                  placeholder="Enter student name or ID"
                  value={roommateRequest}
                  onChange={(e) => setRoommateRequest(e.target.value)}
                  className="mt-2"
                />
                <p className="text-xs text-gray-600 mt-2">
                  Both you and your requested roommate must list each other for the request to be processed
                </p>
              </div>

              <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
                <div className="text-sm text-blue-900">
                  <strong>Note:</strong> Roommate requests are not guaranteed and are processed based on availability and compatibility.
                </div>
              </div>
            </div>
          )}

          {currentStep === 3 && (
            <div className="space-y-4">
              <div className="rounded-lg border p-4 space-y-3">
                <div>
                  <div className="text-sm font-semibold text-gray-700">Term</div>
                  <div className="text-sm text-gray-900">{TERMS[term].label}</div>
                </div>
                <div>
                  <div className="text-sm font-semibold text-gray-700">Room type</div>
                  <div className="text-sm text-gray-900 capitalize">{roomType} Room</div>
                </div>
                {buildingPreference && buildingPreference !== "none" && (
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Building preference</div>
                    <div className="text-sm text-gray-900">{buildingPreference}</div>
                  </div>
                )}
                {roommateRequest && (
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Roommate request</div>
                    <div className="text-sm text-gray-900">{roommateRequest}</div>
                  </div>
                )}
                {specialNeeds && (
                  <div>
                    <div className="text-sm font-semibold text-gray-700">Special accommodations</div>
                    <div className="text-sm text-gray-900">Requested</div>
                  </div>
                )}
              </div>
              <div className="text-sm text-gray-600 italic">
                Review your application before submitting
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
            <Button
              onClick={handleNext}
              disabled={!canProceed()}
              className="min-h-[44px]"
            >
              Continue
            </Button>
          ) : (
            <Button onClick={handleSubmit} className="min-h-[44px]">
              Submit Application
            </Button>
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
