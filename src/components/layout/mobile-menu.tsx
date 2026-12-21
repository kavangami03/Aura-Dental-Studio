"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, m } from "motion/react";
import { useLenis } from "lenis/react";
import { CalendarCheck, ChevronDown, Menu, Phone, X } from "lucide-react";
import { site } from "@/config/site";
import { appointmentCta, mainNav, type NavLink } from "@/content/site-map";
import { ease } from "@/lib/motion";
import { Button } from "@/components/ui/button";

const noop = () => () => {};

/**
 * Accessible full-screen menu for ≤1199px: Esc closes, scroll locks, focus moves in and back.
 * The panel is portalled to <body>: the header's backdrop-filter makes it the containing block
 * for fixed children, which would otherwise collapse the panel to the header's height.
 */
export function MobileMenu() {
  const [open, setOpen] = useState(false);
  const id = useId();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const lenis = useLenis();
  const mounted = useSyncExternalStore(
    noop,
    () => true,
    () => false,
  );

  useEffect(() => {
    if (!open) return;
    const toggle = toggleRef.current;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a, summary, button")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      toggle?.focus();
    };
  }, [open, lenis]);

  const close = () => setOpen(false);

  return (
    <>
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls={id}
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((v) => !v)}
        className="hidden size-11 items-center justify-center rounded-btn text-ink transition-colors hover:bg-surface-2 max-bp1200:inline-flex"
      >
        {open ? <X aria-hidden className="size-6" /> : <Menu aria-hidden className="size-6" />}
      </button>

      {mounted &&
        createPortal(
          <AnimatePresence>
            {open && (
              <m.div
                ref={panelRef}
                id={id}
                role="dialog"
                aria-modal="true"
                aria-label="Menu"
                initial={{ opacity: 0, y: -12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35, ease: ease.out }}
                className="fixed inset-x-0 top-header bottom-0 z-40 overflow-y-auto bg-canvas"
                data-lenis-prevent
              >
                <nav
                  aria-label="Mobile"
                  className="container-site flex min-h-full flex-col gap-8 py-8"
                >
                  <ul className="flex flex-col">
                    {mainNav.map((menu) => (
                      <li key={menu.href} className="border-b border-line">
                        {menu.items || menu.mega ? (
                          <details className="group">
                            <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between text-h5 font-medium text-ink [&::-webkit-details-marker]:hidden">
                              {menu.label}
                              <ChevronDown
                                aria-hidden
                                className="size-5 text-muted transition-transform group-open:rotate-180"
                              />
                            </summary>
                            {menu.items && <SubLinks links={menu.items} onNavigate={close} />}
                            {menu.mega?.map((g) => (
                              <div key={g.title} className="pb-2">
                                <p className="pt-2 pl-4 type-eyebrow">{g.title}</p>
                                <SubLinks links={g.items} onNavigate={close} />
                              </div>
                            ))}
                          </details>
                        ) : (
                          <Link
                            href={menu.href}
                            onClick={close}
                            className="flex min-h-14 items-center text-h5 font-medium text-ink"
                          >
                            {menu.label}
                          </Link>
                        )}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-col gap-3">
                    <Button href={appointmentCta.href} size="lg" onClick={close} className="w-full">
                      <CalendarCheck aria-hidden />
                      {appointmentCta.label}
                    </Button>
                    <Button
                      href={site.phoneHref}
                      size="lg"
                      variant="outline"
                      onClick={close}
                      className="w-full"
                    >
                      <Phone aria-hidden />
                      Call {site.contact.phone}
                    </Button>
                    <p className="type-small">{site.contact.address}</p>
                  </div>
                </nav>
              </m.div>
            )}
          </AnimatePresence>,
          document.body,
        )}
    </>
  );
}

function SubLinks({ links, onNavigate }: { links: NavLink[]; onNavigate: () => void }) {
  return (
    <ul className="pb-2">
      {links.map((l) => (
        <li key={l.label}>
          <Link
            href={l.href}
            onClick={onNavigate}
            className="flex min-h-11 items-center pl-4 text-body text-copy hover:text-ink"
          >
            {l.label}
          </Link>
          {l.children && (
            <ul className="ml-4 border-l border-line">
              {l.children.map((c) => (
                <li key={c.label}>
                  <Link
                    href={c.href}
                    onClick={onNavigate}
                    className="flex min-h-11 items-center pl-4 text-body text-copy hover:text-ink"
                  >
                    {c.label}
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </li>
      ))}
    </ul>
  );
}
