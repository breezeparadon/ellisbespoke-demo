import { MapPin, MessageCircle, MessageCircleMore, Phone } from "lucide-react";
import { nav, site } from "@/content/home";
import { ContactDock } from "./floating-contact/contact-dock";

const icons = { phone: Phone, line: MessageCircleMore, whatsapp: MessageCircle, map: MapPin };
const contactLabel = nav.right.find(({ href }) => href === "#store")!.label;

export function FloatingContact() {
  return (
    <ContactDock label={contactLabel}>
      {site.contacts.map(({ kind, href, label }) => {
        const Icon = icons[kind];

        return (
          <li key={kind}>
            <a
              href={href}
              aria-label={label}
              target={kind === "phone" ? undefined : "_blank"}
              rel={kind === "phone" ? undefined : "noopener"}
              className="grid size-12 place-items-center rounded-full border border-line bg-paper text-deep-blue shadow-sm hover:bg-deep-blue hover:text-light-green lg:size-14"
            >
              <Icon aria-hidden="true" className="size-5" strokeWidth={1.6} />
            </a>
          </li>
        );
      })}
    </ContactDock>
  );
}
