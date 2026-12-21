import Link from "next/link";
import {
  Activity,
  ArrowRight,
  CalendarCheck,
  ChevronDown,
  Crown,
  MessageCircleQuestionMark,
  Phone,
  ShieldPlus,
  Siren,
  Sparkles,
  Stethoscope,
  Users,
  type LucideIcon,
} from "lucide-react";
import { site } from "@/config/site";
import {
  appointmentCta,
  mainNav,
  type NavGroup,
  type NavIcon,
  type NavLink,
  type NavMenu,
} from "@/content/site-map";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { MobileMenu } from "./mobile-menu";
import { Suspense } from "react";
import { MenuAutoClose } from "./menu-auto-close";
import { Wordmark } from "./wordmark";

const topLink =
  "inline-flex min-h-11 items-center gap-1 rounded-btn px-3.5 text-small font-medium text-ink transition-colors hover:bg-surface-2 max-bp1400:px-2.5";
const subLink =
  "flex min-h-11 items-center rounded-[0.75rem] px-3.5 text-small text-copy transition-colors hover:bg-surface-2 hover:text-ink";
const panel =
  "invisible absolute top-full pt-1 opacity-0 transition-[opacity,visibility] duration-200 group-has-[:focus-visible]:visible group-has-[:focus-visible]:opacity-100 group-hover:visible group-hover:opacity-100";

/**
 * Server component. Menu structure follows the client's reference site: Smile Gallery,
 * Implant Services, Family Dentistry (mega menu), About Us, Patient Info, then "Request
 * Appointment" (the phone number sits in the top bar above). Dropdowns open on hover and on
 * keyboard focus (:focus-visible), so every link stays reachable with Tab, while a mouse click
 * never pins a menu open: it closes as soon as the pointer leaves. ≤1199px uses the mobile menu.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 h-header border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="container-site flex h-full items-center justify-between gap-6">
        <Wordmark />

        <Suspense fallback={null}>
          <MenuAutoClose />
        </Suspense>
        <nav aria-label="Main" className="h-full max-bp1200:hidden">
          <ul className="flex h-full gap-1">
            {mainNav.map((menu) => {
              const hasMenu = Boolean(menu.items || menu.mega);
              const sectioned = Boolean(menu.items?.some((i) => i.section));
              return (
                <li
                  key={menu.href}
                  className={cn(
                    "group flex items-center",
                    menu.mega || sectioned ? "static" : "relative",
                  )}
                >
                  <Link href={menu.href} className={topLink}>
                    {menu.label}
                    {hasMenu && (
                      <ChevronDown
                        aria-hidden
                        className="size-3.5 text-muted transition-transform duration-300 group-hover:rotate-180 group-has-[:focus-visible]:rotate-180"
                      />
                    )}
                  </Link>

                  {sectioned && menu.items && (
                    <div className={cn(panel, "left-1/2 -translate-x-1/2")}>
                      <SectionPanel menu={menu} items={menu.items} />
                    </div>
                  )}

                  {menu.items && !sectioned && (
                    <div className={cn(panel, "left-0")}>
                      <ul
                        className={cn(
                          "rounded-card border border-line bg-surface p-2 shadow-lift",
                          menu.items.length > 7 ? "w-[34rem] columns-2 gap-2" : "w-72",
                        )}
                      >
                        {menu.items.map((item) => (
                          <li key={item.label} className="break-inside-avoid">
                            <Link href={item.href} className={subLink}>
                              {item.label}
                            </Link>
                            {item.children && (
                              <ul className="mb-1 ml-3.5 border-l border-line">
                                {item.children.map((c) => (
                                  <li key={c.label}>
                                    <Link href={c.href} className={cn(subLink, "min-h-9")}>
                                      {c.label}
                                    </Link>
                                  </li>
                                ))}
                              </ul>
                            )}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {menu.mega && (
                    <div
                      className={cn(
                        panel,
                        "left-1/2 w-[min(68rem,calc(100vw-2*var(--spacing-gutter)))] -translate-x-1/2",
                      )}
                    >
                      <MegaPanel menu={menu} groups={menu.mega} />
                    </div>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href={appointmentCta.href} size="sm" className="max-bp576:hidden">
            <CalendarCheck aria-hidden />
            {appointmentCta.label}
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}

function MenuSection({ title, links }: { title: string; links: NavLink[] }) {
  return (
    <div>
      <p className="flex items-center gap-3 px-3 pb-1.5 type-eyebrow text-eyebrow">
        {title}
        <span aria-hidden className="h-px flex-1 bg-line" />
      </p>
      <ul>
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="group/l flex gap-3 rounded-[0.75rem] px-3 py-2 transition-colors hover:bg-surface-2"
            >
              <span
                aria-hidden
                className="mt-[0.45rem] size-1.5 shrink-0 rotate-45 bg-accent transition-transform group-hover/l:scale-125"
              />
              <span className="min-w-0">
                <span className="block text-small font-semibold whitespace-nowrap text-ink">
                  {l.label}
                </span>
                {l.note && (
                  <span className="mt-0.5 block text-caption whitespace-nowrap text-muted">
                    {l.note}
                  </span>
                )}
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/**
 * Grouped dropdown (Implant Services): the first section fills the left column, the others
 * stack in the middle, and a navy card on the right links to the hub and the phone. Every link
 * shows its title and a one-line note, so visitors can tell the options apart without clicking.
 */
function SectionPanel({ menu, items }: { menu: NavMenu; items: NavLink[] }) {
  const sections: { title: string; links: NavLink[] }[] = [];
  for (const item of items) {
    const title = item.section ?? "More";
    const found = sections.find((s) => s.title === title);
    if (found) found.links.push(item);
    else sections.push({ title, links: [item] });
  }
  const [first, ...rest] = sections;
  const promo = menu.promo;

  return (
    <div className="grid w-max grid-cols-[auto_auto_15rem] gap-3 rounded-card border border-line bg-surface p-3 shadow-lift">
      <div className="py-2">{first && <MenuSection {...first} />}</div>
      <div className="flex flex-col gap-4 border-l border-line py-2 pl-3">
        {rest.map((s) => (
          <MenuSection key={s.title} {...s} />
        ))}
      </div>
      <div className="relative flex flex-col overflow-hidden rounded-[1rem] p-5 theme-brand">
        <svg
          aria-hidden
          viewBox="0 0 200 260"
          className="pointer-events-none absolute -right-10 -bottom-12 h-56 text-line"
          fill="none"
          stroke="currentColor"
        >
          <path d="M10 260V100a90 90 0 0 1 180 0v160" />
          <path d="M45 260V105a55 55 0 0 1 110 0v155" />
        </svg>
        <p className="relative type-eyebrow">{menu.label}</p>
        <p className="relative mt-3 font-display text-h4 leading-tight text-ink">
          {promo?.before} <em className="text-heading-em">{promo?.em}</em> {promo?.after}
        </p>
        <p className="relative mt-3 text-small text-copy">{promo?.text}</p>
        <div className="relative mt-auto flex flex-col gap-2 pt-6">
          <Link
            href={menu.href}
            className="inline-flex min-h-11 items-center justify-between gap-2 rounded-btn bg-primary px-4 text-small font-semibold whitespace-nowrap text-on-primary transition-colors hover:bg-primary-hover"
          >
            {promo?.cta ?? `Explore ${menu.label.toLowerCase()}`}{" "}
            <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink tabular-nums hover:underline"
          >
            <Phone aria-hidden className="size-4 text-heading-em" />
            {site.contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
}

const icons: Record<NavIcon, LucideIcon> = {
  wellness: ShieldPlus,
  family: Users,
  restorative: Crown,
  cosmetic: Sparkles,
  surgery: Stethoscope,
  conditions: Activity,
  emergency: Siren,
  questions: MessageCircleQuestionMark,
};

/**
 * Two-pane mega menu: a rail of categories on the left; the hovered (or keyboard-focused)
 * category's links fill the middle pane; a navy card on the right links to the hub and the
 * phone. The pane switching is pure CSS (.mega-* in globals.css): the first category shows
 * until another is hovered or focused.
 */
function MegaPanel({ menu, groups }: { menu: NavMenu; groups: NavGroup[] }) {
  return (
    <div className="relative grid min-h-[29.5rem] grid-cols-[15rem_minmax(0,1fr)_16rem] gap-3 rounded-card border border-line bg-surface p-3 shadow-lift">
      <ul className="mega-rail flex flex-col gap-0.5 rounded-[1rem] bg-surface-2 p-2">
        {groups.map((g) => {
          const Icon = icons[g.icon];
          return (
            <li key={g.title} className="mega-cat">
              <button
                type="button"
                className="mega-tab flex min-h-11 w-full items-center gap-3 rounded-[0.75rem] px-3 text-left text-small font-medium whitespace-nowrap text-copy transition-colors"
              >
                <Icon aria-hidden className="mega-tab-icon size-4.5 shrink-0 text-muted" />
                <span className="flex-1">{g.title}</span>
                <span className="mega-tab-count min-w-6 rounded-full px-1.5 text-center text-caption text-muted tabular-nums">
                  {g.items.length}
                </span>
              </button>

              <div className="mega-pane absolute inset-y-3 right-[17.5rem] left-[15.25rem] flex-col pt-3 pr-5 pl-10">
                <div className="border-b border-line pb-3">
                  <p className="font-display text-h4 leading-tight text-ink">{g.title}</p>
                  <p className="mt-1 text-small text-muted">{g.note}</p>
                </div>
                <ul className="mt-2 grid grid-cols-2 gap-x-3">
                  {g.items.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        className="group/l flex min-h-[2.375rem] items-center gap-2.5 rounded-[0.625rem] px-2.5 text-small whitespace-nowrap text-copy transition-colors hover:bg-surface-2 hover:text-ink"
                      >
                        <span
                          aria-hidden
                          className="size-1.5 shrink-0 rotate-45 bg-accent transition-transform group-hover/l:scale-125"
                        />
                        {item.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          );
        })}
      </ul>

      <div aria-hidden />

      <div className="relative flex flex-col overflow-hidden rounded-[1rem] p-5 theme-brand">
        <svg
          aria-hidden
          viewBox="0 0 200 260"
          className="pointer-events-none absolute -right-10 -bottom-12 h-64 text-line"
          fill="none"
          stroke="currentColor"
        >
          <path d="M10 260V100a90 90 0 0 1 180 0v160" />
          <path d="M45 260V105a55 55 0 0 1 110 0v155" />
        </svg>
        <p className="relative type-eyebrow">Aura Family & Implant</p>
        <p className="relative mt-3 font-display text-h4 leading-tight text-ink">
          One practice for the <em className="text-heading-em">whole family</em>
        </p>
        <p className="relative mt-3 text-small text-copy">
          Not sure which treatment you need? Start with a visit and we will talk it through.
        </p>
        <div className="relative mt-auto flex flex-col gap-2 pt-6">
          <Link
            href={menu.href}
            className="inline-flex min-h-11 items-center justify-between gap-2 rounded-btn bg-primary px-4 text-small font-semibold whitespace-nowrap text-on-primary transition-colors hover:bg-primary-hover"
          >
            Explore {menu.label.toLowerCase()} <ArrowRight aria-hidden className="size-4" />
          </Link>
          <a
            href={site.phoneHref}
            className="inline-flex min-h-11 items-center gap-2 text-small font-semibold text-ink tabular-nums hover:underline"
          >
            <Phone aria-hidden className="size-4 text-heading-em" />
            {site.contact.phone}
          </a>
        </div>
      </div>
    </div>
  );
}
