import { LegalDoc, legalMetadata } from "@/components/page/legal-doc";

export const metadata = legalMetadata("accessibility");

export default function Page() {
  return <LegalDoc slug="accessibility" />;
}
