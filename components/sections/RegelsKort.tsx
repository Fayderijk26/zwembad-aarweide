import Link from "next/link";
import { ruleSigns } from "@/content/site";
import { RuleSign } from "../RuleSign";

/** De belangrijkste huisregels als bordjes, direct op de homepage. */
export function RegelsKort() {
  const signs = [
    ...ruleSigns.must.slice(0, 3).map((r) => ({ ...r, kind: "must" as const })),
    ...ruleSigns.mustNot.slice(0, 3).map((r) => ({ ...r, kind: "mustNot" as const })),
  ];
  return (
    <section className="section-pad tiles" aria-labelledby="regels-kop">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b-4 border-board pb-4">
          <div>
            <h2 id="regels-kop" className="h2">
              Voor je gaat zwemmen
            </h2>
            <p className="mt-2 max-w-[60ch] text-muted">De regels die er het meest toe doen. Blauw: zo hoort het. Rood: dat mag niet.</p>
          </div>
          <Link href="/huisregels/" className="font-bold">
            Alle huisregels →
          </Link>
        </div>
        <ul className="m-0 mt-2 grid list-none gap-x-10 p-0 min-[700px]:grid-cols-2 min-[1050px]:grid-cols-3">
          {signs.map((r) => (
            <li key={r.title} className="flex items-start gap-4 border-b border-line py-5">
              <RuleSign icon={r.icon} kind={r.kind} size={52} />
              <div>
                <b className="block font-display text-lg leading-tight font-extrabold">{r.title}</b>
                <span className="mt-1 block text-sm text-muted">{r.text}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
