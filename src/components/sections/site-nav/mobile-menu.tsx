"use client";

import { Menu, X } from "lucide-react";
import { Dialog } from "radix-ui";
import { useEffect, useState } from "react";
import { EllisLogo } from "@/components/shared/ellis-logo";
import { nav, site } from "@/content/home";

const links = [...nav.left, ...nav.right];
const iconButton = "grid size-11 place-items-center rounded-full border border-current";

export function MobileMenu() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 64rem)");
    const closeOnDesktop = () => { if (desktop.matches) setOpen(false); };
    desktop.addEventListener("change", closeOnDesktop);
    return () => desktop.removeEventListener("change", closeOnDesktop);
  }, []);

  return (
    <Dialog.Root open={open} onOpenChange={setOpen}>
      <Dialog.Trigger aria-label="Menu" className={`${iconButton} lg:hidden`}>
        <Menu aria-hidden="true" className="size-5" />
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-60 bg-ink/60" />
        <Dialog.Content
          aria-describedby={undefined}
          className="fixed inset-0 z-70 overflow-y-auto overscroll-contain bg-paper text-ink motion-safe:duration-500 motion-safe:ease-expo motion-safe:data-[state=open]:animate-in motion-safe:data-[state=open]:slide-in-from-top-4 motion-safe:data-[state=open]:fade-in motion-safe:data-[state=closed]:animate-out motion-safe:data-[state=closed]:fade-out"
        >
          <div className="container-page">
            <div className="flex h-[4.5rem] items-center justify-between border-b border-line">
              <Dialog.Title>
                <span className="sr-only">{site.name}</span>
                <EllisLogo aria-hidden="true" className="h-[18px] w-auto text-deep-blue" />
              </Dialog.Title>
              <Dialog.Close aria-label="Close menu" className={iconButton}>
                <X aria-hidden="true" className="size-5" />
              </Dialog.Close>
            </div>
            <nav aria-label="Menu" className="mx-auto max-w-lg py-8">
              <ul>
                {links.map(({ href, label }) => (
                  <li key={label} className="border-b border-line">
                    <Dialog.Close asChild>
                      <a href={href} className="block py-2 font-display text-[clamp(1.75rem,5vw,2.5rem)] leading-tight decoration-orange decoration-2 underline-offset-4 hover:underline focus-visible:underline active:underline">
                        {label}
                      </a>
                    </Dialog.Close>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
