/** Beeldmerk: het eind van een baanlijn, zoals op de bodem van het wedstrijdbad. */
export function Logo({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 34 34" aria-hidden="true" className="flex-none">
      <rect width="34" height="34" rx="3" fill="#0a63a8" />
      <path d="M0 11h34M0 23h34M11 0v34M23 0v34" stroke="#fff" strokeOpacity=".16" strokeWidth="1" />
      <rect x="14.5" y="5" width="5" height="19" fill="#fff" />
      <rect x="8" y="24" width="18" height="5" fill="#fff" />
    </svg>
  );
}
