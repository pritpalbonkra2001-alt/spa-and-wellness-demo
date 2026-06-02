"use client";

import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { cn } from "@/lib/utils";

const WEEKDAYS = ["S", "M", "T", "W", "T", "F", "S"];

function toISO(d: Date): string {
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate(),
  ).padStart(2, "0")}`;
}

interface CalendarProps {
  value: string | null;
  onChange: (iso: string) => void;
}

/** Minimal, calm month calendar. Past days and far-future are disabled. */
export function Calendar({ value, onChange }: CalendarProps) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const [view, setView] = useState(
    () => new Date(today.getFullYear(), today.getMonth(), 1),
  );

  const year = view.getFullYear();
  const month = view.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  const maxDate = new Date(today);
  maxDate.setDate(maxDate.getDate() + 60);

  const monthLabel = view.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });

  const canGoPrev =
    new Date(year, month, 1) > new Date(today.getFullYear(), today.getMonth(), 1);

  const cells: (Date | null)[] = [
    ...Array.from({ length: firstDay }, () => null),
    ...Array.from({ length: daysInMonth }, (_, i) => new Date(year, month, i + 1)),
  ];

  return (
    <div className="rounded-2xl border border-border bg-card/50 p-5">
      <div className="mb-4 flex items-center justify-between">
        <button
          onClick={() => canGoPrev && setView(new Date(year, month - 1, 1))}
          disabled={!canGoPrev}
          className="grid h-9 w-9 place-items-center rounded-full text-cocoa transition-colors hover:bg-cocoa/5 disabled:opacity-30"
          aria-label="Previous month"
        >
          <ChevronLeft size={18} />
        </button>
        <p className="font-serif text-lg text-cocoa">{monthLabel}</p>
        <button
          onClick={() => setView(new Date(year, month + 1, 1))}
          className="grid h-9 w-9 place-items-center rounded-full text-cocoa transition-colors hover:bg-cocoa/5"
          aria-label="Next month"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center">
        {WEEKDAYS.map((d, i) => (
          <span key={i} className="py-1 text-[0.65rem] uppercase tracking-nav text-taupe">
            {d}
          </span>
        ))}
        {cells.map((date, i) => {
          if (!date) return <span key={`e${i}`} />;
          const iso = toISO(date);
          const disabled = date < today || date > maxDate;
          const selected = iso === value;
          return (
            <button
              key={iso}
              disabled={disabled}
              onClick={() => onChange(iso)}
              className={cn(
                "aspect-square rounded-full text-sm transition-all",
                disabled && "cursor-not-allowed text-taupe/30",
                !disabled && !selected && "text-cocoa hover:bg-sage/40",
                selected && "bg-cocoa text-ivory",
              )}
            >
              {date.getDate()}
            </button>
          );
        })}
      </div>
    </div>
  );
}
