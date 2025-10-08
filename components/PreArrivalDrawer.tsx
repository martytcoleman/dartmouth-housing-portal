"use client";

import { useState } from "react";
import * as React from "react";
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
import { TermCode, TERMS } from "@/data/seed";
import { useStore } from "@/lib/store";
import { Check, Circle, FileText, Home, UtensilsCrossed, Users, Calendar, ArrowLeft } from "lucide-react";

type PreArrivalDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  term: TermCode;
  initialTaskId?: string | null;
};

type PreArrivalTask = {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  completed: boolean;
};

export function PreArrivalDrawer({
  open,
  onOpenChange,
  term,
  initialTaskId,
}: PreArrivalDrawerProps) {
  const preArrivalByTerm = useStore((state) => state.preArrivalByTerm);
  const setPreArrivalStep = useStore((state) => state.setPreArrivalStep);
  const greekHousingCompleted = useStore((state) => state.greekHousingCompleted);
  const setGreekHousingCompleted = useStore((state) => state.setGreekHousingCompleted);
  const mealPlanCompleted = useStore((state) => state.mealPlanCompleted);
  const setMealPlanCompleted = useStore((state) => state.setMealPlanCompleted);
  const setLiveMessage = useStore((state) => state.setLiveMessage);
  const addEvent = useStore((state) => state.addEvent);

  const [activeTask, setActiveTask] = useState<string | null>(null);

  // Auto-open task if initialTaskId is provided
  React.useEffect(() => {
    if (initialTaskId && open) {
      setActiveTask(initialTaskId);
    }
  }, [initialTaskId, open]);

  const currentStep = preArrivalByTerm[term];

  // Define tasks - these correspond to the progress bar steps
  const tasks: PreArrivalTask[] = [
    {
      id: "contact",
      title: "Confirm Contact Information",
      description: "Review and update your emergency contact details",
      icon: FileText,
      completed: currentStep >= 1,
    },
    {
      id: "timeslot",
      title: "Select Move-in Time Slot",
      description: "Choose your preferred arrival time window",
      icon: Calendar,
      completed: currentStep >= 2,
    },
    {
      id: "contract",
      title: "Sign Housing Contract",
      description: "Review and electronically sign your housing agreement",
      icon: Home,
      completed: currentStep >= 3,
    },
    {
      id: "greek",
      title: "Greek Housing Rider",
      description: "Complete if you're affiliated with Greek housing",
      icon: Users,
      completed: greekHousingCompleted[term],
    },
    {
      id: "mealplan",
      title: "Choose Meal Plan",
      description: "Select your dining plan for the term",
      icon: UtensilsCrossed,
      completed: mealPlanCompleted[term],
    },
  ];

  const completedCount = tasks.filter((t) => t.completed).length;
  const totalCount = tasks.length;

  const handleTaskClick = (taskId: string, completed: boolean) => {
    if (!completed) {
      setActiveTask(taskId);
    }
  };

  const handleBackToList = () => {
    setActiveTask(null);
  };

  const currentTask = tasks.find((t) => t.id === activeTask);

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto px-6">
        {activeTask && currentTask ? (
          /* Task Detail View */
          <TaskDetailView
            task={currentTask}
            term={term}
            onBack={handleBackToList}
            onComplete={() => {
              if (activeTask === "contact" && currentStep < 1) {
                setPreArrivalStep(term, 1);
              } else if (activeTask === "timeslot" && currentStep < 2) {
                setPreArrivalStep(term, 2);
              } else if (activeTask === "contract" && currentStep < 3) {
                setPreArrivalStep(term, 3);
              } else if (activeTask === "greek") {
                setGreekHousingCompleted(term, true);
              } else if (activeTask === "mealplan") {
                setMealPlanCompleted(term, true);
              }
              setLiveMessage(`${currentTask.title} completed`);
              addEvent("prearrival_task_complete", { term, task: activeTask });
              handleBackToList();
            }}
          />
        ) : (
          /* Task List View */
          <>
            <SheetHeader className="px-0">
              <SheetTitle>Pre-Arrival Tasks</SheetTitle>
              <SheetDescription>
                Complete these tasks before arriving for {TERMS[term].label}
              </SheetDescription>
            </SheetHeader>

            {/* Progress summary */}
            <div className="mt-6 mb-6 rounded-lg bg-green-50 p-4 border border-green-200">
              <div className="text-sm text-green-900">
                <strong>Progress:</strong> {completedCount} of {totalCount} tasks completed
              </div>
              <div className="mt-2 h-2 bg-green-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-green-700 transition-all"
                  style={{ width: `${(completedCount / totalCount) * 100}%` }}
                />
              </div>
            </div>

            {/* Task list */}
            <div className="space-y-3">
              {tasks.map((task) => (
                <TaskRow
                  key={task.id}
                  task={task}
                  onClick={() => handleTaskClick(task.id, task.completed)}
                />
              ))}
            </div>

            {/* Footer */}
            <div className="mt-8 border-t pt-4 -mx-6 px-6">
              <Button
                onClick={() => onOpenChange(false)}
                className="w-full min-h-[44px]"
              >
                Close
              </Button>
            </div>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function TaskRow({ task, onClick }: { task: PreArrivalTask; onClick: () => void }) {
  const Icon = task.icon;

  return (
    <button
      onClick={onClick}
      disabled={task.completed}
      className={`
        flex w-full items-start gap-4 p-4 rounded-lg border-2 text-left
        transition-all min-h-[72px]
        ${
          task.completed
            ? "bg-green-50 border-green-200 cursor-default"
            : "bg-white border-gray-200 hover:border-green-300 hover:bg-green-50 focus:outline-none focus:ring-2 focus:ring-green-700 cursor-pointer"
        }
      `}
    >
      {/* Icon */}
      <div
        className={`flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-lg transition-colors ${
          task.completed ? "bg-green-200" : "bg-gray-100"
        }`}
      >
        <Icon
          className={`h-5 w-5 ${
            task.completed ? "text-green-800" : "text-gray-600"
          }`}
        />
      </div>

      {/* Content */}
      <div className="flex-1 min-w-0">
        <div
          className={`font-semibold ${
            task.completed ? "text-green-900" : "text-gray-900"
          }`}
        >
          {task.title}
        </div>
        <div className="text-sm text-gray-600 mt-1">{task.description}</div>
      </div>

      {/* Status indicator */}
      <div className="flex-shrink-0 mt-2">
        {task.completed ? (
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-700">
            <Check className="h-4 w-4 text-white" />
          </div>
        ) : (
          <Circle className="h-6 w-6 text-gray-400" />
        )}
      </div>
    </button>
  );
}

type TaskDetailViewProps = {
  task: PreArrivalTask;
  term: TermCode;
  onBack: () => void;
  onComplete: () => void;
};

function TaskDetailView({ task, term, onBack, onComplete }: TaskDetailViewProps) {
  const Icon = task.icon;

  return (
    <>
      <div className="px-0">
        <Button
          variant="ghost"
          onClick={onBack}
          className="mb-4 -ml-2 min-h-[44px]"
        >
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to tasks
        </Button>
        <div className="flex items-center gap-3 mb-2">
          <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-green-100">
            <Icon className="h-6 w-6 text-green-800" />
          </div>
          <div>
            <h2 className="text-xl font-bold">{task.title}</h2>
            <p className="text-sm text-gray-600">{TERMS[term].label}</p>
          </div>
        </div>
      </div>

      <div className="mt-6">
        {task.id === "contact" && <ContactInfoForm onComplete={onComplete} />}
        {task.id === "timeslot" && <TimeSlotForm onComplete={onComplete} term={term} />}
        {task.id === "contract" && <ContractForm onComplete={onComplete} term={term} />}
        {task.id === "greek" && <GreekHousingForm onComplete={onComplete} />}
        {task.id === "mealplan" && <MealPlanForm onComplete={onComplete} />}
      </div>
    </>
  );
}

function ContactInfoForm({ onComplete }: { onComplete: () => void }) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Emergency Contact Information</h3>
        <div className="space-y-4">
          <div>
            <Label htmlFor="contact-name">Contact Name</Label>
            <Input id="contact-name" defaultValue="Sarah Coleman" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="contact-relationship">Relationship</Label>
            <Input id="contact-relationship" defaultValue="Mother" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="contact-phone">Phone Number</Label>
            <Input id="contact-phone" type="tel" defaultValue="(555) 123-4567" className="mt-2" />
          </div>
          <div>
            <Label htmlFor="contact-email">Email</Label>
            <Input id="contact-email" type="email" defaultValue="sarah.coleman@email.com" className="mt-2" />
          </div>
        </div>
      </div>

      <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
        <p className="text-sm text-blue-900">
          This information will be used to contact someone on your behalf in case of an emergency.
        </p>
      </div>

      <div className="border-t pt-4 -mx-6 px-6">
        <Button onClick={onComplete} className="w-full min-h-[44px]">
          Confirm Contact Information
        </Button>
      </div>
    </div>
  );
}

function TimeSlotForm({ onComplete, term }: { onComplete: () => void; term: TermCode }) {
  const [selectedSlot, setSelectedSlot] = useState("");

  const timeSlots = [
    { id: "9am", label: "9:00 AM - 11:00 AM", available: true },
    { id: "11am", label: "11:00 AM - 1:00 PM", available: true },
    { id: "1pm", label: "1:00 PM - 3:00 PM", available: false },
    { id: "3pm", label: "3:00 PM - 5:00 PM", available: true },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Select Your Move-in Time</h3>
        <p className="text-sm text-gray-600 mb-4">
          Choose when you'd like to arrive on {new Date(TERMS[term].start).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
        </p>

        <div className="space-y-3">
          {timeSlots.map((slot) => (
            <button
              key={slot.id}
              onClick={() => slot.available && setSelectedSlot(slot.id)}
              disabled={!slot.available}
              className={`
                w-full p-4 rounded-lg border-2 text-left transition-all
                ${
                  selectedSlot === slot.id
                    ? "border-green-700 bg-green-50 cursor-pointer"
                    : slot.available
                    ? "border-gray-200 hover:border-green-300 hover:bg-green-50 cursor-pointer"
                    : "border-gray-200 bg-gray-50 opacity-50 cursor-not-allowed"
                }
              `}
            >
              <div className="flex items-center justify-between">
                <div>
                  <div className="font-semibold">{slot.label}</div>
                  {!slot.available && (
                    <div className="text-sm text-gray-500 mt-1">Fully booked</div>
                  )}
                </div>
                {selectedSlot === slot.id && (
                  <Check className="h-5 w-5 text-green-700" />
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      <div className="border-t pt-4 -mx-6 px-6">
        <Button
          onClick={onComplete}
          disabled={!selectedSlot}
          className="w-full min-h-[44px]"
        >
          Confirm Time Slot
        </Button>
      </div>
    </div>
  );
}

function ContractForm({ onComplete, term }: { onComplete: () => void; term: TermCode }) {
  const [agreed, setAgreed] = useState(false);

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Housing Contract for {TERMS[term].label}</h3>

        <div className="border rounded-lg p-4 max-h-64 overflow-y-auto bg-gray-50 text-sm space-y-2">
          <p className="font-semibold">DARTMOUTH COLLEGE HOUSING AGREEMENT</p>
          <p>This agreement is between Dartmouth College and the student named above.</p>

          <p className="font-semibold mt-4">TERMS AND CONDITIONS:</p>
          <ol className="list-decimal list-inside space-y-1 ml-2">
            <li>The student agrees to occupy the assigned room and abide by all College housing policies.</li>
            <li>Room assignments are for the full academic term unless otherwise specified.</li>
            <li>The College reserves the right to reassign rooms when necessary.</li>
            <li>Students are responsible for any damage to their assigned room beyond normal wear and tear.</li>
            <li>Quiet hours are enforced Sunday-Thursday 11 PM - 8 AM and Friday-Saturday 1 AM - 8 AM.</li>
            <li>Guests must be registered and may not stay more than 3 consecutive nights.</li>
            <li>Room changes may be requested after the first two weeks of the term.</li>
            <li>Cancellation after the deadline will result in forfeiture of the housing deposit.</li>
          </ol>

          <p className="mt-4 text-xs text-gray-600">
            For complete terms and conditions, visit housing.dartmouth.edu/policies
          </p>
        </div>
      </div>

      <div className="flex items-start gap-3">
        <Checkbox
          id="agree"
          checked={agreed}
          onCheckedChange={(checked) => setAgreed(checked === true)}
        />
        <label
          htmlFor="agree"
          className="text-sm leading-relaxed cursor-pointer"
        >
          I have read and agree to the terms and conditions of the Dartmouth College Housing Agreement
        </label>
      </div>

      <div className="border-t pt-4 -mx-6 px-6">
        <Button
          onClick={onComplete}
          disabled={!agreed}
          className="w-full min-h-[44px]"
        >
          Sign Contract Electronically
        </Button>
      </div>
    </div>
  );
}

function GreekHousingForm({ onComplete }: { onComplete: () => void }) {
  const [affiliation, setAffiliation] = useState("");

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-4">Greek Housing Affiliation</h3>
        <p className="text-sm text-gray-600 mb-4">
          If you are a member of a Greek organization with on-campus housing, please complete this form.
        </p>

        <div className="space-y-4">
          <div>
            <Label htmlFor="greek-org">Greek Organization</Label>
            <Select value={affiliation} onValueChange={setAffiliation}>
              <SelectTrigger id="greek-org" className="mt-2">
                <SelectValue placeholder="Select your organization" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="alpha-delta">Alpha Delta</SelectItem>
                <SelectItem value="beta-alpha">Beta Alpha Omega</SelectItem>
                <SelectItem value="gamma-delta">Gamma Delta Chi</SelectItem>
                <SelectItem value="phi-tau">Phi Tau</SelectItem>
                <SelectItem value="other">Other</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="rounded-lg bg-amber-50 p-4 border border-amber-200">
            <p className="text-sm text-amber-900">
              <strong>Note:</strong> Greek housing is subject to availability and organization policies. You will receive confirmation from your organization separately.
            </p>
          </div>
        </div>
      </div>

      <div className="border-t pt-4 -mx-6 px-6">
        <Button
          onClick={onComplete}
          disabled={!affiliation}
          className="w-full min-h-[44px]"
        >
          Submit Greek Housing Form
        </Button>
      </div>
    </div>
  );
}

function MealPlanForm({ onComplete }: { onComplete: () => void }) {
  const [selectedPlan, setSelectedPlan] = useState("");

  const mealPlans = [
    {
      id: "unlimited",
      name: "Ivy Unlimited",
      price: "$2,450",
      description: "Unlimited meals plus $100 Dining Dollars",
      recommended: true,
    },
    {
      id: "115",
      name: "115 Block Plan",
      price: "$2,200",
      description: "115 meals per term plus $150 Dining Dollars",
      recommended: false,
    },
    {
      id: "80",
      name: "80 Block Plan",
      price: "$1,850",
      description: "80 meals per term plus $200 Dining Dollars",
      recommended: false,
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h3 className="font-semibold mb-2">Choose Your Meal Plan</h3>
        <p className="text-sm text-gray-600 mb-4">
          Select the dining plan that best fits your lifestyle
        </p>

        <div className="space-y-3">
          {mealPlans.map((plan) => (
            <button
              key={plan.id}
              onClick={() => setSelectedPlan(plan.id)}
              className={`
                w-full p-4 rounded-lg border-2 text-left transition-all cursor-pointer
                ${
                  selectedPlan === plan.id
                    ? "border-green-700 bg-green-50"
                    : "border-gray-200 hover:border-green-300 hover:bg-green-50"
                }
              `}
            >
              <div className="flex items-start justify-between mb-2">
                <div>
                  <div className="font-semibold flex items-center gap-2">
                    {plan.name}
                    {plan.recommended && (
                      <span className="text-xs bg-green-700 text-white px-2 py-0.5 rounded">
                        Recommended
                      </span>
                    )}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">{plan.description}</div>
                </div>
                <div className="font-semibold text-green-700">{plan.price}</div>
              </div>
              {selectedPlan === plan.id && (
                <div className="flex items-center gap-2 text-sm text-green-700 mt-2">
                  <Check className="h-4 w-4" />
                  Selected
                </div>
              )}
            </button>
          ))}
        </div>
      </div>

      <div className="rounded-lg bg-blue-50 p-4 border border-blue-200">
        <p className="text-sm text-blue-900">
          Meal plans can be changed during the first two weeks of the term without penalty.
        </p>
      </div>

      <div className="border-t pt-4 -mx-6 px-6">
        <Button
          onClick={onComplete}
          disabled={!selectedPlan}
          className="w-full min-h-[44px]"
        >
          Confirm Meal Plan
        </Button>
      </div>
    </div>
  );
}
