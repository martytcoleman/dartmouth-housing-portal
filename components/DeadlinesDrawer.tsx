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
import { Badge } from "@/components/ui/badge";
import { TermCode, TERMS } from "@/data/seed";
import { Clock, AlertCircle, ChevronRight } from "lucide-react";

type DeadlinesDrawerProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  term: TermCode;
  onTaskClick: (taskId: string) => void;
};

type Deadline = {
  id: string;
  title: string;
  date: string;
  status: "upcoming" | "urgent" | "completed";
  description: string;
  taskId?: string; // Links to pre-arrival task ID
};

export function DeadlinesDrawer({
  open,
  onOpenChange,
  term,
  onTaskClick,
}: DeadlinesDrawerProps) {
  const termInfo = TERMS[term];

  // All deadlines including completed ones
  const allDeadlines: Deadline[] = [
    {
      id: "contract",
      title: "Sign Housing Contract",
      date: "2025-08-15",
      status: "completed",
      description: "Housing agreement for Fall 2025",
      taskId: "contract",
    },
    {
      id: "contact-info",
      title: "Confirm Contact Information",
      date: "2025-08-20",
      status: "completed",
      description: "Emergency contact details",
      taskId: "contact",
    },
    {
      id: "timeslot",
      title: "Select Move-in Time Slot",
      date: "2025-09-01",
      status: "completed",
      description: "Choose your arrival window",
      taskId: "timeslot",
    },
    {
      id: "meal-plan",
      title: "Choose Meal Plan",
      date: "2025-09-10",
      status: "urgent",
      description: "Select your dining plan for the term",
      taskId: "mealplan",
    },
    {
      id: "meal-plan-change",
      title: "Meal Plan Change Deadline",
      date: "2025-09-27",
      status: "urgent",
      description: "Last day to change meal plan without penalty",
      taskId: "mealplan",
    },
    {
      id: "room-change",
      title: "Room Change Request Period Ends",
      date: "2025-10-15",
      status: "upcoming",
      description: "Final day to request room changes",
    },
    {
      id: "cancel",
      title: "Housing Cancellation Deadline",
      date: "2025-11-14",
      status: "upcoming",
      description: "Last day to cancel housing without penalty",
    },
    {
      id: "greek-housing",
      title: "Greek Housing Rider",
      date: "2025-08-25",
      status: "upcoming",
      description: "Complete Greek housing affiliation form",
      taskId: "greek",
    },
  ];

  const urgentDeadlines = allDeadlines.filter((d) => d.status === "urgent");
  const upcomingDeadlines = allDeadlines.filter((d) => d.status === "upcoming");
  const completedDeadlines = allDeadlines.filter((d) => d.status === "completed");

  const handleDeadlineClick = (deadline: Deadline) => {
    if (deadline.taskId) {
      onOpenChange(false);
      onTaskClick(deadline.taskId);
    }
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-lg overflow-y-auto px-6">
        <SheetHeader className="px-0">
          <SheetTitle>Housing Deadlines</SheetTitle>
          <SheetDescription>
            All important dates for {termInfo.label}
          </SheetDescription>
        </SheetHeader>

        <div className="mt-6 space-y-6">
          {/* Urgent Section */}
          {urgentDeadlines.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <AlertCircle className="h-4 w-4 text-red-600" />
                <h3 className="font-semibold text-red-900">Urgent</h3>
              </div>
              <div className="space-y-2">
                {urgentDeadlines.map((deadline) => (
                  <DeadlineRow
                    key={deadline.id}
                    deadline={deadline}
                    onClick={() => handleDeadlineClick(deadline)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Upcoming Section */}
          {upcomingDeadlines.length > 0 && (
            <div>
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-gray-600" />
                <h3 className="font-semibold text-gray-900">Upcoming</h3>
              </div>
              <div className="space-y-2">
                {upcomingDeadlines.map((deadline) => (
                  <DeadlineRow
                    key={deadline.id}
                    deadline={deadline}
                    onClick={() => handleDeadlineClick(deadline)}
                  />
                ))}
              </div>
            </div>
          )}

          {/* Completed Section */}
          {completedDeadlines.length > 0 && (
            <div>
              <h3 className="font-semibold text-gray-700 mb-3">Completed</h3>
              <div className="space-y-2">
                {completedDeadlines.map((deadline) => (
                  <DeadlineRow
                    key={deadline.id}
                    deadline={deadline}
                    onClick={() => handleDeadlineClick(deadline)}
                  />
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="mt-8 border-t pt-4 -mx-6 px-6">
          <Button
            onClick={() => onOpenChange(false)}
            variant="outline"
            className="w-full min-h-[44px]"
          >
            Close
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

function DeadlineRow({
  deadline,
  onClick,
}: {
  deadline: Deadline;
  onClick: () => void;
}) {
  const daysUntil = Math.ceil(
    (new Date(deadline.date).getTime() - new Date().getTime()) /
      (1000 * 60 * 60 * 24)
  );

  const isClickable = !!deadline.taskId;

  return (
    <button
      onClick={onClick}
      disabled={!isClickable}
      className={`
        w-full p-3 rounded-lg border-l-4 text-left transition-all
        ${
          deadline.status === "urgent"
            ? "bg-red-50 border-red-500"
            : deadline.status === "completed"
            ? "bg-green-50 border-green-500"
            : "bg-gray-50 border-gray-300"
        }
        ${
          isClickable
            ? "hover:shadow-md cursor-pointer hover:scale-[1.02]"
            : "cursor-default"
        }
      `}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 mb-1 flex-wrap">
            <span className="font-semibold text-sm">{deadline.title}</span>
            {deadline.status === "urgent" && (
              <Badge variant="destructive" className="text-xs px-1.5 py-0 h-5">
                Urgent
              </Badge>
            )}
            {deadline.status === "completed" && (
              <Badge
                variant="secondary"
                className="text-xs px-1.5 py-0 h-5 bg-green-100 text-green-800"
              >
                Completed
              </Badge>
            )}
          </div>
          <div className="text-xs text-gray-600">{deadline.description}</div>
        </div>

        <div className="flex items-center gap-2 flex-shrink-0">
          <div className="text-right">
            <div className="text-sm font-semibold">
              {formatDate(deadline.date)}
            </div>
            {deadline.status !== "completed" && (
              <div
                className={`text-xs ${
                  deadline.status === "urgent" ? "text-red-700" : "text-gray-600"
                }`}
              >
                {daysUntil > 0 ? `${daysUntil} days` : daysUntil === 0 ? "Today" : `${Math.abs(daysUntil)} days ago`}
              </div>
            )}
          </div>
          {isClickable && (
            <ChevronRight className="h-4 w-4 text-gray-400" />
          )}
        </div>
      </div>

      {deadline.status === "urgent" && (
        <div className="flex items-center gap-2 mt-2 text-xs text-red-700">
          <AlertCircle className="h-3 w-3" />
          Action required soon
        </div>
      )}
    </button>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}
