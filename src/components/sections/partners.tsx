import Image from "next/image";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { Marquee } from "@/components/ui/marquee";
import { partners, type Img } from "@/content/home";

import { PartnerDrift } from "./partners/partner-drift";

function PartnerLogo({ logo }: { logo: Img }) {
  return (
    <Image
      {...logo}
      alt={logo.alt}
      sizes="(min-width: 1024px) 150px, 110px"
      className="h-auto w-[110px] shrink-0 mix-blend-multiply grayscale hover:grayscale-0 lg:w-[150px]"
    />
  );
}

export function Partners() {
  const titleId = `${partners.id}-title`;
  const logoRows = [partners.logos.slice(0, 6), partners.logos.slice(6)];

  return (
    <Section
      id={partners.id}
      aria-labelledby={titleId}
      contained={false}
      className="border-t border-line bg-paper"
    >
      <SectionHeading id={titleId} heading={partners.heading} align="center" className="container-page" />
      <PartnerDrift>
        {logoRows.map((logos, index) => (
          <Marquee
            key={logos[0].src}
            reverse={index === 1}
            pauseOnHover
            repeat={5}
            className={`p-0 [--gap:24px] lg:[--gap:40px] ${index === 1 ? "[--duration:48s]" : "[--duration:40s]"}`}
          >
            {logos.map((logo) => <PartnerLogo key={logo.src} logo={logo} />)}
          </Marquee>
        ))}
      </PartnerDrift>
      <div className="container-page mt-6 space-y-2 motion-safe:sr-only">
        {logoRows.map((logos) => (
          <ul key={logos[0].src} role="list" className="flex flex-wrap justify-center gap-x-6 gap-y-2 lg:gap-x-10">
            {logos.map((logo) => (
              <li key={logo.src}><PartnerLogo logo={logo} /></li>
            ))}
          </ul>
        ))}
      </div>
    </Section>
  );
}
