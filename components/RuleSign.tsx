import { ArrowDownToLine, Award, Beer, Dog, Droplets, Footprints, LifeBuoy, Users, Utensils, Wine } from "lucide-react";
import type { RuleSignIcon } from "@/content/site";

/** Badpak: lucide heeft er geen, dus zelf getekend in dezelfde lijnstijl. */
function Swimsuit(props: { size?: number; strokeWidth?: number }) {
  const s = props.size ?? 24;
  return (
    <svg width={s} height={s} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={props.strokeWidth ?? 2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7.5 2 9 8M16.5 2 15 8" />
      <path d="M9 8c1.8 1.3 4.2 1.3 6 0 1.4 2.4 1.8 5 1 7.5L12 21l-4-5.5c-.8-2.5-.4-5.1 1-7.5Z" />
    </svg>
  );
}

const icons: Record<RuleSignIcon, React.ComponentType<{ size?: number; strokeWidth?: number }>> = {
  diploma: Award,
  begeleider: Users,
  badkleding: Swimsuit,
  zwembandjes: LifeBuoy,
  waterbak: Droplets,
  rennen: Footprints,
  duiken: ArrowDownToLine,
  glas: Wine,
  hond: Dog,
  eten: Utensils,
  alcohol: Beer,
};

/**
 * Een bordje zoals bij het zwembad: blauw rond = zo hoort het, rode rand met streep = mag niet.
 * De betekenis staat altijd ook in tekst ernaast; het bordje is alleen herkenning.
 */
export function RuleSign({ icon, kind, size = 64 }: { icon: RuleSignIcon; kind: "must" | "mustNot"; size?: number }) {
  const Icon = icons[icon];
  if (kind === "must") {
    return (
      <span aria-hidden="true" className="grid flex-none place-items-center rounded-full bg-pool text-white" style={{ width: size, height: size }}>
        <Icon size={size * 0.5} strokeWidth={2.2} />
      </span>
    );
  }
  return (
    <span
      aria-hidden="true"
      className="relative grid flex-none place-items-center rounded-full bg-white text-ink"
      style={{ width: size, height: size, boxShadow: `inset 0 0 0 ${Math.round(size * 0.08)}px var(--coral)` }}
    >
      <Icon size={size * 0.56} strokeWidth={2.4} />
      <span
        className="absolute top-1/2 left-1/2 bg-coral"
        style={{ width: size * 0.86, height: Math.max(3, Math.round(size * 0.065)), transform: "translate(-50%,-50%) rotate(45deg)" }}
      />
    </span>
  );
}
