import { nav, site } from "@/content/home";
import { NavBar } from "./site-nav/nav-bar";
import { MobileMenu } from "./site-nav/mobile-menu";

const linkClass = "flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-[0.09em] underline-offset-4 hover:underline";

export function SiteNav() {
  return (
    <NavBar>
      <nav className="container-page grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <ul className="hidden items-center gap-3 lg:flex xl:gap-5">
          {nav.left.map(({ label, href }) => (
            <li key={href}><a href={href} className={linkClass}>{label}</a></li>
          ))}
        </ul>
        <a
          href="#top"
          aria-label={`${site.name} home`}
          className="col-start-2 row-start-1 font-sans text-2xl font-semibold tracking-[0.3em] group-data-[compact=true]/header:tracking-[0.04em] -translate-x-[0.15em] group-data-[compact=true]/header:-translate-x-[0.02em] motion-safe:transition-[translate,letter-spacing] motion-safe:duration-[400ms]"
        >
          {site.name}
        </a>
        <div className="col-start-3 row-start-1 flex items-center justify-end gap-5">
          <ul className="hidden items-center gap-5 lg:flex">
            {nav.right.map(({ label, href }) => (
              <li key={href}><a href={href} className={linkClass}>{label}</a></li>
            ))}
          </ul>
          <span className="hidden rounded-full border border-current px-2.5 py-0.5 text-[0.625rem] font-semibold tracking-[0.08em] lg:inline-block">EN</span>
          <MobileMenu />
        </div>
      </nav>
    </NavBar>
  );
}
