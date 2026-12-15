"use client";

import { useEffect } from "react";

/**
 * Keeps one FAQ answer open at all times: a click (or Enter/Space) on the summary of the
 * answer that is already open is ignored, so it only closes when another one opens
 * (the <details name> group handles that).
 */
export function FaqKeepOpen({ id }: { id: string }) {
  useEffect(() => {
    const root = document.getElementById(id);
    if (!root) return;
    const onClick = (e: MouseEvent) => {
      const summary = (e.target as HTMLElement).closest("summary");
      const details = summary?.parentElement;
      if (details instanceof HTMLDetailsElement && details.open) e.preventDefault();
    };
    root.addEventListener("click", onClick);
    return () => root.removeEventListener("click", onClick);
  }, [id]);

  return null;
}
