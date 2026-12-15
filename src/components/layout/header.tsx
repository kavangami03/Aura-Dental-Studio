import Link from "next/link";
import { ChevronDown, Phone } from "lucide-react";
import { site } from "@/config/site";
import { entriesIn, groups } from "@/content/site-map";
import { Button } from "@/components/ui/button";
import { MobileMenu } from "./mobile-menu";
import { Wordmark } from "./wordmark";

/**
 * Server component. Desktop dropdowns open on hover and on keyboard focus (focus-within),
 * so every link stays reachable with Tab. ≤1199px uses the mobile menu.
 */
export function Header() {
  return (
    <header className="sticky top-0 z-50 h-header border-b border-line bg-canvas/90 backdrop-blur-md">
      <div className="container-site flex h-full items-center justify-between gap-6">
        <Wordmark />

        <nav aria-label="Main" className="max-bp1200:hidden">
          <ul className="flex items-center gap-1">
            {groups.map((group) => (
              <li key={group.key} className="group relative">
                <Link
                  href={group.hub ?? "/"}
                  className="inline-flex min-h-11 items-center gap-1 rounded-btn px-3.5 text-small font-medium text-ink transition-colors hover:bg-surface-2"
                >
                  {group.label}
                  <ChevronDown
                    aria-hidden
                    className="size-3.5 text-muted transition-transform duration-300 group-focus-within:rotate-180 group-hover:rotate-180"
                  />
                </Link>
                <div className="invisible absolute top-full left-0 pt-3 opacity-0 transition-[opacity,visibility] duration-200 group-focus-within:visible group-focus-within:opacity-100 group-hover:visible group-hover:opacity-100">
                  <ul className="w-76 rounded-card border border-line bg-surface p-2 shadow-lift">
                    {entriesIn(group.key).map((entry) => (
                      <li key={entry.slug}>
                        <Link
                          href={`/${entry.slug}`}
                          className="flex min-h-11 items-center rounded-[0.75rem] px-3.5 text-small text-copy transition-colors hover:bg-surface-2 hover:text-ink"
                        >
                          {entry.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
            <li>
              <Link
                href="/contact"
                className="inline-flex min-h-11 items-center rounded-btn px-3.5 text-small font-medium text-ink transition-colors hover:bg-surface-2"
              >
                Contact
              </Link>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button href={site.phoneHref} size="sm" className="max-bp576:hidden">
            <Phone aria-hidden />
            {site.contact.phone}
          </Button>
          <MobileMenu />
        </div>
      </div>
    </header>
  );
}
