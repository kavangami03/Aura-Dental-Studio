/* Cosmetic and Dental Conditions menu pages, written on 2026-12-21. Section order and topics follow
   the client's reference site (mathesondentistry.com, per Dr. Lala's request); every sentence is
   original, and nothing specific to that practice (branded systems, prices, offers, results, team
   or technology claims) is carried over. General patient education only: all clinical copy needs
   dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const cosmeticConditionPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "take-home-teeth-whitening",
    metaTitle: "Take-Home Whitening in Feasterville, PA",
    metaDescription:
      "Take-home teeth whitening in Feasterville, PA: how custom trays and gel work, how they compare with store kits, managing sensitivity and keeping results.",
    crumb: "Take-Home Whitening",
    h1: "Take-Home Whitening in Feasterville, PA",
    lead: "Brighten your smile on your own schedule, with your dentist guiding the plan.",
    intro: {
      eyebrow: "Whitening at home",
      title: "A Brighter Smile Without Guesswork",
      text: "Coffee, tea, red wine and time can all dull the color of your teeth. Take-home whitening lets you lighten those stains gradually at home, using trays and gel prescribed after a dental exam. Here is how it works and what to keep in mind.",
    },
    topics: [
      {
        title: "How Does Teeth Whitening Work?",
        body: [
          "Most whitening gels use a peroxide-based ingredient that moves into the outer layers of the tooth and breaks apart the molecules that cause discoloration. Over repeated sessions, the overall shade of the teeth becomes lighter.",
          "Stains from food, drinks and tobacco usually respond well. Discoloration that comes from inside the tooth, such as from certain medications or an old injury, may not lighten as much, and your dentist can talk with you about other options.",
        ],
      },
      {
        title: "How Do Dentist-Guided Trays Compare With Store Kits?",
        body: [
          "Trays made from impressions or scans of your own teeth fit closely, which helps keep the gel on your teeth and away from your gums. One-size strips and trays can leave gaps, so some areas may whiten more than others and gums may get irritated.",
          "In-office whitening usually works faster because it is done in a single visit under close supervision. Take-home whitening works more gradually over days or weeks, which many people find convenient. Ask our team which approach suits your teeth and goals.",
        ],
      },
      {
        title: "How Do You Use Take-Home Whitening Trays?",
        body: [
          "Brush and floss first, place a small amount of gel in each tooth space of the tray, then seat the tray over your teeth. Wipe away any gel that spreads onto your gums and wear the trays for the time your dentist recommends.",
          "More gel does not mean faster results. Overfilling the trays mostly increases the chance of gum irritation. When you finish, rinse your teeth and the trays and store the trays in their case.",
        ],
      },
      {
        title: "What About Home Remedies and Quick Fixes?",
        body: [
          "Baking soda and homemade peroxide mixtures are popular online, but they can be abrasive or irritating and tend to lift only surface stains. Products that promise dramatic whitening in a few minutes rarely deliver lasting change.",
          "Retainers and sports guards are not designed to hold whitening gel, so they may not fit closely enough to whiten evenly. A tray made for whitening is the safer choice.",
        ],
      },
      {
        title: "Will Whitening Change My Crowns, Veneers or Fillings?",
        body: [
          "No. Whitening gel lightens natural tooth structure but does not change the color of crowns, veneers, bonding or tooth-colored fillings. If you plan to have new restorations, it often makes sense to whiten first so the new work can be matched to your brighter shade.",
        ],
      },
      {
        title: "Sensitivity, Safety and Keeping Your Results",
        body: [
          "Some people notice temporary tooth sensitivity or mild gum irritation while whitening. Shorter wear times, breaks between sessions or a toothpaste for sensitive teeth can help. Let your dentist know if discomfort does not settle.",
          "To help your results last, brush twice a day, rinse with water after dark drinks, avoid tobacco and keep up with regular cleanings. Occasional touch-ups with your trays can refresh your shade when your dentist feels it is appropriate.",
        ],
      },
    ],
    related: [
      { href: "/teeth-whitening", label: "Teeth Whitening" },
      { href: "/porcelain-veneers", label: "Porcelain Veneers" },
      { href: "/cosmetic-dentistry", label: "Cosmetic Dentistry" },
    ],
    faqEyebrow: "Take-home whitening questions",
    faqs: [
      {
        q: "How soon will I see results?",
        a: "Many people notice a change within the first week or two, and the effect builds over the full course your dentist recommends.",
      },
      {
        q: "Is take-home whitening safe for enamel?",
        a: "When used as directed under a dentist's guidance, whitening gel is generally considered safe for enamel. Overuse can increase sensitivity and gum irritation.",
      },
      {
        q: "Can I whiten if my teeth are sensitive?",
        a: "Often yes, with adjustments such as shorter or fewer sessions. Tell your dentist about any sensitivity before you start.",
      },
      {
        q: "How long do whitening results last?",
        a: "It depends on your diet and habits. Occasional touch-ups can help you keep your shade.",
      },
      {
        q: "Is whitening right for everyone?",
        a: "Not always. Cavities and gum problems should be treated first, and whitening is usually postponed during pregnancy or while nursing.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "gum-recontouring",
    metaTitle: "Gum Recontouring in Feasterville, PA",
    metaDescription:
      "Gum recontouring in Feasterville, PA: how reshaping an uneven or high gum line works, who may be a candidate, what the procedure involves and recovery tips.",
    crumb: "Gum Recontouring",
    h1: "Gum Recontouring in Feasterville, PA",
    lead: "Reshaping the gum line to bring balance to the look of your smile.",
    intro: {
      eyebrow: "Cosmetic gum reshaping",
      title: "When Your Gums Change How Your Smile Looks",
      text: "Sometimes teeth look short or uneven not because of the teeth themselves, but because of how much gum covers them. Gum recontouring reshapes the gum line so your teeth and gums look more in proportion.",
    },
    topics: [
      {
        title: "What Is Gum Recontouring?",
        body: [
          "Gum recontouring, also called gum contouring or gum reshaping, is a procedure that trims and sculpts the gum tissue around the teeth. In most cases a small amount of extra tissue is removed so more of each tooth shows.",
          "When the underlying bone also needs reshaping, a related procedure called crown lengthening may be recommended. Your dentist will explain which one fits your situation.",
        ],
      },
      {
        title: "Why Consider Reshaping Your Gum Line?",
        body: [
          "People often ask about gum recontouring when they show a lot of gum when they smile, when their teeth look short or square, or when the gum line sits higher on some teeth than others.",
          "It is also sometimes done before crowns or veneers, so the new restorations sit against an even, healthy gum line. In some cases, exposing more tooth makes a restoration possible where it otherwise would not be.",
        ],
      },
      {
        title: "What Happens During the Procedure?",
        body: [
          "Planning starts with an exam to check gum health and measure how much tissue covers each tooth. Your dentist will mark the new gum line and talk through how your smile is expected to change.",
          "On the day of treatment, the area is numbed with local anesthetic and the extra tissue is carefully removed and shaped. Depending on the case, this may be done with traditional instruments or a dental laser. Ask our team which approach is right for you.",
        ],
      },
      {
        title: "What Is Recovery Like?",
        body: [
          "Gums are often tender for a few days. Soft, cool foods, gentle brushing near the treated area and following your aftercare instructions help healing. Over the next several weeks, the new gum line settles into its final shape.",
        ],
      },
      {
        title: "Am I a Good Candidate?",
        body: [
          "Gum recontouring works best when the gums are healthy. If there are signs of gum disease, that is treated first. Your dentist will also look at what is causing the gummy look, because a high lip line or jaw structure may call for a different approach.",
        ],
      },
    ],
    related: [
      { href: "/gummy-smile-treatment", label: "Gummy Smile Treatment" },
      { href: "/porcelain-veneers", label: "Porcelain Veneers" },
      { href: "/periodontics", label: "Periodontics" },
    ],
    faqEyebrow: "Gum recontouring questions",
    faqs: [
      {
        q: "Does gum recontouring hurt?",
        a: "The area is numbed during treatment. Some tenderness afterward is common and usually eases within a few days.",
      },
      {
        q: "Will my gums grow back?",
        a: "Results are generally long-lasting when the cause is extra gum tissue. If bone also needs reshaping, your dentist will discuss that before treatment.",
      },
      {
        q: "How long does healing take?",
        a: "Initial tenderness usually settles in a few days, and the gum line continues to mature over several weeks.",
      },
      {
        q: "Is gum recontouring cosmetic or medical?",
        a: "It can be either, depending on why it is done. Coverage depends on the reason and your plan, so check with your insurer.",
      },
      {
        q: "Can it be combined with other treatments?",
        a: "Yes. It is often part of a larger plan that may include whitening, veneers or crowns.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "gummy-smile-treatment",
    metaTitle: "Gummy Smile Treatment in Feasterville, PA",
    metaDescription:
      "Gummy smile treatment in Feasterville, PA: what causes a gummy smile, the options from gum reshaping to lip-relaxing injections, and how to choose a plan.",
    crumb: "Gummy Smile Treatment",
    h1: "Gummy Smile Treatment in Feasterville, PA",
    lead: "Options to show less gum and more of your teeth when you smile.",
    intro: {
      eyebrow: "Smile balance",
      title: "Understanding a Gummy Smile",
      text: "Some people feel their gums take center stage when they smile. A gummy smile is common and usually harmless, but if it bothers you, there are several ways to address it. The right choice depends on what is causing it.",
    },
    topics: [
      {
        title: "What Is a Gummy Smile and What Causes It?",
        body: [
          "A smile is often described as gummy when a band of gum shows above the upper teeth. There is no single cutoff, and whether it is a concern is a personal judgment.",
          "Common causes include extra gum tissue covering part of the teeth, teeth that look short because of wear, an upper lip that lifts higher than average, a shorter upper lip, or the way the upper jaw developed. Many people have more than one of these factors.",
        ],
      },
      {
        title: "Does a Gummy Smile Affect Oral Health?",
        body: [
          "In most cases, a gummy smile is a cosmetic matter rather than a health problem. However, gums that look large because they are swollen or inflamed are a different issue, and your dentist will check for gum disease or other causes before planning cosmetic care.",
        ],
      },
      {
        title: "What Are the Treatment Options?",
        body: [
          "Gum recontouring removes extra gum tissue to show more of each tooth. Crown lengthening goes a step further and reshapes bone when needed. Veneers or crowns can change the length and shape of teeth that look short.",
          "Muscle-relaxing injections can reduce how high the upper lip rises. Orthodontic treatment, and in some cases jaw surgery with a specialist, may be considered when tooth position or jaw growth is the main cause.",
        ],
      },
      {
        title: "How Do Lip-Relaxing Injections Work?",
        body: [
          "A small amount of a muscle-relaxing medication is placed in the muscles that pull the upper lip upward. With less lift, less gum shows when you smile. The effect is temporary, often lasting a few months, so repeat visits are needed to maintain it.",
        ],
      },
      {
        title: "Temporary or Long-Term Correction?",
        body: [
          "Injections offer a temporary, non-surgical option and can be a way to see how a change feels. Gum and bone reshaping, restorations and orthodontics aim for longer-lasting change but involve more planning and healing time. Some smiles benefit from a combination.",
        ],
      },
      {
        title: "How Do You Choose the Right Approach?",
        body: [
          "The exam looks at the length of your teeth, the amount of gum that covers them, how your lip moves and how your jaws meet. Your dentist will then explain which options suit the cause, along with the time, recovery and cost involved, so you can decide what fits your goals.",
        ],
      },
    ],
    related: [
      { href: "/gum-recontouring", label: "Gum Recontouring" },
      { href: "/dental-botox", label: "Dental Botox" },
      { href: "/smile-makeover", label: "Smile Makeover" },
    ],
    faqEyebrow: "Gummy smile questions",
    faqs: [
      {
        q: "Is a gummy smile bad for my teeth?",
        a: "Usually not. It is mostly a cosmetic concern, although your dentist will rule out swollen or unhealthy gums.",
      },
      {
        q: "How long do injection results last?",
        a: "Often a few months, though it varies from person to person. Repeat treatments are needed to keep the effect.",
      },
      {
        q: "Is surgical correction permanent?",
        a: "Gum and bone reshaping are intended to be long-lasting, but gums can change over time. Your dentist will discuss what to expect in your case.",
      },
      {
        q: "Can a gummy smile change with age?",
        a: "The upper lip tends to sit a little lower with age, so some people show slightly less gum over time.",
      },
      {
        q: "Which treatment is best for me?",
        a: "That depends on the cause of your gummy smile. An exam is the first step in choosing an option.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "orthodontics",
    metaTitle: "Orthodontics in Feasterville, PA",
    metaDescription:
      "Orthodontics in Feasterville, PA: common bite and alignment problems, why they are worth treating, and how braces, clear aligners and retainers can help.",
    crumb: "Orthodontics",
    h1: "Orthodontics in Feasterville, PA",
    lead: "Straighter teeth and a healthier bite for children, teens and adults.",
    intro: {
      eyebrow: "Teeth and bite alignment",
      title: "When Teeth and Jaws Do Not Line Up",
      text: "Orthodontics is the part of dentistry that moves teeth and guides jaw growth into better positions. Straighter teeth can be easier to clean, and a balanced bite can be more comfortable. Here is an overview of common problems and the ways they are treated.",
    },
    topics: [
      {
        title: "What Is Malocclusion?",
        body: [
          "Malocclusion is the clinical term for teeth or jaws that do not meet the way they should. It can be mild and mostly cosmetic, or it can affect chewing, speech and the health of the teeth and jaw joints.",
        ],
      },
      {
        title: "Common Types of Bite and Alignment Problems",
        body: [
          "Crowding happens when there is not enough room for the teeth, and spacing leaves gaps between them. In an overbite, the upper front teeth overlap the lower ones too much. In an underbite, the lower front teeth sit in front of the upper ones.",
          "A crossbite means some upper teeth sit inside the lower teeth, and an open bite leaves a gap between the upper and lower teeth when you bite down. Many people have a mix of these.",
        ],
      },
      {
        title: "Why Treat Crooked Teeth or a Misaligned Bite?",
        body: [
          "Overlapping teeth can trap plaque and be harder to brush and floss, which raises the risk of cavities and gum disease. An uneven bite can wear teeth down unevenly, chip front teeth and put extra strain on the jaw muscles and joints.",
          "Alignment can also affect how comfortably you chew and speak, and many people feel more confident once their smile is straighter.",
        ],
      },
      {
        title: "Fixed Orthodontic Appliances",
        body: [
          "Fixed appliances are attached to the teeth and can only be removed by a dental professional. Braces, made of brackets and wires, are the best-known example and can be metal or tooth-colored. They allow steady control over complex tooth movements.",
          "Other fixed appliances include space maintainers that hold room for permanent teeth after a baby tooth is lost early, and devices that help break habits such as thumb sucking.",
        ],
      },
      {
        title: "Removable Appliances and Clear Aligners",
        body: [
          "Clear aligners are a series of custom plastic trays that move teeth in small steps. They are removed for eating and cleaning but need to be worn most of the day to work. They suit many mild to moderate cases.",
          "Other removable appliances include retainers and, for some children, devices that help guide jaw growth or widen the upper jaw. Ask our team whether your treatment can be provided in our office or with an orthodontic specialist.",
        ],
      },
      {
        title: "What Happens After Treatment?",
        body: [
          "Teeth tend to drift back toward their old positions, especially in the first months after treatment. A retainer, fixed or removable, helps hold your results. Wearing it as directed is one of the most important parts of orthodontic care.",
        ],
      },
    ],
    related: [
      { href: "/invisalign", label: "Invisalign" },
      { href: "/overbite", label: "Overbite" },
      { href: "/underbite", label: "Underbite" },
    ],
    faqEyebrow: "Orthodontics questions",
    faqs: [
      {
        q: "Am I too old for orthodontic treatment?",
        a: "There is no upper age limit. Adults with healthy teeth and gums can often straighten their teeth.",
      },
      {
        q: "Should I choose braces or clear aligners?",
        a: "It depends on how complex your case is and what fits your lifestyle. Your dentist will explain which options suit your teeth.",
      },
      {
        q: "How long does orthodontic treatment take?",
        a: "It varies widely, from several months for minor changes to a couple of years for more involved cases.",
      },
      {
        q: "Will I need a retainer?",
        a: "Almost always. A retainer helps keep teeth from shifting back after treatment.",
      },
      {
        q: "When should a child first have an orthodontic check?",
        a: "Many dental organizations suggest an orthodontic check by around age 7, when early problems with jaw growth or bite can be spotted.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "smile-makeover",
    metaTitle: "Smile Makeover in Feasterville, PA",
    metaDescription:
      "Smile makeover in Feasterville, PA: how a personalized plan can combine whitening, veneers, crowns, implants and orthodontics, plus how planning usually works.",
    crumb: "Smile Makeover",
    h1: "Smile Makeover in Feasterville, PA",
    lead: "A personal plan that brings several treatments together for the smile you want.",
    intro: {
      eyebrow: "Personalized smile planning",
      title: "More Than One Change, One Clear Plan",
      text: "If several things about your smile bother you, such as color, shape, gaps or missing teeth, fixing them one at a time can feel scattered. A smile makeover looks at the whole picture and puts the right treatments in the right order.",
    },
    topics: [
      {
        title: "What Is a Smile Makeover?",
        body: [
          "A smile makeover is a treatment plan built around your goals that combines cosmetic and restorative care. There is no fixed package: one person may need whitening and bonding, while another may need crowns, implants and orthodontics.",
        ],
      },
      {
        title: "What Can a Smile Makeover Include?",
        body: [
          "Common parts of a plan include teeth whitening, tooth-colored bonding, porcelain veneers, crowns and replacement of older fillings. Missing teeth may be replaced with dental implants, bridges or dentures.",
          "Gum recontouring can even out the gum line, and orthodontics or clear aligners can straighten teeth before other work begins.",
        ],
      },
      {
        title: "How Is a Smile Makeover Planned?",
        body: [
          "It starts with a conversation about what you like and do not like about your smile. Your dentist then examines your teeth, gums and bite and may take X-rays, photos and impressions or scans.",
          "From there, your dentist can talk through options and may use photos or models to help you picture possible results before treatment begins.",
        ],
      },
      {
        title: "In What Order Is Treatment Done?",
        body: [
          "Health comes first, so cavities, gum disease and infections are treated before cosmetic work. Teeth are often straightened next, then whitened, so that crowns and veneers can be matched to the final position and shade.",
          "Larger plans can be spread out in phases over months, which can make the process easier to manage.",
        ],
      },
      {
        title: "Is a Smile Makeover Right for You?",
        body: [
          "A smile makeover may suit you if you have several concerns about how your teeth look or function and you want them addressed together. Healthy gums and realistic expectations matter. Your dentist will tell you which changes are possible for your teeth.",
        ],
      },
    ],
    related: [
      { href: "/porcelain-veneers", label: "Porcelain Veneers" },
      { href: "/teeth-whitening", label: "Teeth Whitening" },
      { href: "/cosmetic-dentistry", label: "Cosmetic Dentistry" },
    ],
    faqEyebrow: "Smile makeover questions",
    faqs: [
      {
        q: "How long does a smile makeover take?",
        a: "Anywhere from a few weeks to a year or more, depending on how many treatments are involved.",
      },
      {
        q: "Can treatment be done in stages?",
        a: "Yes. Many plans are phased so you can spread out visits and costs.",
      },
      {
        q: "Will my new smile look natural?",
        a: "That is the goal. You and your dentist will discuss shade, shape and proportions so the result suits your face.",
      },
      {
        q: "Is a smile makeover only cosmetic?",
        a: "Not always. Many plans also improve chewing, comfort and long-term oral health.",
      },
      {
        q: "Where do I start?",
        a: "Start with a consultation and exam, where you can share your goals and hear which options fit your teeth.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "sleep-apnea",
    metaTitle: "Sleep Apnea in Feasterville, PA",
    metaDescription:
      "Sleep apnea in Feasterville, PA: warning signs, why medical diagnosis matters, and how a dentist may help with oral appliance therapy alongside your doctor.",
    crumb: "Sleep Apnea",
    h1: "Sleep Apnea in Feasterville, PA",
    lead: "Spotting the signs and working with your doctor on oral appliance therapy.",
    intro: {
      eyebrow: "Sleep and breathing",
      title: "When Snoring Might Be Something More",
      text: "Sleep apnea is a serious medical condition in which breathing repeatedly stops and starts during sleep. Dentists sometimes notice early signs during routine visits, and for some patients a custom oral appliance can be part of treatment prescribed by a physician.",
    },
    topics: [
      {
        title: "What Is Sleep Apnea?",
        body: [
          "In obstructive sleep apnea, the most common type, the soft tissues at the back of the throat relax and narrow or block the airway during sleep. In central sleep apnea, the brain does not send steady signals to breathe. Some people have a mix of both.",
          "Each pause in breathing can lower oxygen levels and briefly wake the body, often without the person remembering it.",
        ],
      },
      {
        title: "What Are the Signs of Sleep Apnea?",
        body: [
          "Common signs include loud snoring, gasping or choking at night, pauses in breathing noticed by a bed partner, waking with a dry mouth or headache, and feeling tired during the day even after a full night in bed. Trouble concentrating and irritability are also common.",
          "Not everyone who snores has sleep apnea, but loud snoring together with daytime sleepiness or observed breathing pauses is a reason to talk with your doctor.",
        ],
      },
      {
        title: "Why Is Sleep Apnea Taken So Seriously?",
        body: [
          "Untreated sleep apnea has been linked with high blood pressure, heart disease, stroke and type 2 diabetes. Daytime drowsiness can also raise the risk of accidents while driving or at work. If you think you may have sleep apnea, please see your physician for an evaluation.",
        ],
      },
      {
        title: "How Is Sleep Apnea Diagnosed?",
        body: [
          "Sleep apnea is diagnosed by a physician, usually after a sleep study done in a sleep lab or at home with a portable monitor. A dentist cannot diagnose it, but may notice signs such as a narrow airway, worn teeth or a large tongue and suggest that you speak with your doctor.",
        ],
      },
      {
        title: "What Are the Treatment Options?",
        body: [
          "Treatment depends on the type and severity of sleep apnea and is guided by your physician. Options can include lifestyle changes, a CPAP machine that delivers steady air pressure through a mask, oral appliance therapy and, in some cases, surgery or other procedures.",
        ],
      },
      {
        title: "How Can a Dentist Help With Oral Appliance Therapy?",
        body: [
          "For some people with obstructive sleep apnea, especially those with mild to moderate cases or who cannot tolerate CPAP, a physician may recommend an oral appliance. The most common type, a mandibular advancement device, is a custom mouthpiece that holds the lower jaw slightly forward during sleep to help keep the airway open.",
          "These appliances rely on the teeth for support, so a dental exam checks whether your teeth and jaw are suitable. Follow-up visits help adjust the fit and watch for jaw soreness or bite changes, while your physician confirms how well the treatment is working. Ask our team whether oral appliance therapy may be an option for you.",
        ],
      },
    ],
    related: [
      { href: "/tmj-treatment", label: "TMJ Treatment" },
      { href: "/night-guards", label: "Night Guards" },
      { href: "/oral-health", label: "Oral Health" },
    ],
    faqEyebrow: "Sleep apnea questions",
    faqs: [
      {
        q: "Can a dentist diagnose sleep apnea?",
        a: "No. A physician makes the diagnosis, usually after a sleep study, although a dentist may notice signs and suggest an evaluation.",
      },
      {
        q: "What is a mandibular advancement device?",
        a: "It is a custom mouthpiece worn at night that holds the lower jaw slightly forward to help keep the airway open.",
      },
      {
        q: "Is an oral appliance an alternative to CPAP?",
        a: "For some people with obstructive sleep apnea it can be. The choice is made with your physician based on your sleep study.",
      },
      {
        q: "Do I need my own teeth to use an oral appliance?",
        a: "Most appliances need enough healthy teeth to hold them in place. Your dentist will check whether this applies to you.",
      },
      {
        q: "Does an oral appliance have side effects?",
        a: "Some people notice jaw soreness, tooth tenderness or extra saliva, and the bite can shift over time. Regular follow-up visits help manage this.",
      },
      {
        q: "Is sleep apnea dangerous?",
        a: "Untreated sleep apnea is linked with serious health problems. If you suspect it, please see your doctor.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "overbite",
    metaTitle: "Overbite in Feasterville, PA",
    metaDescription:
      "Overbite treatment in Feasterville, PA: what an overbite is, how it differs from an overjet or underbite, its causes and how braces or aligners may correct it.",
    crumb: "Overbite",
    h1: "Overbite in Feasterville, PA",
    lead: "Understanding an overbite and the options for correcting it.",
    intro: {
      eyebrow: "Bite alignment",
      title: "What an Overbite Means for Your Smile",
      text: "Almost everyone has a small overbite, and that is normal. When the upper front teeth cover the lower ones too much, though, it can affect comfort, wear and the look of your smile. Here is what to know.",
    },
    topics: [
      {
        title: "What Is an Overbite?",
        body: [
          "An overbite is how far the upper front teeth overlap the lower front teeth from top to bottom when you bite down. A few millimeters of overlap is typical. When the overlap is large, it is often called a deep bite.",
        ],
      },
      {
        title: "How Is an Overbite Different From an Overjet or Underbite?",
        body: [
          "An overjet describes how far the upper teeth stick out in front of the lower teeth, front to back. People often use the word overbite for both, but they are measured differently and can call for different treatment.",
          "An underbite is the reverse situation, where the lower front teeth sit in front of the upper ones.",
        ],
      },
      {
        title: "What Causes an Overbite?",
        body: [
          "Jaw size and shape are often inherited, so an overbite can run in families. Childhood habits such as long-term thumb sucking, pacifier use or tongue thrusting can also play a part, as can crowding or missing teeth.",
        ],
      },
      {
        title: "How Can a Severe Overbite Affect Your Health?",
        body: [
          "A deep overbite can cause the lower front teeth to bite into the gums behind the upper teeth or the roof of the mouth. It can also lead to uneven wear, chipping, jaw discomfort and, in some cases, changes in speech or facial profile.",
          "Without treatment, these problems may continue to progress over time, so it is worth having a significant overbite evaluated.",
        ],
      },
      {
        title: "How Is an Overbite Corrected?",
        body: [
          "Braces and clear aligners can correct many overbites by moving the teeth into better positions, sometimes with elastics to help align the jaws. In growing children, appliances may be used to guide jaw development.",
          "When the jaws themselves are significantly out of balance in adults, orthodontics may be combined with jaw surgery by a specialist. Your dentist will explain which options fit your bite.",
        ],
      },
      {
        title: "How Long Does Overbite Treatment Take?",
        body: [
          "Treatment time depends on the severity of the overbite, the method used and how closely instructions are followed. It may range from several months to a couple of years, followed by a retainer to hold the result.",
        ],
      },
    ],
    related: [
      { href: "/orthodontics", label: "Orthodontics" },
      { href: "/invisalign", label: "Invisalign" },
      { href: "/underbite", label: "Underbite" },
    ],
    faqEyebrow: "Overbite questions",
    faqs: [
      {
        q: "Is a small overbite normal?",
        a: "Yes. A slight overlap of the upper front teeth over the lower ones is part of a healthy bite.",
      },
      {
        q: "Can clear aligners fix an overbite?",
        a: "Many mild to moderate overbites can be treated with aligners. More complex cases may need braces or other approaches.",
      },
      {
        q: "Can adults correct an overbite?",
        a: "Yes. Adults can often correct an overbite with orthodontics, although jaw-related cases may need a combined approach.",
      },
      {
        q: "Can an overbite cause jaw pain?",
        a: "A significant overbite may contribute to jaw strain in some people. Your dentist can check your bite and jaw joints.",
      },
      {
        q: "When should a child's overbite be checked?",
        a: "An early check, often around age 7, can show whether jaw growth needs guidance.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "underbite",
    metaTitle: "Underbite in Feasterville, PA",
    metaDescription:
      "Underbite treatment in Feasterville, PA: what an underbite is, what causes it, the problems it can lead to and the orthodontic and other treatment options.",
    crumb: "Underbite",
    h1: "Underbite in Feasterville, PA",
    lead: "What an underbite is and the ways it can be treated.",
    intro: {
      eyebrow: "Bite alignment",
      title: "When the Lower Teeth Sit in Front",
      text: "In a typical bite, the upper front teeth rest slightly in front of the lower ones. With an underbite, the lower teeth sit forward instead. Depending on its cause and severity, an underbite can affect chewing, speech, comfort and appearance.",
    },
    topics: [
      {
        title: "What Is an Underbite?",
        body: [
          "An underbite means the lower front teeth close in front of the upper front teeth. It may be mild, with only the teeth out of position, or more pronounced when the lower jaw is larger or farther forward than the upper jaw.",
        ],
      },
      {
        title: "What Causes an Underbite?",
        body: [
          "Jaw growth patterns are often inherited, so underbites can run in families. Habits in early childhood, such as prolonged thumb sucking, pacifier use or pushing the tongue against the teeth, can contribute, and injury to the jaw can also change how the teeth meet.",
        ],
      },
      {
        title: "What Problems Can an Underbite Cause?",
        body: [
          "An underbite can make biting and chewing less efficient and may affect how some sounds are pronounced. Teeth that meet unevenly can wear down or chip faster, and the jaw muscles and joints may be strained.",
          "Some people also feel self-conscious about the look of their profile. Understanding the type of underbite helps your dentist recommend the right next step.",
        ],
      },
      {
        title: "Why Does Early Evaluation Help Children?",
        body: [
          "While the jaws are still growing, appliances such as expanders can sometimes guide growth and improve how the jaws line up. Checking a child's bite early makes it possible to plan ahead, even if treatment starts later.",
        ],
      },
      {
        title: "What Are the Treatment Options for Teens and Adults?",
        body: [
          "Mild underbites caused mainly by tooth position may be treated with braces or clear aligners, sometimes with elastics. When the jaws themselves are out of balance, orthodontics combined with jaw surgery by a specialist may be recommended.",
          "In some mild cases, restorations such as veneers or crowns can improve how the front teeth look and meet. Your dentist will explain which options suit your bite.",
        ],
      },
      {
        title: "What Happens at an Underbite Evaluation?",
        body: [
          "Your dentist examines your teeth, bite and jaw movement and may take X-rays or scans to see whether the cause is the teeth, the jaws or both. If specialist care is needed, our team can talk with you about a referral to an orthodontist or oral surgeon.",
        ],
      },
    ],
    related: [
      { href: "/orthodontics", label: "Orthodontics" },
      { href: "/overbite", label: "Overbite" },
      { href: "/tmj-treatment", label: "TMJ Treatment" },
    ],
    faqEyebrow: "Underbite questions",
    faqs: [
      {
        q: "Can an underbite correct itself?",
        a: "It usually does not, especially when the jaws are involved. An evaluation shows whether and when treatment makes sense.",
      },
      {
        q: "Can clear aligners fix an underbite?",
        a: "Some mild underbites caused by tooth position can be treated with aligners. Jaw-related underbites usually need other approaches.",
      },
      {
        q: "Does every underbite need surgery?",
        a: "No. Surgery is generally considered only when the jaws themselves are significantly out of balance.",
      },
      {
        q: "What age is best to treat an underbite?",
        a: "Earlier evaluation helps because the jaws are still growing in children, but adults can be treated too.",
      },
      {
        q: "Can an underbite affect speech?",
        a: "It can make some sounds harder to pronounce clearly, depending on how the teeth meet.",
      },
    ],
    ctaTitle: CTA,
  },
];
