"use client";

import { useEffect, useRef, useState } from "react";
import { MapPin } from "lucide-react";

/**
 * Google Map that loads only when it comes near the screen (≈ one screen away), so the map's
 * scripts and tiles never compete with the page's hero photo. No click needed: by the time the
 * visitor scrolls to it, it is there. Until then a calm placeholder with the address shows.
 */
export function LazyMap({ title, src, label }: { title: string; src: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setShow(true);
          io.disconnect();
        }
      },
      { rootMargin: "600px 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="absolute inset-0">
      {show ? (
        <iframe
          title={title}
          src={src}
          referrerPolicy="no-referrer-when-downgrade"
          className="absolute inset-0 size-full border-0"
        />
      ) : (
        <div className="absolute inset-0 grid place-items-center bg-surface-2 text-center">
          <span className="flex flex-col items-center gap-2 px-6 text-small text-muted">
            <MapPin aria-hidden className="size-6 text-eyebrow" />
            {label}
          </span>
        </div>
      )}
    </div>
  );
}
