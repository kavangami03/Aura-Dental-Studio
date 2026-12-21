import { Visit } from "@/components/home/visit";

/** Closing call to action on inner pages: the same visit card and map as the home page. */
export function CtaVisit({ title }: { title?: string }) {
  return <Visit title={title} tight />;
}
