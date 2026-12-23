/* Implant Services pages, rewritten on 2026-12-21. Section order and topics follow the client's
   reference site (mathesondentistry.com, per Dr. Lala's request); every sentence is original,
   and nothing specific to that practice (branded systems, prices, offers, success-rate figures,
   same-day guarantees, sedation or material promises) is carried over. General patient education
   only: all clinical copy needs dentist review before launch. These entries replace the
   prototype copy for the same slugs (see pages.ts). */
import type { PageContent } from "./types";

const CTA = "Let's Talk About Your Smile";

export const implantPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "all-on-4-dental-implants",
    metaTitle: "All-on-4 Dental Implants in Feasterville, PA",
    metaDescription:
      "All-on-4 dental implants in Feasterville, PA: how a full arch of teeth is supported on four implants, who it suits, the treatment steps and aftercare.",
    crumb: "All-on-4",
    h1: "All-on-4 in Feasterville, PA",
    lead: "A full arch of fixed teeth supported by four dental implants.",
    intro: {
      eyebrow: "Full-arch tooth replacement",
      title: "When Most or All of Your Teeth Need Replacing",
      text: "Missing or failing teeth can make eating, speaking and smiling harder every day. All-on-4 is one way to replace a whole upper or lower arch with teeth that stay in place. Here is how it works and what to ask at your consultation.",
    },
    topics: [
      {
        title: "What Are Dental Implants?",
        body: [
          "A dental implant is a small post, usually titanium, that is placed in the jawbone and acts as an artificial tooth root. Once it has bonded with the bone, it can hold a crown, a bridge or a full set of teeth.",
        ],
      },
      {
        title: "What Is All-on-4?",
        body: [
          "All-on-4 uses four implants in one jaw to support a full-arch bridge of replacement teeth. The back implants are often angled so they can make the most of the available bone, which can reduce the need for bone grafting in some patients.",
          "The teeth are fixed: they are not taken out at night like a denture. Only your dental team removes them, for maintenance.",
        ],
      },
      {
        title: "How Treatment Usually Works",
        body: [
          "Treatment starts with an examination, X-rays and a 3D scan so the dentist can check your bone and plan the implant positions. Any teeth that cannot be saved are removed, and the implants are placed under local anesthesia.",
          "In many cases a provisional (temporary) set of teeth is attached soon after surgery, but whether that is possible depends on your bone and how stable the implants are. After a healing period of several months, the final teeth are made and fitted.",
        ],
      },
      {
        title: "Why Patients Consider All-on-4",
        body: [
          "Compared with a removable denture, a fixed arch does not slip, needs no adhesive and leaves the roof of the mouth uncovered. Implants also put chewing forces into the jawbone, which can help slow the bone loss that follows tooth loss and support the shape of the face.",
          "Using four implants per arch can mean fewer surgical sites than plans that use more implants. Your dentist will explain whether four or more implants suit your bone and bite.",
        ],
      },
      {
        title: "Am I a Good Candidate?",
        body: [
          "Good candidates are generally in good health, are missing most or all of the teeth in an arch (or have teeth that are failing) and have enough bone to hold the implants. Gum disease, uncontrolled diabetes, smoking and some medications can affect healing and are reviewed before treatment.",
        ],
      },
      {
        title: "Risks and Aftercare",
        body: [
          "As with any surgery, there can be swelling, discomfort, infection, or an implant that does not bond with the bone. Brushing, cleaning under the bridge, and regular professional visits help the implants and gums stay healthy for the long term.",
        ],
      },
    ],
    related: [
      { href: "/all-on-x-dental-implants", label: "All-on-X" },
      { href: "/full-mouth-dental-implants", label: "Full Arch Dental Implants" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
    ],
    faqEyebrow: "All-on-4 questions",
    faqs: [
      {
        q: "How many implants does All-on-4 use?",
        a: "Four implants per arch. Some patients need five or six, which is sometimes called All-on-X.",
      },
      {
        q: "Can I take All-on-4 teeth out?",
        a: "No. The bridge is fixed to the implants and is removed only by your dental team for maintenance.",
      },
      {
        q: "Will I have teeth on the day of surgery?",
        a: "Often a temporary set can be attached soon after surgery, but it depends on implant stability. Your dentist will tell you what to expect for your case.",
      },
      {
        q: "How long does treatment take?",
        a: "From surgery to final teeth usually takes several months, allowing the implants to heal into the bone.",
      },
      {
        q: "What if I have bone loss?",
        a: "Angled implants can sometimes avoid grafting, but every case is different. A 3D scan shows how much bone is available.",
      },
      {
        q: "How do I clean All-on-4 teeth?",
        a: "Brush twice a day and clean under the bridge with floss threaders or a water flosser, and keep regular hygiene visits.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "all-on-x-dental-implants",
    metaTitle: "All-on-X Dental Implants in Feasterville, PA",
    metaDescription:
      "All-on-X dental implants in Feasterville, PA: how it compares with All-on-4 and dentures, the process, recovery, care and what affects cost.",
    crumb: "All-on-X",
    h1: "All-on-X in Feasterville, PA",
    lead: "Fixed full-arch teeth on four, five or six implants, planned around your bone.",
    intro: {
      eyebrow: "Your questions answered",
      title: "All-on-X, All-on-4 and Full Arch: What Is the Difference?",
      text: "These names describe the same idea: a full arch of teeth held on a small number of implants. The X simply means the number of implants is chosen for you, usually four to six per jaw.",
    },
    topics: [
      {
        title: "How All-on-X Differs From Traditional Dentures",
        body: [
          "A traditional denture rests on the gums and is held by suction or adhesive. An All-on-X bridge is screwed to implants in the jawbone, so it stays in place when you eat and speak, and you do not take it out at night.",
        ],
      },
      {
        title: "Is All-on-X a Good Option for Older Adults or People With Bone Loss?",
        body: [
          "Age alone is not a barrier; overall health and healing matter more. All-on-X is often considered by people who have worn dentures for years and lost bone, because the implants can be positioned where bone remains. A 3D scan and consultation show whether it suits you or whether grafting is needed.",
        ],
      },
      {
        title: "What the Process Involves",
        body: [
          "A typical plan includes a consultation with imaging, a surgery visit to remove failing teeth and place the implants, follow-up checks during healing, and appointments to design and fit the final teeth. A temporary bridge is often worn while the implants heal over several months.",
          "Overall, treatment commonly takes around four to six months from surgery to the final teeth, though every case is different.",
        ],
      },
      {
        title: "Benefits for Daily Life",
        body: [
          "Fixed teeth can make chewing and speaking more comfortable than a loose denture, and they help support the lips and cheeks. Many patients also find it easier to eat a wider range of foods.",
        ],
      },
      {
        title: "Possible Complications",
        body: [
          "Risks include an implant that does not bond with the bone, infection, temporary numbness, and wear or breakage of the bridge over time. Following home-care and follow-up instructions lowers these risks.",
        ],
      },
      {
        title: "Recovery, Lifespan and Care",
        body: [
          "Swelling and soreness are common for the first few days and usually settle within one to two weeks. How long the teeth last depends on your health, your bite and how well the implants are cleaned: brush daily, clean under the bridge with a water flosser or threaders, and keep regular hygiene visits.",
        ],
      },
      {
        title: "What Affects the Cost?",
        body: [
          "Cost depends on the number of implants, any extractions or grafting, imaging, the temporary and final teeth, and whether one or both arches are treated. An exam and scan are needed for an accurate estimate, and our team can explain insurance and financing options.",
        ],
      },
    ],
    related: [
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
      { href: "/full-mouth-dental-implants", label: "Full Arch Dental Implants" },
      { href: "/implant-supported-dentures", label: "Implant-Supported Dentures" },
    ],
    faqEyebrow: "All-on-X questions",
    faqs: [
      {
        q: "Is All-on-X permanent?",
        a: "The teeth are fixed in place rather than removable, but like natural teeth they need daily care and regular maintenance.",
      },
      {
        q: "How many visits will I need?",
        a: "Usually a consultation, the surgery visit, several short follow-ups while you heal, and appointments to fit the final teeth.",
      },
      {
        q: "Does it hurt?",
        a: "Surgery is done with anesthesia. Afterward, soreness and swelling are common for a few days and are managed with your dentist's instructions.",
      },
      {
        q: "What is the difference between All-on-4 and full arch implants?",
        a: "They overlap. All-on-4 always uses four implants; full arch is the general term for replacing a whole arch on implants.",
      },
      {
        q: "How long do All-on-X teeth last?",
        a: "With good home care and regular visits they can last many years, though the bridge may eventually need repair or replacement.",
      },
      {
        q: "Will insurance cover All-on-X?",
        a: "Some plans cover part of the treatment up to an annual maximum. We can help you check your benefits.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-implants",
    metaTitle: "Dental Implants in Feasterville, PA",
    metaDescription:
      "Dental implants in Feasterville, PA: why patients choose them, single-tooth to full-arch options, bone grafting, placement, recovery and aftercare.",
    crumb: "Dental Implants",
    h1: "Dental Implants in Feasterville, PA",
    lead: "Replace one tooth, several teeth or a full arch with teeth that look and work like your own.",
    intro: {
      eyebrow: "Personalized care, clear answers",
      title: "Why Choose a Dental Implant?",
      text: "An implant replaces the root of a missing tooth, so the new tooth is supported by your jawbone rather than by neighboring teeth or your gums. Here is how implants compare with other options and what treatment involves.",
    },
    topics: [
      {
        title: "How Implants Compare With Bridges and Dentures",
        body: [
          "A traditional bridge is anchored to the teeth on each side of the gap, which usually means reshaping those healthy teeth. A removable denture rests on the gums and can slip or rub. An implant stands on its own, so neighboring teeth are left untouched and the replacement tooth feels stable.",
        ],
      },
      {
        title: "Types of Implant Treatment",
        body: [
          "A single implant with a crown replaces one tooth. Two or more implants can support a bridge to replace several teeth in a row. For a whole arch, implants can hold a snap-in overdenture or a fixed full-arch bridge.",
        ],
      },
      {
        title: "When Bone Grafting Is Needed",
        body: [
          "Implants need enough healthy bone. After a tooth is lost the bone can shrink, and in the upper back jaw the sinus can sit close to the roots. A bone graft, sinus lift or ridge augmentation can rebuild the area so an implant can be placed.",
        ],
      },
      {
        title: "Implant Placement and Healing",
        body: [
          "The implant is placed in the jawbone under local anesthesia. Over the next few months it bonds with the bone (osseointegration). An abutment is then attached, and a custom crown, bridge or denture is fitted on top.",
        ],
      },
      {
        title: "Caring for Your Implants",
        body: [
          "Brush twice a day with a soft brush and fluoride toothpaste, clean between teeth and around the implant every day, and avoid very hard or sticky food while it heals. Regular checkups and cleanings help keep the gum and bone around the implant healthy.",
        ],
      },
      {
        title: "Recovery, Lifespan and Cost",
        body: [
          "Most people return to normal activities within a few days, while bone healing takes months. With good care an implant can last many years. Cost depends on imaging, the number of implants, any grafting and the final restoration; our team can explain insurance and financing.",
        ],
      },
    ],
    related: [
      { href: "/single-tooth-dental-implants", label: "Single Tooth Implants" },
      { href: "/full-mouth-dental-implants", label: "Full Arch Dental Implants" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
    ],
    faqEyebrow: "Dental implant questions",
    faqs: [
      {
        q: "What is a dental implant?",
        a: "A small post placed in the jawbone that replaces a tooth root and supports a crown, bridge or denture.",
      },
      {
        q: "Why might a dentist recommend an implant?",
        a: "For a missing tooth, a tooth that cannot be saved, or loose dentures that need more support.",
      },
      {
        q: "Does getting an implant hurt?",
        a: "Placement is done with local anesthesia. Mild soreness for a few days afterward is common.",
      },
      {
        q: "How long does the whole process take?",
        a: "Usually several months, mostly to let the implant bond with the bone before the final tooth is fitted.",
      },
      {
        q: "Do I need a bone graft?",
        a: "Only if there is not enough bone to hold the implant. A 3D scan shows this before treatment.",
      },
      {
        q: "How long do implants last?",
        a: "With daily care and regular checkups, implants can last many years; the crown on top may need replacing eventually.",
      },
      {
        q: "Does insurance cover implants?",
        a: "Coverage varies by plan. We can help you check your benefits and discuss financing options.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dentures",
    metaTitle: "Dentures in Feasterville, PA",
    metaDescription:
      "Dentures in Feasterville, PA: why multiple teeth are lost, complete and partial dentures, and implant-supported dentures for a more secure fit.",
    crumb: "Dentures",
    h1: "Dentures in Feasterville, PA",
    lead: "Custom replacement teeth to restore your smile, your bite and your confidence.",
    intro: {
      eyebrow: "Replacing several teeth",
      title: "Getting Back to Eating and Smiling Comfortably",
      text: "Losing several teeth affects how you chew, how you speak and how you feel about your smile. Dentures are a proven way to replace them, and there are more options than many people expect.",
    },
    topics: [
      {
        title: "Why Do People Lose Multiple Teeth?",
        body: [
          "The most common causes are untreated tooth decay, advanced gum disease and injury. Over time, bone loss around the teeth can also loosen them until they need to be removed.",
        ],
      },
      {
        title: "Dentures to Replace Missing Teeth",
        body: [
          "A denture is a set of custom-made replacement teeth on a gum-colored base. It is shaped to fit your mouth, and the shade and shape of the teeth are chosen to suit your face.",
        ],
      },
      {
        title: "Complete Dentures",
        body: [
          "A complete denture replaces all of the teeth in the upper or lower jaw. It rests on the gums and is held by suction and, if needed, adhesive.",
        ],
      },
      {
        title: "Partial Dentures",
        body: [
          "A partial denture replaces a few missing teeth when some natural teeth remain. It usually has a metal or flexible framework that clips to the remaining teeth and can be taken out for cleaning.",
        ],
      },
      {
        title: "Implant-Supported Dentures",
        body: [
          "A denture can also be anchored to dental implants. It clicks or screws into place, so it does not slip, and the implants help preserve the jawbone. Many patients choose this when a regular denture feels loose.",
        ],
      },
      {
        title: "Living With Dentures",
        body: [
          "New dentures take a little getting used to. Clean them every day, take removable dentures out at night unless told otherwise, and come in for regular checks; the gums and bone change over time, so dentures may need relining or remaking.",
        ],
      },
    ],
    related: [
      { href: "/implant-supported-dentures", label: "Implant-Supported Dentures" },
      { href: "/reasons-to-ditch-dentures", label: "3 Reasons to Ditch Dentures" },
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
    ],
    faqEyebrow: "Denture questions",
    faqs: [
      {
        q: "How long does it take to get dentures?",
        a: "Usually several appointments over a few weeks for impressions, a try-in and the final fitting. Timing depends on whether teeth need removing first.",
      },
      {
        q: "Will dentures look natural?",
        a: "Modern dentures are customized in tooth shade, size and shape to suit your face.",
      },
      {
        q: "Can I eat normally with dentures?",
        a: "Most people adapt over a few weeks, starting with soft foods. Implant-supported dentures usually give a firmer bite.",
      },
      {
        q: "How long do dentures last?",
        a: "Dentures often need relining or replacing after several years as the gums and bone change.",
      },
      {
        q: "Should I sleep in my dentures?",
        a: "Removable dentures are usually taken out at night so the gums can rest. Follow your dentist's advice.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "reasons-to-ditch-dentures",
    metaTitle: "3 Reasons to Ditch Dentures in Feasterville, PA",
    metaDescription:
      "Three reasons denture wearers in Feasterville, PA consider implants: chewing and nutrition, speech and comfort, and the jawbone loss that dentures cannot stop.",
    crumb: "3 Reasons to Ditch Dentures",
    h1: "3 Reasons to Ditch Dentures in Feasterville, PA",
    lead: "Dentures replace teeth, but not tooth roots. Here is why that matters.",
    intro: {
      eyebrow: "Thinking beyond dentures",
      title: "A Short-Term Fix With Long-Term Trade-Offs",
      text: "Dentures help millions of people, and they may be the right choice for you. But many denture wearers are not told about the drawbacks that build up over time. These are the three we hear about most.",
    },
    topics: [
      {
        title: "Reason 1: Dentures Limit What You Can Eat",
        body: [
          "A denture sits on the gums rather than on roots in the bone, so it delivers only a fraction of the biting force of natural teeth. Crunchy, chewy and fibrous foods become difficult, and many people end up avoiding fresh fruit, vegetables and meat, which can affect nutrition.",
        ],
      },
      {
        title: "Reason 2: Speech, Taste and Comfort",
        body: [
          "A loose or bulky denture can change how you pronounce words, click when you talk, and cover the roof of the mouth, which can dull the taste of food. Sore spots, adhesive and worry about slipping can make social situations stressful.",
        ],
      },
      {
        title: "Reason 3: Bone Loss Continues Under a Denture",
        body: [
          "Tooth roots stimulate the jawbone. Without them the bone gradually shrinks, and a denture pressing on the gums does not stop this. Over time the denture loosens, needs relining or remaking, and the lower face can start to look sunken.",
          "Dental implants replace the roots, putting chewing forces back into the bone, which helps slow this bone loss.",
        ],
      },
      {
        title: "What Are the Alternatives?",
        body: [
          "Implant-supported dentures click onto two or more implants for a much firmer fit. Fixed full-arch options such as All-on-4 or All-on-X replace a whole arch with teeth that stay in place. Your dentist will talk through which suits your health, bone and budget.",
        ],
      },
    ],
    related: [
      { href: "/implant-supported-dentures", label: "Implant-Supported Dentures" },
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
      { href: "/dentures", label: "Dentures" },
    ],
    faqEyebrow: "Common questions",
    faqs: [
      {
        q: "Can I switch from dentures to implants?",
        a: "Many long-time denture wearers can. A 3D scan shows how much bone remains and whether grafting is needed.",
      },
      {
        q: "Can my current denture be used with implants?",
        a: "Sometimes an existing denture can be adapted to clip onto implants. Your dentist will check its fit and condition.",
      },
      {
        q: "Are implants right for everyone?",
        a: "No. Health, bone, smoking and budget all matter, and dentures remain a good choice for some people.",
      },
      {
        q: "Will implants stop bone loss completely?",
        a: "Implants help preserve bone where they are placed, but they cannot reverse bone that has already been lost.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "full-mouth-dental-implants",
    metaTitle: "Full Arch Dental Implants in Feasterville, PA",
    metaDescription:
      "Full arch dental implants in Feasterville, PA: who is a candidate, the treatment process, recovery, cleaning, tooth shade, cost and insurance.",
    crumb: "Full Arch Dental Implants",
    h1: "Full Arch Dental Implants in Feasterville, PA",
    lead: "Replace a whole upper or lower arch with teeth that are fixed in place.",
    intro: {
      eyebrow: "Full-arch replacement",
      title: "What Is a Full Arch Dental Implant?",
      text: "A full arch restoration replaces all of the teeth in one jaw with a bridge held on several dental implants. It is an option when teeth are missing or failing, or when a denture no longer fits well.",
    },
    topics: [
      {
        title: "Who Is a Good Candidate?",
        body: [
          "Most adults in good general health with enough jawbone can be considered. X-rays and a 3D scan at your consultation show the bone available and whether grafting is needed first.",
        ],
      },
      {
        title: "Advantages Over Traditional Dentures",
        body: [
          "The teeth stay in place without adhesive, the palate is left uncovered, and chewing feels much closer to chewing with natural teeth. Because implants load the jawbone, they also help slow the bone loss that loosens dentures over time.",
        ],
      },
      {
        title: "The Treatment Process",
        body: [
          "After the consultation and digital impressions, failing teeth are removed and typically four to six implants are placed in the arch. A temporary bridge is often attached soon after surgery while the implants heal over several months, and then the final bridge is made and fitted.",
        ],
      },
      {
        title: "What to Expect After Surgery",
        body: [
          "Swelling and soreness are normal and tend to peak in the first few days before easing over one to two weeks. You will follow a soft diet at first. Your dentist will discuss anesthesia and comfort options before the procedure.",
        ],
      },
      {
        title: "Cleaning and Long-Term Care",
        body: [
          "Implant teeth cannot get cavities, but the gums around them can become inflamed. Brush twice a day, clean under the bridge with a water flosser or floss threaders, and keep regular hygiene visits so the implants and bridge can be checked.",
        ],
      },
      {
        title: "Tooth Shade and Appearance",
        body: [
          "The color, shape and size of the new teeth are planned with you. If only one arch is being treated, the shade can be matched to your other teeth, or you can whiten those first so the new teeth are made to match.",
        ],
      },
      {
        title: "Cost and Insurance",
        body: [
          "The cost depends on the number of implants, extractions, grafting and the materials used for the bridge. Dental insurance may cover part of the treatment up to your plan's annual maximum. You will receive an individual estimate after your exam.",
        ],
      },
    ],
    related: [
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
      { href: "/all-on-x-dental-implants", label: "All-on-X" },
      { href: "/implant-supported-dentures", label: "Implant-Supported Dentures" },
    ],
    faqEyebrow: "Full arch questions",
    faqs: [
      {
        q: "Will I be asleep for the procedure?",
        a: "Local anesthesia is always used, and other comfort options may be available. Your dentist will explain them at your consultation.",
      },
      {
        q: "How long do full arch implants last?",
        a: "With good care they can last many years. The bridge may need repair or replacement over time.",
      },
      {
        q: "Can full arch teeth get cavities?",
        a: "No, but the gums and bone around the implants can develop disease without good cleaning.",
      },
      {
        q: "Can I choose the color of my new teeth?",
        a: "Yes. The shade is chosen with you, and it can be matched to your other teeth.",
      },
      {
        q: "Will insurance pay for full arch implants?",
        a: "Some plans contribute up to their annual maximum. Out-of-pocket costs usually remain; we can help you check.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "implant-restoration",
    metaTitle: "Implant Restoration in Feasterville, PA",
    metaDescription:
      "Implant restoration in Feasterville, PA: the crown, bridge or denture on top of an implant, timing, screw-retained vs. cemented, care and preventing failure.",
    crumb: "Implant Restoration",
    h1: "Implant Restoration in Feasterville, PA",
    lead: "The final teeth that attach to your dental implants.",
    intro: {
      eyebrow: "Completing your implant",
      title: "What Is an Implant Restoration?",
      text: "An implant sits below the gum. The restoration is the part you see and chew with: a crown, a bridge or a denture attached to the implant. Here is what to expect once your implant has healed.",
    },
    topics: [
      {
        title: "When Is an Implant Ready to Restore?",
        body: [
          "The implant first needs to bond with the jawbone. This commonly takes around three to four months, sometimes longer if bone grafting was done. Your dentist checks that it is stable before the final tooth is made.",
        ],
      },
      {
        title: "What Restoration Involves",
        body: [
          "A digital scan or impression records the implant position and your bite. A dental lab then makes the crown, bridge or denture to match your teeth. Fitting usually takes a short appointment, and the whole restoration stage can take from a couple of weeks to a couple of months.",
        ],
      },
      {
        title: "Screw-Retained or Cemented Crowns",
        body: [
          "A screw-retained crown is fastened to the implant with a small screw, so it can be removed later for cleaning or repair. A cemented crown is bonded onto an abutment, which can look seamless in some positions. Your dentist will recommend the best option for each tooth.",
        ],
      },
      {
        title: "Matching the Shade of Your Teeth",
        body: [
          "Restorations are made in a shade that matches your neighboring teeth. Crowns and bridges do not whiten, so if you want whiter teeth, it is best to whiten your natural teeth before the restoration is made.",
        ],
      },
      {
        title: "How Long Do Restorations Last?",
        body: [
          "This depends on the material, your bite, grinding habits and home care. A restoration can be replaced if it wears or breaks, which is one reason screw-retained designs are popular.",
        ],
      },
      {
        title: "Preventing Implant Problems",
        body: [
          "Most implants are successful, but problems can happen. The most common causes are movement of the implant while it is healing and infection of the gums and bone around it. Daily brushing, cleaning between teeth with interdental brushes or a water flosser, and regular checkups help prevent this. A failing implant can sometimes be saved if the problem is caught early.",
        ],
      },
    ],
    related: [
      { href: "/single-tooth-dental-implants", label: "Single Tooth Implants" },
      { href: "/dental-crowns", label: "Dental Crowns" },
      { href: "/dental-implants", label: "Dental Implants" },
    ],
    faqEyebrow: "Implant restoration questions",
    faqs: [
      {
        q: "How long after the implant is the crown placed?",
        a: "Usually after the implant has healed into the bone, commonly around three to four months.",
      },
      {
        q: "Can I whiten my implant crown?",
        a: "No. Whitening does not change the color of crowns, so whiten natural teeth before the crown is made.",
      },
      {
        q: "Can an implant crown be replaced?",
        a: "Yes. If it wears or breaks, a new crown can be made, especially with a screw-retained design.",
      },
      {
        q: "What causes an implant to fail?",
        a: "Most often movement during healing or infection around the implant. Good hygiene and regular visits lower the risk.",
      },
      {
        q: "Can a failing implant be saved?",
        a: "Sometimes, with cleaning and treatment of the infection, if it is caught early.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "implant-supported-dentures",
    metaTitle: "Implant-Supported Dentures in Feasterville, PA",
    metaDescription:
      "Implant-supported dentures in Feasterville, PA: how they work, the benefits over regular dentures, who they suit and the treatment process.",
    crumb: "Implant-Supported Dentures",
    h1: "Implant-Supported Dentures in Feasterville, PA",
    lead: "A denture that clicks onto implants for a secure, comfortable fit.",
    intro: {
      eyebrow: "A more secure denture",
      title: "What Are Implant-Supported Dentures?",
      text: "Instead of resting only on the gums, an implant-supported denture is anchored to dental implants in the jawbone. It is a popular choice for people missing several or all teeth who want a denture that stays put.",
    },
    topics: [
      {
        title: "How They Work",
        body: [
          "Two or more implants are placed in the jaw. Special attachments on the underside of the denture snap onto the implants or onto a small bar joining them. Some designs can be removed at home for cleaning; others are fixed and removed only by your dentist.",
        ],
      },
      {
        title: "Benefits Over Regular Dentures",
        body: [
          "The denture does not slide or lift when you eat or talk, so there is no need for adhesive. Chewing is stronger and more comfortable, upper dentures can often be made without covering the palate, and the implants help preserve the jawbone.",
        ],
      },
      {
        title: "Who They Suit",
        body: [
          "They suit people who are missing many or all teeth, or who struggle with a loose denture, and who have enough bone for implants (or can have it rebuilt). Good general health and a commitment to cleaning matter too.",
        ],
      },
      {
        title: "The Treatment Process",
        body: [
          "After a consultation and 3D imaging, a treatment plan is made. The implants are placed and allowed to heal for a few months, during which you can usually wear a temporary or adjusted denture. The final denture is then fitted to the implants and adjusted for comfort.",
        ],
      },
      {
        title: "Aftercare",
        body: [
          "Clean the denture every day and brush around the implants and attachments. The clips inside the denture wear with use and are replaced at maintenance visits to keep the fit snug.",
        ],
      },
    ],
    related: [
      { href: "/dentures", label: "Dentures" },
      { href: "/all-on-4-dental-implants", label: "All-on-4" },
      { href: "/reasons-to-ditch-dentures", label: "3 Reasons to Ditch Dentures" },
    ],
    faqEyebrow: "Common questions",
    faqs: [
      {
        q: "How many implants are needed?",
        a: "Often two to four per arch for a snap-in denture, depending on the jaw and the design.",
      },
      {
        q: "Can I remove an implant-supported denture?",
        a: "Snap-in designs can be removed at home for cleaning. Fixed designs are removed only by your dentist.",
      },
      {
        q: "Can my existing denture be used?",
        a: "Sometimes it can be adapted to fit onto implants. Your dentist will check whether it is suitable.",
      },
      {
        q: "How long does treatment take?",
        a: "Usually a few months, mainly to let the implants heal before the final denture is attached.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "single-tooth-dental-implants",
    metaTitle: "Single Tooth Implants in Feasterville, PA",
    metaDescription:
      "Single tooth implants in Feasterville, PA: what they are, the treatment steps, bone grafting, recovery and how they compare with bridges and partials.",
    crumb: "Single Tooth Implants",
    h1: "Single Tooth Implants in Feasterville, PA",
    lead: "Replace one missing tooth without touching the teeth beside it.",
    intro: {
      eyebrow: "One tooth, done properly",
      title: "What Is a Single Tooth Implant?",
      text: "A single tooth implant replaces both the root and the crown of one missing tooth. A small titanium post is placed in the jawbone and, once it has healed, a custom crown is attached on top.",
    },
    topics: [
      {
        title: "The Treatment Process",
        body: [
          "Treatment begins with an exam, X-rays and a 3D scan to plan the implant. The implant is placed under local anesthesia, and your dentist will discuss other comfort options if you are anxious. After a healing period of around three to four months, a scan is taken and the final crown is usually fitted a few weeks later.",
        ],
      },
      {
        title: "Is a Bone Graft Necessary?",
        body: [
          "Only if there is not enough bone to hold the implant securely, for example when a tooth has been missing for a long time. The graft may be placed before or at the same time as the implant.",
        ],
      },
      {
        title: "What to Expect Afterward",
        body: [
          "Mild soreness and swelling are common for a few days and are usually managed with over-the-counter or prescribed pain relief. Most people return to work the next day or soon after. Stick to soft foods on that side until your dentist says otherwise.",
        ],
      },
      {
        title: "Implants Compared With Bridges and Partial Dentures",
        body: [
          "A bridge needs the teeth on each side of the gap to be filed down for crowns, and a problem with one of those teeth can affect the whole bridge. A partial denture is removable and can feel bulky. An implant leaves neighboring teeth untouched, is cleaned like a natural tooth, and helps keep the bone in that area.",
        ],
      },
      {
        title: "Other Options for More Missing Teeth",
        body: [
          "If several teeth in a row are missing, two implants can support a bridge. If most teeth in an arch are missing, a full-arch option or an implant-supported denture may be more suitable.",
        ],
      },
      {
        title: "Choosing an Implant Dentist",
        body: [
          "Ask how the implant will be planned, what imaging is used, who places and restores it, and what follow-up care is included. A clear plan and honest discussion of alternatives matter more than anything else.",
        ],
      },
    ],
    related: [
      { href: "/implant-restoration", label: "Implant Restoration" },
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
    ],
    faqEyebrow: "Single tooth implant questions",
    faqs: [
      {
        q: "How long does a single tooth implant take?",
        a: "Usually three to four months of healing, then a few weeks to make and fit the crown.",
      },
      {
        q: "Will I have a gap while it heals?",
        a: "For a front tooth, a temporary tooth is usually provided so you are not left with a visible gap.",
      },
      {
        q: "Is an implant better than a bridge?",
        a: "Often, because it does not involve the neighboring teeth, but the right choice depends on your teeth and gums.",
      },
      {
        q: "Does it hurt?",
        a: "The procedure is done with anesthesia; afterward, most people describe mild soreness for a few days.",
      },
    ],
    ctaTitle: CTA,
  },
];
