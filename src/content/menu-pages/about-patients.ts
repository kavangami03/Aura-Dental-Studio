/* About Us and Patient Info menu pages, written on 2026-12-21. Section order and topics loosely
   follow the client's reference site (mathesondentistry.com); every sentence is original, and
   nothing specific to that practice (names, staff, events, testimonials, amenities, policies) is
   carried over. No staff, reviews, ratings, events, amenities, hours or prices are claimed. Pages
   that need facts from the client say so in one plain sentence. Aftercare copy is general patient
   education only and needs dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const aboutPatientPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "management-team",
    metaTitle: "Management Team in Feasterville, PA",
    metaDescription:
      "Meet the management side of Aura Family & Implant Dentistry in Feasterville, PA: help with scheduling, treatment estimates, insurance questions and billing.",
    crumb: "Management",
    h1: "Our Management Team",
    lead: "Help with the practical side of your care, from booking to billing.",
    intro: {
      eyebrow: "Behind every visit",
      title: "Support for the Business Side of Dental Care",
      text: "Good dental care involves more than the time you spend in the chair. Our management team looks after the details around your treatment, such as appointments, estimates and paperwork, so you can focus on your health. Team profiles are being added to this page.",
    },
    topics: [
      {
        title: "Scheduling Your Visits",
        body: [
          "Finding a time that fits your week matters, especially when you are booking for several family members. Our team can help you choose appointment times, plan visits for treatment that takes more than one appointment, and move a visit if something comes up.",
          "To book or change an appointment, call (215) 357-1306. If you need to reschedule, letting us know as early as you can helps us offer the time to another patient.",
        ],
      },
      {
        title: "Understanding Your Treatment Plan",
        body: [
          "After your exam, Dr. Lala or Dr. Patel will explain what they recommend and why. Our management team can then go over the plan with you in plain terms: which steps come first, how many visits to expect, and what can be spread out over time.",
          "You can ask for a written estimate before you decide. An estimate is based on what is known at the time, so it may change if your treatment needs change.",
        ],
      },
      {
        title: "Questions About Insurance",
        body: [
          "Dental insurance plans differ a great deal, and the details can be confusing. Bring your insurance card to your visit and our team can help you understand how your plan may apply to the care you need.",
          "Because coverage is set by your plan, it is also a good idea to check your benefits directly with your insurer. Our Insurance & Financing page explains more.",
        ],
      },
      {
        title: "Billing and Payments",
        body: [
          "If a statement does not make sense or you have a question about a balance, please ask. We would rather talk it through with you than have you feel unsure about a bill.",
          "Our team can also explain the payment options available to you before treatment begins, so there are no surprises later.",
        ],
      },
      {
        title: "Records and Privacy",
        body: [
          "If you are moving to our practice from another dentist, we can talk with you about how to have your records and recent X-rays sent to us. If you need copies of your own records, ask our team how to make a request.",
          "Your health information is private. We handle it with care and share it only as the law allows or with your permission.",
        ],
      },
      {
        title: "How to Reach Us",
        body: [
          "Call (215) 357-1306 or email info@auratrevosedental.com with questions about appointments, estimates, insurance or billing. You can also visit us at 137 West Street Road, Feasterville, PA 19053.",
        ],
      },
    ],
    related: [
      { href: "/financing", label: "Insurance & Financing" },
      { href: "/patient-forms", label: "Forms" },
      { href: "/contact", label: "Contact & Appointments" },
    ],
    faqEyebrow: "Management questions",
    faqs: [
      {
        q: "Who can I talk to about a bill?",
        a: "Call (215) 357-1306 or email info@auratrevosedental.com and our team will go over it with you.",
      },
      {
        q: "Can I get an estimate before treatment?",
        a: "Yes. Ask for a written estimate after your exam. It may change if your treatment needs change.",
      },
      {
        q: "Can you help me understand my insurance?",
        a: "We can help you see how your plan may apply. Your insurer has the final word on what is covered.",
      },
      {
        q: "How do I move my records from another dentist?",
        a: "Ask our team when you book. We will explain how to have your records and X-rays sent to us.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "support-staff",
    metaTitle: "Support Staff in Feasterville, PA",
    metaDescription:
      "Get to know the roles behind your visit at Aura Family & Implant Dentistry in Feasterville, PA: front desk, dental assistants and hygienists, and what they do.",
    crumb: "Support Staff",
    h1: "Our Support Staff",
    lead: "The people who help your visit run smoothly from check-in to checkout.",
    intro: {
      eyebrow: "The team around you",
      title: "Who You May Meet During Your Visit",
      text: "A dental visit is a team effort. Alongside Dr. Lala and Dr. Patel, several roles work together to keep you comfortable, informed and on schedule. Here is what each one usually does. Team profiles are being added to this page.",
    },
    topics: [
      {
        title: "The Front Desk",
        body: [
          "The front desk is usually your first and last stop. This team greets you, checks you in, helps with forms, books your next visit and answers questions about your appointment.",
          "If you are running late, need to reschedule or are not sure what to bring, the front desk is the right place to call.",
        ],
      },
      {
        title: "Dental Assistants",
        body: [
          "Dental assistants work chairside with the dentist. They prepare the treatment room, help during procedures, and may take X-rays and photos as part of your exam.",
          "They are often the ones who explain what will happen next and go over aftercare once treatment is done, so feel free to ask them anything.",
        ],
      },
      {
        title: "Dental Hygienists",
        body: [
          "Dental hygienists focus on keeping your teeth and gums healthy. During a cleaning, they remove plaque and tartar, check your gums and look for changes the dentist should know about.",
          "They also coach you on home care, such as brushing and flossing technique, and can suggest tools that suit your mouth.",
        ],
      },
      {
        title: "Working Together With Your Dentist",
        body: [
          "Each role shares what they notice with the dentist, so your care is coordinated. Your dentist makes the diagnosis and treatment recommendations, and the support team helps carry out the plan and keep you informed along the way.",
        ],
      },
      {
        title: "Your Questions Are Welcome",
        body: [
          "If something feels uncomfortable or you want a step explained, say so at any time. Our team would much rather pause and answer a question than have you feel unsure in the chair.",
        ],
      },
    ],
    related: [
      { href: "/meet-our-dentists", label: "Meet the Dentists" },
      { href: "/management-team", label: "Management" },
      { href: "/dental-cleanings", label: "Dental Cleanings" },
    ],
    faqEyebrow: "Support staff questions",
    faqs: [
      {
        q: "Who should I call to change my appointment?",
        a: "Call the front desk at (215) 357-1306. The earlier you let us know, the easier it is to find a new time.",
      },
      {
        q: "What is the difference between an assistant and a hygienist?",
        a: "Assistants help the dentist during treatment. Hygienists clean teeth, check the gums and coach home care.",
      },
      {
        q: "Will I see the dentist at every visit?",
        a: "Your dentist reviews your care and examines you at checkups. Ask our team what to expect for your visit.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "testimonials",
    metaTitle: "Patient Testimonials in Feasterville, PA",
    metaDescription:
      "Share your experience with Aura Family & Implant Dentistry in Feasterville, PA. Learn how to leave feedback or a review and see real cases in our Smile Gallery.",
    crumb: "Testimonials",
    h1: "Patient Testimonials",
    lead: "Your experience helps us improve and helps others choose their dentist.",
    intro: {
      eyebrow: "Patient feedback",
      title: "We Want to Hear From You",
      text: "Choosing a dentist is a personal decision, and hearing from other patients can make it easier. We value every comment, whether it is praise or a suggestion. Patient stories will be shared here as patients give us permission.",
    },
    topics: [
      {
        title: "Why Your Feedback Matters",
        body: [
          "Your comments show us what we are doing well and where we can do better. They also help families in Feasterville and nearby communities get a real sense of what a visit with us is like.",
        ],
      },
      {
        title: "How to Share Your Experience",
        body: [
          "You can tell us about your visit by calling (215) 357-1306 or emailing info@auratrevosedental.com. If you would like to post a public review, search for Aura Family & Implant Dentistry on Google and leave a review on our listing.",
          "A few honest sentences about what mattered to you are more helpful to others than a long review.",
        ],
      },
      {
        title: "If Something Did Not Go Well",
        body: [
          "If you have a concern about your care or your visit, please contact us directly. We want the chance to listen, understand what happened and put it right where we can.",
        ],
      },
      {
        title: "See Real Results in Our Smile Gallery",
        body: [
          "Our Smile Gallery shows before-and-after photos of real cases. It is a good way to see the kinds of changes treatment can make.",
          "Every mouth is different, so results vary from person to person. Your dentist can talk with you about what is realistic for your own smile.",
        ],
      },
      {
        title: "Your Privacy Comes First",
        body: [
          "We only share a patient's words or photos with their permission. If you would like your story to appear on this page, let us know and we will talk through how it would be used.",
        ],
      },
    ],
    related: [
      { href: "/smile-gallery", label: "Smile Gallery" },
      { href: "/meet-our-dentists", label: "Meet the Dentists" },
      { href: "/contact", label: "Contact & Appointments" },
    ],
    faqEyebrow: "Feedback questions",
    faqs: [
      {
        q: "How can I leave a review?",
        a: "Search for Aura Family & Implant Dentistry on Google and leave a review on our listing, or call or email us directly.",
      },
      {
        q: "Will my comments be shared on this website?",
        a: "Only with your permission. We will check with you before anything is posted.",
      },
      {
        q: "Can I raise a concern privately?",
        a: "Yes. Call (215) 357-1306 or email info@auratrevosedental.com and we will follow up with you.",
      },
      {
        q: "Will my results look like the Smile Gallery?",
        a: "Results vary from person to person. Your dentist can explain what to expect for your smile.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "office-tour",
    metaTitle: "Office Tour in Feasterville, PA",
    metaDescription:
      "Take a look at what to expect at Aura Family & Implant Dentistry on West Street Road in Feasterville, PA, from finding us and check-in to your first exam.",
    crumb: "Office Tour",
    h1: "Office Tour",
    lead: "What to expect from the moment you arrive at our Feasterville office.",
    intro: {
      eyebrow: "Visiting our office",
      title: "Knowing What to Expect Makes the First Visit Easier",
      text: "A new dental office can feel unfamiliar, so here is a simple walk-through of a typical visit, from finding us to talking through your plan. We will share photos of our office here soon.",
    },
    topics: [
      {
        title: "Where to Find Us",
        body: [
          "Our office is at 137 West Street Road, Feasterville, PA 19053. Entering the address into your map app is the easiest way to find us.",
          "If you have any trouble finding the office on the day of your visit, call (215) 357-1306 and we will help guide you in.",
        ],
      },
      {
        title: "When You Arrive",
        body: [
          "Stop at the front desk to check in. We will confirm your contact details, look at your photo ID and insurance card if you have one, and make sure your forms are complete.",
          "If anything about your health or medications has changed since your last visit, this is a good moment to tell us.",
        ],
      },
      {
        title: "Your First Visit",
        body: [
          "On a first visit, a member of our team will take you to an exam room and review your medical and dental history with you. X-rays may be taken if they are needed and you do not have recent ones.",
          "Dr. Lala or Dr. Patel will then examine your teeth, gums and bite, and ask about any concerns you have, such as pain, sensitivity or changes you would like to make to your smile.",
        ],
      },
      {
        title: "Talking Through Your Plan",
        body: [
          "Before you leave, your dentist will explain what they found and what they recommend, including any options. You are welcome to take time to decide.",
          "If treatment is recommended, our team can go over the next steps, an estimate and how your insurance may apply.",
        ],
      },
      {
        title: "How to Prepare",
        body: [
          "Bring a photo ID, your insurance card, a list of your medications and any recent X-rays from a previous dentist if you have them. Plan to arrive a little early so check-in does not feel rushed.",
          "It can also help to write down any questions before you come in, so you do not forget to ask.",
        ],
      },
      {
        title: "Accessibility and Special Requests",
        body: [
          "If you have questions about getting into the office, use a mobility aid, or need anything else to make your visit easier, please call us before your appointment. We will answer your questions and talk through what we can do.",
        ],
      },
    ],
    related: [
      { href: "/patient-information", label: "New Patients" },
      { href: "/patient-forms", label: "Forms" },
      { href: "/contact", label: "Contact & Appointments" },
    ],
    faqEyebrow: "Visiting questions",
    faqs: [
      {
        q: "Where is the office?",
        a: "137 West Street Road, Feasterville, PA 19053.",
      },
      {
        q: "How early should I arrive?",
        a: "A little early, especially for a first visit, so there is time to check in and finish any forms.",
      },
      {
        q: "What should I bring?",
        a: "Photo ID, your insurance card, a list of your medications and any recent X-rays you have.",
      },
      {
        q: "Can I ask about accessibility before my visit?",
        a: "Yes. Call (215) 357-1306 and we will answer your questions before you come in.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "community-involvement",
    metaTitle: "Community Involvement in Feasterville, PA",
    metaDescription:
      "Aura Family & Implant Dentistry in Feasterville, PA believes oral health education matters for local families. Simple tips for kids, sports and checkups.",
    crumb: "Community Involvement",
    h1: "Community Involvement",
    lead: "Helping local families learn simple habits for healthy smiles.",
    intro: {
      eyebrow: "Our community",
      title: "Healthy Smiles Start With Good Information",
      text: "We believe a little dental knowledge goes a long way, especially for families. Clear, practical advice helps children and adults in Feasterville and nearby communities avoid problems before they start. We will post updates about our community work here.",
    },
    topics: [
      {
        title: "Why Oral Health Education Matters",
        body: [
          "Many common dental problems, such as cavities and gum disease, can often be prevented or caught early with good daily habits and regular checkups. Knowing what to look for and when to see a dentist can save discomfort, time and cost later.",
          "Oral health is also linked to overall health, so caring for your mouth is part of caring for your whole body.",
        ],
      },
      {
        title: "Healthy Habits for Kids",
        body: [
          "Children do best when good habits start early. Brush twice a day with fluoride toothpaste: a smear the size of a grain of rice for children under three, and a pea-sized amount for children three to six. Help young children brush until they can do it well on their own.",
          "Keep sugary drinks and snacks to mealtimes where you can, offer water between meals, and plan a first dental visit by your child's first birthday or when the first tooth appears.",
        ],
      },
      {
        title: "Mouth Guards for Sports",
        body: [
          "A mouth guard helps protect teeth, lips and the jaw during sports with contact, falls or flying balls. Store-bought guards are better than none, and a custom guard made from impressions of your teeth usually fits more comfortably.",
          "Rinse the guard after each use, keep it in a vented case, and replace it when it is worn or no longer fits, which happens often as children grow.",
        ],
      },
      {
        title: "Regular Checkups for the Whole Family",
        body: [
          "Routine exams and cleanings let your dentist spot small issues before they turn into bigger ones. Your dentist will suggest how often each family member should come in, based on their own needs.",
        ],
      },
      {
        title: "Invite Us to Talk About Dental Health",
        body: [
          "If you are part of a local school, youth group, sports team or community organization and would like to talk about dental health education, we would be glad to hear from you. Call (215) 357-1306 or email info@auratrevosedental.com to start the conversation.",
        ],
      },
    ],
    related: [
      { href: "/family-dentistry", label: "Family Dentistry" },
      { href: "/blog", label: "Dental Blog" },
      { href: "/contact", label: "Contact & Appointments" },
    ],
    faqEyebrow: "Community questions",
    faqs: [
      {
        q: "Can our school or group contact you about dental health education?",
        a: "Yes. Call or email the office to tell us what you have in mind and we will talk it through with you.",
      },
      {
        q: "When should my child first see a dentist?",
        a: "By the first birthday or when the first tooth comes in, whichever is sooner.",
      },
      {
        q: "Does my child need a mouth guard for sports?",
        a: "For sports with contact, falls or flying balls, a mouth guard is a good idea. Ask us which type suits your child.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "patient-forms",
    metaTitle: "Patient Forms in Feasterville, PA",
    metaDescription:
      "New patient forms at Aura Family & Implant Dentistry in Feasterville, PA: what you will fill out, what to bring to your visit and how to request your forms.",
    crumb: "Forms",
    h1: "Patient Forms",
    lead: "What to fill out and what to bring before your first visit.",
    intro: {
      eyebrow: "Before your visit",
      title: "A Little Paperwork Helps Us Care for You Safely",
      text: "Your forms tell us about your health, your medications and your dental history, so your dentist can plan care that is safe for you. Here is what to expect and how to make check-in quick and easy.",
    },
    topics: [
      {
        title: "Forms New Patients Usually Complete",
        body: [
          "Most new patients fill out a medical and dental history, a list of current medications and allergies, a consent form for examination and treatment, and an acknowledgment of our privacy practices under HIPAA.",
          "If you have dental insurance, we will also ask for your plan details, including the name of the policyholder and their date of birth.",
        ],
      },
      {
        title: "How to Get Your Forms",
        body: [
          "Call (215) 357-1306 or email info@auratrevosedental.com and ask how to receive your forms before your visit. Filling them out ahead of time at home, where you can check your records, often makes them easier to complete.",
          "If you are not able to complete them beforehand, plan a little extra time when you arrive.",
        ],
      },
      {
        title: "What to Bring",
        body: [
          "Please bring a photo ID, your insurance card, a list of your medications with doses, and any recent X-rays or records from a previous dentist if you have them. For a child's visit, a parent or guardian should come along.",
        ],
      },
      {
        title: "Arrive a Little Early",
        body: [
          "Arriving a few minutes early gives you time to check in, hand over your forms and ask any questions without feeling rushed, and it helps your appointment start on time.",
        ],
      },
      {
        title: "Keeping Your Information Up to Date",
        body: [
          "Tell us at each visit if anything has changed, such as a new diagnosis, a new medication, a pregnancy, a new address or a change in insurance. Some health changes affect which treatments are safe and how they are done.",
        ],
      },
      {
        title: "Photo and Sharing Permissions",
        body: [
          "Photos of your teeth are part of your dental record. We only share photos or stories outside your care, such as in our Smile Gallery, with your written permission.",
        ],
      },
    ],
    related: [
      { href: "/patient-information", label: "New Patients" },
      { href: "/financing", label: "Insurance & Financing" },
      { href: "/office-tour", label: "Office Tour" },
    ],
    faqEyebrow: "Forms questions",
    faqs: [
      {
        q: "Can I fill out my forms before my visit?",
        a: "Call or email the office and ask how to receive them. We will let you know the options.",
      },
      {
        q: "What if I do not know all my medications?",
        a: "Bring your medication bottles or a list from your pharmacy or doctor. We can go through it together.",
      },
      {
        q: "Do I need X-rays from my old dentist?",
        a: "They are helpful if they are recent. Ask your previous dentist to send them, or bring copies if you have them.",
      },
      {
        q: "Will I fill out forms at every visit?",
        a: "Not the full set, but we will ask you to review your health history from time to time. Tell us about any changes.",
      },
    ],
    ctaTitle: CTA,
  },
  // ---------------------------------------------------------------------------------------------
  {
    slug: "post-op-instructions",
    metaTitle: "Post-Op Instructions in Feasterville, PA",
    metaDescription:
      "Post-op instructions from Aura Family & Implant Dentistry in Feasterville, PA: general aftercare for extractions, fillings, crowns, root canals and implants.",
    crumb: "Post-Op Instructions",
    h1: "Post-Op Instructions",
    lead: "General aftercare guidance to help you heal comfortably after treatment.",
    intro: {
      eyebrow: "Caring for yourself after treatment",
      title: "Follow Your Dentist's Instructions First",
      text: "The guidance below is general. Always follow the specific instructions your dentist gives you, since they are based on your treatment and health. Call (215) 357-1306 if you have bleeding that will not stop, swelling that gets worse, a fever or severe pain. If you have trouble breathing or swallowing, call 911 or go to the nearest emergency room.",
    },
    topics: [
      {
        title: "After a Tooth Extraction",
        body: [
          "Bite firmly on the gauze pad for the time your dentist advises, and replace it with fresh gauze if bleeding continues. A little oozing during the first day is normal. For the first day, hold a cold pack on your cheek for short periods to limit swelling, rest, and eat soft foods on the other side of your mouth.",
          "Do not use straws, spit forcefully or smoke while the area heals, since these can dislodge the blood clot. After 24 hours, rinse gently with warm salt water a few times a day. If pain gets worse a few days later, spreads toward the ear or comes with a bad taste, you may have a dry socket: call us so we can help.",
        ],
      },
      {
        title: "After a Filling",
        body: [
          "Your lip, tongue and cheek may stay numb for a few hours. Avoid chewing and hot drinks until the numbness wears off, so you do not bite or burn yourself without noticing.",
          "Some sensitivity to cold, sweets or pressure is common for a short time and usually fades. If your bite feels high or uneven, or the sensitivity does not improve, call us: a small adjustment often helps.",
        ],
      },
      {
        title: "Crowns and Bridges",
        body: [
          "A temporary crown or bridge is held with a softer cement. Avoid sticky and hard foods such as caramel, gum and nuts, chew on the other side where you can, and slide floss out sideways rather than lifting it up. If a temporary comes off, keep it and call us.",
          "After your permanent crown or bridge is placed, mild sensitivity is common for a few days. Clean under a bridge daily with a floss threader or the tool your dentist recommends.",
        ],
      },
      {
        title: "After Root Canal Treatment",
        body: [
          "The tooth and the area around it may feel tender for a few days. Over-the-counter pain medicine, taken only as directed, often helps. Call us if swelling develops or pain gets worse instead of better.",
          "Avoid chewing on the treated tooth until it has its final filling or crown, because it can be more fragile in the meantime. Keep brushing and flossing as usual.",
        ],
      },
      {
        title: "After a Deep Cleaning",
        body: [
          "After scaling and root planing, your gums may feel tender and bleed a little, and your teeth may be more sensitive to hot and cold for a while. Warm salt-water rinses can soothe the gums.",
          "Keep brushing gently with a soft toothbrush and keep cleaning between your teeth. A toothpaste for sensitive teeth may help. Your dentist will tell you when to come back so they can check how your gums are healing.",
        ],
      },
      {
        title: "After Dental Implant Surgery",
        body: [
          "Swelling, mild bruising and some discomfort are common for the first few days. Use a cold pack on your cheek in short intervals on the first day, keep your head raised when resting, and take any medicine your dentist prescribes exactly as directed.",
          "Eat soft foods and avoid chewing on the implant site until your dentist says it is safe. Rinse only as directed, avoid smoking, and keep all follow-up visits. The same care applies if you also had a bone or gum graft.",
        ],
      },
    ],
    related: [
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/root-canal-treatment", label: "Root Canal Treatment" },
      { href: "/emergency-dentist", label: "Emergency Dentist" },
    ],
    faqEyebrow: "Aftercare questions",
    faqs: [
      {
        q: "When should I call the office after treatment?",
        a: "Call (215) 357-1306 for bleeding that will not stop, swelling that gets worse, a fever or severe pain.",
      },
      {
        q: "When is it an emergency?",
        a: "If you have trouble breathing or swallowing, call 911 or go to the nearest emergency room.",
      },
      {
        q: "What can I take for pain?",
        a: "Take over-the-counter pain medicine only as directed on the label or by your dentist, and any prescription exactly as prescribed.",
      },
      {
        q: "When can I eat normally again?",
        a: "Start with soft foods and avoid chewing on the treated area. Your dentist will tell you when you can return to your usual diet.",
      },
      {
        q: "Can I brush my teeth after treatment?",
        a: "Yes, gently. Keep the brush away from a surgical site until your dentist says otherwise.",
      },
    ],
    ctaTitle: CTA,
  },
];
