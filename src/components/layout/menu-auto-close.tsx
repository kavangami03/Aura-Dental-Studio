"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Desktop dropdowns open on hover and on keyboard focus (CSS). Browsers can keep a link
 * focused (and count it as keyboard focus) after a click or a page change, which would pin
 * a menu open. This clears that focus when the pointer leaves a menu, on Escape, and after
 * every navigation, so a menu is only ever open while it is hovered or being tabbed through.
 */
export function MenuAutoClose() {
  const pathname = usePathname();

  useEffect(() => {
    const items = document.querySelectorAll<HTMLLIElement>('nav[aria-label="Main"] > ul > li');
    const blurInside = (el: Element) => {
      const active = document.activeElement;
      if (active instanceof HTMLElement && el.contains(active)) active.blur();
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === "mouse") blurInside(e.currentTarget as Element);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      items.forEach(blurInside);
    };
    items.forEach((li) => li.addEventListener("pointerleave", onLeave));
    document.addEventListener("keydown", onKey);
    return () => {
      items.forEach((li) => li.removeEventListener("pointerleave", onLeave));
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  // After a page change, drop focus left on the link that was clicked.
  useEffect(() => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && active.closest('nav[aria-label="Main"]')) active.blur();
  }, [pathname]);

  return null;
}
