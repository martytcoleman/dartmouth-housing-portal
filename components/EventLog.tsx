"use client";

import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useStore } from "@/lib/store";
import { ChevronDown, ChevronUp } from "lucide-react";

export function EventLog() {
  const [isOpen, setIsOpen] = useState(false);
  const eventLog = useStore((state) => state.eventLog);

  if (!isOpen) {
    return (
      <div className="fixed bottom-4 right-4 z-50">
        <Button
          onClick={() => setIsOpen(true)}
          variant="outline"
          className="shadow-lg"
        >
          Show event log
          <ChevronUp className="ml-2 h-4 w-4" />
        </Button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-4 right-4 z-50 w-96">
      <Card className="shadow-xl">
        <div className="flex items-center justify-between border-b p-4">
          <h3 className="font-semibold">Event Log</h3>
          <Button
            onClick={() => setIsOpen(false)}
            variant="ghost"
            size="sm"
            className="h-8 w-8 p-0"
          >
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
        <div className="max-h-96 overflow-y-auto p-4">
          {eventLog.length === 0 ? (
            <div className="text-sm text-gray-500">No events yet</div>
          ) : (
            <div className="space-y-2">
              {eventLog.slice().reverse().map((entry, index) => (
                <div
                  key={index}
                  className="text-xs border-l-2 border-blue-500 pl-3 py-1"
                >
                  <div className="font-mono text-gray-500">
                    {entry.timestamp}
                  </div>
                  <div className="font-semibold text-gray-900">
                    {entry.action}
                  </div>
                  {entry.meta && (
                    <div className="text-gray-600 mt-1">
                      {JSON.stringify(entry.meta, null, 2)}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </Card>
    </div>
  );
}

