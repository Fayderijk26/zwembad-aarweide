import Link from "next/link";
import { contact, links, season, subscriptions, ticket } from "@/content/site";
import { ExternalLink } from "../ExternalLink";
import { HoursList } from "./HoursList";

/** Praktische informatie in één oogopslag: tijden, prijzen, adres. Zoals het bord bij de kassa. */
export function DirectNaar() {
  return (
    <section className="section-pad bg-bg-alt" aria-labelledby="praktisch-kop">
      <div className="wrap">
        <h2 id="praktisch-kop" className="h2 border-b-4 border-board pb-4">
          Praktisch
        </h2>
        <div className="mt-8 grid gap-8 min-[1000px]:grid-cols-3">
          <div className="bg-white p-6">
            <h3 className="text-xl">Openingstijden</h3>
            <p className="mt-1 text-sm text-muted">Seizoen {season.label}</p>
            <div className="mt-4 border-t border-line">
              <HoursList />
            </div>
            <p className="mt-4 text-sm">
              In juli, augustus en september op zondag open vanaf 11:00.{" "}
              <Link href="/openingstijden/">Uitzonderingen en feestdagen</Link>
            </p>
          </div>

          <div className="bg-white p-6">
            <h3 className="text-xl">Tarieven</h3>
            <dl className="mt-4 border-t border-line">
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt>Los kaartje</dt>
                <dd className="font-display text-xl font-extrabold">{ticket.price}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt>Kinderen tot 1 jaar</dt>
                <dd className="font-display text-lg font-extrabold">Gratis</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt>Jeugdabonnement</dt>
                <dd className="font-display text-lg font-extrabold">{subscriptions.single[1].price}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt>Volwassenenabonnement</dt>
                <dd className="font-display text-lg font-extrabold">{subscriptions.single[0].price}</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-line py-3">
                <dt>Gezinsabonnement</dt>
                <dd className="font-display text-lg font-extrabold whitespace-nowrap">vanaf {subscriptions.family[0].price}</dd>
              </div>
            </dl>
            <div className="mt-5 flex flex-wrap gap-3">
              <ExternalLink className="btn btn-sun btn-sm" href={links.tickets}>
                Kaartjes kopen
              </ExternalLink>
              <Link className="btn btn-line btn-sm" href="/abonnementen/">
                Abonnementen
              </Link>
            </div>
          </div>

          <div className="bg-white p-6">
            <h3 className="text-xl">Adres en contact</h3>
            <address className="mt-4 border-t border-line pt-4 not-italic">
              <b className="block">{contact.visit.street}</b>
              {contact.visit.city}
            </address>
            <p className="mt-4">
              <a href={`mailto:${contact.email}`}>{contact.email}</a>
              <br />
              <a href={contact.phoneHref}>{contact.phone}</a>
              <span className="block text-sm text-muted">Telefoon alleen tijdens openingstijden. Mail heeft de voorkeur.</span>
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <ExternalLink className="btn btn-line btn-sm" href={links.route}>
                Route plannen
              </ExternalLink>
              <Link className="btn btn-line btn-sm" href="/zwemlessen/">
                Zwemlessen
              </Link>
              <Link className="btn btn-line btn-sm" href="/activiteiten/">
                Activiteiten
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
