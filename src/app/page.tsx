import { About } from "@/components/sections/about";
import { Community } from "@/components/sections/community";
import { Experience } from "@/components/sections/experience";
import { FloatingContact } from "@/components/sections/floating-contact";
import { Hero } from "@/components/sections/hero";
import { HowItWorks } from "@/components/sections/how-it-works";
import { Partners } from "@/components/sections/partners";
import { Recommended } from "@/components/sections/recommended";
import { SiteFooter } from "@/components/sections/site-footer";
import { SiteNav } from "@/components/sections/site-nav";
import { Store } from "@/components/sections/store";
import { Values } from "@/components/sections/values";
import { JsonLd } from "@/components/shared/json-ld";
import { RevealStack } from "@/components/shared/reveal-stack";

export default function Home() {
  return (
    <>
      <JsonLd />
      <SiteNav />
      <main className="relative z-10 bg-paper">
        <Hero />
        <Recommended />
        <HowItWorks />
        <RevealStack under={<Values />} underClassName="bg-deep-blue">
          <About />
        </RevealStack>
        <Experience />
        <Store />
        <Community />
        <Partners />
      </main>
      <SiteFooter />
      <FloatingContact />
    </>
  );
}
