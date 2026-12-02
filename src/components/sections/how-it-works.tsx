import Image from "next/image";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { howItWorks } from "@/content/home";

import { StepsTimeline } from "./how-it-works/steps-timeline";

export function HowItWorks() {
  const { id, eyebrow, heading, steps } = howItWorks;

  return (
    <Section id={id} aria-labelledby={`${id}-title`} className="border-t border-line bg-paper">
      <SectionHeading
        id={`${id}-title`}
        eyebrow={eyebrow}
        heading={heading}
        className="max-w-[38rem] text-balance"
      />
      <StepsTimeline>
        {steps.map(({ title, body, icon }, index) => (
          <div key={title}>
            <Image
              src={icon}
              alt=""
              width={index % 2 === 0 ? 64 : 65}
              height={64}
              sizes="64px"
              className="mb-5 size-16 object-contain"
            />
            <h3 className="font-display text-2xl">{title}</h3>
            <p className="mt-3 max-w-[33ch] text-[0.9375rem] text-stone">{body}</p>
          </div>
        ))}
      </StepsTimeline>
    </Section>
  );
}
