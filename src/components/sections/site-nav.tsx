import { EllisLogo } from "@/components/shared/ellis-logo";
import { nav, site } from "@/content/home";
import { NavBar } from "./site-nav/nav-bar";
import { MobileMenu } from "./site-nav/mobile-menu";

const linkClass = "flex min-h-11 items-center whitespace-nowrap text-[0.6875rem] font-semibold uppercase tracking-[0.09em] group-data-[compact=true]/header:text-ink decoration-orange decoration-2 underline-offset-4 hover:underline focus-visible:underline active:underline";

export function SiteNav() {
  return (
    <NavBar>
      <nav className="container-page grid h-[4.5rem] grid-cols-[1fr_auto_1fr] items-center gap-4">
        <ul className="hidden items-center gap-3 lg:flex xl:gap-5">
          {nav.left.map(({ label, href }) => (
            <li key={label}><a href={href} className={linkClass}>{label}</a></li>
          ))}
        </ul>
        <a
          href="#top"
          aria-label={`${site.name} home`}
          className="col-start-2 row-start-1 group-data-[compact=true]/header:text-deep-blue motion-safe:transition-colors motion-safe:duration-[400ms]"
        >
          <EllisLogo aria-hidden="true" className="h-[18px] w-auto lg:h-[22px]" />
        </a>
        <div className="col-start-3 row-start-1 flex items-center justify-end gap-5">
          <ul className="hidden items-center gap-5 lg:flex">
            {nav.right.map(({ label, href }) => (
              <li key={label}><a href={href} className={linkClass}>{label}</a></li>
            ))}
          </ul>
          <span className="hidden rounded-full border border-current px-2.5 py-0.5 text-[0.625rem] font-semibold tracking-[0.08em] lg:inline-block">EN</span>
          <MobileMenu />
        </div>
      </nav>
    </NavBar>
  );
}
