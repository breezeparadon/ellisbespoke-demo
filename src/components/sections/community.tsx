import { ArrowUpRight } from "lucide-react";
import Image from "next/image";

import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { community } from "@/content/home";

import { LookGrid } from "./community/look-grid";

const instagramLabel = "View on Instagram";

export function Community() {
  const titleId = `${community.id}-title`;

  return (
    <Section id={community.id} aria-labelledby={titleId} className="bg-paper">
      <div className="mx-auto max-w-2xl text-center">
        <p className="mb-3 text-sm font-semibold tracking-[0.18em] text-orange uppercase">{community.eyebrow}</p>
        <SectionHeading id={titleId} heading={community.heading} align="center" />
        <p className="mt-5 text-[0.9375rem] leading-relaxed text-stone sm:text-base">{community.body}</p>
      </div>
      <LookGrid>
        {community.posts.map(({ href, image }) => (
          <a
            key={href}
            href={href}
            target="_blank"
            rel="noopener"
            aria-label={image.alt.replace(`${community.eyebrow} on Instagram`, instagramLabel)}
            className="group/look relative block aspect-[2/3] overflow-hidden bg-sand focus-visible:z-10"
          >
            <Image
              {...image}
              alt={image.alt}
              sizes="(min-width: 1320px) 292px, (min-width: 1024px) calc((100vw - 152px) / 4), calc((100vw - 56px) / 2)"
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-expo motion-safe:group-hover/look:scale-[1.04]"
            />
            <span aria-hidden="true" className="absolute right-2 bottom-2 left-2 flex min-h-9 items-center justify-between gap-1.5 bg-deep-blue/70 px-2.5 py-2 text-xs font-medium text-light-green opacity-0 group-focus-visible/look:opacity-100 group-hover/look:opacity-100 motion-safe:transition-opacity motion-safe:duration-500 motion-safe:ease-expo sm:right-3 sm:bottom-3 sm:left-3 sm:px-3">
              {instagramLabel}
              <ArrowUpRight className="size-4 shrink-0" />
            </span>
          </a>
        ))}
      </LookGrid>
    </Section>
  );
}
