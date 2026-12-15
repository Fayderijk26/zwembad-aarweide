/**
 * Nieuws: de berichten zelf staan als losse bestanden in content/nieuws/*.md.
 * Medewerkers schrijven ze via het beheerscherm (/admin), zie BEHEER.md.
 * Dit bestand bevat alleen wat ook in de browser nodig is (types en datumopmaak).
 */

export const newsTags = ["Seizoen", "Activiteiten", "Stichting", "Werken"] as const;
export type NewsTag = (typeof newsTags)[number];

export type NewsPost = {
  slug: string;
  date: string;
  title: string;
  tag: NewsTag;
  summary: string;
  image?: string;
  imageAlt?: string;
  /** De tekst van het bericht, al omgezet naar HTML. */
  html: string;
  links?: { href: string; label: string }[];
};

/** Alleen wat een lijst of kaart nodig heeft (zonder de volledige tekst). */
export type NewsTeaser = Omit<NewsPost, "html">;

const fmt = new Intl.DateTimeFormat("nl-NL", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
export const formatDate = (iso: string) => fmt.format(new Date(iso + "T00:00:00Z"));
