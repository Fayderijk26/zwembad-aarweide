/**
 * Was een scroll-animatie. Nu een gewoon blok: de inhoud staat er meteen, scherp en leesbaar.
 * De naam blijft, zodat pagina's niet hoeven te veranderen.
 */
export function Reveal({
  as = "div",
  className,
  children,
}: {
  as?: "div" | "ul" | "p";
  className?: string;
  delay?: number;
  children: React.ReactNode;
}) {
  const Tag = as;
  return <Tag className={className}>{children}</Tag>;
}
