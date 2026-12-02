import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { about } from "@/content/home";
import { AboutScene } from "./about/about-scene";

export function About() {
  const titleId = `${about.id}-title`;

  return (
    <Section id={about.id} aria-labelledby={titleId}>
      <AboutScene
        wordmark={about.wordmark}
        paragraphs={about.body}
        heading={
          <>
            <div aria-hidden="true" className="mb-3 h-[2px] w-12 bg-orange" />
            <SectionHeading id={titleId} eyebrow={about.tagline} heading={about.heading} />
          </>
        }
        action={
          <a
            href={about.more.href}
            className="group inline-flex min-h-12 items-center gap-5 rounded-full bg-deep-blue px-6 py-3 text-sm font-medium text-paper hover:bg-ink"
          >
            {about.more.label}
            <ArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </a>
        }
        collage={
          <Image
            src={about.image.src}
            alt={about.image.alt}
            width={about.image.width}
            height={about.image.height}
            sizes="(min-width: 1320px) 552px, (min-width: 1024px) 43vw, (min-width: 640px) 552px, calc(100vw - 40px)"
            className="h-auto w-full bg-sand"
          />
        }
        script={
          <Image
            src={about.script.src}
            alt={about.script.alt}
            width={about.script.width}
            height={about.script.height}
            sizes="(min-width: 1320px) 1240px, (min-width: 1024px) calc(100vw - 80px), calc(100vw - 40px)"
            className="h-auto w-full"
          />
        }
      />
    </Section>
  );
}
