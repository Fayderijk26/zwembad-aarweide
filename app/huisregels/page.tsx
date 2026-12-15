import type { Metadata } from "next";
import { Check, X } from "lucide-react";
import { ExternalLink } from "@/components/ExternalLink";
import { PrintButton } from "@/components/PrintButton";
import { RuleSign } from "@/components/RuleSign";
import { Dots, NextSteps, PageHeader, bezoekNav } from "@/components/ui";
import { bathAccess, houseRules, links, ruleSigns, tips } from "@/content/site";

export const metadata: Metadata = {
  title: "Huisregels",
  description: "De huisregels van Zwembad Aarweide: zwemdiploma, badkleding, duiken en veiligheid. Kort op een rij en volledig.",
};

const slug = (s: string) => s.toLowerCase().replace(/[^a-z]+/g, "-").replace(/-$/, "");

export default function Page() {
  return (
    <>
      <PageHeader
        kicker="Voor je komt"
        title="Huisregels"
        intro="Zodat iedereen veilig, rustig en schoon kan zwemmen. Met een kaartje of abonnement ga je akkoord met deze regels. Het personeel let op de veiligheid in het water en spreekt je aan als het nodig is."
        crumbs={[{ href: "/openingstijden/", label: "Bezoek" }]}
        sub={bezoekNav}
      >
        <a className="btn btn-blue" href="#alle-regels">
          Alle regels lezen
        </a>
        <PrintButton label="Huisregels afdrukken" />
      </PageHeader>

      {/* 1. de bordjes */}
      <section className="section-pad" aria-labelledby="kort">
        <div className="wrap">
          <h2 id="kort" className="h2">
            De belangrijkste regels
          </h2>
          <p className="mt-3 max-w-[60ch] text-muted">
            Dezelfde bordjes als op het terrein. Blauw: zo hoort het. Rood: dat mag niet.
          </p>

          <div className="mt-10 grid gap-x-12 gap-y-12 min-[900px]:grid-cols-2">
            <div>
              <h3 className="flex items-center gap-2 border-b-4 border-pool pb-3 text-xl text-pool">
                <Check aria-hidden="true" size={26} strokeWidth={3} /> Zo hoort het
              </h3>
              <ul className="m-0 list-none p-0">
                {ruleSigns.must.map((r) => (
                  <li key={r.title} className="flex items-start gap-5 border-b border-line py-5">
                    <RuleSign icon={r.icon} kind="must" size={56} />
                    <div>
                      <b className="block font-display text-lg font-extrabold">{r.title}</b>
                      <span className="mt-1 block text-muted">{r.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="flex items-center gap-2 border-b-4 border-coral pb-3 text-xl text-coral">
                <X aria-hidden="true" size={26} strokeWidth={3} /> Dat mag niet
              </h3>
              <ul className="m-0 list-none p-0">
                {ruleSigns.mustNot.map((r) => (
                  <li key={r.title} className="flex items-start gap-5 border-b border-line py-5">
                    <RuleSign icon={r.icon} kind="mustNot" size={56} />
                    <div>
                      <b className="block font-display text-lg font-extrabold">{r.title}</b>
                      <span className="mt-1 block text-muted">{r.text}</span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 2. welk bad met of zonder diploma */}
      <section className="section-pad tiles" aria-labelledby="diploma">
        <div className="wrap">
          <h2 id="diploma" className="h2">
            Welk bad mag je in?
          </h2>
          <p className="mt-3 max-w-[60ch] text-muted">
            Vooral handig voor ouders. Heeft je kind nog geen zwemdiploma, dan geldt de rechterkolom.
          </p>
          <div className="mt-8 max-[699px]:hidden">
            <table className="w-full border-collapse bg-white text-left">
              <thead>
                <tr className="bg-board text-white">
                  <th scope="col" className="w-[26%] p-4 font-display text-lg">Bad</th>
                  <th scope="col" className="p-4 font-display text-lg">Met zwemdiploma</th>
                  <th scope="col" className="p-4 font-display text-lg">Zonder zwemdiploma</th>
                </tr>
              </thead>
              <tbody>
                {bathAccess.map((b) => (
                  <tr key={b.bath} className="border-b border-line align-top">
                    <th scope="row" className="p-4">
                      <span className="block font-display text-lg font-extrabold">{b.bath}</span>
                      <span className="text-sm font-normal text-muted">{b.sub}</span>
                    </th>
                    <td className="p-4">
                      <span className="flex gap-2.5">
                        <Check aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-go" />
                        {b.withDiploma}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="flex gap-2.5">
                        {b.withoutOk ? (
                          <Check aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-go" />
                        ) : (
                          <X aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-coral" />
                        )}
                        {b.without}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {/* op de telefoon: per bad een blok in plaats van een brede tabel */}
          <div className="mt-8 grid gap-4 min-[700px]:hidden">
            {bathAccess.map((b) => (
              <div key={b.bath} className="border-t-4 border-board bg-white p-4">
                <h3 className="text-xl">{b.bath}</h3>
                <p className="text-sm text-muted">{b.sub}</p>
                <p className="mt-3 text-sm font-bold">Met zwemdiploma</p>
                <p className="flex gap-2.5">
                  <Check aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-go" />
                  {b.withDiploma}
                </p>
                <p className="mt-3 text-sm font-bold">Zonder zwemdiploma</p>
                <p className="flex gap-2.5">
                  {b.withoutOk ? (
                    <Check aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-go" />
                  ) : (
                    <X aria-hidden="true" size={22} strokeWidth={3} className="mt-0.5 flex-none text-coral" />
                  )}
                  {b.without}
                </p>
              </div>
            ))}
          </div>
          <p className="mt-4 text-sm">
            Welke zwembandjes goedgekeurd zijn, staat in <ExternalLink href={links.zwembandjes}>dit overzicht (pdf)</ExternalLink>.
          </p>
        </div>
      </section>

      {/* 3. het volledige reglement, genummerd zodat je ernaar kunt verwijzen */}
      <section id="alle-regels" className="section-pad scroll-mt-20" aria-labelledby="alle">
        <div className="wrap grid items-start gap-[clamp(28px,6vw,72px)] min-[900px]:grid-cols-[1fr_2.4fr]">
          <nav aria-label="Onderwerpen" className="no-print min-[900px]:sticky min-[900px]:top-24">
            <h2 id="alle" className="text-xl">
              Alle huisregels
            </h2>
            <ol className="mt-4 grid list-none gap-0 border-t border-line p-0">
              {houseRules.map((g, i) => (
                <li key={g.title} className="border-b border-line">
                  <a href={`#${slug(g.title)}`} className="flex gap-3 py-2.5 font-bold text-fg no-underline hover:text-pool">
                    <span className="w-6 text-muted tabular-nums">{i + 1}</span>
                    {g.title}
                  </a>
                </li>
              ))}
            </ol>
          </nav>
          <div className="grid gap-12">
            {houseRules.map((g, i) => (
              <div key={g.title}>
                <h3 id={slug(g.title)} className="flex scroll-mt-24 items-baseline gap-4 border-b-4 border-board pb-3 text-xl">
                  <span className="text-pool tabular-nums">{i + 1}</span>
                  {g.title}
                </h3>
                <ol className="m-0 list-none p-0">
                  {g.rules.map((r, j) => (
                    <li key={r} className="grid grid-cols-[3rem_1fr] border-b border-line py-3.5">
                      <span className="font-display font-bold text-muted tabular-nums">
                        {i + 1}.{j + 1}
                      </span>
                      <span>{r}</span>
                    </li>
                  ))}
                </ol>
              </div>
            ))}
            <div>
              <h3 className="border-b-4 border-board pb-3 text-xl">Tips</h3>
              <Dots items={tips} className="mt-4" />
              <p className="mt-8 text-sm text-muted">
                Klachten of opmerkingen? Laat het ons weten, we nemen ze serieus. Huisregels vastgesteld in Nieuwveen, augustus 2026.
              </p>
            </div>
          </div>
        </div>
      </section>

      <NextSteps
        items={[
          { href: "/openingstijden/", label: "Openingstijden", text: "Wanneer het bad open is." },
          { href: "/tarieven/", label: "Tarieven", text: "Losse kaartjes en wie gratis is." },
          { href: "/contact/", label: "Contact", text: "Vragen of een klacht." },
        ]}
      />
    </>
  );
}
