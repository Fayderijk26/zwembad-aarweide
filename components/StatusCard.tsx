"use client";

import { temps } from "@/content/site";
import { useOpeningStatus } from "./useOpeningStatus";

const dot = { open: "bg-go", later: "bg-sun", closed: "bg-coral" };

/** Live open/dicht in Amsterdamse tijd, met watertemperaturen. Voor in een paginakop. */
export function StatusCard() {
  const status = useOpeningStatus();
  const state = status?.state ?? "closed";
  return (
    <div className="rounded-sm border border-line border-t-4 border-t-board bg-surface p-6" aria-live="polite">
      <div className="flex items-start gap-3.5">
        <span aria-hidden="true" className={`mt-1.5 size-3.5 flex-none rounded-full ${dot[state]}`} />
        <div>
          <strong className="block font-display text-lg font-extrabold">{status?.main ?? "Status laden"}</strong>
          <span className="text-sm text-muted">{status?.sub ?? " "}</span>
        </div>
      </div>
      <dl className="mt-5 grid grid-cols-2 gap-3 border-t border-line pt-5">
        {temps.map((t) => (
          <div key={t.label}>
            <dt className="text-sm text-muted">{t.label}</dt>
            <dd className="font-display text-xl font-extrabold whitespace-nowrap tabular-nums">{t.value}</dd>
          </div>
        ))}
      </dl>
      <p className="mt-3 text-xs text-muted">Watertemperatuur: richtwaarden in het seizoen.</p>
    </div>
  );
}
