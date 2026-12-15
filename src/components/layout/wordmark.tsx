import Image from "next/image";
import Link from "next/link";
import logo from "@/assets/brand/aura-logo.png";
import logoLight from "@/assets/brand/aura-logo-light.png";
import { cn } from "@/lib/utils";

/**
 * The practice logo ("AURA / DENTAL STUDIO" with the gold smile). `tone="light"` is the cream
 * version for navy surfaces (footer). The width/height props set the 1x/2x srcset size; the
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
      aria-label="Aura Dental Studio, home"
      className={cn("inline-flex min-h-11 shrink-0 items-center", className)}
    >
      <Image
        src={tone === "light" ? logoLight : logo}
        alt=""
        width={lg ? 222 : 144}
        height={lg ? 80 : 52}
        loading="eager"
        quality={85}
        className={cn(
          "w-auto",
          lg ? "h-20 max-bp576:h-16" : "h-[3.25rem] max-bp768:h-11 max-bp375:h-10",
        )}
      />
    </Link>
  );
}
