/* Family Dentistry, About Us and Patient Info menu pages, written on 2026-12-21. Section order and topics follow the
   client's reference site (mathesondentistry.com); every sentence is original. General patient
   education only: all clinical copy needs dentist review before launch. */
import type { PageContent } from "../types";
import { aboutPatientPages } from "./about-patients";
import { cosmeticConditionPages } from "./cosmetic-conditions";
import { familyRestorativePages } from "./family-restorative";
import { oralSurgeryPages } from "./oral-surgery";
import { overviewPages } from "./overviews";
import { wellnessPages } from "./wellness";

export const menuPages: PageContent[] = [
  ...wellnessPages,
  ...familyRestorativePages,
  ...cosmeticConditionPages,
  ...oralSurgeryPages,
  ...aboutPatientPages,
  ...overviewPages,
];
