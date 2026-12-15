import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

export function Breadcrumbs({ label, path }: { label: string; path: string }) {
  return (
    <>
      <nav aria-label="Breadcrumb">
        <ol className="flex flex-wrap items-center gap-1.5 text-caption text-muted">
          <li>
            <Link href="/" className="hover:text-ink hover:underline">
              Home
            </Link>
          </li>
          <li aria-hidden>
            <ChevronRight className="size-3" />
          </li>
          <li aria-current="page" className="text-ink">
            {label}
          </li>
        </ol>
      </nav>
      <JsonLd
        data={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: label, path },
        ])}
      />
    </>
  );
}
