"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TermCode, TERMS } from "@/data/seed";
import { Clock, AlertCircle, ChevronRight } from "lucide-react";
import { DeadlinesDrawer } from "./DeadlinesDrawer";

type DeadlinesCardProps = {
  term: TermCode;
  onTaskClick: (taskId: string) => void;
};

type Deadline = {
  id: string;
  title: string;
  date: string;
  status: "upcoming" | "urgent" | "completed";
  description: string;
  taskId?: string;
};

export function DeadlinesCard({ term, onTaskClick }: DeadlinesCardProps) {
  const termInfo = TERMS[term];
  const [drawerOpen, setDrawerOpen] = useState(false);

  // Mock deadlines - in production these would come from the store/API
  const deadlines: Deadline[] = [
    {
      id: "contract",
      title: "Sign Housing Contract",
      date: "2025-08-15",
      status: "completed",
      description: "Housing agreement for Fall 2025",
      taskId: "contract",
    },
    {
      id: "cancel",
      title: "Housing Cancellation Deadline",
      date: "2025-11-14",
      status: "upcoming",
      description: "Last day to cancel housing without penalty",
    },
    {
      id: "meal-plan-change",
      title: "Meal Plan Change Deadline",
      date: "2025-09-27",
      status: "urgent",
      description: "Last day to change meal plan for Fall 2025",
      taskId: "mealplan",
    },
  ];

  const upcomingDeadlines = deadlines.filter((d) => d.status !== "completed");

  const handleDeadlineClick = (deadline: Deadline) => {
    if (deadline.taskId) {
      onTaskClick(deadline.taskId);
    }
  };

  return (
    <Card className="p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold">HOUSING DEADLINES</h2>
        <Clock className="h-5 w-5 text-gray-500" />
      </div>

      {upcomingDeadlines.length === 0 ? (
        <div className="text-center py-8">
          <div className="text-gray-500 text-sm">
            No upcoming deadlines for {termInfo.label}
          </div>
        </div>
      ) : (
        <div className="space-y-3">
          {upcomingDeadlines.map((deadline) => (
            <DeadlineRow
              key={deadline.id}
              deadline={deadline}
              onClick={() => handleDeadlineClick(deadline)}
            />
          ))}
        </div>
      )}

      <div className="mt-4 pt-4 border-t">
        <Button
          variant="outline"
          className="w-full min-h-[44px]"
          onClick={() => setDrawerOpen(true)}
        >
          View All Deadlines
        </Button>
      </div>

      <DeadlinesDrawer
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        term={term}
        onTaskClick={onTaskClick}
      />
    </Card>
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
          <div className="flex items-center gap-2 mb-1">
            <span className="font-semibold text-sm">{deadline.title}</span>
            {deadline.status === "urgent" && (
              <Badge
                variant="destructive"
                className="text-xs px-1.5 py-0 h-5"
              >
                Urgent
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
            <div
              className={`text-xs ${
                deadline.status === "urgent" ? "text-red-700" : "text-gray-600"
              }`}
            >
              {daysUntil > 0 ? `${daysUntil} days` : "Today"}
            </div>
          </div>
          {isClickable && <ChevronRight className="h-4 w-4 text-gray-400" />}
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
  });
}
