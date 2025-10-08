"use client";

import { useState } from "react";
import { PreArrivalDrawer } from "./PreArrivalDrawer";
import { TermCode } from "@/data/seed";

type PreArrivalTaskManagerProps = {
  term: TermCode;
  children: (openTask: (taskId: string) => void) => React.ReactNode;
};

export function PreArrivalTaskManager({
  term,
  children,
}: PreArrivalTaskManagerProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [initialTaskId, setInitialTaskId] = useState<string | null>(null);

  const openTask = (taskId: string) => {
    setInitialTaskId(taskId);
    setDrawerOpen(true);
  };

  return (
    <>
      {children(openTask)}
      <PreArrivalDrawer
        open={drawerOpen}
        onOpenChange={(open) => {
          setDrawerOpen(open);
          if (!open) {
            // Reset initial task when drawer closes
            setTimeout(() => setInitialTaskId(null), 300);
          }
        }}
        term={term}
        initialTaskId={initialTaskId}
      />
    </>
  );
}
