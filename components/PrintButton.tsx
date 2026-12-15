"use client";

import { Printer } from "lucide-react";

export function PrintButton({ label = "Afdrukken" }: { label?: string }) {
  return (
    <button type="button" className="btn btn-line no-print" onClick={() => window.print()}>
      <Printer size={18} aria-hidden="true" />
      {label}
    </button>
  );
}
