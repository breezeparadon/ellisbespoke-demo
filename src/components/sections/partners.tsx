import Image from "next/image";

import { Section } from "@/components/shared/section";
import { Marquee } from "@/components/ui/marquee";
import { partners, type Img } from "@/content/home";

import { PartnerDrift } from "./partners/partner-drift";

function PartnerLogo({ logo }: { logo: Img }) {
  return (
    <Image
      {...logo}
      alt={logo.alt}
      sizes="96px"
      className="h-[4.5rem] w-24 shrink-0 object-contain mix-blend-multiply grayscale hover:grayscale-0"
    />
  );
}

export function Partners() {
  const titleId = `${partners.id}-title`;

  return (
    <Section
      id={partners.id}
      aria-labelledby={titleId}
      contained={false}
      padded={false}
      className="border-t border-line bg-paper py-16 lg:py-24"
    >
      <h2 id={titleId} className="container-page text-center text-[1.75rem] text-ink">
        {partners.heading}
      </h2>
      <PartnerDrift>
        <Marquee pauseOnHover repeat={3} className="[--duration:40s] [--gap:2rem] lg:[--gap:3.5rem]">
          {partners.logos.map((logo) => <PartnerLogo key={logo.src} logo={logo} />)}
        </Marquee>
      </PartnerDrift>
      <ul role="list" className="container-page mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2 motion-safe:sr-only">
        {partners.logos.map((logo) => (
          <li key={logo.src}><PartnerLogo logo={logo} /></li>
        ))}
      </ul>
    </Section>
  );
}
