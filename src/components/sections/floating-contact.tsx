import { SiLine, SiWhatsapp } from "@icons-pack/react-simple-icons";
import { MapPin, Phone } from "lucide-react";
import { nav, site } from "@/content/home";
import { ContactDock } from "./floating-contact/contact-dock";
import styles from "./floating-contact/contact-dock.module.css";

const icons = { phone: Phone, map: MapPin, line: SiLine, whatsapp: SiWhatsapp };
const contactLabel = nav.right.find(({ href }) => href === "#store")!.label;

export function FloatingContact() {
  return (
    <ContactDock label={contactLabel}>
      {site.contacts.map(({ kind, href, label }) => {
        const Icon = icons[kind];

        return (
          <li key={kind} className={styles.item}>
            <a
              href={href}
              aria-label={label}
              target={kind === "phone" ? undefined : "_blank"}
              rel={kind === "phone" ? undefined : "noopener"}
              className="relative grid size-12 place-items-center rounded-full bg-deep-blue text-light-green hover:bg-light-green hover:text-deep-blue focus-visible:bg-light-green focus-visible:text-deep-blue focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-blue lg:focus-visible:outline-light-green"
            >
              <Icon aria-hidden="true" size={20} color="currentColor" />
              <span
                aria-hidden="true"
                className={`${styles.chip} pointer-events-none absolute top-1/2 right-full mr-3 w-max max-w-[calc(100vw-6rem-env(safe-area-inset-right)-env(safe-area-inset-left))] -translate-y-1/2 rounded-full bg-paper px-4 py-2 text-left text-[13px] leading-5 font-semibold text-deep-blue shadow-sm lg:mr-[18px]`}
              >
                {label}
              </span>
            </a>
          </li>
        );
      })}
    </ContactDock>
  );
}
