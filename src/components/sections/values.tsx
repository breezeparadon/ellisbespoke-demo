import Image from "next/image";
import { Section } from "@/components/shared/section";
import { values } from "@/content/home";
import { ValueCard } from "./values/value-card";

export function Values() {
  const titleId = `${values.id}-title`;

  return (
    <Section id={values.id} aria-labelledby={titleId} className="bg-linear-to-b from-paper to-sand">
      <h2 id={titleId} className="text-center text-[1.75rem] text-ink">{values.heading}</h2>
      <ul role="list" className="mt-9 grid gap-7 border-t border-line pt-8 md:grid-cols-3 lg:mt-12 lg:gap-12 lg:pt-10">
        {values.items.map((item, index) => (
          <ValueCard
            key={item.title}
            index={index}
            icon={<Image src={item.icon} alt="" width={64} height={65} sizes="48px" className="h-auto w-12" />}
          >
            <h3 className="font-sans text-sm leading-snug font-semibold tracking-[0.1em] text-ink uppercase">{item.title}</h3>
            <p className="mt-2 max-w-[34ch] text-[0.9375rem] leading-[1.7] text-stone">{item.body}</p>
          </ValueCard>
        ))}
      </ul>
    </Section>
  );
}
