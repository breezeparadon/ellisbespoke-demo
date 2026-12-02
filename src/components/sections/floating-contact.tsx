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
              target={kind === "phone" ? undefined : "_blank"}
              rel={kind === "phone" ? undefined : "noopener"}
              className="flex min-h-11 w-full items-center gap-3 rounded-xl px-3 text-sm text-ink hover:bg-sand focus-visible:bg-sand focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-deep-blue"
            >
              <Icon aria-hidden="true" size={18} color="currentColor" className="shrink-0 text-deep-blue" />
              {label}
            </a>
          </li>
        );
      })}
    </ContactDock>
  );
}
