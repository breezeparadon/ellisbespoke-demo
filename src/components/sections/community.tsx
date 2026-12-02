import Image from "next/image";

import { InstagramIcon } from "@/components/shared/instagram-icon";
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
              className="h-full w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-expo motion-safe:group-hover/look:scale-[1.04] motion-safe:group-focus-visible/look:scale-[1.04]"
            />
            <span
              aria-hidden="true"
              className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-paper/90 px-3 py-2 text-xs font-semibold text-deep-blue backdrop-blur-sm group-hover/look:bg-light-green group-focus-visible/look:bg-light-green"
            >
              <InstagramIcon className="size-4 shrink-0" />
              {community.chip}
            </span>
          </a>
        ))}
      </LookGrid>
    </Section>
  );
}
