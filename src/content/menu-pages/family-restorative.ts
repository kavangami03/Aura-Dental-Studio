/* Family and Restorative menu pages, written on 2026-12-21. Section order and topics follow the
   client's reference site (mathesondentistry.com) where a matching page exists; Dental Bridges has
   no matching page there and is written from general patient-education knowledge. Every sentence
   is original, and nothing specific to that practice (names, branded systems, prices, offers,
   success figures, same-day guarantees, equipment or material promises) is carried over.
   General patient education only: all clinical copy needs dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const familyRestorativePages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "pediatric-dentistry",
    metaTitle: "Pediatric Dentistry in Feasterville, PA",
    metaDescription:
      "Pediatric dentistry in Feasterville, PA: when your child should first see a dentist, what early visits involve, and how to build healthy habits at home.",
    crumb: "Pediatric Dentistry",
    h1: "Pediatric Dentistry in Feasterville, PA",
    lead: "Friendly dental care that helps children grow up with healthy teeth.",
    intro: {
      eyebrow: "Dental care for children",
      title: "Helping Kids Feel at Home in the Dental Chair",
      text: "The habits and feelings children form about the dentist often stay with them into adulthood. Early, relaxed visits make it easier to spot small problems, teach good routines and keep dental care from feeling scary. Here is what parents can expect and how to prepare.",
    },
    topics: [
      {
        title: "What Is Pediatric Dentistry?",
        body: [
          "Pediatric dentistry is dental care for infants, children and teens. It covers checkups, cleanings and treatment, and it also watches how the teeth, jaws and bite develop as a child grows.",
          "Baby teeth matter even though they fall out. They help children chew and speak clearly, and they hold space for the adult teeth underneath. Many family dentists see children as part of routine care, and a dentist may refer a child to a pediatric specialist when needed.",
        ],
      },
      {
        title: "When Should My Child First See a Dentist?",
        body: [
          "Dental organizations generally recommend a first visit by the first birthday or within about six months of the first tooth coming in. That first visit is usually short and simple.",
          "Starting early gives the dentist a chance to check for early signs of decay and gives parents time to ask questions about teething, brushing, bottles and pacifiers. Call our office to ask at what age we can see your child.",
        ],
      },
      {
        title: "What Happens at an Early Dental Visit?",
        body: [
          "A typical early visit includes counting the teeth, checking the gums and bite, a gentle cleaning when the child is ready, and in many cases a fluoride treatment. X-rays are taken only when the dentist feels they are needed.",
          "Just as important is the chance for your child to meet the team, sit in the chair and get used to the sights and sounds of the office before any treatment is ever needed.",
        ],
      },
      {
        title: "What Treatments Might Children Need?",
        body: [
          "Most children need only preventive care: regular cleanings, fluoride and sealants that cover the grooves of back teeth. When a cavity does form, it may be treated with a filling, or in some cases with a medicine such as silver diamine fluoride that can help stop decay.",
          "Other care can include space maintainers when a baby tooth is lost early, sports mouth guards and an early check of how the bite is developing. Your dentist will explain the options for your child and why each one is recommended.",
        ],
      },
      {
        title: "How Can I Make Dental Visits Less Scary for My Child?",
        body: [
          'Talk about the dentist in a calm, positive way, and avoid words like "hurt," "needle" or "pain." Picture books and pretend play with a toothbrush can help a young child know what to expect.',
          "Choose a time of day when your child is usually rested, bring a favorite toy if it helps, and praise them for trying, not only for sitting still. Let us know ahead of time about any fears or special needs so we can plan the visit with you.",
        ],
      },
      {
        title: "Building Good Habits at Home",
        body: [
          "Brush twice a day with fluoride toothpaste: a smear the size of a grain of rice for children under three, and a pea-sized amount from about age three. Most children need an adult to help with brushing until they can tie their own shoes or write well.",
          "Start flossing once teeth touch each other, offer water between meals, keep sugary drinks and sticky snacks to a minimum, and avoid putting a child to bed with a bottle of milk or juice.",
        ],
      },
    ],
    related: [
      { href: "/family-dentistry", label: "Family Dentistry" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
      { href: "/silver-diamine-fluoride", label: "Silver Diamine Fluoride" },
    ],
    faqEyebrow: "Pediatric dentistry questions",
    faqs: [
      {
        q: "How often should my child see the dentist?",
        a: "Most children are seen about every six months, though your dentist may suggest a different schedule based on your child's risk of cavities.",
      },
      {
        q: "Are dental X-rays safe for children?",
        a: "Dental X-rays use a low dose of radiation, and they are taken only when the dentist needs them to check for problems that cannot be seen during the exam.",
      },
      {
        q: "What are dental sealants?",
        a: "Sealants are thin protective coatings painted onto the chewing surfaces of back teeth. They help keep food and bacteria out of deep grooves where cavities often start.",
      },
      {
        q: "Should I worry about thumb sucking?",
        a: "Many children stop on their own. If the habit continues as adult teeth come in, ask your dentist whether it is affecting the bite.",
      },
      {
        q: "Can my child be seen at the same visit as me?",
        a: "Call our office to ask about scheduling family members together. Our team will let you know what is available.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "treatment-plans-and-pricing",
    metaTitle: "Treatment Plans & Pricing in Feasterville, PA",
    metaDescription:
      "How treatment plans and written estimates work in Feasterville, PA: what shapes a dental plan, phasing care over time, and how insurance benefits may apply.",
    crumb: "Treatment Plans & Pricing",
    h1: "Treatment Plans & Pricing in Feasterville, PA",
    lead: "A clear plan and a written estimate before any treatment begins.",
    intro: {
      eyebrow: "Planning your care",
      title: "Understanding Your Treatment Plan and Costs",
      text: "Dental fees depend on what your teeth actually need, so the most useful number is the one prepared for you after an exam. This page explains how a treatment plan is put together, why plans and fees can differ between offices, and how insurance and financing may help.",
    },
    topics: [
      {
        title: "How Is a Treatment Plan Put Together?",
        body: [
          "A plan starts with a thorough exam, the X-rays or images the dentist needs, and a conversation about your concerns and goals. The dentist then lists what was found, explains the options for each problem and notes which needs attention first.",
          "Options can include treating now, treating later or watching an area over time. You should always feel free to ask why something is recommended and what might happen if you wait.",
        ],
      },
      {
        title: "Why Might Two Dentists Recommend Different Plans?",
        body: [
          "It is common for two dentists to suggest different plans for the same mouth. Some take a more conservative approach and prefer to monitor a small problem, while others prefer to treat early before it grows. The imaging used, a dentist's training and the procedures they personally provide can all shape a recommendation.",
          "Your own goals matter too. Someone focused on a long-lasting result may choose differently from someone who wants to address only what is urgent. If you receive two plans, ask each dentist to walk you through their reasoning, and do not hesitate to get another opinion.",
        ],
      },
      {
        title: "What Is Included in a Written Estimate?",
        body: [
          "A written estimate lists each recommended procedure, the teeth involved and the estimated fee. When you have dental insurance, it may also show an estimate of what your plan could pay and what your portion may be.",
          "An estimate is not a guarantee. Fees can change if the dentist finds something different once treatment starts, and insurance payments are decided by the insurer. Call (215) 357-1306 to ask about an estimate for your care.",
        ],
      },
      {
        title: "Can Treatment Be Spread Out Over Time?",
        body: [
          "Larger plans are often divided into phases. Pain, infection and broken teeth usually come first, followed by treatment that stabilizes the mouth, such as fillings or gum care, and then restorative or cosmetic work.",
          "Phasing can make treatment easier to schedule and budget for, and it may let you use insurance benefits across more than one plan year. Your dentist will tell you which steps are safe to wait on and which are not.",
        ],
      },
      {
        title: "How Does Dental Insurance Fit In?",
        body: [
          "Most dental plans have an annual maximum, which is the most the plan will pay in a benefit year. Many also have a deductible, cover different types of care at different percentages, and may include waiting periods or limits on how often a service is covered.",
          "For larger treatment, a pre-treatment estimate from your insurer can show what the plan expects to pay before you begin. Ask our team how your benefits may apply to your treatment plan, and see our financing page for ways to spread out the cost of care.",
        ],
      },
      {
        title: "Why Do Dental Fees Vary Between Offices?",
        body: [
          "Fees for the same procedure can differ for many reasons, including the materials and dental laboratory used, what is included in the fee, the training of the provider, and local costs such as rent and staffing.",
          "When comparing estimates, make sure you are comparing the same procedures and ask what each fee includes, such as temporaries, follow-up visits or imaging. The lowest fee and the best value are not always the same thing.",
        ],
      },
    ],
    related: [
      { href: "/financing", label: "Financing" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
      { href: "/family-dentistry", label: "Family Dentistry" },
    ],
    faqEyebrow: "Treatment plan and pricing questions",
    faqs: [
      {
        q: "Why are prices not listed on the website?",
        a: "Fees depend on what your exam shows and which option you choose, so we prepare a written estimate after your visit. Call (215) 357-1306 to ask about one.",
      },
      {
        q: "Will my insurance cover all of my treatment?",
        a: "Coverage depends on your plan's annual maximum, deductible and coverage rules. Ask our team how your benefits may apply.",
      },
      {
        q: "Can I get a second opinion?",
        a: "Yes. Getting another opinion on a large treatment plan is a normal and reasonable step.",
      },
      {
        q: "What if I cannot do all of the treatment at once?",
        a: "Ask your dentist about phasing treatment. Urgent care is usually done first, and other steps can often be scheduled over time.",
      },
      {
        q: "Do you offer financing?",
        a: "Please see our Financing page or call our office to ask what payment options are available.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-bridges",
    metaTitle: "Dental Bridges in Feasterville, PA",
    metaDescription:
      "Dental bridges in Feasterville, PA: how a bridge replaces one or more missing teeth, the types of bridges, what treatment involves, and how to care for one.",
    crumb: "Dental Bridges",
    h1: "Dental Bridges in Feasterville, PA",
    lead: "A fixed way to fill the gap left by one or more missing teeth.",
    intro: {
      eyebrow: "Replacing missing teeth",
      title: "Closing the Gap in Your Smile",
      text: "A missing tooth affects more than appearance. Over time, nearby teeth can drift into the space and change how your teeth come together. A dental bridge is one of several ways to replace missing teeth, and this page explains how it works.",
    },
    topics: [
      {
        title: "What Is a Dental Bridge?",
        body: [
          "A bridge is a fixed restoration that replaces one or more missing teeth. In its most common form, a replacement tooth is joined to crowns on each side, and those crowns are cemented onto the natural teeth next to the gap.",
          "Because it is cemented in place, a bridge is not removed at night like a partial denture. Only your dentist can take it off.",
        ],
      },
      {
        title: "What Types of Bridges Are There?",
        body: [
          "A traditional bridge rests on crowns placed over the teeth on both sides of the space. A cantilever bridge is supported on one side only and is used in limited situations. A resin-bonded bridge, sometimes called a Maryland bridge, uses small wings bonded to the back of neighboring teeth and needs less reshaping of those teeth.",
          "An implant-supported bridge is held by dental implants instead of natural teeth. It is often considered when several teeth in a row are missing. Your dentist will explain which designs suit your gap, your bite and the health of the nearby teeth.",
        ],
      },
      {
        title: "Why Replace a Missing Tooth?",
        body: [
          "When a gap is left open, the teeth beside it may tip into the space and the opposing tooth may drift toward it. This can change your bite, make cleaning harder and put extra strain on other teeth.",
          "Replacing the tooth can make chewing more comfortable, support clear speech and restore the look of your smile.",
        ],
      },
      {
        title: "What Does Getting a Bridge Involve?",
        body: [
          "After an exam and X-rays, the supporting teeth are numbed and shaped so crowns can fit over them. The dentist then takes impressions or a digital scan, and a temporary bridge protects the teeth while the final one is made.",
          "At a later visit, the final bridge is checked for fit, bite and color, adjusted as needed and cemented in place. Treatment for a traditional bridge usually takes two or more visits.",
        ],
      },
      {
        title: "Is a Bridge or an Implant Better for Me?",
        body: [
          "A bridge avoids surgery and can often be finished in a few weeks. However, a traditional bridge requires reshaping the neighboring teeth, and it does not replace the root, so the bone under the gap can slowly shrink.",
          "A single implant leaves the nearby teeth untouched and places a new root in the bone, but it involves surgery and a healing period. Ask our team to compare both options for your situation.",
        ],
      },
      {
        title: "How Do I Care for a Dental Bridge?",
        body: [
          "Brush twice a day and clean under the replacement tooth every day with a floss threader, special floss or a water flosser. Food and plaque can collect there and lead to decay or gum problems in the supporting teeth.",
          "Keep regular checkups so your dentist can check the bridge and the teeth that hold it. With good care, a bridge can last for many years.",
        ],
      },
    ],
    related: [
      { href: "/dental-crowns", label: "Dental Crowns" },
      { href: "/single-tooth-dental-implants", label: "Single Tooth Implants" },
      { href: "/dentures", label: "Dentures" },
    ],
    faqEyebrow: "Dental bridge questions",
    faqs: [
      {
        q: "How long does a dental bridge last?",
        a: "Many bridges last for years. How long yours lasts depends on your oral hygiene, your bite and the health of the supporting teeth.",
      },
      {
        q: "Does getting a bridge hurt?",
        a: "The teeth are numbed before they are shaped, so most people feel pressure rather than pain. Some tenderness for a few days afterward is common.",
      },
      {
        q: "Can I eat normally with a bridge?",
        a: "Most people return to a normal diet once they are used to the bridge. Avoid chewing ice or very hard foods, which can damage any restoration.",
      },
      {
        q: "Can a bridge replace more than one tooth?",
        a: "Yes. A bridge can replace one tooth or several in a row, depending on the strength of the supporting teeth or implants.",
      },
      {
        q: "Will my bridge match my other teeth?",
        a: "Bridges are usually made in a shade chosen to blend with your natural teeth. Your dentist will check the color before it is placed.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-fillings",
    metaTitle: "Dental Fillings in Feasterville, PA",
    metaDescription:
      "Dental fillings in Feasterville, PA: signs you may need a filling, the main filling materials, what happens during treatment, and how to care for it afterward.",
    crumb: "Dental Fillings",
    h1: "Dental Fillings in Feasterville, PA",
    lead: "Repairing cavities early to keep your natural teeth strong.",
    intro: {
      eyebrow: "Treating cavities",
      title: "Stopping Decay Before It Spreads",
      text: "A cavity does not heal on its own. Left alone, decay can grow deeper into the tooth and lead to pain, infection or a larger repair. A filling removes the decay and restores the tooth's shape so you can chew comfortably again.",
    },
    topics: [
      {
        title: "What Is a Dental Filling?",
        body: [
          "A filling is a restoration that repairs a tooth damaged by decay or a small fracture. The dentist removes the decayed or weakened part of the tooth and fills the space with a durable material that seals it and restores its shape.",
          "Fillings are also used to repair worn areas near the gumline and small chips.",
        ],
      },
      {
        title: "How Do I Know If I Need a Filling?",
        body: [
          "Signs can include sensitivity to sweets, hot or cold, pain when biting, a rough edge your tongue keeps finding, food catching between teeth, or a dark spot or hole on a tooth.",
          "Many cavities cause no symptoms at all in the early stages. That is why regular checkups and X-rays matter: they can find decay while it is still small and easier to treat.",
        ],
      },
      {
        title: "What Types of Filling Materials Are There?",
        body: [
          "Composite resin is tooth-colored and bonds to the tooth, so it blends in and often allows a smaller, more conservative repair. Glass ionomer is another tooth-colored option that releases a little fluoride and is often used near the gumline or in baby teeth.",
          "Silver amalgam has a long track record, especially on back teeth. Larger repairs may call for an inlay or onlay made of porcelain, other ceramics or gold. Ask our team which materials we use and which is best suited to your tooth.",
        ],
      },
      {
        title: "What Happens During a Filling Appointment?",
        body: [
          "The dentist first numbs the area so you stay comfortable. The decay is removed, the tooth is cleaned, and the filling material is placed in layers. Tooth-colored material is hardened with a special curing light.",
          "Finally, the dentist shapes the filling, checks your bite and polishes the surface. Most fillings are completed in a single visit.",
        ],
      },
      {
        title: "Caring for Your Filling",
        body: [
          "Your lips and tongue may stay numb for a few hours, so take care not to bite them and wait to eat until the feeling returns. Mild sensitivity to temperature or pressure for a few days is common and usually fades.",
          "If your bite feels high or sensitivity gets worse instead of better, call the office so the dentist can check it. Brushing, flossing and regular visits help your fillings and the rest of your teeth last.",
        ],
      },
      {
        title: "When Is a Filling Not Enough?",
        body: [
          "If decay or a crack has weakened a large part of the tooth, a crown may be needed to hold it together. If decay has reached the nerve, root canal treatment may be recommended before the tooth is restored.",
          "Finding and treating cavities early is the best way to keep repairs small.",
        ],
      },
    ],
    related: [
      { href: "/cavities", label: "Cavities" },
      { href: "/mercury-free-dentistry", label: "Mercury-Free Dentistry" },
      { href: "/dental-crowns", label: "Dental Crowns" },
    ],
    faqEyebrow: "Dental filling questions",
    faqs: [
      {
        q: "Does getting a filling hurt?",
        a: "The area is numbed first, so most people feel pressure and vibration rather than pain. Mild tenderness afterward usually fades within a few days.",
      },
      {
        q: "How long does a filling take?",
        a: "Many fillings are done in a single visit. The time depends on the size and number of fillings.",
      },
      {
        q: "How long do fillings last?",
        a: "Fillings can last many years, but they wear over time. Your dentist checks them at each visit and will tell you if one needs replacing.",
      },
      {
        q: "Can I eat after a filling?",
        a: "It is best to wait until the numbness wears off so you do not bite your cheek or tongue. Your dentist will give you instructions for the material used.",
      },
      {
        q: "Can I replace old silver fillings with tooth-colored ones?",
        a: "Often yes, especially when an old filling is worn, cracked or has decay around it. Your dentist will tell you whether replacement makes sense.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "full-mouth-reconstruction",
    metaTitle: "Full Mouth Reconstruction in Feasterville, PA",
    metaDescription:
      "Full mouth reconstruction in Feasterville, PA: who may need it, the treatments it can include, how the process works, and what to know about time and costs.",
    crumb: "Full Mouth Reconstruction",
    h1: "Full Mouth Reconstruction in Feasterville, PA",
    lead: "A planned approach to restoring health, comfort and function to your whole mouth.",
    intro: {
      eyebrow: "Comprehensive restoration",
      title: "When Many Teeth Need Care at Once",
      text: "Years of wear, decay, old dental work or missing teeth can leave a mouth that is hard to chew with and hard to keep healthy. Full mouth reconstruction brings the needed treatments together into one plan, so each step supports the next.",
    },
    topics: [
      {
        title: "What Is Full Mouth Reconstruction?",
        body: [
          "Full mouth reconstruction means rebuilding or restoring most or all of the teeth in both the upper and lower jaws. The goal is a healthy mouth, a comfortable and stable bite, and teeth that look natural.",
          "It is not a single procedure. It is a coordinated plan that may combine several treatments, done in a careful order over time.",
        ],
      },
      {
        title: "Who May Need a Full Mouth Reconstruction?",
        body: [
          "People who may benefit include those with teeth worn down from grinding or acid erosion, many broken or decayed teeth, several missing teeth, old dental work that is failing, or bite problems that cause jaw pain or headaches.",
          "Some conditions need attention first. Active gum disease, for example, is usually treated before restorations are placed, and health conditions that affect healing are reviewed. Sometimes the teeth cannot be saved, and the plan shifts toward implants or dentures.",
        ],
      },
      {
        title: "What Treatments Might Be Included?",
        body: [
          "Depending on your needs, a plan may include crowns, bridges, fillings, inlays or onlays, root canal treatment, gum treatment, extractions, dental implants, dentures and sometimes orthodontics.",
          "A key choice is whether to keep and restore natural teeth or replace them. Your dentist will explain the pros and cons of each path for your mouth.",
        ],
      },
      {
        title: "What Does the Process Look Like?",
        body: [
          "Planning starts with a detailed exam and records: X-rays, often 3D imaging, scans or impressions, photos and an evaluation of your bite and jaw joints. From these, the dentist designs a plan and talks it through with you.",
          "Treatment usually begins by getting rid of pain and infection and stabilizing the gums. Temporary restorations are then often used to test the new bite and appearance before the final restorations are made and placed. Ask our team about comfort options, including whether sedation is appropriate for longer visits.",
        ],
      },
      {
        title: "How Long Does It Take, and What Is Recovery Like?",
        body: [
          "Timelines vary widely, from several weeks to a year or more. Plans that involve extractions, bone grafting or implants take longer because the bone needs months to heal.",
          "Recovery depends on the treatments involved. Crowns and fillings usually need little downtime, while surgical steps bring a few days of swelling and tenderness and a period of softer foods.",
        ],
      },
      {
        title: "Caring for Your Results and Planning for Cost",
        body: [
          "Restorations last longest with daily brushing and flossing, the cleaning aids your dentist recommends, regular professional visits and, for people who grind, a night guard. No restoration lasts forever, but good care helps protect your investment.",
          "Because a reconstruction involves many procedures, dental insurance annual maximums often cover only part of it. Phasing treatment and financing can help. You will receive a written treatment plan and estimate before treatment begins.",
        ],
      },
    ],
    related: [
      { href: "/treatment-plans-and-pricing", label: "Treatment Plans & Pricing" },
      { href: "/full-mouth-dental-implants", label: "Full Arch Dental Implants" },
      { href: "/smile-makeover", label: "Smile Makeover" },
    ],
    faqEyebrow: "Full mouth reconstruction questions",
    faqs: [
      {
        q: "Is full mouth reconstruction the same as a smile makeover?",
        a: "Not quite. A smile makeover focuses mainly on appearance, while a reconstruction focuses on restoring health and function, though appearance usually improves too.",
      },
      {
        q: "Will I have teeth during treatment?",
        a: "In most cases temporary restorations are used between steps, so you are not left without teeth. Your dentist will explain the plan for your case.",
      },
      {
        q: "Does insurance cover full mouth reconstruction?",
        a: "Insurance may cover some of the individual procedures, but annual maximums usually limit how much it pays. Ask our team how your benefits may apply.",
      },
      {
        q: "How many visits will I need?",
        a: "It depends on the treatments in your plan. Your dentist will outline the expected steps and timeline before you begin.",
      },
      {
        q: "Can treatment be done in stages?",
        a: "Yes. Many reconstructions are phased, starting with urgent needs and moving on to restorative work over time.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "laser-periodontal-therapy",
    metaTitle: "Laser Periodontal Therapy in Feasterville, PA",
    metaDescription:
      "Laser periodontal therapy in Feasterville, PA: how a dental laser can assist gum disease treatment, who may be a candidate, what to expect and recovery.",
    crumb: "Laser Periodontal Therapy",
    h1: "Laser Periodontal Therapy in Feasterville, PA",
    lead: "A laser-assisted approach to treating gum disease.",
    intro: {
      eyebrow: "Gum disease treatment",
      title: "Treating Gum Infection With Less Cutting",
      text: "Gum disease is a bacterial infection that can slowly destroy the gums and bone that hold your teeth. Laser periodontal therapy uses a dental laser alongside a deep cleaning to help treat infected gum pockets. Here is how it works and what to ask.",
    },
    topics: [
      {
        title: "What Is Laser Periodontal Therapy?",
        body: [
          "Laser periodontal therapy is a way of treating gum disease in which a dental laser is used together with scaling and root planing, the deep cleaning that removes plaque and tartar from below the gumline.",
          "The laser energy is used to remove infected tissue lining the gum pocket and to reduce bacteria, with the aim of helping the gums heal and reattach more closely to the teeth.",
        ],
      },
      {
        title: "How Does It Compare With Traditional Gum Surgery?",
        body: [
          "Traditional gum surgery often involves cutting and folding back the gums to clean the roots, then stitching the tissue in place. A laser-assisted approach usually involves less cutting, which may mean less bleeding, swelling and discomfort for some patients.",
          "Research on lasers in gum treatment is still developing, and they are not the right choice for every case. Ask our team whether laser-assisted therapy is right for you.",
        ],
      },
      {
        title: "Who May Be a Candidate?",
        body: [
          "People with gum disease who need periodontal treatment, such as those with deep pockets, bleeding gums or gum recession, may be candidates. It may also appeal to people who feel anxious about conventional surgery.",
          "Your dentist will measure your gum pockets, review X-rays and consider your overall health before recommending a treatment approach.",
        ],
      },
      {
        title: "Is Laser Gum Treatment Painful or Unsafe?",
        body: [
          "The area is numbed with local anesthetic before treatment, so most patients feel little during the procedure. Many report mild soreness afterward rather than significant pain.",
          "Dental lasers are used with safety precautions, including protective eyewear for the patient and the dental team. Like any procedure, there can be risks such as sensitivity or gum recession, and your dentist will go over them with you.",
        ],
      },
      {
        title: "What Happens During Treatment and Recovery?",
        body: [
          "After numbing, the teeth and roots are cleaned below the gumline and the laser is used in the gum pockets. Treatment is often divided into more than one visit, working on one area of the mouth at a time.",
          "Afterward, you may be advised to eat soft foods for a few days and to brush gently near the treated gums. Follow-up visits and regular periodontal maintenance cleanings are important to keep the infection under control.",
        ],
      },
      {
        title: "Can Laser Therapy Regenerate Lost Bone or Gum?",
        body: [
          "Treating the infection can help the gums become healthier and the pockets shallower. Some patients may see some regrowth of supporting tissue, but results vary from person to person and cannot be promised.",
          "Insurance coverage for laser-assisted treatment also varies by plan. Ask our team about your options, and check your benefits before you begin.",
        ],
      },
    ],
    related: [
      { href: "/periodontics", label: "Periodontics" },
      { href: "/deep-teeth-cleaning", label: "Deep Teeth Cleaning" },
      { href: "/laser-dentistry", label: "Laser Dentistry" },
    ],
    faqEyebrow: "Laser gum therapy questions",
    faqs: [
      {
        q: "Does laser gum therapy replace a deep cleaning?",
        a: "No. The laser is used along with scaling and root planing, not instead of it.",
      },
      {
        q: "How long is recovery after laser gum treatment?",
        a: "Many people return to normal routines within a day or two, with some tenderness for a few days. Your dentist will give you aftercare instructions.",
      },
      {
        q: "How many visits will I need?",
        a: "Treatment is often split into several visits, followed by regular maintenance cleanings. The number depends on how much of the mouth is affected.",
      },
      {
        q: "Will laser treatment cure gum disease?",
        a: "Gum disease can be controlled but needs ongoing care. Good home care and regular maintenance visits are essential after treatment.",
      },
      {
        q: "Does insurance cover laser periodontal therapy?",
        a: "Coverage varies by plan. Ask our team to help you check what your benefits may include.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "mercury-free-dentistry",
    metaTitle: "Mercury-Free Dentistry in Feasterville, PA",
    metaDescription:
      "Mercury-free dentistry in Feasterville, PA: what amalgam fillings contain, tooth-colored alternatives, and when replacing old silver fillings may make sense.",
    crumb: "Mercury-Free Dentistry",
    h1: "Mercury-Free Dentistry in Feasterville, PA",
    lead: "Tooth-colored options for repairing teeth without amalgam.",
    intro: {
      eyebrow: "Filling material choices",
      title: "Making an Informed Choice About Fillings",
      text: "Many patients ask about the silver fillings they already have and what alternatives are available. This page explains what amalgam is, what health agencies say about it, and the tooth-colored materials that can be used instead.",
    },
    topics: [
      {
        title: "What Are Amalgam (Silver) Fillings?",
        body: [
          "Dental amalgam is the silver-colored material that has been used to fill teeth for well over a century. It is made by combining liquid mercury with a powdered alloy of metals such as silver, tin and copper, which sets into a hard, durable filling.",
          "Amalgam is still used today. It is strong, long lasting and often less costly than other materials, especially for back teeth.",
        ],
      },
      {
        title: "Are Amalgam Fillings Safe?",
        body: [
          "Amalgam fillings release very small amounts of mercury vapor, particularly when chewing or grinding. Major health organizations, including the American Dental Association, consider amalgam safe for most people.",
          "In 2020, the U.S. Food and Drug Administration recommended that certain groups, such as pregnant or nursing women, young children and people with specific health conditions or mercury allergies, consider alternatives to new amalgam fillings when appropriate. If you have a health concern, talk with your dentist and your physician.",
        ],
      },
      {
        title: "What Is Mercury-Free Dentistry?",
        body: [
          "Mercury-free dentistry means repairing teeth with materials that do not contain mercury. Common options include composite resin, glass ionomer and porcelain or other ceramics.",
          "Tooth-colored materials blend in with your smile, and bonded materials can often be placed with less removal of healthy tooth structure. Ask our team which materials we use and which suit your tooth.",
        ],
      },
      {
        title: "Should I Have My Silver Fillings Replaced?",
        body: [
          "Intact amalgam fillings that are working well generally do not need to be removed. Removing a sound filling takes away some healthy tooth structure and briefly increases mercury vapor exposure during removal.",
          "Replacement may make sense when a filling is cracked, worn, leaking or has decay around it, when the tooth is fractured, or when you prefer a tooth-colored look. Your dentist will help you weigh the benefits and drawbacks.",
        ],
      },
      {
        title: "How Are Old Amalgam Fillings Removed?",
        body: [
          "The tooth is numbed, and the area is isolated to keep debris out of the mouth. The old filling is cut out in sections with water spray and high-volume suction to reduce particles and vapor.",
          "Once the tooth is cleaned and any decay is removed, it is restored with a tooth-colored filling or, if a large part of the tooth is missing, an inlay, onlay or crown.",
        ],
      },
      {
        title: "What Are the Pros and Cons of Tooth-Colored Fillings?",
        body: [
          "Tooth-colored fillings look natural, bond to the tooth and can often be smaller than amalgam fillings. They are a good fit for front teeth and many back-tooth repairs.",
          "They can be more sensitive to moisture during placement, may stain or wear over time, and can cost more than amalgam. For very large repairs on back teeth, your dentist may suggest a ceramic restoration or crown instead.",
        ],
      },
    ],
    related: [
      { href: "/dental-fillings", label: "Dental Fillings" },
      { href: "/holistic-dentistry", label: "Holistic Dentistry" },
      { href: "/cavities", label: "Cavities" },
    ],
    faqEyebrow: "Mercury-free dentistry questions",
    faqs: [
      {
        q: "Do all silver fillings contain mercury?",
        a: "Yes. Silver-colored amalgam fillings contain mercury bound with other metals; the mercury typically makes up about half of the material.",
      },
      {
        q: "Should I remove my amalgam fillings to protect my health?",
        a: "Health agencies do not recommend removing intact amalgam fillings for health reasons alone. Talk with your dentist about your own situation.",
      },
      {
        q: "Are tooth-colored fillings as strong as amalgam?",
        a: "Modern composite materials are strong enough for most fillings. For very large repairs, your dentist may suggest a ceramic restoration or crown.",
      },
      {
        q: "Does insurance cover tooth-colored fillings?",
        a: "Some plans cover composite fillings on back teeth at the amalgam rate. Check your plan or ask our team to help.",
      },
      {
        q: "Can I ask for a tooth-colored filling?",
        a: "Yes. Let your dentist know your preference, and they will explain the options suited to your tooth.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "teeth-in-a-day",
    metaTitle: "Teeth in a Day in Feasterville, PA",
    metaDescription:
      "Teeth in a Day in Feasterville, PA: how implants with immediate provisional teeth work, who may qualify, the steps from surgery to final teeth, and aftercare.",
    crumb: "Teeth in a Day",
    h1: "Teeth in a Day in Feasterville, PA",
    lead: "Dental implants with temporary teeth attached on the day of surgery, when it is safe to do so.",
    intro: {
      eyebrow: "Immediate-load implants",
      title: "Leaving Without a Gap, When Your Case Allows",
      text: "For people with failing or missing teeth, going without teeth during healing is a real worry. With an approach often called Teeth in a Day, implants are placed and a set of temporary teeth is attached the same day. Your final teeth follow once healing is complete.",
    },
    topics: [
      {
        title: "What Is Teeth in a Day?",
        body: [
          "Teeth in a Day is a common name for immediate-load dental implants. Implants are placed in the jaw, and a provisional (temporary) bridge of teeth is attached to them the same day or shortly afterward, instead of waiting months for the implants to heal first.",
          "The provisional teeth are not the final teeth. After the implants have bonded with the bone, usually over several months, your final teeth are designed and fitted.",
        ],
      },
      {
        title: "Who May Be a Good Candidate?",
        body: [
          "Good candidates are generally healthy adults who are missing most or all of their teeth in an arch, or whose teeth are failing, and who have enough bone to hold the implants firmly.",
          "Whether temporary teeth can be attached the same day depends on how stable the implants are when they are placed. If they are not stable enough, the dentist may recommend letting them heal first. Smoking, uncontrolled diabetes and active gum disease can also affect suitability.",
        ],
      },
      {
        title: "How Does It Compare With Dentures?",
        body: [
          "Unlike a removable denture, implant-supported teeth are fixed in place. They do not need adhesive, they leave the roof of the mouth uncovered, and many people find chewing and speaking feel more natural.",
          "The trade-offs are surgery, a healing period and a higher cost than conventional dentures. Your dentist can help you compare both options.",
        ],
      },
      {
        title: "What Are the Steps From Surgery to Final Teeth?",
        body: [
          "Treatment begins with a consultation, X-rays and a 3D scan to check your bone and plan where the implants will go. On the day of surgery, any remaining teeth that cannot be saved are removed, the implants are placed, and, if they are stable, the provisional teeth are attached.",
          "Over the following months the implants heal into the bone. Once healing is confirmed, impressions or scans are taken and your final teeth are made and fitted.",
        ],
      },
      {
        title: "What Is Healing Like?",
        body: [
          "Swelling, bruising and soreness are common for the first several days and usually improve within a week or two. Your dentist will explain how to manage discomfort and which comfort options, such as sedation, may be appropriate for the procedure.",
          "A soft diet is important while the implants heal, because chewing hard foods can put too much force on them. Follow-up visits let the dentist check healing and adjust the temporary teeth.",
        ],
      },
      {
        title: "Are the Teeth Permanent, and How Do I Care for Them?",
        body: [
          "The final teeth are fixed to the implants and are removed only by your dental team for maintenance. Like any restoration, they can wear and may need repair or replacement of parts over time.",
          "Brush twice a day, clean under the bridge with a water flosser or floss threaders, and keep regular professional visits. People who grind may be advised to wear a night guard.",
        ],
      },
    ],
    related: [
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
      { href: "/full-mouth-dental-implants", label: "Full Arch Dental Implants" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
    ],
    faqEyebrow: "Teeth in a Day questions",
    faqs: [
      {
        q: "Will I definitely leave with teeth on the day of surgery?",
        a: "Not always. It depends on how stable the implants are when placed, and your dentist will tell you what to expect for your case.",
      },
      {
        q: "Are the same-day teeth my final teeth?",
        a: "No. They are provisional teeth worn while the implants heal. Your final teeth are made after healing, usually several months later.",
      },
      {
        q: "Can I eat normally with the temporary teeth?",
        a: "You will need to stick to softer foods while the implants heal. Your dentist will tell you when you can return to a normal diet.",
      },
      {
        q: "Does dental insurance help with the cost?",
        a: "Coverage varies by plan, and some plans pay toward parts of treatment. Ask our team how your benefits may apply, and see our financing page for payment options.",
      },
      {
        q: "What if I do not have enough bone?",
        a: "Bone grafting or a different implant plan may be options. A 3D scan helps the dentist see how much bone is available.",
      },
    ],
    ctaTitle: CTA,
  },
];
