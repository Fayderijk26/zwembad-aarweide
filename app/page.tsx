import { Hero } from "@/components/Hero";
import { Baden } from "@/components/sections/Baden";
import { DirectNaar } from "@/components/sections/DirectNaar";
import { Nieuws } from "@/components/sections/Nieuws";
import { RegelsKort } from "@/components/sections/RegelsKort";
import { VrijwilligersOproep } from "@/components/sections/Vrijwilligers";

export default function Home() {
  return (
    <>
      <Hero />
      <Nieuws />
      <RegelsKort />
      <Baden />
      <DirectNaar />
      <VrijwilligersOproep />
    </>
  );
}
