import { LegalDoc, legalMetadata } from "@/components/page/legal-doc";

export const metadata = legalMetadata("terms-and-conditions");

export default function Page() {
  return <LegalDoc slug="terms-and-conditions" />;
}
