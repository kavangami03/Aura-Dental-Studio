/**
 * Site-wide facts in ONE place. Header, footer, metadata, schema, sitemap and
 * robots all read from here, so the business name / URL / contact details are never
 * typed twice. Fill in the real values before launch.
 */
export type NavItem = { label: string; href: string };

export type SiteConfig = {
  name: string;
  /** Default <title> for the home page (50–60 characters). */
  title: string;
  /** Default meta description (140–160 characters). */
  description: string;
  /** Production origin, no trailing slash. */
  url: string;
  lang: string;
  locale: string;
  contact: { phone?: string; email?: string; address?: string };
  /** Structured address for schema and the visit card. */
  location: {
    street: string;
    city: string;
    region: string;
    postalCode: string;
    country: string;
    mapsUrl: string;
  };
  phoneHref: string;
  /** Only facts the practice has confirmed. slug = /meet-our-dentists/<slug> profile page. */
  dentists: {
    name: string;
    slug: string;
    note: string;
    credentials: string;
    education?: string;
  }[];
  socials: NavItem[];
  nav: NavItem[];
  cta: NavItem;
  /** Static routes for sitemap.xml (dynamic routes add their own entries). */
  routes: string[];
};

export const site: SiteConfig = {
  name: "Aura Family & Implant Dentistry",
  title: "Family & Implant Dentist in Feasterville, PA | Aura",
  description:
    "Aura Family & Implant Dentistry in Feasterville, PA: family, cosmetic and implant dentistry, including All-on-X, Invisalign and emergency care.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://www.auratrevosedental.com",
  lang: "en",
  locale: "en_US",
  contact: {
    phone: "(215) 357-1306",
    email: "info@auratrevosedental.com",
    address: "137 West Street Road, Feasterville, PA 19053",
  },
  location: {
    street: "137 West Street Road",
    city: "Feasterville",
    region: "PA",
    postalCode: "19053",
    country: "US",
    mapsUrl:
      "https://www.google.com/maps/search/?api=1&query=137+West+Street+Road+Feasterville+PA+19053",
  },
  phoneHref: "tel:+12153571306",
  dentists: [
    {
      name: "Dr. Aarti Lala",
      slug: "dr-aarti-lala",
      note: "Dentist at Aura Family & Implant Dentistry",
      // DDS: from Dr. Lala's own email signature ("Dr. Aarti Lala DDS").
      credentials: "DDS",
    },
    {
      name: "Dr. Krunal Patel, DDS",
      slug: "dr-krunal-patel",
      note: "Graduate of New York University College of Dentistry",
      credentials: "DDS",
      education: "New York University College of Dentistry",
    },
  ],
  socials: [],
  nav: [
    { label: "Implants", href: "/dental-implants" },
    { label: "General", href: "/family-dentistry" },
    { label: "Cosmetic", href: "/cosmetic-dentistry" },
    { label: "About", href: "/about" },
    { label: "Patients", href: "/patient-information" },
  ],
  cta: { label: "Call (215) 357-1306", href: "tel:+12153571306" },
  routes: ["/"],
};
