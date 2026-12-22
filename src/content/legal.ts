import { site } from "@/config/site";

/**
 * Website legal pages: Privacy Policy, Accessibility Statement, Terms & Conditions.
 * DRAFTS written from what the site's code actually does (Dec 2026): no analytics, no tracking
 * pixels, no first-party cookies, no payments; contact is by phone, email link, an embedded
 * Google Maps map and the Contact page's appointment request form. That form stores and sends
 * nothing itself: it opens the visitor's own email app with the request written out to the
 * practice inbox (components/page/contact-form.tsx).
 * PENDING CLIENT APPROVAL: the "appointment request form" wording (Dec 22, 2026) must be approved
 * by the practice, and the whole policy reviewed by its attorney, before launch. If the form is
 * moved to a sending service, rewrite that section to name the service and how long it keeps data.
 */
export type LegalPage = {
  slug: string;
  title: string;
  metaDescription: string;
  updated: string;
  intro: string;
  sections: { heading: string; body: string[] }[];
};

const UPDATED = "December 22, 2026";
const name = site.name;
const phone = site.contact.phone ?? "(215) 357-1306";
const email = site.contact.email ?? "info@auratrevosedental.com";
const address = site.contact.address ?? "137 West Street Road, Feasterville, PA 19053";

const contactLines = [`${name}, ${address}.`, `Phone: ${phone}. Email: ${email}.`];

const privacyPolicy: LegalPage = {
  slug: "privacy-policy",
  title: "Privacy Policy",
  metaDescription: `How the ${name} website handles information, including the appointment request form: no tracking cookies and no sale of personal information. Health records follow our HIPAA notice.`,
  updated: UPDATED,
  intro: `This policy explains what information is collected when you visit the ${name} website, how it is used and the choices you have. It covers this website only. It does not cover the dental care we provide in our office.`,
  sections: [
    {
      heading: "Your health information is covered by a separate notice",
      body: [
        "As a dental provider, we protect the health information we hold about our patients under the Health Insurance Portability and Accountability Act (HIPAA). How we use and share that information is described in our Notice of Privacy Practices.",
        `You can ask for a copy of our Notice of Privacy Practices at the front desk, or by calling ${phone} or emailing ${email}. If anything in this website policy differs from that notice for your health information, the Notice of Privacy Practices applies.`,
      ],
    },
    {
      heading: "Information you choose to send us",
      body: [
        "You do not need to give us any personal information to read this website. It has no account logins, patient portal, newsletter sign-up or online payments.",
        "Our Contact page has an appointment request form. It asks for your name and phone number, and optionally your email address, whether you are a new or current patient, the reason for your visit, the best time to call you and a short message. When you press Send request, the website does not store or send this information. Instead, your own email app opens with your request written out to our office email address. Nothing reaches us unless you choose to send that email, and you can review or change it first.",
        "If you send us a request this way, call us, or email us using the phone number or email address on the site, we receive the information you choose to share, such as your name, phone number, email address and the reason you are getting in touch. We use it to answer you, to arrange appointments and to provide care.",
        "Email, including a request sent from our form, is not a fully secure way to send information. Please keep health details brief and do not send insurance numbers, payment details or detailed medical history by email. Call the office instead and we will help you by phone or in person.",
      ],
    },
    {
      heading: "Information collected automatically",
      body: [
        "Like most websites, the servers that host this site may automatically record basic technical information when you visit. This can include your IP address, browser type, device type, the pages you request, the date and time of the request and the website that referred you. This information is used to deliver the site, keep it secure and fix problems. We do not use it to identify you.",
        "This website does not currently use analytics tools, advertising tags, tracking pixels or social media plugins. If we add any of these in the future, we will update this policy before or when they go live.",
      ],
    },
    {
      heading: "Cookies",
      body: [
        "This website does not set its own cookies.",
        "Some pages, such as our contact page, show an embedded Google Maps map so you can find the office. When that map loads, Google may set its own cookies or collect information such as your IP address under Google's own privacy policy. We do not control or receive that information. You can block or delete cookies in your browser settings, and you can always find our address in plain text on the page instead of using the map.",
      ],
    },
    {
      heading: "How we use information",
      body: [
        "We use the information described in this policy to respond to your calls, emails and appointment requests, to schedule and provide care, to run and protect the website, and to meet our legal obligations.",
      ],
    },
    {
      heading: "We do not sell your personal information",
      body: [
        "We do not sell, rent or trade personal information collected through this website. We do not share it with third parties for their own marketing.",
        "We may share information with service providers who help us run the website or the office, such as our hosting and email providers, only as needed for them to provide those services. We may also disclose information if the law requires it or to protect the safety of our patients, staff or the public.",
      ],
    },
    {
      heading: "Links to other websites",
      body: [
        "This website links to other sites, such as Google Maps for directions. Those sites have their own privacy practices, and we are not responsible for them. Please read their policies when you visit them.",
      ],
    },
    {
      heading: "Children",
      body: [
        "This website is meant for a general audience and is not directed to children under 13. We do not knowingly collect personal information online from children under 13. Parents and guardians can contact the office about their child's care by phone or in person.",
      ],
    },
    {
      heading: "How we protect information",
      body: [
        "The website is served over a secure, encrypted connection (HTTPS). We take reasonable steps to protect the information we receive. No website, email or internet connection can be guaranteed to be completely secure.",
      ],
    },
    {
      heading: "Changes to this policy",
      body: [
        "We may update this policy when the website changes, for example if we change how the appointment request form works, or add online booking or analytics. The date at the top of this page shows when it was last updated.",
      ],
    },
    {
      heading: "Contact us",
      body: [
        "If you have questions about this policy or how we handle information, please contact us.",
        ...contactLines,
      ],
    },
  ],
};

const accessibility: LegalPage = {
  slug: "accessibility",
  title: "Accessibility Statement",
  metaDescription: `${name} wants everyone to be able to use this website. Read what we have done, what we are still improving and how to report a barrier.`,
  updated: UPDATED,
  intro: `${name} wants every patient and visitor to be able to use this website, including people who use assistive technology. This statement explains what we have done, where we are still improving and how to tell us about a problem.`,
  sections: [
    {
      heading: "Our goal",
      body: [
        "We aim to meet the Web Content Accessibility Guidelines (WCAG) 2.2 at Level AA. These guidelines explain how to make web content easier to use for people with disabilities. We are working toward this goal and review the site as it changes. We have not had the site formally certified.",
      ],
    },
    {
      heading: "What we have done",
      body: [
        'Keyboard access: you can move through the site with a keyboard. A "Skip to main content" link appears first so you can jump past the menu, and links and buttons show a visible outline when they have keyboard focus. Menus open when you move into them with the Tab key.',
        "Text alternatives: meaningful images have text descriptions. Decorative images are hidden from screen readers so they do not add noise.",
        "Structure: pages use headings, landmarks and lists so screen readers can move around the content.",
        "Colour and contrast: we chose text and background colours with contrast in mind, and we try not to rely on colour alone to share information.",
        "Resizable text: text sizes are set in relative units, so you can zoom the page or increase text size in your browser. Body text is at least 16 pixels on phones.",
        "Reduced motion: if your device is set to reduce motion, the site turns off scroll animations, smooth scrolling and most other movement.",
        "Before-and-after slider: the smile gallery comparison slider can be moved with the arrow keys as well as with a mouse or touch.",
      ],
    },
    {
      heading: "Known limitations",
      body: [
        "Some parts of the site may not yet fully meet our goal. Content from other companies, such as the embedded Google Maps map, is outside our control and may not be fully accessible. The office address is always written out as text on the same page, along with a link to get directions.",
        "Some photographs, including before-and-after treatment photos, can be hard to judge without sight. Their text descriptions explain what each photo shows.",
        "If you find something we have missed, please tell us. We want to know.",
      ],
    },
    {
      heading: "Report a barrier",
      body: [
        `If you have trouble using any part of this website, please call us at ${phone} or email ${email}. Tell us the page address, what you were trying to do and the problem you ran into. If you use assistive technology, it helps to tell us which browser and tool you use.`,
        "We will do our best to reply within a reasonable time and to fix the problem where we can.",
      ],
    },
    {
      heading: "Other ways to get information",
      body: [
        `Everything on this website is also available by phone. Our team can answer questions, explain services, read information to you and help you book an appointment. Call ${phone}.`,
        "If you need a document in another format, or you need an accommodation for your visit to the office, please let us know when you call.",
      ],
    },
  ],
};

const termsAndConditions: LegalPage = {
  slug: "terms-and-conditions",
  title: "Terms & Conditions",
  metaDescription: `The terms for using the ${name} website: general information only, not dental advice, plus links, liability and Pennsylvania governing law.`,
  updated: UPDATED,
  intro: `These terms apply to your use of the ${name} website. By using the site, you agree to them. If you do not agree, please do not use the site.`,
  sections: [
    {
      heading: "General information only",
      body: [
        "The content on this website is for general information and education. It is not medical or dental advice, and it is not a substitute for an examination, diagnosis or treatment by a licensed dentist or other health professional.",
        "Every patient is different. Whether a treatment is right for you can only be decided after an examination and a conversation with your dentist. Do not ignore professional advice or delay care because of something you read on this website.",
        "Before-and-after photos and treatment descriptions show individual cases. Results vary from patient to patient.",
      ],
    },
    {
      heading: "No dentist-patient relationship",
      body: [
        "Reading this website, calling us with a general question or sending us an email does not create a dentist-patient relationship. That relationship begins only when you are seen as a patient at our office.",
      ],
    },
    {
      heading: "Emergencies",
      body: [
        `If you have a medical emergency, call 911 or go to the nearest emergency room. Signs can include severe swelling of the face or neck, trouble breathing or swallowing, heavy bleeding that will not stop, or a serious injury to the face or jaw. For an urgent dental problem, call our office at ${phone}.`,
        "Do not use email for urgent or emergency matters.",
      ],
    },
    {
      heading: "Appointments",
      body: [
        "An appointment is not booked until our office confirms it with you. Information on this site about services, availability or timing is general and may change. Please call us to confirm the details for your visit.",
      ],
    },
    {
      heading: "Accuracy of information",
      body: [
        "We try to keep the website accurate and up to date, but we cannot promise that every detail is complete or current at all times. We may change or remove content at any time without notice.",
      ],
    },
    {
      heading: "Intellectual property",
      body: [
        `The text, design, graphics, logo and other content on this website belong to ${name} or are used with permission. You may view the site and print pages for your own personal, non-commercial use. You may not copy, republish, sell or use the content for any other purpose without our written permission.`,
      ],
    },
    {
      heading: "Links to other websites",
      body: [
        "This website may link to other websites, such as Google Maps. We provide these links for your convenience. We do not control those sites and are not responsible for their content, accuracy or privacy practices. A link does not mean we endorse the site.",
      ],
    },
    {
      heading: "Using the site responsibly",
      body: [
        "Please do not try to disrupt the website, gain unauthorized access to it or use it for any unlawful purpose.",
      ],
    },
    {
      heading: "No warranties",
      body: [
        'We provide this website "as is" and "as available". To the extent the law allows, we make no promises or warranties of any kind about the website, including that it will always be available, free of errors or free of viruses or other harmful components.',
      ],
    },
    {
      heading: "Limitation of liability",
      body: [
        `To the extent the law allows, ${name}, its dentists and its staff are not liable for any loss or damage that comes from using, or being unable to use, this website or from relying on its content. This does not limit any rights you have that cannot be limited by law, and it does not change our professional responsibilities for care you receive at our office.`,
      ],
    },
    {
      heading: "Privacy",
      body: [
        "How we handle information collected through this website is explained in our Privacy Policy. Health information we hold as your dental provider is handled under our HIPAA Notice of Privacy Practices, which is available from the office on request.",
      ],
    },
    {
      heading: "Governing law",
      body: [
        "These terms are governed by the laws of the Commonwealth of Pennsylvania, without regard to its conflict of law rules. Any dispute about these terms or this website will be handled in the state or federal courts located in Pennsylvania.",
      ],
    },
    {
      heading: "Changes to these terms",
      body: [
        "We may update these terms from time to time. The date at the top of this page shows when they were last updated. If you keep using the website after a change, you accept the updated terms.",
      ],
    },
    {
      heading: "Contact us",
      body: ["If you have questions about these terms, please contact us.", ...contactLines],
    },
  ],
};

export const legalPages: LegalPage[] = [privacyPolicy, accessibility, termsAndConditions];
