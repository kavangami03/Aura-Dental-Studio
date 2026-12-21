import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/schema";

/**
 * Breadcrumb trail for search engines only. The visible trail was removed at the client's
 * request; the BreadcrumbList structured data stays so Google can still show the path.
 */
export function Breadcrumbs({ label, path }: { label: string; path: string }) {
  return (
    <JsonLd
      data={breadcrumbSchema([
        { name: "Home", path: "/" },
        { name: label, path },
      ])}
    />
  );
}
