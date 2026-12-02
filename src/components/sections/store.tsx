import { ArrowRight, MapPin } from "lucide-react";
import Image from "next/image";

import { Section } from "@/components/shared/section";
import { site, store } from "@/content/home";

import { StoreScene } from "./store/store-scene";

export function Store() {
  const titleId = `${store.id}-title`;
  const directionsHref = site.contacts.find(({ kind }) => kind === "map")?.href;

  return (
    <Section id={store.id} aria-labelledby={titleId} contained={false} padded={false}>
      <StoreScene
        photo={
          <Image
            {...store.image}
            alt={store.image.alt}
            sizes="100vw"
            className="absolute inset-0 h-full w-full object-cover"
          />
        }
      >
        <p className="eyebrow mb-4 text-paper">{store.eyebrow}</p>
        <h2 id={titleId} className="mx-auto max-w-[22ch] text-balance text-[clamp(2rem,3.6vw,3.25rem)] text-paper">
          {store.heading}
        </h2>
        <address className="mx-auto mt-6 flex w-fit max-w-xl items-center gap-2 rounded-full border border-cream/40 bg-paper/10 px-4 py-2.5 text-sm not-italic sm:px-5">
          <MapPin aria-hidden="true" className="size-4 shrink-0" />
          {site.address.full}
        </address>
        <div className="mx-auto mt-6 flex max-w-48 flex-col justify-center gap-3 sm:max-w-none sm:flex-row">
          {store.actions.map(({ href, label }) => {
            const isDirections = href === directionsHref;

            return (
              <a
                key={label}
                href={href}
                target={isDirections ? "_blank" : undefined}
                rel={isDirections ? "noopener" : undefined}
                className="group/action inline-flex min-h-12 items-center justify-between gap-4 rounded-full bg-paper px-5 py-2.5 text-sm font-medium text-ink hover:bg-light-green hover:text-deep-blue sm:min-w-40"
              >
                {label}
                <ArrowRight aria-hidden="true" className="size-4 motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-expo motion-safe:group-hover/action:translate-x-1" />
              </a>
            );
          })}
        </div>
      </StoreScene>
    </Section>
  );
}
