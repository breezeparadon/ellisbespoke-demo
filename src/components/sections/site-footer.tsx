import { nav, site } from "@/content/home";

const footerLink = "inline-flex min-h-10 items-center underline-offset-4 hover:underline";

export function SiteFooter() {
  return (
    <footer className="relative z-0 bg-lime text-ink focus-within:z-20 motion-safe:lg:[@media(min-height:44rem)]:sticky motion-safe:lg:[@media(min-height:44rem)]:bottom-0">
      <div className="container-page pb-24 pt-10 lg:pb-8 lg:pt-12">
        <p
          aria-hidden="true"
          className="mb-8 text-center font-sans text-[clamp(6rem,18vw,15rem)] font-semibold leading-[0.9] tracking-[0.04em] lg:mb-10"
        >
          {site.name}
        </p>
        <div className="grid gap-x-12 gap-y-4 border-y border-ink/25 py-5 lg:grid-cols-[1fr_2fr] lg:pr-20">
          <address className="max-w-xs text-sm leading-relaxed not-italic">
            <span className="block">{site.address.full}</span>
            <a href={site.phone.href} className={footerLink}>{site.phone.display}</a>
          </address>
          <div className="lg:justify-self-end">
            <nav aria-label={site.legalName}>
              <ul className="flex flex-wrap gap-x-5 text-xs font-semibold uppercase tracking-wider lg:justify-end">
                {[...nav.left, ...nav.right].map(({ href, label }) => (
                  <li key={href}><a href={href} className={footerLink}>{label}</a></li>
                ))}
              </ul>
            </nav>
            <ul className="flex flex-wrap gap-x-5 text-sm lg:justify-end">
              {site.contacts.filter(({ kind }) => kind !== "phone").map(({ href, label }) => (
                <li key={href}>
                  <a href={href} target="_blank" rel="noopener" className={footerLink}>{label}</a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <p className="mt-5 text-xs">{site.copyright}</p>
      </div>
    </footer>
  );
}
