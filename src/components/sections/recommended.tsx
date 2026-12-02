import Image from "next/image";
import { ArrowRight } from "lucide-react";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { recommended } from "@/content/home";

import { CollectionRail, RailCard, RailImage } from "./recommended/collection-rail";

export function Recommended() {
  const { id, eyebrow, heading, more, products } = recommended;

  return (
    <Section
      id={id}
      aria-labelledby={`${id}-title`}
      contained={false}
      padded={false}
      className="z-10 bg-paper motion-safe:lg:-mt-[20svh]"
    >
      <CollectionRail
        heading={
          <>
            <SectionHeading id={`${id}-title`} eyebrow={eyebrow} heading={heading} />
            <a
              href={more.href}
              className="group mt-6 inline-flex min-h-11 w-fit items-center gap-3 border-b border-line text-sm font-medium hover:border-deep-blue hover:text-deep-blue"
            >
              {more.label}
              <ArrowRight
                aria-hidden
                size={16}
                className="motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-expo motion-safe:group-hover:translate-x-1"
              />
            </a>
          </>
        }
      >
        {products.map(({ name, type, href, image }, index) => {
          const nameId = `${id}-product-${index + 1}`;

          return (
            <RailCard key={name}>
              <a href={href} className="group block rounded-lg" aria-labelledby={nameId}>
                <RailImage>
                  <Image
                    src={image.src}
                    alt={image.alt}
                    width={image.width}
                    height={image.height}
                    sizes="(min-width: 1024px) 30vw, 78vw"
                    className="h-full w-full object-cover"
                  />
                </RailImage>
                <div className="px-1 pt-4">
                  <p className="eyebrow mb-2 text-deep-blue">{type}</p>
                  <h3
                    id={nameId}
                    className="font-display text-xl decoration-1 underline-offset-4 group-hover:underline group-focus-visible:underline"
                  >
                    {name}
                  </h3>
                </div>
              </a>
            </RailCard>
          );
        })}
      </CollectionRail>
    </Section>
  );
}
