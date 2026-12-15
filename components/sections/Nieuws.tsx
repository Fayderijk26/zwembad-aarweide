import Image from "next/image";
import Link from "next/link";
import { formatDate } from "@/content/nieuws";
import { getTeasers } from "@/lib/news";

/** Laatste berichten op de homepage: één groot, drie in een lijst. */
export function Nieuws() {
  const [first, ...rest] = getTeasers().slice(0, 4);
  return (
    <section className="section-pad" aria-labelledby="nieuws-kop">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-4 border-board pb-4">
          <h2 id="nieuws-kop" className="h2">
            Nieuws
          </h2>
          <Link href="/nieuws/" className="font-bold">
            Alle berichten →
          </Link>
        </div>
        <div className="grid gap-x-12 min-[900px]:grid-cols-[6fr_5fr]">
          <Link href={`/nieuws/${first.slug}/`} className="group block border-b border-line py-7 no-underline min-[900px]:border-b-0">
            {first.image && (
              <span className="relative mb-5 block aspect-[16/9] overflow-hidden bg-bg-alt">
                <Image src={first.image} alt={first.imageAlt ?? ""} fill sizes="(min-width: 900px) 55vw, 100vw" className="object-cover" />
              </span>
            )}
            <span className="text-sm text-muted">
              <time dateTime={first.date}>{formatDate(first.date)}</time> · {first.tag}
            </span>
            <h3 className="mt-2 text-[clamp(1.6rem,3vw,2.2rem)] text-fg group-hover:text-pool">{first.title}</h3>
            <p className="mt-3 max-w-[52ch] text-lead text-muted">{first.summary}</p>
            <span className="mt-4 inline-block font-bold text-pool group-hover:underline">Lees het bericht</span>
          </Link>
          <ul className="m-0 list-none p-0">
            {rest.map((p) => (
              <li key={p.slug} className="border-b border-line">
                <Link href={`/nieuws/${p.slug}/`} className="group block py-5 no-underline">
                  <span className="text-sm text-muted">
                    <time dateTime={p.date}>{formatDate(p.date)}</time> · {p.tag}
                  </span>
                  <h3 className="mt-1 text-lg text-fg group-hover:text-pool">{p.title}</h3>
                  <p className="mt-1 text-sm text-muted">{p.summary}</p>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
