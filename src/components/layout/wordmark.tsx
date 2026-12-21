import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/aura-logo.png";
import logoLight from "@/assets/brand/aura-logo-light.png";
import { cn } from "@/lib/utils";

/**
 * The practice logo (tooth-and-implant mark, "AURA / FAMILY & IMPLANT / DENTISTRY"), cut from
 * the client's artwork (docs/brand/aura-logo-client-original.jpg). `tone="light"` turns the
 * navy parts cream for navy surfaces (footer). The width/height props set the 1x/2x srcset size; the
 * rendered height comes from the classes, and the width follows the logo's ratio.
 */
export function Wordmark({
  className,
  size = "md",
  tone = "dark",
}: {
  className?: string;
  size?: "md" | "lg";
  tone?: "dark" | "light";
}) {
  const lg = size === "lg";

  return (
    <Link
      href="/"
      aria-label="Aura Family & Implant Dentistry, home"
      className={cn("inline-flex min-h-11 shrink-0 items-center", className)}
    >
      <Image
        src={tone === "light" ? logoLight : logo}
        alt=""
        width={lg ? 250 : 177}
        height={lg ? 90 : 64}
        loading={tone === "light" ? "lazy" : "eager"}
        quality={85}
        className={cn(
          "w-auto",
          lg ? "h-[5.625rem] max-bp576:h-[4.5rem]" : "h-16 max-bp768:h-[3.25rem] max-bp375:h-12",
        )}
      />
    </Link>
  );
}
