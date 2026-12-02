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
        align="center"
        className="mx-auto max-w-[38rem] text-balance"
      />
      <StepsTimeline
        steps={steps.map(({ title, body, icon }, index) => ({
          title,
          icon: (
            <Image
              src={icon}
              alt=""
              width={index < 2 ? 64 : 65}
              height={64}
              sizes="40px"
              className="size-10 object-contain"
            />
          ),
          copy: (
            <>
              <p aria-hidden="true" className="mb-3 inline-block rounded-full bg-ink px-3 py-1 text-xs font-medium tracking-[0.18em] text-orange uppercase">
                {`Step ${index + 1}`}
              </p>
              <h3 className="font-display text-2xl">{title}</h3>
              <p className="mx-auto mt-3 max-w-[30ch] text-[0.9375rem] leading-[1.7] text-stone">{body}</p>
            </>
          ),
        }))}
      />
    </Section>
  );
}
