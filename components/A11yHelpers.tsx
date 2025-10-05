"use client";

import { useEffect } from "react";
import { useStore } from "@/lib/store";

export function ScreenReaderOnly({ children }: { children: React.ReactNode }) {
  return (
    <span className="sr-only">
      {children}
    </span>
  );
}

export function LiveRegion({
  id,
  ariaLive = "polite",
}: {
  id: string;
  ariaLive?: "polite" | "assertive";
}) {
  const liveMessage = useStore((state) => state.liveMessage);

  // Auto-clear message after announcement
  useEffect(() => {
    if (liveMessage) {
      const timer = setTimeout(() => {
        useStore.setState({ liveMessage: "" });
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [liveMessage]);

  return (
    <div
      id={id}
      role="status"
      aria-live={ariaLive}
      aria-atomic="true"
      className="sr-only"
    >
      {liveMessage}
    </div>
  );
}

