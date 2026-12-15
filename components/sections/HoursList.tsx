"use client";

import { hoursList } from "@/content/site";
import { useOpeningStatus } from "../useOpeningStatus";

export function HoursList() {
  const status = useOpeningStatus();
  const today = status?.today ?? null;

  return (
    <ul className="m-0 list-none p-0 tabular-nums">
      {hoursList.map((row) => {
        const isToday = row.day !== null && row.day === today;
        return (
          <li
            key={row.label}
            className={`flex items-center gap-3 border-b border-line px-3 py-3 text-md ${
              isToday ? "bg-sun text-ink" : ""
            }`}
          >
            <span className="min-w-[7.5em] font-semibold">{row.label}</span>
            {isToday && (
              <span className="rounded-sm bg-ink px-2 py-0.5 text-xs font-bold text-sun">
                Vandaag
              </span>
            )}
            <span className={`ml-auto font-display text-md ${isToday ? "font-extrabold" : "font-semibold"}`}>
              {row.time}
            </span>
          </li>
        );
      })}
    </ul>
  );
}
