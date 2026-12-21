import { LegalDoc, legalMetadata } from "@/components/page/legal-doc";

export const metadata = legalMetadata("privacy-policy");

export default function Page() {
  return <LegalDoc slug="privacy-policy" />;
}
