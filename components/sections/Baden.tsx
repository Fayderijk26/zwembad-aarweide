import Image from "next/image";
import { baths, beside } from "@/content/site";
import { asset } from "../ui";

export function Baden() {
  return (
    <section id="baden" className="section-pad" aria-labelledby="baden-kop">
      <div className="wrap">
        <div className="border-b-4 border-board pb-4">
          <h2 id="baden-kop" className="h2">
            Drie baden en een grote weide
          </h2>
          <p className="mt-2 max-w-[60ch] text-muted">
            Baantjes trekken, spelen in het water of languit op het gras: het kan allemaal op één terrein. Watertemperatuur:
            diepe bad 23 °C, ondiepe baden 21 °C.
          </p>
        </div>
        <ul className="m-0 mt-8 grid list-none gap-8 p-0 min-[800px]:grid-cols-3">
          {baths.map((b) => (
            <li key={b.name}>
              <span className="relative block aspect-[4/3] overflow-hidden bg-bg-alt">
                <Image src={asset(b.photo)} alt={b.alt} fill sizes="(min-width: 800px) 33vw, 100vw" className="object-cover" />
              </span>
              <div className="mt-4 flex items-baseline justify-between gap-3">
                <h3 className="text-xl">{b.name}</h3>
                <span className="rounded-sm bg-board px-2 py-0.5 text-sm font-bold whitespace-nowrap text-white">{b.tag}</span>
              </div>
              <p className="mt-2 text-muted">{b.text}</p>
            </li>
          ))}
        </ul>

        <h3 className="mt-[clamp(40px,6vw,64px)] text-xl">Naast het water</h3>
        <dl className="mt-3 grid grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-8 border-t border-line">
          {beside.map((item) => (
            <div key={item.name} className="border-b border-line py-4">
              <dt className="font-bold">{item.name}</dt>
              <dd className="text-sm text-muted">{item.text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
