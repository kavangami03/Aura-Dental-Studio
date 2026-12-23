/* Overview hub pages (Restorative Dentistry, Oral Surgery, Dental Conditions) and the general
   Dental Services FAQ, written on 2026-12-21. Every sentence is original; nothing is copied from
   the client's reference site (mathesondentistry.com) or any other practice, and no prices, offers,
   insurance plans, technology brands, testimonials or success figures are stated. In-house
   availability is never assumed: where a specialist may be involved, the copy says so. General
   patient education only: all clinical copy needs dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const overviewPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "restorative-dentistry",
    metaTitle: "Restorative Dentistry in Feasterville, PA",
    metaDescription:
      "Restorative dentistry in Feasterville, PA: crowns, bridges, fillings, gum therapy and full mouth care, how your dentist chooses a repair and what to expect.",
    crumb: "Restorative Dentistry",
    h1: "Restorative Dentistry in Feasterville, PA",
    lead: "Repairing damaged or missing teeth so you can chew, speak and smile with comfort again.",
    intro: {
      eyebrow: "Repair and rebuild",
      title: "Bringing Damaged Teeth Back to Health",
      text: "Restorative dentistry covers every treatment that repairs a tooth, replaces a missing one or brings the gums back to health. Some fixes are small and finished in one visit, while others are planned in stages. This page gives an overview of the restorative care we talk about with patients and links to each treatment in more detail.",
    },
    topics: [
      {
        title: "What Is Restorative Dentistry?",
        body: [
          "Restorative dentistry is the part of dental care that fixes problems once they have happened. Cavities, cracks, worn teeth, gum disease and missing teeth all fall under it. The aim is to restore how your teeth work first, while keeping them looking natural.",
          "Treating a problem early usually means a simpler repair. A small cavity can often be filled, while the same tooth left for longer may need a crown or a root canal.",
        ],
      },
      {
        title: "Fillings, Crowns and Bridges",
        body: [
          "Dental fillings repair cavities and small areas of damage. Tooth-colored materials can be matched to your natural teeth, and our mercury-free dentistry page explains the options for patients who prefer to avoid amalgam.",
          "A dental crown covers a tooth that is cracked, heavily filled or weakened, much like a cap. A dental bridge fills the gap left by one or more missing teeth by anchoring a replacement tooth to the teeth on either side.",
        ],
      },
      {
        title: "Gum Health and Laser Periodontal Therapy",
        body: [
          "Restorations last best on healthy gums. When gum disease is present, it is usually treated before other work begins. Laser periodontal therapy is one approach your dentist may discuss for cleaning infected gum pockets, alongside traditional deep cleaning.",
        ],
      },
      {
        title: "Full Mouth Reconstruction and Teeth in a Day",
        body: [
          "When many teeth are worn, broken or missing, a full mouth reconstruction brings several treatments together into one plan. It may combine crowns, bridges, implants, gum care and bite adjustments, completed in planned stages.",
          "Teeth in a Day is an implant-based option for people missing most or all of the teeth in one jaw, where a temporary set of teeth may be attached soon after the implants are placed. Whether it suits you depends on your bone, gums and health, which your dentist will review with you.",
        ],
      },
      {
        title: "How Does a Dentist Choose Between Repair Options?",
        body: [
          "Your dentist looks at how much healthy tooth is left, where the tooth sits in your mouth, the forces from your bite, the health of the gums and bone, and your own priorities, such as appearance, time and budget.",
          "There is often more than one reasonable choice. A good plan explains the pros and cons of each option, including what happens if you wait, so you can decide with clear information.",
        ],
      },
      {
        title: "What to Expect From Restorative Treatment",
        body: [
          "Care starts with an exam and any X-rays needed to see what is happening below the surface. Your dentist then explains the findings, the options and the order in which treatment makes sense.",
          "Most restorative work is done with the area numbed. Larger plans may be spread over several visits. If part of your care is better handled by a specialist, our team will explain why and help with the referral.",
        ],
      },
    ],
    related: [
      { href: "/dental-crowns", label: "Dental Crowns" },
      { href: "/full-mouth-reconstruction", label: "Full Mouth Reconstruction" },
      { href: "/dental-implants", label: "Dental Implants" },
    ],
    faqEyebrow: "Restorative care questions",
    faqs: [
      {
        q: "How do I know if I need a filling or a crown?",
        a: "It depends on how much of the tooth is damaged. Smaller areas can often be filled, while a tooth with a large break or a lot of decay may need a crown for strength. Your dentist will explain what they see.",
      },
      {
        q: "Is restorative treatment painful?",
        a: "Most treatment is done with the area numbed, so you should feel pressure rather than pain. Some tenderness afterward is common and usually eases within a few days.",
      },
      {
        q: "What is the difference between a bridge and an implant?",
        a: "A bridge is supported by the neighboring teeth, while an implant replaces the root of the missing tooth and stands on its own. Your dentist can talk through which suits your mouth.",
      },
      {
        q: "How long do restorations last?",
        a: "It varies with the material, your bite, your oral hygiene and regular checkups. Your dentist will give you an idea for your own treatment and how to care for it.",
      },
      {
        q: "Will my insurance cover restorative work?",
        a: "Coverage depends on your plan. Ask our team and we can help you understand your benefits and costs before treatment begins.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "oral-surgery",
    metaTitle: "Oral Surgery in Feasterville, PA",
    metaDescription:
      "Oral surgery in Feasterville, PA: grafting, wisdom teeth, impacted teeth, root canals and sedation, plus how to prepare, recovery and specialist referrals.",
    crumb: "Oral Surgery",
    h1: "Oral Surgery in Feasterville, PA",
    lead: "Clear guidance on surgical dental care, from planning to a comfortable recovery.",
    intro: {
      eyebrow: "Surgical care",
      title: "Understanding Surgical Dental Care",
      text: "The word surgery can sound worrying, but many dental procedures are routine and done with the area numbed. This overview explains the surgical treatments patients ask us about most, how to prepare and what recovery usually involves, with links to each topic in more depth.",
    },
    topics: [
      {
        title: "Bone Grafting and Sinus Lift",
        body: [
          "Bone grafting adds volume to areas of the jaw where bone has thinned, often after a tooth is lost. It is commonly used to prepare for dental implants or to protect the shape of the jaw after an extraction.",
          "A sinus lift is a specific type of graft for the upper back jaw. It raises the sinus floor and adds bone beneath it when there is not enough height to hold an implant.",
        ],
      },
      {
        title: "Gum Grafting and Periodontics",
        body: [
          "Periodontics is the care of the gums and the bone that supports the teeth. It ranges from deep cleanings for gum disease to surgical treatment when pockets are deep.",
          "Gum grafting covers roots that have been exposed by gum recession, which can reduce sensitivity and protect the tooth from further wear.",
        ],
      },
      {
        title: "Wisdom Teeth and Impacted Teeth",
        body: [
          "Wisdom teeth often lack room to come in straight. When they cause pain, infection or pressure on nearby teeth, removal may be recommended.",
          "Other teeth can also become impacted, meaning they stay trapped under the gum or bone. Treatment depends on the tooth and your age, and can range from monitoring to removal or working with an orthodontist to guide it into place.",
        ],
      },
      {
        title: "Root Canal Therapy and Sedation",
        body: [
          "Root canal therapy treats infection or inflammation inside a tooth. It removes the damaged pulp, cleans and seals the canals, and lets you keep your natural tooth rather than lose it.",
          "Sedation dentistry can help nervous patients and those having longer procedures feel calmer. Our team will explain which options are available and suitable for you.",
        ],
      },
      {
        title: "How to Prepare for an Oral Surgery Procedure",
        body: [
          "Share your full health history, including medications, supplements and allergies, so your dentist can plan safely. If you are having sedation, follow the eating and drinking instructions exactly and arrange for a responsible adult to drive you home.",
          "Stock up on soft foods, plan to rest for the remainder of the day, and ask any questions before your appointment so you know what to expect.",
        ],
      },
      {
        title: "Recovery Basics and Specialist Referrals",
        body: [
          "Some swelling and soreness are normal for a few days. Cold packs, rest, soft foods and the pain relief your dentist recommends usually help. Avoid smoking and straws early on, and follow your aftercare sheet closely.",
          "Some cases, such as complex impactions, large grafts or teeth close to a nerve, may be better handled by an oral surgeon, periodontist or endodontist. If a referral is recommended, your dentist will explain why and help coordinate your care.",
        ],
      },
    ],
    related: [
      { href: "/wisdom-teeth-removal", label: "Wisdom Teeth Removal" },
      { href: "/bone-grafting", label: "Bone Grafting" },
      { href: "/sedation-dentistry", label: "Sedation Dentistry" },
    ],
    faqEyebrow: "Oral surgery questions",
    faqs: [
      {
        q: "Will I be awake during oral surgery?",
        a: "With a local anesthetic you stay awake but numb. Sedation can help you feel more relaxed. Ask our team which options are available for your procedure.",
      },
      {
        q: "How long does recovery usually take?",
        a: "Many people feel much better within a few days, while the gums and bone keep healing for weeks or months depending on the procedure.",
      },
      {
        q: "When should I call the office after a procedure?",
        a: "Call if you have heavy bleeding that does not slow with pressure, fever, swelling that worsens after a few days, or pain that your medication does not control.",
      },
      {
        q: "Why would I be referred to a specialist?",
        a: "Some procedures are more complex or need specialized training or equipment. A referral is made when it is the best option for your care, and your dentist will explain the reasons.",
      },
      {
        q: "What can I eat after oral surgery?",
        a: "Start with soft, cool foods such as yogurt, mashed potatoes and lukewarm soup, then return to your normal diet as healing allows.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-conditions",
    metaTitle: "Dental Conditions in Feasterville, PA",
    metaDescription:
      "Dental conditions in Feasterville, PA: TMJ disorders, snoring and sleep apnea, overbite and underbite, the signs to watch for and how an exam checks your bite.",
    crumb: "Dental Conditions",
    h1: "Dental Conditions in Feasterville, PA",
    lead: "Understanding jaw, bite and sleep concerns, and when to ask your dentist about them.",
    intro: {
      eyebrow: "Jaw, bite and sleep",
      title: "Problems That Go Beyond a Single Tooth",
      text: "Some dental concerns are not about one tooth but about how the jaw, bite and airway work together. They can show up as headaches, worn teeth, a sore jaw or poor sleep. This page introduces the conditions we are often asked about and how your dentist looks into them.",
    },
    topics: [
      {
        title: "TMJ and TMD",
        body: [
          "The temporomandibular joints connect your lower jaw to your skull, one in front of each ear. TMD is the name for problems with these joints and the muscles around them.",
          "It can cause jaw pain, clicking or popping, a jaw that locks or feels stiff, headaches and ear discomfort. Clenching, grinding, stress, injury and bite problems can all play a part.",
        ],
      },
      {
        title: "Sleep Apnea and Snoring",
        body: [
          "Snoring happens when the airway narrows during sleep. Obstructive sleep apnea is more serious: breathing repeatedly pauses or becomes shallow through the night, which can affect energy, mood and overall health.",
          "Sleep apnea is diagnosed by a physician or sleep specialist, usually with a sleep study. For some patients, a custom oral appliance made by a dentist is one treatment option, working alongside the medical team.",
        ],
      },
      {
        title: "Overbite and Underbite",
        body: [
          "An overbite is when the upper front teeth overlap the lower teeth more than usual. An underbite is when the lower teeth sit in front of the upper teeth when you bite down.",
          "Both can affect chewing, speech, tooth wear and jaw comfort. Treatment depends on the cause and your age, and may include clear aligners, braces or, in more severe cases, a referral to an orthodontist or oral surgeon.",
        ],
      },
      {
        title: "Signs to Watch For",
        body: [
          "Mention it to your dentist if you notice jaw pain or clicking, morning headaches, teeth that look flat or chipped, a bite that feels uneven, loud snoring, gasping during sleep or feeling tired even after a full night in bed.",
          "If a partner says you stop breathing during sleep, or you feel very drowsy during the day, it is also worth speaking with your doctor.",
        ],
      },
      {
        title: "How an Exam Evaluates Bite, Jaw and Sleep Concerns",
        body: [
          "Your dentist will ask about your symptoms and health history, then check how your teeth meet, how your jaw opens and closes, the muscles of the face and jaw, and signs of grinding or wear.",
          "X-rays or other imaging may be recommended to look at the teeth, joints and jaw structure. For possible sleep apnea, your dentist may suggest you see a physician for testing before any dental treatment is planned.",
        ],
      },
    ],
    related: [
      { href: "/tmj-treatment", label: "TMJ Treatment" },
      { href: "/sleep-apnea", label: "Sleep Apnea" },
      { href: "/invisalign", label: "Invisalign" },
    ],
    faqEyebrow: "Dental condition questions",
    faqs: [
      {
        q: "Can a dentist help with TMJ pain?",
        a: "Often, yes. Your dentist can look for causes such as clenching, grinding or bite problems and talk through options, which may include a night guard or a referral if more specialized care is needed.",
      },
      {
        q: "Is snoring always a sign of sleep apnea?",
        a: "No. Many people snore without having sleep apnea. Loud snoring with pauses in breathing, gasping or daytime sleepiness is worth checking with your doctor.",
      },
      {
        q: "Can adults correct an overbite or underbite?",
        a: "Many adults can improve their bite with orthodontic treatment such as clear aligners or braces. Severe jaw differences may need a specialist. Your dentist will explain the options for your case.",
      },
      {
        q: "Does teeth grinding damage teeth?",
        a: "Over time, grinding can wear, chip or crack teeth and strain the jaw muscles. A custom night guard is a common way to protect the teeth while you sleep.",
      },
      {
        q: "Should I bring up these symptoms at a regular checkup?",
        a: "Yes. Tell your dentist about jaw pain, headaches, snoring or bite changes, even if they seem minor. They are easier to manage when found early.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-services-faq",
    metaTitle: "Dental Services FAQ in Feasterville, PA",
    metaDescription:
      "Dental services FAQ in Feasterville, PA: answers on checkups, cleanings, implants, whitening, Invisalign, root canals, emergencies, children's visits and more.",
    crumb: "Dental Services FAQ",
    h1: "Dental Services FAQ in Feasterville, PA",
    lead: "Straightforward answers to the questions patients ask us most.",
    intro: {
      eyebrow: "Patient questions",
      title: "Answers Before You Book",
      text: "It is natural to have questions before a dental visit, whether it is your first checkup in a while or you are weighing a bigger treatment. Below are general answers to the questions we hear most often. Your dentist will always tailor advice to your own mouth and health.",
    },
    topics: [
      {
        title: "How Do I Choose the Right Treatment?",
        body: [
          "Start with an exam. Your dentist will explain what they find, the options that make sense and the pros and cons of each, including what happens if you wait. Ask about time, comfort, cost and how long each option is likely to last.",
        ],
      },
      {
        title: "What Happens at a First Visit?",
        body: [
          "A first visit usually includes a review of your health history, a full exam of your teeth and gums, any X-rays that are needed and time to talk about your goals. Bring a list of your medications and your insurance details if you have them.",
        ],
      },
      {
        title: "What Should I Do in a Dental Emergency?",
        body: [
          "Call the office at (215) 357-1306 as soon as you can and describe what happened. Severe pain, a knocked-out tooth, a broken tooth or swelling should be looked at promptly. If you have swelling that affects breathing or swallowing, or a serious injury, go to the emergency room or call 911.",
        ],
      },
      {
        title: "Questions About Insurance and Payment",
        body: [
          "Dental benefits vary widely from plan to plan. Ask our team and we can help you understand what your plan may cover and give you an estimate before treatment. Our financing page explains the payment options we can discuss with you.",
        ],
      },
      {
        title: "Care for Children",
        body: [
          "Children benefit from seeing a dentist early so that small problems are found before they grow. A relaxed first visit also helps kids feel at home in the dental chair. Our pediatric dentistry page has more about caring for young smiles.",
        ],
      },
    ],
    related: [
      { href: "/patient-information", label: "Patient Information" },
      { href: "/emergency-dentist", label: "Emergency Dentist" },
      { href: "/financing", label: "Financing" },
    ],
    faqEyebrow: "Dental services questions",
    faqs: [
      {
        q: "How often should I have a checkup and cleaning?",
        a: "Many people are seen about every six months, but your dentist may suggest a different schedule based on your gum health and risk of decay.",
      },
      {
        q: "What happens during a professional cleaning?",
        a: "A hygienist removes plaque and tartar from above and just below the gum line, polishes the teeth and checks your gums. It is also a good time to ask about brushing and flossing technique.",
      },
      {
        q: "Should I choose an implant, a bridge or a denture?",
        a: "Each has strengths. Implants replace the root and stand on their own, bridges rely on neighboring teeth, and dentures are removable and can replace many teeth at once. Your dentist will explain which suits your bone, gums and goals.",
      },
      {
        q: "Is professional teeth whitening safe?",
        a: "When it is supervised by a dentist, whitening is generally considered safe. Some people notice temporary sensitivity. Whitening does not change the color of crowns or fillings, so your dentist will check those first.",
      },
      {
        q: "Am I a good candidate for Invisalign?",
        a: "Clear aligners can treat many cases of crowding, spacing and some bite problems. Wearing them for the recommended hours each day matters. An exam will show whether aligners suit your teeth.",
      },
      {
        q: "Does a root canal hurt?",
        a: "The tooth is numbed first, so most people find a root canal feels similar to having a filling. It is usually done to relieve pain caused by infection or inflammation inside the tooth.",
      },
      {
        q: "What counts as a dental emergency?",
        a: "Severe toothache, a knocked-out or loose adult tooth, a broken tooth, swelling in the face or gums and bleeding that will not stop all need prompt attention. Call the office for advice.",
      },
      {
        q: "What should I do if a tooth is knocked out?",
        a: "Hold it by the crown, not the root, rinse it gently if dirty and try to place it back in the socket. If that is not possible, keep it in milk and call the office right away.",
      },
      {
        q: "When should my child first see a dentist?",
        a: "A first visit is commonly recommended once the first tooth appears or by around the first birthday. Early visits help children get used to the dentist and catch problems early.",
      },
      {
        q: "Can sedation help if I am nervous?",
        a: "Sedation can help anxious patients feel calmer during treatment. Options depend on your health and the procedure, so ask our team which are available and suitable for you.",
      },
      {
        q: "Do you offer payment options?",
        a: "Ask our team about the payment and financing options available. We are happy to talk through costs before any treatment begins.",
      },
      {
        q: "Will you check my insurance before treatment?",
        a: "Ask our team to review your benefits with you. We can help you understand what your plan may cover so there are fewer surprises.",
      },
    ],
    ctaTitle: CTA,
  },
];
