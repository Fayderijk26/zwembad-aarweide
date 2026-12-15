import type { Metadata } from "next";
import { NewsList } from "@/components/NewsList";
import { PageHeader } from "@/components/ui";
import { getTeasers } from "@/lib/news";

export const metadata: Metadata = {
  title: "Nieuws",
  description: "Nieuws van Zwembad Aarweide: openingen, afgelastingen, activiteiten en nieuws van de stichting.",
};

export default function Page() {
  return (
    <>
      <PageHeader
        kicker="Van het zwembad"
        title="Nieuws"
        intro="Openingen, afgelastingen, activiteiten en nieuws van de stichting. Nieuwste bovenaan."
      />
      <section className="section-pad">
        <div className="wrap">
          <NewsList posts={getTeasers()} />
        </div>
      </section>
    </>
  );
}
