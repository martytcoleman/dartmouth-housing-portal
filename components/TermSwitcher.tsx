"use client";

import { useRouter, useSearchParams } from "next/navigation";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { TERMS, TermCode } from "@/data/seed";
import { useStore } from "@/lib/store";

export function TermSwitcher() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentTerm = (searchParams.get("term") || "2025-09") as TermCode;
  const addEvent = useStore((state) => state.addEvent);

  const handleTermChange = (term: string) => {
    const params = new URLSearchParams(searchParams.toString());
    params.set("term", term);
    router.replace(`/?${params.toString()}`);
    addEvent("term_change", { from: currentTerm, to: term });
  };

  return (
    <Select value={currentTerm} onValueChange={handleTermChange}>
      <SelectTrigger className="w-[180px]" aria-label="Select term">
        <SelectValue placeholder="Select term" />
      </SelectTrigger>
      <SelectContent>
        {Object.entries(TERMS).map(([code, term]) => (
          <SelectItem key={code} value={code}>
            {term.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

