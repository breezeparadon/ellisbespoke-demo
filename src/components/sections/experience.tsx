import Image from "next/image";
import { Section } from "@/components/shared/section";
import { SectionHeading } from "@/components/shared/section-heading";
import { experience } from "@/content/home";
import { ExperienceStack } from "./experience/experience-stack";

export function Experience() {
  const titleId = `${experience.id}-title`;

  return (
    <Section id={experience.id} aria-labelledby={titleId}>
      <ExperienceStack
        heading={<SectionHeading id={titleId} eyebrow={experience.eyebrow} heading={experience.heading} />}
        frames={experience.items.map(({ title, image }) => ({
          title,
          photo: (
            <Image
              src={image.src}
              alt={image.alt}
              width={image.width}
              height={image.height}
              sizes="(min-width: 1024px) and (prefers-reduced-motion: no-preference) and (scripting: enabled) min(54svh, 654px, calc(55.556vw - 80px)), (min-width: 1320px) 608px, (min-width: 1024px) calc((100vw - 104px) / 2), (min-width: 640px) calc((100vw - 64px) / 2), calc((100vw - 56px) / 2)"
              className="block h-auto w-full bg-sand"
            />
          ),
        }))}
      />
    </Section>
  );
}
