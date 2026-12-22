import type { StaticImageData } from "next/image";

import fa1b from "@/assets/images/cases/full-arch-1-before.jpg";
import fa1a from "@/assets/images/cases/full-arch-1-after.jpg";
import fa2b from "@/assets/images/cases/full-arch-2-before.jpg";
import fa2a from "@/assets/images/cases/full-arch-2-after.jpg";
import fa3b from "@/assets/images/cases/full-arch-3-before.jpg";
import fa3a from "@/assets/images/cases/full-arch-3-after.jpg";
import fa4b from "@/assets/images/cases/full-arch-4-before.jpg";
import fa4a from "@/assets/images/cases/full-arch-4-after.jpg";
import fa5b from "@/assets/images/cases/full-arch-5-before.jpg";
import fa5a from "@/assets/images/cases/full-arch-5-after.jpg";
import fa6b from "@/assets/images/cases/full-arch-6-before.jpg";
import fa6a from "@/assets/images/cases/full-arch-6-after.jpg";
import fa7b from "@/assets/images/cases/full-arch-7-before.jpg";
import fa7a from "@/assets/images/cases/full-arch-7-after.jpg";
import fa8b from "@/assets/images/cases/full-arch-8-before.jpg";
import fa8a from "@/assets/images/cases/full-arch-8-after.jpg";
import od1b from "@/assets/images/cases/overdenture-1-before.jpg";
import od1a from "@/assets/images/cases/overdenture-1-after.jpg";
import mk1b from "@/assets/images/cases/makeover-1-before.jpg";
import mk1a from "@/assets/images/cases/makeover-1-after.jpg";
import mk2b from "@/assets/images/cases/makeover-2-before.jpg";
import mk2a from "@/assets/images/cases/makeover-2-after.jpg";
import mk3b from "@/assets/images/cases/makeover-3-before.jpg";
import mk3a from "@/assets/images/cases/makeover-3-after.jpg";
import mk4b from "@/assets/images/cases/makeover-4-before.jpg";
import mk4a from "@/assets/images/cases/makeover-4-after.jpg";
import mk5b from "@/assets/images/cases/makeover-5-before.jpg";
import mk5a from "@/assets/images/cases/makeover-5-after.jpg";
import mk6b from "@/assets/images/cases/makeover-6-before.jpg";
import mk6a from "@/assets/images/cases/makeover-6-after.jpg";
import mk7b from "@/assets/images/cases/makeover-7-before.jpg";
import mk7a from "@/assets/images/cases/makeover-7-after.jpg";
import mk8b from "@/assets/images/cases/makeover-8-before.jpg";
import mk8a from "@/assets/images/cases/makeover-8-after.jpg";
import mk9b from "@/assets/images/cases/makeover-9-before.jpg";
import mk9a from "@/assets/images/cases/makeover-9-after.jpg";
import mk10b from "@/assets/images/cases/makeover-10-before.jpg";
import mk10a from "@/assets/images/cases/makeover-10-after.jpg";
import mk11b from "@/assets/images/cases/makeover-11-before.jpg";
import mk11a from "@/assets/images/cases/makeover-11-after.jpg";
import cr1b from "@/assets/images/cases/crown-1-before.jpg";
import cr1a from "@/assets/images/cases/crown-1-after.jpg";
import wh1b from "@/assets/images/cases/whitening-1-before.jpg";
import wh1a from "@/assets/images/cases/whitening-1-after.jpg";
import fac1 from "@/assets/images/cases/full-arch-combined-1.jpg";
import fac2 from "@/assets/images/cases/full-arch-combined-2.jpg";
import fac3 from "@/assets/images/cases/full-arch-combined-3.jpg";
import fac4 from "@/assets/images/cases/full-arch-combined-4.jpg";
import fac5 from "@/assets/images/cases/full-arch-combined-5.jpg";
// makeover-combined-1/2/3: the client's collages carried a "PIC•COLLAGE" app watermark in the
// bottom-right corner. It was cropped off (Dec 2026); the untouched files are kept outside the
// project in "Aura Dental/watermarked-originals". Swap in clean originals if the client has them.
import mkc1 from "@/assets/images/cases/makeover-combined-1.jpg";
import mkc2 from "@/assets/images/cases/makeover-combined-2.jpg";
import mkc3 from "@/assets/images/cases/makeover-combined-3.jpg";
import whc1 from "@/assets/images/cases/whitening-combined-1.jpg";
import allOnXIllustration from "@/assets/images/cases/all-on-x-illustration.png";

export { allOnXIllustration };

/**
 * Real patient cases supplied by the practice (ALL-ON-X.zip and SMILE MAKEOVER.zip).
 * Patients are never named. Written consent for web use must be confirmed before launch.
 * Treatment labels follow the client's folder names; confirm each with the dentist.
 */
export type CaseCategory = "full-arch" | "overdenture" | "makeover" | "crown" | "whitening";

type Base = { id: string; category: CaseCategory; view: "face" | "smile" };
/** Per-photo [translateX %, translateY %, scale] (transform-origin 0 0) that lines both faces up. */
export type Align = { before: [number, number, number]; after: [number, number, number] };
export type PairCase = Base & {
  kind: "pair";
  before: StaticImageData;
  after: StaticImageData;
  align?: Align;
};
export type CombinedCase = Base & { kind: "combined"; image: StaticImageData };
export type SmileCase = PairCase | CombinedCase;

export const categoryLabel: Record<CaseCategory, string> = {
  "full-arch": "Full-arch implants",
  overdenture: "Implant overdenture",
  makeover: "Smile makeover",
  crown: "Crowns",
  whitening: "Teeth whitening",
};

/**
 * Face alignment for full-face pairs. The before and after photos were taken at different
 * distances, so each pair is shifted and scaled until the eyes, nose and mouth sit in the
 * same place under the slider (measured on eye and nose landmarks; no pixels are edited).
 */
const faceAlign: Record<string, Align> = {
  "makeover-10": { before: [-7.56, -8.25, 1.165], after: [-17.13, -0.02, 1.3397] },
  "crown-1": { before: [-2.32, -2.04, 1.048], after: [-7.39, -15.24, 1.1528] },
  "makeover-8": { before: [0, 0, 1], after: [-16.08, -10.85, 1.3] },
  "makeover-2": { before: [0, 0, 1], after: [-4.51, -0.97, 1.12] },
  "full-arch-1": { before: [-22.81, -23.63, 1.464], after: [-7.09, -0.01, 1.2737] },
  "full-arch-2": { before: [0, 0, 1], after: [-14.08, -0.74, 1.27] },
  "full-arch-3": { before: [0, 0, 1], after: [-14.95, -6.49, 1.18] },
  "full-arch-4": { before: [-4.78, -3.95, 1.099], after: [-7.67, -5.08, 1.077] },
  "full-arch-5": { before: [0, 0, 1], after: [-10.38, -6.5, 1.15] },
  "full-arch-6": { before: [-12.6, -10.64, 1.259], after: [-5.2, -0.03, 1.0701] },
};

const pair = (
  id: string,
  category: CaseCategory,
  view: Base["view"],
  before: StaticImageData,
  after: StaticImageData,
): PairCase => ({ id, category, view, kind: "pair", before, after, align: faceAlign[id] });
const combined = (
  id: string,
  category: CaseCategory,
  view: Base["view"],
  image: StaticImageData,
): CombinedCase => ({ id, category, view, kind: "combined", image });

export const cases: SmileCase[] = [
  pair("full-arch-3", "full-arch", "face", fa3b, fa3a),
  pair("full-arch-4", "full-arch", "face", fa4b, fa4a),
  pair("full-arch-1", "full-arch", "face", fa1b, fa1a),
  pair("full-arch-5", "full-arch", "face", fa5b, fa5a),
  pair("full-arch-2", "full-arch", "face", fa2b, fa2a),
  pair("full-arch-6", "full-arch", "face", fa6b, fa6a),
  pair("full-arch-7", "full-arch", "smile", fa7b, fa7a),
  pair("full-arch-8", "full-arch", "smile", fa8b, fa8a),
  combined("full-arch-combined-5", "full-arch", "face", fac5),
  combined("full-arch-combined-1", "full-arch", "face", fac1),
  combined("full-arch-combined-3", "full-arch", "face", fac3),
  combined("full-arch-combined-2", "full-arch", "face", fac2),
  combined("full-arch-combined-4", "full-arch", "smile", fac4),
  pair("overdenture-1", "overdenture", "smile", od1b, od1a),
  pair("makeover-10", "makeover", "face", mk10b, mk10a),
  pair("makeover-8", "makeover", "face", mk8b, mk8a),
  pair("makeover-2", "makeover", "face", mk2b, mk2a),
  pair("makeover-7", "makeover", "smile", mk7b, mk7a),
  pair("makeover-6", "makeover", "smile", mk6b, mk6a),
  pair("makeover-9", "makeover", "smile", mk9b, mk9a),
  pair("makeover-5", "makeover", "smile", mk5b, mk5a),
  pair("makeover-11", "makeover", "smile", mk11b, mk11a),
  pair("makeover-1", "makeover", "smile", mk1b, mk1a),
  pair("makeover-3", "makeover", "smile", mk3b, mk3a),
  pair("makeover-4", "makeover", "smile", mk4b, mk4a),
  combined("makeover-combined-2", "makeover", "smile", mkc2),
  combined("makeover-combined-1", "makeover", "smile", mkc1),
  combined("makeover-combined-3", "makeover", "smile", mkc3),
  pair("crown-1", "crown", "face", cr1b, cr1a),
  pair("whitening-1", "whitening", "smile", wh1b, wh1a),
  combined("whitening-combined-1", "whitening", "smile", whc1),
];

export const caseById = (id: string) => {
  const found = cases.find((c) => c.id === id);
  if (!found) throw new Error(`Unknown case ${id}`);
  return found;
};

/** Alt text that describes what is shown without identifying the patient. */
export function caseAlt(c: SmileCase, side?: "before" | "after") {
  const subject = c.view === "face" ? "Patient's smile" : "Close-up of teeth";
  const label = categoryLabel[c.category].toLowerCase();
  if (c.kind === "combined") return `${subject} before and after ${label}, shown side by side`;
  return `${subject} ${side} ${label}`;
}
