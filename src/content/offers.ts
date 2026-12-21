/**
 * Special Offers (Patient Info menu). Offer types and values mirror the client's reference site
 * (mathesondentistry.com/patient-info/special-offers), as the client asked; wording is original.
 *
 * NOT YET CONFIRMED BY THE PRACTICE: every offer is a price promise Aura must honour. Dr. Lala
 * must confirm each one (value, what is included, conditions) before launch. Until all are
 * confirmed the page is noindex (see app/special-offers/page.tsx).
 */
export type Offer = {
  title: string;
  /** The big figure on the coupon, e.g. "$99" or "Free". */
  value: string;
  /** Small line under the figure. */
  valueNote: string;
  summary: string;
  includes: string[];
  finePrint?: string;
  confirmed: boolean;
};

export const offers: Offer[] = [
  {
    title: "New Patient Special",
    value: "$99",
    valueNote: "Exam, X-rays & cleaning",
    summary:
      "New to Aura? Start with a complete checkup: a dental exam, digital X-rays and a professional cleaning in one visit.",
    includes: ["Comprehensive dental exam", "Digital X-rays", "Professional teeth cleaning"],
    confirmed: false,
  },
  {
    title: "Emergency Exam & X-Rays",
    value: "$59",
    valueNote: "Toothache, chip or swelling",
    summary:
      "Severe toothache, a broken or chipped tooth, or swelling? We examine the problem, take the X-rays needed and explain your options.",
    includes: [
      "Focused emergency exam",
      "X-rays of the problem area",
      "A clear plan for next steps",
    ],
    finePrint: "Insurance is billed when applicable.",
    confirmed: false,
  },
  {
    title: "Take-Home Whitening",
    value: "$110",
    valueNote: "Gel & custom trays",
    summary:
      "Brighten your smile at home with whitening trays made to fit your teeth and professional whitening gel, plus clear instructions from your dentist.",
    includes: [
      "Custom-fitted whitening trays",
      "Professional whitening gel",
      "How-to guidance from your dentist",
    ],
    confirmed: false,
  },
  {
    title: "Consultations & Second Opinions",
    value: "Free",
    valueNote: "Implants, cosmetic & more",
    summary:
      "Thinking about dental implants or cosmetic treatment, or told elsewhere that you need work done? Talk it through with Dr. Lala or Dr. Patel.",
    includes: [
      "Implant and cosmetic consultations",
      "Second opinions on a treatment plan",
      "Imaging when needed to review your options",
    ],
    confirmed: false,
  },
];
