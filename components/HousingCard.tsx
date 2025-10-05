"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { TermCode, HOUSING, TERMS, USER } from "@/data/seed";
import { Building2, Calendar, DoorClosed, AlertCircle } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useState } from "react";

type HousingCardProps = {
  term: TermCode;
};

export function HousingCard({ term }: HousingCardProps) {
  const assignment = HOUSING[term];
  const termInfo = TERMS[term];
  const [detailsOpen, setDetailsOpen] = useState(false);

  // Show other terms in mini cards
  const otherTerms = (Object.keys(TERMS) as TermCode[]).filter((t) => t !== term);

  return (
    <div className="space-y-4">
      <Card className="p-6">
        <h2 className="text-xl font-bold mb-4">
          {termInfo.label.toUpperCase()} HOUSING ASSIGNMENT
        </h2>

        {assignment ? (
          <div className="space-y-4">
            <div className="space-y-2">
              <div className="flex items-start gap-3">
                <Calendar className="h-5 w-5 text-gray-500 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Dates
                  </div>
                  <div className="text-sm text-gray-900">
                    {formatDate(assignment.dates.start)} −{" "}
                    {formatDate(assignment.dates.end)}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Building2 className="h-5 w-5 text-gray-500 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Building
                  </div>
                  <div className="text-sm text-gray-900">
                    {assignment.building}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <DoorClosed className="h-5 w-5 text-gray-500 mt-0.5" />
                <div>
                  <div className="text-sm font-semibold text-gray-700">
                    Room
                  </div>
                  <div className="text-sm text-gray-900">
                    {assignment.room}
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Badge variant="secondary" className="mt-1">
                  {assignment.roomType}
                </Badge>
              </div>
            </div>

            {assignment.cancelDeadline && (
              <div className="rounded-lg bg-amber-50 p-3 border border-amber-200">
                <div className="flex gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-amber-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <span className="font-semibold text-amber-900">
                      Cancellation deadline:
                    </span>{" "}
                    <span className="text-amber-800">
                      {formatDateLong(assignment.cancelDeadline)}
                    </span>
                  </div>
                </div>
              </div>
            )}

            <div className="text-sm text-gray-600 italic">
              {assignment.notes}
            </div>

            <Button
              onClick={() => setDetailsOpen(true)}
              className="w-full min-h-[44px]"
            >
              View move-in details
            </Button>
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="text-gray-500 mb-4">
              No housing assignment yet for {termInfo.label}
            </div>
            <Button variant="outline" className="min-h-[44px]">
              Start Housing Application
            </Button>
          </div>
        )}
      </Card>

      {/* Other terms mini cards */}
      {otherTerms.map((otherTerm) => {
        const otherAssignment = HOUSING[otherTerm];
        const otherTermInfo = TERMS[otherTerm];

        return (
          <Card key={otherTerm} className="p-4 bg-gray-50">
            <h3 className="text-sm font-bold mb-2 text-gray-700">
              {otherTermInfo.label.toUpperCase()}
            </h3>
            {otherAssignment ? (
              <div className="text-xs text-gray-600 space-y-1">
                <div>
                  <span className="font-semibold">Building:</span>{" "}
                  {otherAssignment.building}
                </div>
                <div>
                  <span className="font-semibold">Room:</span>{" "}
                  {otherAssignment.room} ({otherAssignment.roomType})
                </div>
              </div>
            ) : (
              <div className="text-xs text-gray-500">No assignment yet</div>
            )}
          </Card>
        );
      })}

      <Dialog open={detailsOpen} onOpenChange={setDetailsOpen}>
        <DialogContent className="sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Move-in Details - {termInfo.label}</DialogTitle>
            <DialogDescription>
              Important information for your move-in to {assignment?.building}
            </DialogDescription>
          </DialogHeader>
          
          {assignment && (
            <div className="space-y-4">
              <div className="rounded-lg bg-green-50 p-4 border border-green-200">
                <h3 className="font-semibold text-green-900 mb-2">Your Assignment</h3>
                <div className="text-sm text-green-800 space-y-1">
                  <div><strong>Building:</strong> {assignment.building}</div>
                  <div><strong>Room:</strong> {assignment.room}</div>
                  <div><strong>Type:</strong> {assignment.roomType}</div>
                  <div><strong>Move-in:</strong> {formatDate(assignment.dates.start)}</div>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Move-in Schedule</h3>
                <ul className="text-sm space-y-2 list-disc list-inside text-gray-700">
                  <li>Check-in begins at 9:00 AM on your move-in date</li>
                  <li>Pick up your room key at the building&apos;s front desk</li>
                  <li>Bring a valid ID (student ID or driver&apos;s license)</li>
                  <li>Complete the room condition form within 48 hours</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">What to Bring</h3>
                <ul className="text-sm space-y-2 list-disc list-inside text-gray-700">
                  <li>Bedding (Twin XL sheets, pillows, blankets)</li>
                  <li>Towels and toiletries</li>
                  <li>Desk lamp and school supplies</li>
                  <li>Personal items and decorations</li>
                </ul>
              </div>

              <div>
                <h3 className="font-semibold mb-2">What NOT to Bring</h3>
                <ul className="text-sm space-y-2 list-disc list-inside text-gray-700">
                  <li>Candles or incense</li>
                  <li>Space heaters or halogen lamps</li>
                  <li>Pets (except fish in tanks ≤10 gallons)</li>
                  <li>Weapons of any kind</li>
                </ul>
              </div>

              <div className="rounded-lg bg-blue-50 p-3 border border-blue-200">
                <p className="text-sm text-blue-900">
                  <strong>Questions?</strong> Contact Residential Life at{" "}
                  <a href={`mailto:${USER.email}`} className="underline">
                    {USER.email}
                  </a>{" "}
                  or {USER.phone}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

function formatDate(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    month: "numeric",
    day: "numeric",
    year: "numeric",
  });
}

function formatDateLong(dateStr: string): string {
  const date = new Date(dateStr + "T00:00:00");
  return date.toLocaleDateString("en-US", {
    weekday: "long",
    month: "long",
    day: "numeric",
    year: "numeric",
  });
}

