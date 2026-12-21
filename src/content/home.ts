import { site } from "@/config/site";

/**
 * General FAQ (shown on /dental-services-faq). Every answer restates facts already on the site (address, phone, services,
 * the practice's "What to Expect" process, its emergency guidance). Dentist review before launch.
 */
export const homeFaqs = [
  {
    q: "Where is Aura Family & Implant Dentistry?",
    a: `We are at ${site.location.street}, ${site.location.city}, ${site.location.region} ${site.location.postalCode}.`,
  },
  {
    q: "How do I book an appointment?",
    a: `Call our office at ${site.contact.phone}. Our team will talk through what you need and confirm appointment availability with you.`,
  },
  {
    q: "What happens at my first visit?",
    a: "Your visit starts with a conversation about your concerns and goals and a thorough examination. Your dentist explains whether treatment is appropriate, reasonable alternatives, and the benefits and risks, and gives you a personalized estimate before any treatment begins.",
  },
  {
    q: "Do you offer dental implants and All-on-X?",
    a: "Yes. We offer single-tooth implants, implant-supported dentures, full-mouth implants and All-on-X full-arch treatment. Every implant plan starts with a consultation to review your oral health, bone, bite and medical history.",
  },
  {
    q: "Do you see the whole family?",
    a: "Yes. Our family dentistry covers exams, cleanings and everyday treatment, with age-appropriate guidance and preventive planning as dental needs change over time.",
  },
  {
    q: "What should I do in a dental emergency?",
    a: `Call ${site.contact.phone} to discuss your symptoms and current availability. For trouble breathing or swallowing, uncontrolled bleeding or rapidly spreading swelling, seek emergency medical care right away.`,
  },
  {
    q: "Will my insurance cover treatment?",
    a: "Coverage depends on your plan and the procedure. Bring your insurance details to your visit; you will receive a personalized estimate before treatment so you can confirm your benefits first.",
  },
];
