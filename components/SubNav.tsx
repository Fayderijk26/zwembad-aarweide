"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

/** Pillen naar de zusterpagina's, onderin de paginakop. */
export function SubNav({ items }: { items: { href: string; label: string }[] }) {
  const path = usePathname();
  const norm = (p: string) => p.replace(/\/$/, "");
  return (
    <nav aria-label="In dit onderdeel" className="no-print mt-9 overflow-x-auto [scrollbar-width:none]">
      <ul className="m-0 flex w-max list-none gap-2 p-0">
        {items.map((it) => {
          const active = norm(path) === norm(it.href);
          return (
            <li key={it.href}>
              <Link
                href={it.href}
                aria-current={active ? "page" : undefined}
                className={`block rounded-sm border px-4 py-2 text-sm font-bold whitespace-nowrap no-underline transition-colors ${
                  active
                    ? "border-board bg-board text-white"
                    : "border-line bg-surface text-fg hover:border-board"
                }`}
              >
                {it.label}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
