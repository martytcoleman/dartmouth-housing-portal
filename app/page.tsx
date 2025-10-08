"use client";

import { Suspense } from "react";
import * as React from "react";
import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { TermCode, USER, PRE_ARRIVAL_STEPS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { TermSwitcher } from "@/components/TermSwitcher";
import { PreArrivalProgress } from "@/components/PreArrivalProgress";
import { HousingActions } from "@/components/HousingActions";
import { HousingCard } from "@/components/HousingCard";
import { DiningCard } from "@/components/DiningCard";
import { DeadlinesCard } from "@/components/DeadlinesCard";
import { PreArrivalTaskManager } from "@/components/PreArrivalTaskManager";
import { EventLog } from "@/components/EventLog";
import { LiveRegion } from "@/components/A11yHelpers";
import { ContactInfoDialog } from "@/components/ContactInfoDialog";
import { Button } from "@/components/ui/button";

function HomePage() {
  const searchParams = useSearchParams();
  const term = (searchParams.get("term") || "2025-09") as TermCode;
  const [contactDialogOpen, setContactDialogOpen] = React.useState(false);
  
  const preArrivalByTerm = useStore((state) => state.preArrivalByTerm);
  const setPreArrivalStep = useStore((state) => state.setPreArrivalStep);
  const setLiveMessage = useStore((state) => state.setLiveMessage);
  const addEvent = useStore((state) => state.addEvent);

  const currentStep = preArrivalByTerm[term];

  const handleStepClick = (stepIndex: number) => {
    if (stepIndex < currentStep) {
      setPreArrivalStep(term, stepIndex);
      setLiveMessage(
        `Pre-arrival progress set to: ${PRE_ARRIVAL_STEPS[stepIndex]}`
      );
      addEvent("prearrival_back", { term, step: stepIndex });
    }
  };


  return (
    <PreArrivalTaskManager term={term}>
      {(openPreArrivalTask) => (
        <div className="flex flex-col min-h-screen bg-gray-50">
          {/* Header */}
          <header className="bg-gradient-to-r from-green-800 to-green-700 text-white shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Image
                src="/dartmouth-logo.png"
                alt="Dartmouth"
                width={40}
                height={40}
                className="h-10 w-10 rounded-full bg-white p-1"
              />
              <h1 className="text-2xl font-bold">Dartmouth Housing</h1>
            </div>
            <TermSwitcher />
          </div>
        </div>
      </header>

      {/* Pre-Arrival Progress Bar */}
      <PreArrivalProgress
        currentStep={currentStep}
        onStepClick={handleStepClick}
      />

      {/* Main Content */}
      <main className="flex-1">
        {/* Greeting */}
        <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-900">
            Hello {USER.name.split("(")[0].trim()}!
          </h2>
          
          {/* Continue Button for Pre-Arrival (if not done) */}
          {currentStep < PRE_ARRIVAL_STEPS.length - 1 && (
            <div className="mt-4">
              <Button
                onClick={() => {
                  // Determine which task to open based on current step
                  const taskMap = ["contact", "timeslot", "contract"];
                  openPreArrivalTask(taskMap[currentStep] || null);
                }}
                size="lg"
                className="min-h-[44px]"
              >
                Continue Pre-Arrival Tasks →
              </Button>
            </div>
          )}
        </div>

        {/* 3-Column Grid - Left column edge-anchored to viewport edge */}
        <div className="flex flex-col lg:flex-row">
          {/* Left Column: Housing Actions (Edge-anchored for Fitts' Law - infinite width target) */}
          <div className="lg:w-[380px] lg:min-h-[600px] flex-shrink-0 shadow-sm">
            <HousingActions term={term} />
            <LiveRegion id="status" />
          </div>

          {/* Center & Right Columns */}
          <div className="flex-1 max-w-6xl mx-auto w-full">
            <div className="grid gap-6 lg:grid-cols-2 px-4 py-6 sm:px-6 lg:px-8">
              {/* Left Column: Housing Card */}
              <div className="space-y-6">
                <HousingCard term={term} />
              </div>

              {/* Right Column: Deadlines & Dining */}
              <div className="space-y-6">
                <DeadlinesCard term={term} onTaskClick={openPreArrivalTask} />
                <DiningCard term={term} onChangePlanClick={() => openPreArrivalTask("mealplan")} />
              </div>
            </div>
          </div>
        </div>

      </main>
      
      {/* Footer */}
      <footer className="border-t bg-white mt-auto">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-center text-sm text-gray-600">
            <div className="mb-2">
              <button
                onClick={() => setContactDialogOpen(true)}
                className="font-semibold text-green-700 hover:text-green-800 hover:underline"
              >
                My On Campus Contact Information
              </button>
            </div>
            <div>{USER.house}</div>
            <div>
              <a
                href={`mailto:${USER.email}`}
                className="text-green-700 hover:underline"
              >
                {USER.email}
              </a>
            </div>
            <div>
              <a href={`tel:${USER.phone}`} className="text-green-700 hover:underline">
                {USER.phone}
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Contact Info Dialog */}
      <ContactInfoDialog open={contactDialogOpen} onOpenChange={setContactDialogOpen} />

      {/* Event Log */}
      <EventLog />
    </div>
      )}
    </PreArrivalTaskManager>
  );
}

export default function Page() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-gray-50 flex items-center justify-center">Loading...</div>}>
      <HomePage />
    </Suspense>
  );
}
