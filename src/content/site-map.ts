import type { StaticImageData } from "next/image";
import { caseById, type SmileCase } from "./cases";
import { pages } from "./pages";
import type { PageContent } from "./types";

import homeConsultation from "@/assets/images/stock/home-consultation.jpg";
import aboutConsultation from "@/assets/images/stock/about-consultation.jpg";
import servicesTeam from "@/assets/images/stock/services-team-treatment.jpg";
import familyChild from "@/assets/images/stock/family-child-checkup.jpg";
import cleaningHygienist from "@/assets/images/stock/cleaning-hygienist.jpg";
import emergencyToothache from "@/assets/images/stock/emergency-toothache.jpg";
import tmjCompress from "@/assets/images/stock/tmj-jaw-compress.jpg";
import invisalignAligner from "@/assets/images/stock/invisalign-aligner.jpg";
import laserLight from "@/assets/images/stock/laser-light-treatment.jpg";
import botoxJaw from "@/assets/images/stock/botox-jaw-touch.jpg";
import rootCanal from "@/assets/images/stock/root-canal-dentist.jpg";
import implantConsult from "@/assets/images/stock/implant-consult-scan.jpg";
import implantModel from "@/assets/images/stock/implant-model.jpg";
import singleImplant from "@/assets/images/stock/single-implant-cbct.jpg";
import denturesSmile from "@/assets/images/stock/dentures-smile.jpg";
import financingChair from "@/assets/images/stock/financing-patient-chair.jpg";
import patientInfoMirror from "@/assets/images/stock/patient-info-mirror.jpg";
import contactSmile from "@/assets/images/stock/contact-patient-smile.jpg";
import blogCheckup from "@/assets/images/stock/blog-checkup.jpg";

export { homeConsultation };

/** Stock photos (Pexels, see docs/image-licenses.md): alt text describes what is shown. */
type Photo = { src: StaticImageData; alt: string; position?: string };

export type GroupKey = "implants" | "general" | "cosmetic" | "about" | "patients";

export type PageEntry = {
  slug: string;
  /** Short label for menus, cards and lists. */
  label: string;
  group: GroupKey;
  /** Hero visual: a stock photo or a real patient case. */
  hero: { photo: Photo } | { case: string };
  /** Real cases shown in the "results" band on this page (ids from cases.ts). */
  cases?: string[];
  /** Treatment pages show their FAQ; info pages (about, contact…) only show page-specific ones. */
  kind: "treatment" | "info";
};

const p = (src: StaticImageData, alt: string, position?: string): { photo: Photo } => ({
  photo: { src, alt, position },
});

export const entries: PageEntry[] = [
  // Dental implants
  {
    slug: "dental-implants",
    label: "Dental Implants",
    group: "implants",
    kind: "treatment",
    hero: p(implantModel, "Model of a dental implant beside natural teeth"),
    cases: ["full-arch-3", "full-arch-4", "full-arch-7"],
  },
  {
    slug: "single-tooth-dental-implants",
    label: "Single-Tooth Implants",
    group: "implants",
    kind: "treatment",
    hero: p(singleImplant, "3D dental scan of a jaw displayed on a monitor"),
  },
  {
    slug: "implant-supported-dentures",
    label: "Implant-Supported Dentures",
    group: "implants",
    kind: "treatment",
    hero: { case: "overdenture-1" },
    cases: ["overdenture-1", "full-arch-8"],
  },
  {
    slug: "full-mouth-dental-implants",
    label: "Full-Mouth Implants",
    group: "implants",
    kind: "treatment",
    hero: { case: "full-arch-combined-3" },
    cases: ["full-arch-1", "full-arch-5", "full-arch-6"],
  },
  {
    slug: "all-on-x-dental-implants",
    label: "All-on-X",
    group: "implants",
    kind: "treatment",
    hero: { case: "full-arch-combined-5" },
    cases: ["full-arch-2", "full-arch-3", "full-arch-8"],
  },
  {
    slug: "dental-implant-consultation",
    label: "Implant Consultation",
    group: "implants",
    kind: "treatment",
    hero: p(implantConsult, "Dentist reviewing a dental scan on a tablet with a patient"),
  },
  // General dentistry
  {
    slug: "family-dentistry",
    label: "Family Dentistry",
    group: "general",
    kind: "treatment",
    hero: p(familyChild, "Young girl smiling in the dental chair beside her dentist"),
  },
  {
    slug: "emergency-dentist",
    label: "Emergency Dentistry",
    group: "general",
    kind: "treatment",
    hero: p(emergencyToothache, "Woman holding her cheek because of tooth pain"),
  },
  {
    slug: "dental-cleanings",
    label: "Exams & Cleanings",
    group: "general",
    kind: "treatment",
    hero: p(cleaningHygienist, "Dental professional cleaning a patient's teeth"),
  },
  {
    slug: "dental-crowns",
    label: "Crowns",
    group: "general",
    kind: "treatment",
    hero: { case: "crown-1" },
    cases: ["crown-1", "makeover-6"],
  },
  {
    slug: "root-canal-treatment",
    label: "Root Canals",
    group: "general",
    kind: "treatment",
    hero: p(rootCanal, "Dentist wearing magnifying loupes treating a patient"),
  },
  {
    slug: "dentures",
    label: "Dentures",
    group: "general",
    kind: "treatment",
    hero: p(denturesSmile, "Smiling older woman", "50% 30%"),
    cases: ["overdenture-1"],
  },
  // Cosmetic & specialty
  {
    slug: "cosmetic-dentistry",
    label: "Cosmetic Dentistry",
    group: "cosmetic",
    kind: "treatment",
    hero: { case: "makeover-2" },
    cases: ["makeover-10", "makeover-8", "makeover-7"],
  },
  {
    slug: "invisalign",
    label: "Invisalign",
    group: "cosmetic",
    kind: "treatment",
    hero: p(invisalignAligner, "Hand holding a clear orthodontic aligner"),
  },
  {
    slug: "porcelain-veneers",
    label: "Porcelain Veneers",
    group: "cosmetic",
    kind: "treatment",
    hero: { case: "makeover-7" },
    cases: ["makeover-9", "makeover-5", "makeover-combined-2"],
  },
  {
    slug: "teeth-whitening",
    label: "Teeth Whitening",
    group: "cosmetic",
    kind: "treatment",
    hero: { case: "whitening-1" },
    cases: ["whitening-1", "whitening-combined-1"],
  },
  {
    slug: "laser-dentistry",
    label: "Laser Dentistry",
    group: "cosmetic",
    kind: "treatment",
    hero: p(laserLight, "Patient wearing protective glasses during a light-based dental procedure"),
  },
  {
    slug: "dental-botox",
    label: "Dental Botox",
    group: "cosmetic",
    kind: "treatment",
    hero: p(botoxJaw, "Woman smiling with her hand resting along her jaw"),
  },
  {
    slug: "tmj-treatment",
    label: "TMJ/TMD Treatment",
    group: "cosmetic",
    kind: "treatment",
    hero: p(tmjCompress, "Woman holding a cold compress against her jaw"),
  },
  // About
  {
    slug: "about",
    label: "About Us",
    group: "about",
    kind: "info",
    hero: p(aboutConsultation, "Dental team member reviewing an X-ray with a patient"),
  },
  {
    slug: "meet-our-dentists",
    label: "Meet the Dentists",
    group: "about",
    kind: "info",
    hero: { case: "full-arch-combined-1" },
  },
  {
    slug: "smile-gallery",
    label: "Smile Gallery",
    group: "about",
    kind: "info",
    hero: { case: "full-arch-combined-1" },
  },
  {
    slug: "blog",
    label: "Dental Blog",
    group: "about",
    kind: "info",
    hero: p(blogCheckup, "Dentist examining a patient's teeth"),
  },
  // Patients
  {
    slug: "patient-information",
    label: "New Patients",
    group: "patients",
    kind: "info",
    hero: p(patientInfoMirror, "Patient checking her smile in a hand mirror after a dental visit"),
  },
  {
    slug: "financing",
    label: "Insurance & Financing",
    group: "patients",
    kind: "info",
    hero: p(financingChair, "Smiling patient sitting in a dental chair"),
  },
  {
    slug: "our-services",
    label: "All Services",
    group: "patients",
    kind: "info",
    hero: p(servicesTeam, "Dentist and assistant treating a patient"),
  },
  {
    slug: "contact",
    label: "Contact & Appointments",
    group: "patients",
    kind: "info",
    hero: p(contactSmile, "Patient smiling at her reflection in a dental mirror"),
  },
];

export const groups: { key: GroupKey; label: string; hub?: string }[] = [
  { key: "implants", label: "Dental Implants", hub: "/dental-implants" },
  { key: "general", label: "General Dentistry", hub: "/family-dentistry" },
  { key: "cosmetic", label: "Cosmetic & Specialty", hub: "/cosmetic-dentistry" },
  { key: "about", label: "About", hub: "/about" },
  { key: "patients", label: "Patients", hub: "/patient-information" },
];

export const entriesIn = (group: GroupKey) => entries.filter((e) => e.group === group);

export function getEntry(slug: string) {
  return entries.find((e) => e.slug === slug);
}

export function getPage(slug: string): PageContent | undefined {
  return pages.find((page) => page.slug === slug);
}

/** Resolve a page's hero case and band cases. */
export function heroCase(entry: PageEntry): SmileCase | undefined {
  return "case" in entry.hero ? caseById(entry.hero.case) : undefined;
}
export function bandCases(entry: PageEntry): SmileCase[] {
  return (entry.cases ?? []).map(caseById);
}

/** Lead sentence for cards and menus, straight from the page copy. */
export function blurb(slug: string) {
  return getPage(slug)?.lead ?? "";
}

/** Treatment pages that share the generic template. */
export const templateSlugs = entries
  .map((e) => e.slug)
  .filter((s) => !["contact", "smile-gallery", "meet-our-dentists"].includes(s));
