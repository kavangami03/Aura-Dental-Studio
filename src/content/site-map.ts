import type { StaticImageData } from "next/image";
import { site } from "@/config/site";
import { caseById, type SmileCase } from "./cases";
import { implantPages } from "./implant-pages";
import { legalPages } from "./legal";
import { menuPages } from "./menu-pages";
import { pages } from "./pages";
import { getPlanned, plannedPages } from "./planned-pages";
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
import denturesModels from "@/assets/images/stock/dentures-models.jpg";
import fullMouthMirror from "@/assets/images/stock/full-mouth-mirror-smile.jpg";
import allOnXExplain from "@/assets/images/stock/all-on-x-model-explain.jpg";
import crownsShade from "@/assets/images/stock/crowns-shade-match.jpg";
import cosmeticSmile from "@/assets/images/stock/cosmetic-smile-closeup.jpg";
import veneersDisplay from "@/assets/images/stock/veneers-display.jpg";
import whiteningShade from "@/assets/images/stock/whitening-shade-guide.jpg";
import dentistsChat from "@/assets/images/stock/dentists-patient-chat.jpg";
import galleryMirror from "@/assets/images/stock/gallery-mirror-smile.jpg";
import allOn4Model from "@/assets/images/stock/all-on-4-arch-model.jpg";
import implantRestorationLab from "@/assets/images/stock/implant-restoration-lab.jpg";
import ditchDenturesApple from "@/assets/images/stock/ditch-dentures-apple.jpg";
import restorativeModel from "@/assets/images/stock/restorative-model.jpg";
import oralSurgeryTray from "@/assets/images/stock/oral-surgery-tray.jpg";
import conditionsJawPain from "@/assets/images/stock/conditions-jaw-pain.jpg";
import faqDentistChat from "@/assets/images/stock/faq-dentist-chat.jpg";
import managementDesk from "@/assets/images/stock/management-calendar-desk.jpg";
import supportInstruments from "@/assets/images/stock/support-staff-instruments.jpg";
import testimonialsBrushes from "@/assets/images/stock/testimonials-toothbrushes.jpg";
import officeTourChair from "@/assets/images/stock/office-tour-chair.jpg";
import communityCalendar from "@/assets/images/stock/community-calendar.jpg";
import formsClipboard from "@/assets/images/stock/forms-clipboard.jpg";
import postOpResting from "@/assets/images/stock/post-op-resting.jpg";
import badBreathLaugh from "@/assets/images/stock/bad-breath-laugh.jpg";
import cbctMonitor from "@/assets/images/stock/cbct-monitor.jpg";
import cavitiesXray from "@/assets/images/stock/cavities-xray-monitor.jpg";
import deepCleaningScaler from "@/assets/images/stock/deep-cleaning-scaler.jpg";
import hygieneBrushing from "@/assets/images/stock/hygiene-brushing.jpg";
import digitalImaging from "@/assets/images/stock/digital-imaging-xrays.jpg";
import digitalScan from "@/assets/images/stock/digital-scan-3d-model.jpg";
import holisticBrush from "@/assets/images/stock/holistic-bamboo-brush.jpg";
import mouthguardBoxer from "@/assets/images/stock/mouthguard-boxer.jpg";
import nightGuardTray from "@/assets/images/stock/night-guard-tray.jpg";
import oralCancerExam from "@/assets/images/stock/oral-cancer-exam.jpg";
import oralHealthSmile from "@/assets/images/stock/oral-health-smile.jpg";
import preventiveExam from "@/assets/images/stock/preventive-exam.jpg";
import sdfChildExam from "@/assets/images/stock/sdf-child-exam.jpg";
import toothDecayExam from "@/assets/images/stock/tooth-decay-exam.jpg";
import toothPainCheek from "@/assets/images/stock/tooth-pain-cheek.jpg";
import pediatricCheckup from "@/assets/images/stock/pediatric-checkup.jpg";
import treatmentPlanTalk from "@/assets/images/stock/treatment-plan-talk.jpg";
import bridgesLab from "@/assets/images/stock/bridges-lab.jpg";
import fillingsTreatment from "@/assets/images/stock/fillings-treatment.jpg";
import reconstructionCasts from "@/assets/images/stock/reconstruction-casts.jpg";
import laserPerioExam from "@/assets/images/stock/laser-perio-exam.jpg";
import mercuryFreeShade from "@/assets/images/stock/mercury-free-shade.jpg";
import teethInADay from "@/assets/images/stock/teeth-in-a-day-model.jpg";
import takeHomeWhitening from "@/assets/images/stock/take-home-whitening-tray.jpg";
import gumRecontouring from "@/assets/images/stock/gum-recontouring-light.jpg";
import gummySmile from "@/assets/images/stock/gummy-smile.jpg";
import orthodonticsModel from "@/assets/images/stock/orthodontics-braces-model.jpg";
import smileMakeoverMirror from "@/assets/images/stock/smile-makeover-mirror.jpg";
import sleepApnea from "@/assets/images/stock/sleep-apnea-snoring.jpg";
import overbiteModel from "@/assets/images/stock/overbite-bite-model.jpg";
import underbiteModel from "@/assets/images/stock/underbite-jaw-model.jpg";
import boneGraftModel from "@/assets/images/stock/bone-graft-skull-model.jpg";
import gumGraftProcedure from "@/assets/images/stock/gum-graft-procedure.jpg";
import impactedPanoramic from "@/assets/images/stock/impacted-panoramic.jpg";
import periodonticsExam from "@/assets/images/stock/periodontics-exam.jpg";
import sedationCalm from "@/assets/images/stock/sedation-calm-patient.jpg";
import sinusLiftXray from "@/assets/images/stock/sinus-lift-xray-tablet.jpg";
import wisdomSurgery from "@/assets/images/stock/wisdom-teeth-surgery.jpg";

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
  /** Reached from the mega menu only: left out of the footer and services-index lists. */
  menuOnly?: boolean;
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
    label: "Single Tooth Implants",
    group: "implants",
    kind: "treatment",
    hero: p(singleImplant, "3D dental scan of a jaw displayed on a monitor"),
  },
  {
    slug: "implant-supported-dentures",
    label: "Implant-Supported Dentures",
    group: "implants",
    kind: "treatment",
    hero: p(denturesModels, "Denture and jaw models on a dental lab bench"),
    cases: ["overdenture-1", "full-arch-8"],
  },
  {
    slug: "full-mouth-dental-implants",
    label: "Full Arch Dental Implants",
    group: "implants",
    kind: "treatment",
    hero: p(fullMouthMirror, "Patient smiling into a hand mirror beside her dentist"),
    cases: ["full-arch-1", "full-arch-5", "full-arch-6"],
  },
  {
    slug: "all-on-x-dental-implants",
    label: "All-on-X",
    group: "implants",
    kind: "treatment",
    hero: p(allOnXExplain, "Dentist explaining treatment to a patient with a dental model"),
    cases: ["full-arch-2", "full-arch-3", "full-arch-8"],
  },
  {
    slug: "all-on-4-dental-implants",
    label: "All-on-4",
    group: "implants",
    kind: "treatment",
    hero: p(allOn4Model, "Gloved hand holding a full-arch dental model"),
    cases: ["full-arch-4", "full-arch-6", "full-arch-7"],
  },
  {
    slug: "implant-restoration",
    label: "Implant Restoration",
    group: "implants",
    kind: "treatment",
    hero: p(implantRestorationLab, "Dental technician polishing a dental prosthetic in the lab"),
  },
  {
    slug: "reasons-to-ditch-dentures",
    label: "3 Reasons to Ditch Dentures",
    group: "implants",
    kind: "treatment",
    hero: p(ditchDenturesApple, "Man biting into a fresh apple"),
    cases: ["overdenture-1"],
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
    hero: p(crownsShade, "Dental professional holding a shade guide to match a tooth color"),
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
    group: "implants",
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
    hero: p(cosmeticSmile, "Close-up of a bright, even smile"),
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
    hero: p(veneersDisplay, "Row of porcelain veneer samples in different shades"),
    cases: ["makeover-9", "makeover-5", "makeover-combined-2"],
  },
  {
    slug: "teeth-whitening",
    label: "Teeth Whitening",
    group: "cosmetic",
    kind: "treatment",
    hero: p(whiteningShade, "Dentist holding a tooth shade guide beside a patient’s smile"),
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
    hero: p(dentistsChat, "Patient chatting with a dentist before a checkup"),
  },
  {
    slug: "smile-gallery",
    label: "Smile Gallery",
    group: "about",
    kind: "info",
    hero: p(galleryMirror, "Smiling patient holding a hand mirror in the dental chair"),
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
  // Category overview pages and the FAQ (menu-pages/overviews.ts), as on the reference site.
  {
    slug: "restorative-dentistry",
    label: "Restorative Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(restorativeModel, "Gloved hand holding a plaster dental model"),
  },
  {
    slug: "oral-surgery",
    label: "Oral Surgery",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(oralSurgeryTray, "Dental instruments on a tray beside a patient in the chair"),
  },
  {
    slug: "dental-conditions",
    label: "Dental Conditions",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(conditionsJawPain, "Woman holding her jaw in discomfort"),
  },
  {
    slug: "dental-services-faq",
    label: "Dental Services FAQ",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(faqDentistChat, "Patient talking with a dental professional in a treatment room"),
  },
  // About Us and Patient Info menu pages (menu-pages/about-patients.ts). kind "treatment" so their
  // FAQs show; menuOnly keeps them out of the footer lists.
  {
    slug: "management-team",
    label: "Management",
    group: "about",
    kind: "treatment",
    menuOnly: true,
    hero: p(managementDesk, "Desk calendar, notebook and laptop on a wooden table"),
  },
  {
    slug: "support-staff",
    label: "Support Staff",
    group: "about",
    kind: "treatment",
    menuOnly: true,
    hero: p(supportInstruments, "Gloved hands preparing dental instruments on a tray"),
  },
  {
    slug: "testimonials",
    label: "Testimonials",
    group: "about",
    kind: "treatment",
    menuOnly: true,
    hero: p(testimonialsBrushes, "Two toothbrushes in a white cup by a window"),
  },
  {
    slug: "office-tour",
    label: "Office Tour",
    group: "about",
    kind: "treatment",
    menuOnly: true,
    hero: p(officeTourChair, "Dental chair in a bright treatment room"),
  },
  {
    slug: "community-involvement",
    label: "Community Involvement",
    group: "about",
    kind: "treatment",
    menuOnly: true,
    hero: p(communityCalendar, "Person marking a date on a calendar"),
  },
  {
    slug: "patient-forms",
    label: "Forms",
    group: "patients",
    kind: "treatment",
    menuOnly: true,
    hero: p(formsClipboard, "Person filling out a form on a clipboard"),
  },
  {
    slug: "post-op-instructions",
    label: "Post-Op Instructions",
    group: "patients",
    kind: "treatment",
    menuOnly: true,
    hero: p(postOpResting, "Woman resting at home under a blanket with a cup of tea"),
  },
  // Family Dentistry mega-menu pages (menu-pages/*.ts). Reached from the menu; kept out of the
  // footer and services-index lists (entriesIn) so those stay short.
  {
    slug: "bad-breath-treatment",
    label: "Bad Breath Treatment",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(badBreathLaugh, "Woman laughing with a hand over her mouth"),
  },
  {
    slug: "cbct-scans",
    label: "CBCT Scans",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(cbctMonitor, "Dentist reviewing a 3D dental scan on a monitor"),
  },
  {
    slug: "cavities",
    label: "Cavities",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(cavitiesXray, "Dental X-ray of teeth displayed on a clinic monitor"),
  },
  {
    slug: "deep-teeth-cleaning",
    label: "Deep Teeth Cleaning",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(deepCleaningScaler, "Hygienist cleaning a patient's teeth with an ultrasonic scaler"),
  },
  {
    slug: "dental-hygiene",
    label: "Dental Hygiene",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(hygieneBrushing, "Smiling older man brushing his teeth in the bathroom"),
  },
  {
    slug: "digital-dental-imaging",
    label: "Digital Dental Imaging",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(digitalImaging, "Dentist reviewing digital dental X-rays on a computer screen"),
  },
  {
    slug: "digital-dental-scanning",
    label: "Digital Dental Scanning",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(digitalScan, "Dentist showing a patient a 3D model of her teeth on screen"),
  },
  {
    slug: "holistic-dentistry",
    label: "Holistic Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(holisticBrush, "Bamboo toothbrush and toothpaste tube on a green leaf"),
  },
  {
    slug: "mouth-guards",
    label: "Mouth Guards",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(mouthguardBoxer, "Boxer in gloves wearing a sports mouth guard"),
  },
  {
    slug: "night-guards",
    label: "Night Guards",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(nightGuardTray, "Hands holding a dental model and a clear tray"),
  },
  {
    slug: "oral-cancer-screening",
    label: "Oral Cancer Screening",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(oralCancerExam, "Dentist in gloves gently examining a patient's mouth and lips"),
  },
  {
    slug: "oral-health",
    label: "Oral Health",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(oralHealthSmile, "Close-up of a healthy, bright smile"),
  },
  {
    slug: "preventive-dentistry",
    label: "Preventive Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(preventiveExam, "Dentist examining a patient's teeth with a mouth mirror"),
  },
  {
    slug: "silver-diamine-fluoride",
    label: "Silver Diamine Fluoride",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(sdfChildExam, "Child's teeth being checked with a dental mirror"),
  },
  {
    slug: "tooth-decay",
    label: "Tooth Decay",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(toothDecayExam, "Dentist checking a patient's back teeth with a mouth mirror"),
  },
  {
    slug: "tooth-pain",
    label: "Tooth Pain",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(toothPainCheek, "Man holding his cheek with his mouth open"),
  },
  {
    slug: "pediatric-dentistry",
    label: "Pediatric Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(pediatricCheckup, "Dentist checking a young boy's teeth"),
  },
  {
    slug: "treatment-plans-and-pricing",
    label: "Treatment Plans & Pricing",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(treatmentPlanTalk, "Dentist talking through a treatment plan with a patient"),
  },
  {
    slug: "dental-bridges",
    label: "Dental Bridges",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(bridgesLab, "Dental technician shaping a dental prosthetic in the lab"),
  },
  {
    slug: "dental-fillings",
    label: "Dental Fillings",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(fillingsTreatment, "Dentist treating a patient's tooth"),
  },
  {
    slug: "full-mouth-reconstruction",
    label: "Full Mouth Reconstruction",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(reconstructionCasts, "Dental cast models on a treatment tray"),
  },
  {
    slug: "laser-periodontal-therapy",
    label: "Laser Periodontal Therapy",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(laserPerioExam, "Dentist treating a patient's gums"),
  },
  {
    slug: "mercury-free-dentistry",
    label: "Mercury-Free Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(mercuryFreeShade, "Tooth shade guide beside a dental model"),
  },
  {
    slug: "teeth-in-a-day",
    label: "Teeth in a Day",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(teethInADay, "Dentist explaining a full-arch model to a patient"),
  },
  {
    slug: "take-home-teeth-whitening",
    label: "Take-Home Whitening",
    group: "cosmetic",
    kind: "treatment",
    menuOnly: true,
    hero: p(takeHomeWhitening, "Woman fitting a clear whitening tray"),
  },
  {
    slug: "gum-recontouring",
    label: "Gum Recontouring",
    group: "cosmetic",
    kind: "treatment",
    menuOnly: true,
    hero: p(gumRecontouring, "Dental procedure on the front teeth under a curing light"),
  },
  {
    slug: "gummy-smile-treatment",
    label: "Gummy Smile Treatment",
    group: "cosmetic",
    kind: "treatment",
    menuOnly: true,
    hero: p(gummySmile, "Close-up of a wide smile"),
  },
  {
    slug: "orthodontics",
    label: "Orthodontics",
    group: "cosmetic",
    kind: "treatment",
    menuOnly: true,
    hero: p(orthodonticsModel, "Dental model with metal braces"),
  },
  {
    slug: "smile-makeover",
    label: "Smile Makeover",
    group: "cosmetic",
    kind: "treatment",
    menuOnly: true,
    hero: p(smileMakeoverMirror, "Smiling patient holding a mirror in a dental chair"),
  },
  {
    slug: "sleep-apnea",
    label: "Sleep Apnea",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(sleepApnea, "Man snoring in bed while his partner lies awake"),
  },
  {
    slug: "overbite",
    label: "Overbite",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(overbiteModel, "Dental model showing how upper and lower teeth meet"),
  },
  {
    slug: "underbite",
    label: "Underbite",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(underbiteModel, "Dentist explaining a jaw model to a patient"),
  },
  {
    slug: "bone-grafting",
    label: "Bone Grafting",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(boneGraftModel, "Anatomical jaw model with dental implants"),
  },
  {
    slug: "gum-grafting",
    label: "Gum Grafting",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(gumGraftProcedure, "Dentist treating a patient's gums"),
  },
  {
    slug: "impacted-teeth",
    label: "Impacted Teeth",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(impactedPanoramic, "Panoramic dental X-ray on a monitor"),
  },
  {
    slug: "periodontics",
    label: "Periodontics",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(periodonticsExam, "Dentist examining a patient's gums"),
  },
  {
    slug: "sedation-dentistry",
    label: "Sedation Dentistry",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(sedationCalm, "Calm patient resting in a dental chair"),
  },
  {
    slug: "sinus-lift",
    label: "Sinus Lift",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(sinusLiftXray, "Panoramic dental X-ray on a tablet"),
  },
  {
    slug: "wisdom-teeth-removal",
    label: "Wisdom Teeth Removal",
    group: "general",
    kind: "treatment",
    menuOnly: true,
    hero: p(wisdomSurgery, "Dental team performing oral surgery"),
  },
];

export const groups: { key: GroupKey; label: string; hub?: string }[] = [
  { key: "implants", label: "Implant Services", hub: "/dental-implants" },
  { key: "general", label: "Family Dentistry", hub: "/family-dentistry" },
  { key: "cosmetic", label: "Cosmetic & Specialty", hub: "/cosmetic-dentistry" },
  { key: "about", label: "About Us", hub: "/about" },
  { key: "patients", label: "Patient Info", hub: "/patient-information" },
];

export const entriesIn = (group: GroupKey) =>
  entries.filter((e) => e.group === group && !e.menuOnly);

/* ---------------------------------------------------------------------------------------------
 * Main menu. Its structure follows the client's chosen reference (mathesondentistry.com):
 * Smile Gallery · Implant Services · Family Dentistry (mega menu) · About Us · Patient Info, plus
 * "Request Appointment". Links resolve to a built page (entries above) or to a planned page
 * (planned-pages.ts, a placeholder until the client sends the copy).
 * ------------------------------------------------------------------------------------------- */
export type NavLink = {
  label: string;
  href: string;
  children?: NavLink[];
  /** Desktop dropdown: the heading this link is grouped under, and a one-line description. */
  section?: string;
  note?: string;
};
export type NavIcon =
  | "wellness"
  | "family"
  | "restorative"
  | "cosmetic"
  | "surgery"
  | "conditions"
  | "emergency"
  | "questions";
/** A category in the mega menu: rail label + icon, a one-line topic note, and its links. */
export type NavGroup = { title: string; icon: NavIcon; note: string; items: NavLink[] };
/** Dropdown: a list of links. Mega: categories shown one at a time beside a rail. */
/** Navy card beside a grouped dropdown: heading (with one italic word), a line of text, a hub link. */
export type NavPromo = { before: string; em: string; after?: string; text: string; cta: string };
export type NavMenu = NavLink & { items?: NavLink[]; mega?: NavGroup[]; promo?: NavPromo };

const link = (slug: string, label?: string, children?: NavLink[]): NavLink => {
  const name = getEntry(slug)?.label ?? getPlanned(slug)?.label;
  if (!name) throw new Error(`Unknown page in the menu: ${slug}`);
  return { label: label ?? name, href: `/${slug}`, ...(children ? { children } : {}) };
};
const note = (l: NavLink, section: string, text: string): NavLink => ({
  ...l,
  section,
  note: text,
});

export const mainNav: NavMenu[] = [
  { label: "Smile Gallery", href: "/smile-gallery" },
  {
    label: "Implant Services",
    href: "/dental-implants",
    promo: {
      before: "Not sure which",
      em: "option",
      after: "fits you?",
      text: "Dr. Lala or Dr. Patel will check your bone and gums and walk you through every choice.",
      cta: "All implant services",
    },
    // Grouped by section on desktop (each with a one-line note); a flat list on mobile.
    items: [
      note(link("dental-implants"), "Implant options", "How implants work and who they suit"),
      note(
        link("single-tooth-dental-implants", "Single Tooth Implants"),
        "Implant options",
        "Replace one missing tooth",
      ),
      note(
        link("full-mouth-dental-implants", "Full Arch Dental Implants"),
        "Implant options",
        "A complete set of fixed teeth",
      ),
      note(link("all-on-4-dental-implants"), "Implant options", "A full arch on four implants"),
      note(link("all-on-x-dental-implants"), "Implant options", "A full arch on several implants"),
      note(link("implant-supported-dentures"), "Dentures", "Dentures that clip onto implants"),
      note(link("dentures"), "Dentures", "Complete and partial dentures"),
      note(link("reasons-to-ditch-dentures"), "Dentures", "Why patients switch to implants"),
      note(link("dental-implant-consultation"), "Planning & care", "Your first visit and plan"),
      note(link("implant-restoration"), "Planning & care", "Crowns and bridges on implants"),
    ],
  },
  {
    label: "Family Dentistry",
    href: "/family-dentistry",
    mega: [
      {
        title: "Wellness",
        icon: "wellness",
        note: "Checkups, cleanings and everyday prevention",
        items: [
          link("bad-breath-treatment"),
          link("cbct-scans"),
          link("cavities"),
          link("deep-teeth-cleaning"),
          link("dental-cleanings", "Teeth Cleaning"),
          link("dental-hygiene"),
          link("digital-dental-imaging"),
          link("digital-dental-scanning"),
          link("holistic-dentistry"),
          link("laser-dentistry"),
          link("mouth-guards"),
          link("night-guards"),
          link("oral-cancer-screening"),
          link("oral-health"),
          link("preventive-dentistry"),
          link("silver-diamine-fluoride"),
          link("tooth-decay"),
          link("tooth-pain"),
        ],
      },
      {
        title: "Family Dentistry",
        icon: "family",
        note: "Dental care for every age",
        items: [
          link("family-dentistry"),
          link("pediatric-dentistry"),
          link("treatment-plans-and-pricing"),
        ],
      },
      {
        title: "Restorative",
        icon: "restorative",
        note: "Repairing damaged or missing teeth",
        items: [
          link("restorative-dentistry", "Restorative Overview"),
          link("dental-crowns", "Dental Crowns"),
          link("dental-bridges"),
          link("dental-fillings"),
          link("full-mouth-reconstruction"),
          link("laser-periodontal-therapy"),
          link("mercury-free-dentistry"),
          link("teeth-in-a-day"),
        ],
      },
      {
        title: "Cosmetic Dentistry",
        icon: "cosmetic",
        note: "Brighter, straighter, more even smiles",
        items: [
          link("cosmetic-dentistry"),
          link("take-home-teeth-whitening"),
          link("porcelain-veneers"),
          link("gum-recontouring"),
          link("gummy-smile-treatment"),
          link("invisalign"),
          link("orthodontics"),
          link("smile-makeover"),
          link("teeth-whitening"),
          link("dental-botox"),
        ],
      },
      {
        title: "Oral Surgery",
        icon: "surgery",
        note: "Surgical, gum and root canal treatment",
        items: [
          link("oral-surgery", "Oral Surgery Overview"),
          link("bone-grafting"),
          link("gum-grafting"),
          link("impacted-teeth"),
          link("periodontics"),
          link("root-canal-treatment", "Root Canal Therapy"),
          link("sedation-dentistry"),
          link("sinus-lift"),
          link("wisdom-teeth-removal"),
        ],
      },
      {
        title: "Dental Conditions",
        icon: "conditions",
        note: "Jaw, bite and sleep concerns",
        items: [
          link("dental-conditions", "Conditions Overview"),
          link("tmj-treatment"),
          link("sleep-apnea"),
          link("overbite"),
          link("underbite"),
        ],
      },
      {
        title: "Emergency",
        icon: "emergency",
        note: "Urgent help for dental pain or injury",
        items: [link("emergency-dentist")],
      },
      {
        title: "Questions",
        icon: "questions",
        note: "Answers about our dental services",
        items: [link("dental-services-faq")],
      },
    ],
  },
  {
    label: "About Us",
    href: "/about",
    promo: {
      before: "A practice for the",
      em: "whole family",
      text: "Meet the people behind your care and see how we care for you at every visit.",
      cta: "About Aura",
    },
    // Grouped by section on desktop (each with a one-line note); a flat list on mobile.
    items: [
      note(link("meet-our-dentists", "Our Dentists"), "Our team", "Meet the dentists at Aura"),
      ...site.dentists.map((d) =>
        note(
          { label: d.name.replace(/,.*$/, ""), href: `/meet-our-dentists/${d.slug}` },
          "Our team",
          d.education
            ? `${d.credentials} · ${d.education.replace(/ College of Dentistry$/, "")}`
            : `${d.credentials} · Dentist`,
        ),
      ),
      note(link("management-team"), "Our team", "Plans, scheduling and billing"),
      note(link("support-staff"), "Our team", "Hygienists, assistants and front desk"),
      note(link("about"), "Our practice", "Who we are and how we work"),
      note(link("office-tour"), "Our practice", "A look around our office"),
      note(link("community-involvement"), "Our practice", "Giving back in our community"),
      note(link("testimonials"), "Stories & tips", "Reviews & patient stories"),
      note(link("blog"), "Stories & tips", "Dental tips and answers"),
    ],
  },
  {
    label: "Patient Info",
    href: "/patient-information",
    promo: {
      before: "Questions before your",
      em: "visit?",
      text: "Call our team and we will help with forms, insurance or finding a time.",
      cta: "Patient information",
    },
    // Grouped by section on desktop (each with a one-line note); a flat list on mobile.
    items: [
      note(link("patient-information"), "Before your visit", "What to expect on your first visit"),
      note(link("patient-forms"), "Before your visit", "Fill out your forms ahead of time"),
      note(link("contact"), "Before your visit", "Book, call or find our office"),
      note(link("financing"), "Costs & savings", "Insurance, payment and financing"),
      note(
        { label: "Special Offers", href: "/special-offers" },
        "Costs & savings",
        "Current patient specials",
      ),
      note(link("post-op-instructions"), "Care & treatments", "Looking after yourself at home"),
      note(link("our-services"), "Care & treatments", "Every treatment we offer"),
    ],
  },
];

export const appointmentCta: NavLink = { label: "Request Appointment", href: "/contact" };

/** Where a page sits in the menu: its top-level menu, its group (if any) and its siblings. */
export function navTrail(href: string) {
  const has = (l: NavLink): boolean => l.href === href || Boolean(l.children?.some(has));
  for (const menu of mainNav) {
    for (const g of menu.mega ?? []) {
      if (g.items.some(has)) return { menu, group: g.title, siblings: g.items };
    }
    if (menu.items?.some(has)) {
      const parent = menu.items.find((l) => l.children?.some((c) => c.href === href));
      return { menu, group: parent?.label, siblings: parent?.children ?? menu.items };
    }
  }
  return undefined;
}

export function getEntry(slug: string) {
  return entries.find((e) => e.slug === slug);
}

export function getPage(slug: string): PageContent | undefined {
  // Rewritten Implant Services pages and the Family Dentistry menu pages, then the prototype copy.
  return [...implantPages, ...menuPages, ...pages].find((page) => page.slug === slug);
}

/** Clinic photos for the topic section of Family Dentistry pages (never the page's own hero). */
const sectionPool: Photo[] = [
  { src: cleaningHygienist, alt: "Dental professional cleaning a patient's teeth" },
  { src: dentistsChat, alt: "Patient chatting with a dentist before a checkup" },
  { src: blogCheckup, alt: "Dentist examining a patient's teeth" },
  { src: aboutConsultation, alt: "Dental team member reviewing an X-ray with a patient" },
  { src: rootCanal, alt: "Dentist wearing magnifying loupes treating a patient" },
  { src: servicesTeam, alt: "Dentist and assistant treating a patient" },
  { src: financingChair, alt: "Smiling patient sitting in a dental chair" },
];

/** A photo for the page's topic section: picked from the pool by slug, skipping the hero. */
export function sectionPhoto(entry: PageEntry): Photo {
  const hero = "photo" in entry.hero ? entry.hero.photo.src : undefined;
  const options = sectionPool.filter((ph) => ph.src !== hero);
  let h = 0;
  for (const ch of entry.slug) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  return options[h % options.length];
}

/** Resolve a page's hero case and band cases. */
export function heroCase(entry: Pick<PageEntry, "hero">): SmileCase | undefined {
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

/** Menu pages still waiting for copy (rendered as placeholders by the [slug] route). */
export const plannedSlugs = plannedPages.map((p) => p.slug);
export { getPlanned };
export type { PlannedPage as PlannedPageInfo } from "./planned-pages";

/* ---------------------------------------------------------------------------------------------
 * Page directory: every page in the menu, grouped as in the menu. Used by the /site-map
 * page, so it always lists exactly what the menu offers.
 * ------------------------------------------------------------------------------------------- */
export type DirectoryGroup = { title: string; href?: string; items: NavLink[] };

const flatten = (links: NavLink[]) => {
  const seen = new Set<string>();
  return links
    .flatMap((l) => [l, ...(l.children ?? [])])
    .filter((l) => (seen.has(l.href) ? false : (seen.add(l.href), true)))
    .map(({ label, href }) => ({ label, href }));
};

export const directory: DirectoryGroup[] = [
  ...mainNav.flatMap((menu): DirectoryGroup[] => {
    if (menu.mega) return menu.mega.map((g) => ({ title: g.title, items: g.items }));
    if (menu.items) return [{ title: menu.label, href: menu.href, items: flatten(menu.items) }];
    return [];
  }),
  {
    title: "Legal",
    items: legalPages.map((p) => ({ label: p.title, href: `/${p.slug}` })),
  },
];
