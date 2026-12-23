/* Wellness menu pages, written on 2026-12-21. Section order and topics loosely follow the client's
   reference site (mathesondentistry.com); every sentence is original, and nothing specific to that
   practice (names, offers, prices, technology brands, testimonials, success figures) is carried
   over. No equipment ownership is claimed. General patient education only: all clinical copy
   needs dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const wellnessPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "bad-breath-treatment",
    metaTitle: "Bad Breath Treatment in Feasterville, PA",
    metaDescription:
      "Bad breath treatment in Feasterville, PA: common causes of halitosis, how a dentist finds the source, treatment options and daily habits for fresher breath.",
    crumb: "Bad Breath Treatment",
    h1: "Bad Breath Treatment in Feasterville, PA",
    lead: "Finding the cause of persistent bad breath so it can be treated at the source.",
    intro: {
      eyebrow: "Fresher breath",
      title: "When Bad Breath Does Not Go Away",
      text: "Almost everyone has bad breath now and then, especially first thing in the morning. When it lingers even with good brushing, it is often a sign that something in the mouth needs attention. Here is what usually causes it and how your dentist can help.",
    },
    topics: [
      {
        title: "What Causes Bad Breath?",
        body: [
          "Most bad breath starts in the mouth. Bacteria feed on food particles and plaque on the teeth, along the gumline and on the back of the tongue, and they release sulfur compounds that smell unpleasant.",
          "Dry mouth, strong foods, smoking, some medications, and problems in the sinuses or stomach can also play a part.",
        ],
      },
      {
        title: "Is It Occasional Bad Breath or Chronic Halitosis?",
        body: [
          "Stale breath after waking up or after a garlic-heavy meal usually clears with brushing and a glass of water. Halitosis is the term for odor that returns day after day, even when you keep up with brushing and flossing. That kind of persistent odor is worth bringing up at your next visit.",
        ],
      },
      {
        title: "Can Dental Problems Cause Bad Breath?",
        body: [
          "Yes. Cavities, gum disease, worn fillings with gaps, and food trapped under bridges or around partly erupted wisdom teeth all give bacteria places to collect.",
          "A mild odor for a few days after a tooth extraction can be part of normal healing. A bad taste that comes with increasing pain may point to a problem such as a dry socket and should be checked.",
        ],
      },
      {
        title: "How Does a Dentist Treat Bad Breath?",
        body: [
          "Treatment depends on the source. Your dentist will look for decay, gum pockets and areas where plaque builds up, and may recommend a professional cleaning, a deep cleaning for gum disease, or repairs to damaged teeth.",
          "If your mouth looks healthy, your dentist may suggest talking with your physician about other possible causes.",
        ],
      },
      {
        title: "Which Daily Habits Help Keep Breath Fresh?",
        body: [
          "Brush twice a day for two minutes, clean between your teeth once a day, and gently clean your tongue with your brush or a tongue scraper. Drinking water, chewing sugar-free gum and cutting back on tobacco and alcohol can help with dry mouth.",
          "Mouthwash can freshen breath for a while, but on its own it usually masks odor rather than fixing the cause. Ask our team which rinse or toothpaste may suit you.",
        ],
      },
      {
        title: "How Can I Tell If I Have Bad Breath?",
        body: [
          "It is hard to judge your own breath. Asking a trusted family member or friend is often the simplest check, and your dental team can also give you an honest answer during a visit.",
        ],
      },
    ],
    related: [
      { href: "/dental-cleanings", label: "Exams & Cleanings" },
      { href: "/deep-teeth-cleaning", label: "Deep Teeth Cleaning" },
      { href: "/oral-health", label: "Oral Health" },
    ],
    faqEyebrow: "Bad breath questions",
    faqs: [
      {
        q: "What is the most common cause of bad breath?",
        a: "Bacteria in the mouth, especially on the tongue and around the gums, are the most common source.",
      },
      {
        q: "Can gum disease cause bad breath?",
        a: "Yes. Gum pockets can hold bacteria and debris that produce odor, so treating gum disease often helps.",
      },
      {
        q: "Will mouthwash cure bad breath?",
        a: "Mouthwash can mask odor for a short time, but lasting improvement usually means treating the underlying cause.",
      },
      {
        q: "Is bad breath after an extraction normal?",
        a: "Some odor while the site heals can be normal. Call us if it comes with worsening pain, swelling or a bad taste that does not improve.",
      },
      {
        q: "Can bad breath go away for good?",
        a: "Many people notice a lasting improvement once the cause is treated and good daily habits are in place, though changes in health or diet can bring it back.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "cbct-scans",
    metaTitle: "CBCT Scans in Feasterville, PA",
    metaDescription:
      "CBCT scans in Feasterville, PA: what a 3D cone beam dental scan shows, when it may be recommended for implants or root canals, safety and what to expect.",
    crumb: "CBCT Scans",
    h1: "CBCT Scans in Feasterville, PA",
    lead: "3D imaging that shows teeth, bone and nearby structures in more detail than a flat X-ray.",
    intro: {
      eyebrow: "3D dental imaging",
      title: "A Closer Look When Planning Treatment",
      text: "Some dental decisions need more information than a standard X-ray can give. A cone beam CT (CBCT) scan creates a three-dimensional view of your teeth and jaw so treatment can be planned carefully. Here is how it works and when it may be recommended.",
    },
    topics: [
      {
        title: "What Is a CBCT Scan?",
        body: [
          "Cone beam computed tomography is a type of X-ray that captures many images as the scanner moves around your head. A computer combines them into a 3D model that the dentist can view from any angle and in thin slices.",
        ],
      },
      {
        title: "What Can a CBCT Show That a Regular X-Ray Cannot?",
        body: [
          "A standard dental X-ray is a flat picture, so structures can overlap. A CBCT scan shows the height, width and density of the bone, along with the position of nerves, sinuses and tooth roots, in three dimensions.",
        ],
      },
      {
        title: "When Might a Dentist Recommend a CBCT Scan?",
        body: [
          "CBCT is not part of a routine checkup. It is usually recommended when the extra detail could change a treatment decision, such as planning dental implants, assessing impacted or wisdom teeth, looking at complex root canal anatomy, evaluating the jaw joints, or checking bone before grafting or a sinus lift.",
        ],
      },
      {
        title: "Why Is CBCT Helpful for Dental Implants?",
        body: [
          "Before an implant is placed, the dentist needs to know how much bone is available and where the nerve and sinus sit. A 3D scan helps with choosing the implant size and position, and in some cases it is used to design a surgical guide.",
        ],
      },
      {
        title: "What Is It Like to Have a CBCT Scan?",
        body: [
          "The scan is quick and painless. You sit or stand still while the arm of the scanner rotates around your head, usually for less than a minute. There is nothing to bite on for long, and you can go back to your normal activities right away.",
        ],
      },
      {
        title: "Are CBCT Scans Safe?",
        body: [
          "CBCT uses X-ray radiation. The dose is generally higher than a few standard dental X-rays but lower than a conventional medical CT scan, and it depends on how large an area is scanned. Dentists aim to use the smallest scan area that answers the question.",
          "Because a scan can show the sinuses, airway and jaw joints as well as the teeth, anything unusual outside the teeth may need follow-up. Tell your dental team if you are or may be pregnant.",
        ],
      },
    ],
    related: [
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/digital-dental-imaging", label: "Digital Dental Imaging" },
      { href: "/dental-implant-consultation", label: "Implant Consultation" },
    ],
    faqEyebrow: "CBCT questions",
    faqs: [
      {
        q: "Does a CBCT scan hurt?",
        a: "No. You only need to stay still for a short time while the scanner moves around you.",
      },
      {
        q: "How is CBCT different from a medical CT scan?",
        a: "CBCT uses a cone-shaped beam focused on the head and jaw, and it generally uses less radiation than a conventional medical CT.",
      },
      {
        q: "Do I need a CBCT scan before an implant?",
        a: "Many dentists use 3D imaging when planning implants. Your dentist will tell you whether a scan is recommended for your case.",
      },
      {
        q: "Can a CBCT scan show more than my teeth?",
        a: "Yes. It can show the sinuses, airway and jaw joints, and anything unusual may need follow-up with your dentist or physician.",
      },
      {
        q: "How much does a CBCT scan cost?",
        a: "Cost depends on the type of scan and your insurance. Ask our team whether a scan is part of your treatment plan and what it may cost.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "cavities",
    metaTitle: "Cavities in Feasterville, PA",
    metaDescription:
      "Cavities in Feasterville, PA: what a cavity is, early signs, whether cavities hurt or heal on their own, how fillings work and simple ways to prevent new decay.",
    crumb: "Cavities",
    h1: "Cavities in Feasterville, PA",
    lead: "How cavities form, how to spot them early and how they are treated.",
    intro: {
      eyebrow: "Cavity care",
      title: "Small Holes That Are Easier to Fix Early",
      text: "Cavities are one of the most common dental problems at every age. When one is found early, it can often be repaired with a small filling. Here is what to know about cavities and how to keep new ones from forming.",
    },
    topics: [
      {
        title: "What Is a Cavity?",
        body: [
          "A cavity is a hole in a tooth caused by decay. Bacteria in plaque turn sugars and starches into acid, and repeated acid attacks soften the enamel until a hole forms. Without treatment, the decay can spread into the softer layer underneath and toward the nerve.",
        ],
      },
      {
        title: "What Does a Cavity Look Like?",
        body: [
          "Early decay may show up as a chalky white spot on the enamel. As it progresses, it can turn brown or black or leave a visible pit. Not every dark spot is a cavity, since stains can look similar, and many cavities form between teeth where they can only be seen on X-rays.",
        ],
      },
      {
        title: "Do Cavities Hurt?",
        body: [
          "Often not at first. Small cavities are usually painless, which is one reason regular exams matter. As decay gets deeper, you may notice sensitivity to sweets, cold or heat, pain when you bite, or a lingering ache.",
        ],
      },
      {
        title: "Do Cavities Go Away on Their Own?",
        body: [
          "A true cavity, where the enamel has broken down into a hole, does not heal by itself. Very early weak spots can sometimes be strengthened with fluoride and better habits, and your dentist may suggest keeping a close eye on them.",
        ],
      },
      {
        title: "How Are Cavities Treated?",
        body: [
          "Treatment depends on how deep the decay goes. A small or moderate cavity is usually cleaned out and filled. A large cavity may need a crown, and decay that reaches the nerve may need root canal treatment.",
          "For a filling, the area is numbed, the decayed part of the tooth is removed, and the tooth is rebuilt with filling material shaped to fit your bite.",
        ],
      },
      {
        title: "How Can You Prevent Cavities?",
        body: [
          "Brush twice a day with fluoride toothpaste, clean between your teeth every day, and limit sugary snacks and drinks, especially sipping or snacking throughout the day. Regular checkups and cleanings help catch problems early.",
          "If you are at higher risk of decay, your dentist may recommend extra fluoride or sealants.",
        ],
      },
    ],
    related: [
      { href: "/dental-fillings", label: "Dental Fillings" },
      { href: "/tooth-decay", label: "Tooth Decay" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
    ],
    faqEyebrow: "Cavity questions",
    faqs: [
      {
        q: "How long does it take for a cavity to form?",
        a: "It varies from months to years, depending on diet, saliva, fluoride and how well plaque is removed.",
      },
      {
        q: "Can I have a cavity without any pain?",
        a: "Yes. Early cavities are often painless and are usually found during an exam or on X-rays.",
      },
      {
        q: "What happens if a cavity is not treated?",
        a: "It can grow larger, reach the nerve and lead to pain, infection or loss of the tooth.",
      },
      {
        q: "Does getting a filling hurt?",
        a: "The tooth is numbed first, so most people feel pressure rather than pain. Some sensitivity afterward is common and usually settles.",
      },
      {
        q: "Are children more likely to get cavities?",
        a: "Children can be prone to cavities, so early dental visits, fluoride and good brushing habits are important.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "deep-teeth-cleaning",
    metaTitle: "Deep Teeth Cleaning in Feasterville, PA",
    metaDescription:
      "Deep teeth cleaning in Feasterville, PA: how scaling and root planing differs from a routine cleaning, signs you may need one, what to expect and aftercare.",
    crumb: "Deep Teeth Cleaning",
    h1: "Deep Teeth Cleaning in Feasterville, PA",
    lead: "Scaling and root planing to clean below the gumline when gum disease is present.",
    intro: {
      eyebrow: "Gum health",
      title: "When a Routine Cleaning Is Not Enough",
      text: "When plaque and tartar have built up below the gums, a standard cleaning may not reach them. A deep cleaning, also called scaling and root planing, treats the area under the gumline to help the gums heal. Here is what it involves.",
    },
    topics: [
      {
        title: "How Is a Deep Cleaning Different From a Routine Cleaning?",
        body: [
          "A routine cleaning removes plaque and tartar from the tooth surfaces above and just at the gumline, and it is meant for healthy gums. A deep cleaning reaches further below the gums to clean the roots of the teeth where gum disease has formed pockets.",
          "Scaling removes the hardened deposits, and root planing smooths the root surfaces so the gums have a better chance to tighten around the teeth again.",
        ],
      },
      {
        title: "When Is a Deep Cleaning Recommended?",
        body: [
          "Your dentist or hygienist measures the space between each tooth and the gum with a small probe. Healthy pockets are shallow. Deeper pockets, bleeding and bone loss on X-rays can show that gum disease is present and that a deep cleaning may help.",
        ],
      },
      {
        title: "What Signs Might Mean You Need One?",
        body: [
          "Gums that bleed when you brush or floss, red or swollen gums, bad breath that will not go away, gums pulling back from the teeth, and teeth that feel loose can all be signs of gum disease. Only an exam can confirm it.",
        ],
      },
      {
        title: "What Happens During the Appointment?",
        body: [
          "The area is usually numbed for comfort. Deposits are removed from the roots with hand instruments and, often, an ultrasonic scaler, and then the roots are smoothed.",
          "Treatment may be done in one visit or split into sections of the mouth over more than one visit. In some cases, your dentist may also place a medication in the deeper pockets.",
        ],
      },
      {
        title: "Are There Side Effects?",
        body: [
          "Gums may be tender and teeth may be sensitive for a few days. As swelling goes down and the gums tighten, some people notice that their teeth look longer or that small spaces appear between them. This usually reflects gum tissue that was swollen before, not damage from the cleaning.",
          "Rinsing with warm salt water and brushing gently with a soft brush can help while you heal.",
        ],
      },
      {
        title: "What Results Can You Expect?",
        body: [
          "When the gums respond well, bleeding and swelling go down and pockets may become shallower. Gum disease can return, so many patients are placed on more frequent maintenance cleanings afterward. Your dentist will recommend a schedule that fits your gums.",
        ],
      },
    ],
    related: [
      { href: "/periodontics", label: "Periodontics" },
      { href: "/dental-cleanings", label: "Exams & Cleanings" },
      { href: "/laser-periodontal-therapy", label: "Laser Periodontal Therapy" },
    ],
    faqEyebrow: "Deep cleaning questions",
    faqs: [
      {
        q: "Is a deep cleaning painful?",
        a: "The area is usually numbed, so most patients feel pressure rather than pain. Some tenderness for a few days afterward is common.",
      },
      {
        q: "How many visits does a deep cleaning take?",
        a: "It may be done in one visit or split over two or more, depending on how many areas need treatment.",
      },
      {
        q: "Why are my teeth sensitive after a deep cleaning?",
        a: "Root surfaces that were covered by tartar or swollen gums may be exposed for a while. Sensitivity usually eases over time, and a sensitivity toothpaste may help.",
      },
      {
        q: "Will I need deep cleanings again?",
        a: "Some patients do. Regular maintenance cleanings help keep gum disease under control and lower the chance of needing more treatment.",
      },
      {
        q: "Can gum disease affect my general health?",
        a: "Research has linked gum disease with conditions such as diabetes and heart disease, so keeping your gums healthy is worthwhile.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "dental-hygiene",
    metaTitle: "Dental Hygiene in Feasterville, PA",
    metaDescription:
      "Dental hygiene in Feasterville, PA: what good daily care looks like, what a hygienist does, what happens at a cleaning visit and how to care for teeth at home.",
    crumb: "Dental Hygiene",
    h1: "Dental Hygiene in Feasterville, PA",
    lead: "Daily habits and professional cleanings that work together to protect your teeth and gums.",
    intro: {
      eyebrow: "Everyday care",
      title: "The Foundation of a Healthy Mouth",
      text: "Good dental hygiene is a partnership between what you do at home and the care you receive at regular visits. Here is what that looks like and what to expect from a hygiene appointment.",
    },
    topics: [
      {
        title: "What Is Good Dental Hygiene?",
        body: [
          "Good hygiene means removing plaque every day before it hardens into tartar: brushing twice a day for two minutes with fluoride toothpaste and cleaning between your teeth once a day.",
          "Most people also benefit from professional checkups and cleanings, often about every six months, though your dentist may suggest a different schedule.",
        ],
      },
      {
        title: "What Can Poor Dental Hygiene Lead To?",
        body: [
          "Plaque that is left behind can cause cavities, gum inflammation (gingivitis) and, over time, gum disease that damages the bone holding the teeth in place. It can also contribute to bad breath and staining.",
        ],
      },
      {
        title: "What Does a Dental Hygienist Do?",
        body: [
          "A hygienist cleans your teeth, checks the health of your gums, may take X-rays, and shows you ways to improve your routine at home. Hygienists work alongside the dentist, who completes the examination and diagnosis.",
        ],
      },
      {
        title: "What Happens During a Cleaning Visit?",
        body: [
          "A typical visit includes a review of your health history, any X-rays that are due, gum measurements, removal of plaque and tartar with small instruments, and polishing. The dentist then checks your teeth, gums and mouth.",
          "The length of the visit varies with how much needs to be done and whether X-rays are taken.",
        ],
      },
      {
        title: "Does a Dental Cleaning Hurt?",
        body: [
          "Most routine cleanings are comfortable. If you have sensitive teeth or tender gums, let your hygienist know so they can adjust their technique or talk with you about numbing options. Deeper cleanings for gum disease are usually done with local anesthetic.",
        ],
      },
      {
        title: "What Should You Do After a Cleaning?",
        body: [
          "Keep up with brushing and cleaning between your teeth every day, drink plenty of water, and limit sugary snacks and drinks. If your gums were tender, a soft brush and a gentle touch help for a day or two.",
        ],
      },
    ],
    related: [
      { href: "/dental-cleanings", label: "Exams & Cleanings" },
      { href: "/deep-teeth-cleaning", label: "Deep Teeth Cleaning" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
    ],
    faqEyebrow: "Dental hygiene questions",
    faqs: [
      {
        q: "How often should I have my teeth cleaned?",
        a: "Many people come in about twice a year, but people with gum disease or a higher risk of decay may need visits more often.",
      },
      {
        q: "Is an electric toothbrush better than a manual one?",
        a: "Both can work well with good technique. Some people find an electric brush makes it easier to clean thoroughly.",
      },
      {
        q: "Is flossing really necessary?",
        a: "Yes. A toothbrush does not reach well between teeth, so floss, small interdental brushes or a water flosser help remove plaque there.",
      },
      {
        q: "When is a deep cleaning needed instead?",
        a: "When gum disease has formed pockets below the gumline, your dentist may recommend scaling and root planing.",
      },
      {
        q: "How do I book a hygiene visit?",
        a: "Call our office at (215) 357-1306 and our team will help you find a time.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "digital-dental-imaging",
    metaTitle: "Digital Dental Imaging in Feasterville, PA",
    metaDescription:
      "Digital dental imaging in Feasterville, PA: how digital X-rays and 3D scans help find problems early, the main types of images and what to know on safety.",
    crumb: "Digital Dental Imaging",
    h1: "Digital Dental Imaging in Feasterville, PA",
    lead: "Digital X-rays and 3D images that help your dentist see what the eye cannot.",
    intro: {
      eyebrow: "Dental imaging",
      title: "Seeing Beneath the Surface",
      text: "Many dental problems begin where they cannot be seen during a visual exam: between teeth, under fillings or in the bone. Dental imaging helps find them early. Here is how digital imaging works and the types of images you may come across.",
    },
    topics: [
      {
        title: "What Is Digital Dental Imaging?",
        body: [
          "Digital imaging uses electronic sensors instead of traditional film to capture X-ray images. The pictures appear on a screen within moments, can be enlarged and adjusted to show detail, and are stored electronically in your record.",
        ],
      },
      {
        title: "What Types of Dental Images Are There?",
        body: [
          "Bitewing X-rays show the back teeth and are commonly used to check for decay between them. Periapical X-rays show a whole tooth, from the crown to the tip of the root. A panoramic X-ray shows both jaws in a single image.",
          "3D cone beam (CBCT) scans are used when more detail is needed, such as when planning implants.",
        ],
      },
      {
        title: "What Are the Advantages of Digital X-Rays?",
        body: [
          "Digital X-rays generally need less radiation than traditional film. Images can be viewed right away and shown to you on a screen, which can make it easier to understand what your dentist is seeing. There is also no chemical film processing.",
        ],
      },
      {
        title: "How Does 3D Imaging Help With Treatment Planning?",
        body: [
          "A CBCT scan creates a three-dimensional view of the teeth, bone and nearby structures. It can be helpful when planning implants, assessing impacted teeth or looking into complex root canal problems.",
        ],
      },
      {
        title: "Are Dental X-Rays Safe?",
        body: [
          "The radiation dose from dental X-rays is low. Dentists follow the principle of taking only the images that are needed, and how often you need them depends on your age, risk of decay and dental history. Let your dental team know if you are or may be pregnant.",
        ],
      },
    ],
    related: [
      { href: "/cbct-scans", label: "CBCT Scans" },
      { href: "/digital-dental-scanning", label: "Digital Dental Scanning" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
    ],
    faqEyebrow: "Dental imaging questions",
    faqs: [
      {
        q: "How often do I need dental X-rays?",
        a: "It depends on your age, dental history and risk of decay. Your dentist will recommend a schedule based on your needs.",
      },
      {
        q: "Are digital X-rays safer than film X-rays?",
        a: "Digital X-rays generally need less radiation than traditional film X-rays.",
      },
      {
        q: "Can I see my own X-rays?",
        a: "Yes. Ask your dentist to walk you through your images during your visit.",
      },
      {
        q: "Should I have X-rays if I am pregnant?",
        a: "Tell your dentist if you are or may be pregnant. They will decide whether images are needed and what precautions to take.",
      },
      {
        q: "What is the difference between a panoramic X-ray and a CBCT scan?",
        a: "A panoramic X-ray is a flat image of both jaws, while a CBCT scan is a 3D image that shows depth and bone volume.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "digital-dental-scanning",
    metaTitle: "Digital Dental Scanning in Feasterville, PA",
    metaDescription:
      "Digital dental scanning in Feasterville, PA: how intraoral scans can replace impression putty, the benefits for comfort and fit, and what to expect at a scan.",
    crumb: "Digital Dental Scanning",
    h1: "Digital Dental Scanning in Feasterville, PA",
    lead: "A small wand that records a 3D model of your teeth instead of traditional impression putty.",
    intro: {
      eyebrow: "Digital impressions",
      title: "An Alternative to Impression Trays",
      text: "Many people remember biting into a tray of thick impression material. Intraoral scanning is a digital way to record the shape of your teeth and bite. Ask our team whether digital scanning is part of your treatment.",
    },
    topics: [
      {
        title: "What Is Digital Dental Scanning?",
        body: [
          "An intraoral scanner is a small handheld wand with a camera that takes many images as it moves around your mouth. Software joins them into a 3D model of your teeth and gums that appears on a screen.",
        ],
      },
      {
        title: "What Is a Digital Scan Used For?",
        body: [
          "Digital scans can be used to plan and make crowns, bridges, veneers, implant restorations, clear aligners, night guards and sports mouth guards. They can also help track changes in your teeth over time.",
        ],
      },
      {
        title: "What Are the Benefits for Patients?",
        body: [
          "For many people, scanning is more comfortable than impression trays, especially for those with a strong gag reflex. Digital models can be very accurate, and if an area is missed, that spot can be scanned again without starting over.",
          "Seeing a 3D image of your own teeth can make your treatment easier to understand. Digital files can be sent to a dental lab electronically, and less disposable impression material is used.",
        ],
      },
      {
        title: "How Does a Digital Scan Work?",
        body: [
          "Your teeth may be dried first, and then the wand is guided over the upper teeth, the lower teeth and your bite. You can breathe and swallow normally, and you can ask for a break at any time. The 3D model is checked on screen before it is used.",
        ],
      },
      {
        title: "Are There Limits to Digital Scanning?",
        body: [
          "In some situations, such as areas deep under the gums or certain denture cases, a traditional impression may still work better. Your dentist will choose the method that suits your treatment.",
        ],
      },
    ],
    related: [
      { href: "/dental-crowns", label: "Crowns" },
      { href: "/invisalign", label: "Invisalign" },
      { href: "/digital-dental-imaging", label: "Digital Dental Imaging" },
    ],
    faqEyebrow: "Digital scanning questions",
    faqs: [
      {
        q: "Does a digital scan use radiation?",
        a: "No. An intraoral scanner uses light and a camera, not X-rays.",
      },
      {
        q: "Is a digital scan uncomfortable?",
        a: "Most people find it comfortable. The wand is small, and you can take breaks whenever you need.",
      },
      {
        q: "How long does a scan take?",
        a: "Usually a few minutes, depending on how much of the mouth needs to be recorded.",
      },
      {
        q: "Is a digital scan as accurate as a traditional impression?",
        a: "For many treatments, digital scans are highly accurate. Your dentist will decide which method works best for your case.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "holistic-dentistry",
    metaTitle: "Holistic Dentistry in Feasterville, PA",
    metaDescription:
      "Holistic dentistry in Feasterville, PA: a whole-person approach that considers your health, medical history and material preferences in evidence-based care.",
    crumb: "Holistic Dentistry",
    h1: "Holistic Dentistry in Feasterville, PA",
    lead: "Dental care that considers your general health, history and preferences alongside your teeth.",
    intro: {
      eyebrow: "Whole-person care",
      title: "Your Mouth Is Part of Your Whole Body",
      text: "Holistic dentistry means different things to different people. In general, it describes care that looks at how oral health connects with overall health and that takes your preferences into account. Here is what the term usually means and what you can ask about.",
    },
    topics: [
      {
        title: "What Is Holistic Dentistry?",
        body: [
          "Holistic dentistry, sometimes called biological dentistry, is an approach rather than a separate dental specialty. It looks at the whole person: your medical history, medications, habits, diet and comfort, as well as your teeth and gums.",
          "The aim is care that supports your general health and that you understand and agree with.",
        ],
      },
      {
        title: "How Is Oral Health Connected to Overall Health?",
        body: [
          "Research has found links between gum disease and conditions such as diabetes and heart disease. Infection and inflammation in the mouth are worth treating for their own sake, and keeping your gums healthy is one practical way to support your general health.",
          "These links are still being studied, and dental treatment is not a substitute for medical care.",
        ],
      },
      {
        title: "Which Treatments Fit a Holistic Approach?",
        body: [
          "Many everyday treatments fit well: preventive care, gum care, conservative treatment of cavities that keeps as much natural tooth as possible, and conversations about diet and habits. Ask our team about tooth-colored filling options and other material choices.",
        ],
      },
      {
        title: "Are Holistic Approaches Safe and Supported by Research?",
        body: [
          "Any treatment you receive should be backed by sound evidence. Some ideas promoted under the holistic label are not supported by research.",
          "Your dentist should explain the benefits, risks and alternatives of each option so you can make an informed choice.",
        ],
      },
      {
        title: "Are There Metal-Free Options?",
        body: [
          "Many restorations, such as fillings, crowns and some implant options, can be made from metal-free materials like ceramics or composite resin. Each material has strengths and limits, and not every option suits every mouth. Your dentist can tell you whether a metal-free choice is suitable for you.",
        ],
      },
      {
        title: "What Can You Expect at a Visit?",
        body: [
          "Expect a careful review of your health history and medications, an exam of your teeth, gums and mouth, and an open conversation about your concerns and priorities. If you have material sensitivities or allergies, mention them so they can be considered.",
          "For children, a whole-person approach also means paying attention to growth, diet and habits.",
        ],
      },
    ],
    related: [
      { href: "/mercury-free-dentistry", label: "Mercury-Free Dentistry" },
      { href: "/oral-health", label: "Oral Health" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
    ],
    faqEyebrow: "Holistic dentistry questions",
    faqs: [
      {
        q: "Is holistic dentistry the same as biological dentistry?",
        a: "The terms are often used for similar ideas: dental care that considers the whole person and the materials used.",
      },
      {
        q: "Is holistic dentistry covered by insurance?",
        a: "Coverage depends on the specific treatment and your plan rather than the approach. Check with your insurer about the procedures involved.",
      },
      {
        q: "Should I replace my silver fillings?",
        a: "Replacing intact amalgam fillings is not generally recommended for health reasons alone. Your dentist can tell you whether a filling needs replacing because of damage or decay.",
      },
      {
        q: "Is a holistic approach suitable for children?",
        a: "Yes. It can mean paying attention to a child's diet, habits, growth and comfort as part of their dental care.",
      },
      {
        q: "Can I ask about the materials used in my treatment?",
        a: "Yes. Your dentist can explain what each material is and why it was suggested.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "mouth-guards",
    metaTitle: "Mouth Guards in Feasterville, PA",
    metaDescription:
      "Mouth guards in Feasterville, PA: sports guards, night guards and sleep appliances, how custom guards compare with store-bought ones and how they are made.",
    crumb: "Mouth Guards",
    h1: "Mouth Guards in Feasterville, PA",
    lead: "Custom-fitted guards that help protect teeth during sports and sleep.",
    intro: {
      eyebrow: "Protecting your teeth",
      title: "Protection That Fits",
      text: "A mouth guard is a removable appliance that covers the teeth to protect them. Different guards do different jobs, from cushioning a blow during sports to shielding teeth from grinding at night. Here is how to tell which type may suit you.",
    },
    topics: [
      {
        title: "What Is a Mouth Guard, and Who Needs One?",
        body: [
          "Mouth guards help protect the teeth, lips, gums and jaws. Athletes in contact or collision sports, people who grind or clench at night, and some people with snoring or sleep apnea may benefit from different types.",
        ],
      },
      {
        title: "What Are the Main Types of Mouth Guards?",
        body: [
          "Sports guards are thicker and designed to absorb impact. Night guards are thinner appliances made to stand up to grinding and clenching. Oral appliances for snoring or sleep apnea hold the lower jaw slightly forward to help keep the airway open.",
        ],
      },
      {
        title: "Can a Mouth Guard Help With Grinding or Jaw Pain?",
        body: [
          "A night guard does not stop grinding, but it puts a barrier between the teeth that helps reduce wear, chips and cracks. For some people, it may also ease pressure on the jaw muscles and joints. Ongoing jaw pain should be evaluated, since it can have several causes.",
        ],
      },
      {
        title: "Can an Oral Appliance Help With Snoring or Sleep Apnea?",
        body: [
          "For some adults with snoring or mild to moderate obstructive sleep apnea, a custom appliance that moves the lower jaw forward can be an option, often for people who cannot tolerate CPAP.",
          "Sleep apnea is a medical diagnosis, so it is usually confirmed with a sleep study and managed together with your physician.",
        ],
      },
      {
        title: "Are Custom Guards Better Than Store-Bought Guards?",
        body: [
          "Stock and boil-and-bite guards cost less and are better than no protection, but they can feel bulky, fit loosely and make breathing or talking harder. A custom guard is made from a model of your teeth, so it tends to fit closely and feel more comfortable, which makes people more likely to wear it.",
          "To make one, your dentist takes an impression or digital scan of your teeth, a dental lab forms the guard, and it is checked and adjusted at a fitting visit.",
        ],
      },
      {
        title: "Do You Need a Sports Guard With Braces?",
        body: [
          "If you play sports, yes. Braces can cut the lips and cheeks during a hit. Some guards are designed to fit over braces, and your dentist or orthodontist can recommend one that will not get in the way of tooth movement.",
        ],
      },
    ],
    related: [
      { href: "/night-guards", label: "Night Guards" },
      { href: "/sleep-apnea", label: "Sleep Apnea" },
      { href: "/tmj-treatment", label: "TMJ/TMD Treatment" },
    ],
    faqEyebrow: "Mouth guard questions",
    faqs: [
      {
        q: "Which sports call for a mouth guard?",
        a: "Contact and collision sports such as football, hockey, basketball, lacrosse, soccer, boxing and martial arts, plus activities with a risk of falls like skateboarding.",
      },
      {
        q: "How do I clean my mouth guard?",
        a: "Rinse it after each use, brush it gently with cool water and mild soap, let it dry, and store it in a vented case.",
      },
      {
        q: "How long does a mouth guard last?",
        a: "It depends on wear. Replace it if it is cracked, worn thin or no longer fits, and children may need new ones as they grow.",
      },
      {
        q: "Can my child have a custom mouth guard?",
        a: "Yes. Custom guards can be made for children, though they may need replacing as new teeth come in and the mouth grows.",
      },
      {
        q: "Is a night guard the same as a sports guard?",
        a: "No. A sports guard is designed to absorb impact, while a night guard is made to withstand grinding and clenching during sleep.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "night-guards",
    metaTitle: "Night Guards in Feasterville, PA",
    metaDescription:
      "Night guards in Feasterville, PA: how a custom guard protects teeth from grinding and clenching, signs you may need one, cleaning tips and when to replace it.",
    crumb: "Night Guards",
    h1: "Night Guards in Feasterville, PA",
    lead: "A custom appliance worn while you sleep to protect your teeth from grinding and clenching.",
    intro: {
      eyebrow: "Grinding and clenching",
      title: "Protecting Your Teeth While You Sleep",
      text: "Many people grind or clench their teeth at night without knowing it. Over time, that pressure can wear teeth down, crack them and strain the jaw. A night guard is one simple way to protect them.",
    },
    topics: [
      {
        title: "What Is a Night Guard?",
        body: [
          "A night guard is a thin, removable appliance that fits over the upper or lower teeth. It takes the force of grinding and clenching, so your teeth press against the guard instead of against each other.",
        ],
      },
      {
        title: "How Do I Know If I Need a Night Guard?",
        body: [
          "Common signs include waking with a sore jaw, headaches near the temples, sensitive teeth, chipped or flattened teeth, or a partner who hears you grinding. Your dentist may also spot wear patterns during an exam.",
        ],
      },
      {
        title: "Can a Night Guard Help With Bruxism?",
        body: [
          "Bruxism is the medical term for grinding and clenching. A night guard does not cure it, but it helps protect teeth and dental work from damage, and for some people it may ease strain on the jaw muscles.",
          "Stress, sleep problems, some medications, caffeine and alcohol can all make bruxism worse.",
        ],
      },
      {
        title: "Are There Different Types of Night Guards?",
        body: [
          "Guards vary in material, thickness and coverage. Most cover all the teeth on one arch. Some smaller designs cover only the front teeth; these may suit certain patients but are not right for everyone.",
          "Your dentist will recommend a design based on your bite, whether you mainly grind or clench, and any jaw symptoms you have.",
        ],
      },
      {
        title: "Is a Night Guard the Same as a Sleep Apnea Appliance?",
        body: [
          "No. A night guard protects the teeth. A snoring or sleep apnea appliance is designed to hold the lower jaw forward to help keep the airway open. If you snore loudly or feel tired during the day, mention it, since a sleep evaluation may be helpful.",
        ],
      },
      {
        title: "How Do I Care for a Night Guard?",
        body: [
          "Rinse and gently brush your guard each morning, let it air dry, and keep it in a vented case away from heat and pets. Bring it to your checkups so it can be inspected, and replace it when it becomes worn, cracked or loose.",
        ],
      },
    ],
    related: [
      { href: "/mouth-guards", label: "Mouth Guards" },
      { href: "/tmj-treatment", label: "TMJ/TMD Treatment" },
      { href: "/sleep-apnea", label: "Sleep Apnea" },
    ],
    faqEyebrow: "Night guard questions",
    faqs: [
      {
        q: "Is a custom night guard better than a store-bought one?",
        a: "A custom guard is made to fit your teeth and bite, so it usually feels more comfortable and stays in place better than a one-size-fits-all guard.",
      },
      {
        q: "Can children use night guards?",
        a: "Grinding is common in children and often fades as they grow. Your dentist will decide whether a guard is needed, since young mouths change quickly.",
      },
      {
        q: "How often should a night guard be replaced?",
        a: "It depends on how hard you grind and the material. Your dentist can check it at your visits and let you know when it is worn.",
      },
      {
        q: "What if my night guard feels tight or uncomfortable?",
        a: "Call our office. A guard that does not fit well can often be adjusted.",
      },
      {
        q: "Does insurance cover night guards?",
        a: "Coverage varies by plan, so check with your insurer or ask our team.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "oral-cancer-screening",
    metaTitle: "Oral Cancer Screening in Feasterville, PA",
    metaDescription:
      "Oral cancer screening in Feasterville, PA: what a screening checks, risk factors such as tobacco and HPV, warning signs and why early detection matters.",
    crumb: "Oral Cancer Screening",
    h1: "Oral Cancer Screening in Feasterville, PA",
    lead: "A quick, painless check of your mouth, tongue and throat for changes that need a closer look.",
    intro: {
      eyebrow: "Early detection",
      title: "A Few Minutes That Can Make a Difference",
      text: "Oral cancer can develop without pain in its early stages, so changes are often first noticed during a dental visit. A screening is a simple look and feel of the tissues in and around your mouth. Here is what to know.",
    },
    topics: [
      {
        title: "What Is Oral Cancer?",
        body: [
          "Oral cancer is cancer that starts in the mouth, including the lips, tongue, gums, inner cheeks, and the floor and roof of the mouth. Cancers of the throat just behind the mouth (the oropharynx) are closely related and are also considered during a screening.",
        ],
      },
      {
        title: "What Are the Risk Factors?",
        body: [
          "Tobacco use in any form and heavy alcohol use are major risk factors, especially together. Other factors include infection with certain types of HPV, frequent sun exposure to the lips, older age and a weakened immune system.",
          "Oral cancer can also occur in people with no known risk factors, which is why everyone benefits from regular checks.",
        ],
      },
      {
        title: "What Are the Early Signs of Oral Cancer?",
        body: [
          "Watch for a sore that does not heal within about two weeks, white or red patches, a lump or thickening, unexplained bleeding or numbness, a lasting sore throat or hoarseness, or trouble chewing or swallowing.",
          "Many of these have harmless causes, but any change that lasts should be checked.",
        ],
      },
      {
        title: "Where Does Oral Cancer Usually Appear?",
        body: [
          "Common sites include the sides of the tongue, the floor of the mouth and the lips. HPV-related cancers often develop at the back of the throat and around the tonsils, which is why a screening includes looking as far back as possible.",
        ],
      },
      {
        title: "What Happens During a Screening?",
        body: [
          "Your dentist looks at your lips, cheeks, gums, tongue, the floor and roof of your mouth and your throat, and gently feels your jaw and neck for lumps. It takes only a few minutes.",
          "If something looks unusual, you may be asked to return in a couple of weeks to see whether it has healed, or you may be referred for a biopsy, which is the only way to confirm a diagnosis.",
        ],
      },
      {
        title: "Why Does Early Detection Matter?",
        body: [
          "Oral cancers found at an early stage are generally easier to treat and tend to have better outcomes than those found later. Treatment, which may involve surgery, radiation or chemotherapy, is provided by specialists. Regular dental visits and reporting any changes help catch problems sooner.",
        ],
      },
    ],
    related: [
      { href: "/oral-health", label: "Oral Health" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
      { href: "/dental-cleanings", label: "Exams & Cleanings" },
    ],
    faqEyebrow: "Oral cancer screening questions",
    faqs: [
      {
        q: "Does an oral cancer screening hurt?",
        a: "No. It is a visual check and a gentle touch exam that takes a few minutes.",
      },
      {
        q: "How often should I be screened?",
        a: "Many dentists check during routine exams. People at higher risk may be advised to be checked more often.",
      },
      {
        q: "Can a lump on my gum be cancer?",
        a: "Most gum lumps have other causes, such as an infection or irritation, but a lump that does not go away should be examined.",
      },
      {
        q: "Is HPV linked to oral cancer?",
        a: "Certain types of HPV are linked to cancers at the back of the throat. Talk with your physician about HPV vaccination.",
      },
      {
        q: "What should I do if a sore will not heal?",
        a: "If a sore, patch or lump lasts more than two weeks, call our office or your physician to have it checked.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "oral-health",
    metaTitle: "Oral Health in Feasterville, PA",
    metaDescription:
      "Oral health in Feasterville, PA: how gum health connects with heart disease, diabetes, pregnancy and overall wellness, and simple steps to protect your smile.",
    crumb: "Oral Health",
    h1: "Oral Health in Feasterville, PA",
    lead: "How the health of your mouth connects with the health of the rest of your body.",
    intro: {
      eyebrow: "Oral and overall health",
      title: "More Than a Healthy Smile",
      text: "Your mouth is the gateway to the rest of your body, and research continues to explore how gum disease and inflammation relate to general health. Here is what is known so far and what you can do.",
    },
    topics: [
      {
        title: "How Is Oral Health Linked to Heart Health?",
        body: [
          "Studies have found that people with gum disease are more likely to have heart disease. Researchers think inflammation may play a role, although it has not been shown that gum disease directly causes heart problems.",
          "Treating gum disease is good for your mouth and may be one part of looking after your overall health.",
        ],
      },
      {
        title: "How Does Oral Health Affect Diabetes?",
        body: [
          "The relationship works both ways. Diabetes raises the risk of gum disease, and active gum infection can make blood sugar harder to control. Keeping your gums healthy and telling your dentist about your diabetes helps both your dental and medical teams care for you.",
        ],
      },
      {
        title: "Is Dental Care Important During Pregnancy?",
        body: [
          "Yes. Hormone changes can make gums more likely to swell and bleed, sometimes called pregnancy gingivitis. Routine cleanings and exams are considered safe during pregnancy, and needed treatment generally should not be put off. Let your dental team know you are pregnant so care can be planned around it.",
        ],
      },
      {
        title: "Is There a Link Between Oral Health and Cancer?",
        body: [
          "Tobacco and heavy alcohol use raise the risk of oral cancer, and certain types of HPV are linked to throat cancers. Some research has also looked at links between gum disease and other cancers, but more study is needed. Regular exams that include an oral cancer screening help catch changes early.",
        ],
      },
      {
        title: "How Does Poor Oral Health Affect the Rest of the Body?",
        body: [
          "Untreated infection and inflammation in the mouth add to the body's overall burden, and tooth loss can make it harder to eat a balanced diet. In older or frail adults, poor oral hygiene has been associated with a higher risk of pneumonia.",
        ],
      },
      {
        title: "What Simple Steps Protect Your Oral Health?",
        body: [
          "Brush twice a day with fluoride toothpaste, clean between your teeth daily, limit sugary foods and drinks, avoid tobacco, and keep up with regular checkups.",
          "Share your full medical history and medication list with your dental team, since many health conditions and medicines affect the mouth.",
        ],
      },
    ],
    related: [
      { href: "/periodontics", label: "Periodontics" },
      { href: "/oral-cancer-screening", label: "Oral Cancer Screening" },
      { href: "/preventive-dentistry", label: "Preventive Dentistry" },
    ],
    faqEyebrow: "Oral health questions",
    faqs: [
      {
        q: "Can gum disease affect my heart?",
        a: "Gum disease has been linked with heart disease in research, though a direct cause has not been proven. Keeping your gums healthy is a sensible step.",
      },
      {
        q: "Should I tell my dentist about my medications?",
        a: "Yes. Many medications affect the mouth, for example by causing dry mouth, and some change how dental treatment is planned.",
      },
      {
        q: "Is it safe to see the dentist while pregnant?",
        a: "Routine dental care is considered safe during pregnancy. Let us know that you are pregnant and how far along you are.",
      },
      {
        q: "Does diabetes affect my teeth and gums?",
        a: "Diabetes raises the risk of gum disease and can slow healing, so regular dental care is especially important.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "preventive-dentistry",
    metaTitle: "Preventive Dentistry in Feasterville, PA",
    metaDescription:
      "Preventive dentistry in Feasterville, PA: checkups, cleanings, fluoride and home care that help you avoid cavities and gum disease and catch problems early.",
    crumb: "Preventive Dentistry",
    h1: "Preventive Dentistry in Feasterville, PA",
    lead: "Regular care that helps stop problems before they start or catches them while they are small.",
    intro: {
      eyebrow: "Prevention first",
      title: "Small Steps That Protect Your Smile",
      text: "Many dental problems are easier and more comfortable to manage when they are caught early. Preventive dentistry combines regular visits with good habits at home. Here is what it includes.",
    },
    topics: [
      {
        title: "How Often Should You Have a Checkup?",
        body: [
          "Many people do well with a checkup and cleaning about every six months. If you have a history of gum disease, a higher risk of cavities or certain health conditions, your dentist may recommend visits more often.",
        ],
      },
      {
        title: "What Are the Benefits of Fluoride?",
        body: [
          "Fluoride helps strengthen enamel and makes teeth more resistant to acid, and it may also reduce sensitivity. Most people get fluoride from toothpaste and community water.",
          "If you are at higher risk of decay, your dentist may suggest a professional fluoride varnish or a prescription-strength toothpaste.",
        ],
      },
      {
        title: "How Can You Protect Your Teeth From Decay?",
        body: [
          "Brush twice a day with fluoride toothpaste, clean between your teeth every day, and limit how often you have sugary or acidic snacks and drinks. Sealants, thin protective coatings on the chewing surfaces of back teeth, can help protect children and some adults.",
        ],
      },
      {
        title: "Why Are Dental X-Rays Needed, and Are They Safe?",
        body: [
          "X-rays help find decay between teeth, infection and bone loss that cannot be seen during an exam. Digital dental X-rays use a low dose of radiation, and how often you need them depends on your age, history and risk.",
        ],
      },
      {
        title: "What Causes Gum Disease, and How Can You Prevent It?",
        body: [
          "Gum disease starts when plaque builds up along the gumline and irritates the gums, causing gingivitis. Without care, it can progress to periodontitis, which damages the bone that holds the teeth.",
          "Daily cleaning, regular professional cleanings and avoiding tobacco are the best ways to keep it in check.",
        ],
      },
      {
        title: "How Do You Build a Home Routine That Works?",
        body: [
          "Use a soft brush, angle it toward the gumline and brush for about two minutes. Choose a tool for cleaning between your teeth that you will actually use every day, such as floss, small interdental brushes or a water flosser. Ask your hygienist to show you anything you are unsure about.",
        ],
      },
    ],
    related: [
      { href: "/dental-cleanings", label: "Exams & Cleanings" },
      { href: "/dental-hygiene", label: "Dental Hygiene" },
      { href: "/oral-cancer-screening", label: "Oral Cancer Screening" },
    ],
    faqEyebrow: "Preventive care questions",
    faqs: [
      {
        q: "What happens at a preventive visit?",
        a: "Usually a cleaning, an exam of your teeth and gums, any X-rays that are due and an oral cancer screening.",
      },
      {
        q: "Do adults need fluoride?",
        a: "Many adults benefit from fluoride toothpaste, and those at higher risk of decay may benefit from extra fluoride.",
      },
      {
        q: "Are sealants only for children?",
        a: "Sealants are most common on children's back teeth, but some adults with deep grooves may benefit too.",
      },
      {
        q: "Does insurance cover preventive care?",
        a: "Many dental plans include routine checkups and cleanings, but benefits vary. Check your plan or ask our team.",
      },
      {
        q: "Can preventive care help me avoid bigger treatment later?",
        a: "Finding problems early often means simpler treatment, though no routine can prevent every problem.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "silver-diamine-fluoride",
    metaTitle: "Silver Diamine Fluoride in Feasterville, PA",
    metaDescription:
      "Silver diamine fluoride in Feasterville, PA: a no-drill liquid that may help stop cavities, who it suits, how it is applied and the staining to expect.",
    crumb: "Silver Diamine Fluoride",
    h1: "Silver Diamine Fluoride in Feasterville, PA",
    lead: "A liquid brushed onto cavities that may help stop decay from growing, without drilling.",
    intro: {
      eyebrow: "No-drill cavity care",
      title: "A Gentle Option for Some Cavities",
      text: "Silver diamine fluoride, often called SDF, is a liquid that can be painted onto certain cavities to help keep them from getting worse. It can be useful for young children, people who find dental treatment difficult and others. Ask our team whether SDF is right for you or your child.",
    },
    topics: [
      {
        title: "What Is Silver Diamine Fluoride?",
        body: [
          "SDF is a liquid that contains silver and fluoride. The silver helps fight the bacteria that cause decay, and the fluoride helps harden the tooth surface. In the United States it is cleared for treating tooth sensitivity, and dentists also use it to help stop cavities from progressing.",
        ],
      },
      {
        title: "How Is SDF Applied?",
        body: [
          "The tooth is dried, and a small amount of liquid is brushed onto the affected area with a tiny applicator. There is no drilling and usually no need for numbing. It takes only a few minutes per tooth, and it may need to be reapplied at later visits.",
        ],
      },
      {
        title: "What Are the Benefits of SDF?",
        body: [
          "SDF is quick, painless and does not require a needle or drill. That can make it helpful for young children, patients with special health care needs, people with dental anxiety, and older adults with cavities on exposed roots.",
          "It can also help manage decay until a filling or other treatment is possible.",
        ],
      },
      {
        title: "What Are the Drawbacks?",
        body: [
          "The main drawback is that SDF permanently stains the decayed part of the tooth dark or black. Healthy enamel is not stained, but the darkening can be noticeable on front teeth. It can also temporarily stain skin or gums and can leave a metallic taste for a short time.",
          "In some cases, a tooth-colored filling can be placed over the treated area later.",
        ],
      },
      {
        title: "Who Is a Good Candidate for SDF?",
        body: [
          "SDF may suit cavities that have not reached the nerve and are not causing pain or infection. It is not recommended for people with a silver allergy or certain painful sores in the mouth. Your dentist will check the tooth and explain whether SDF, a filling or another option makes more sense.",
        ],
      },
      {
        title: "Does SDF Replace Fillings?",
        body: [
          "Not always. SDF can stop many small cavities from growing, but it does not rebuild lost tooth structure. Some teeth will still need a filling or crown to protect them and restore their shape and function.",
        ],
      },
    ],
    related: [
      { href: "/pediatric-dentistry", label: "Pediatric Dentistry" },
      { href: "/cavities", label: "Cavities" },
      { href: "/dental-fillings", label: "Dental Fillings" },
    ],
    faqEyebrow: "SDF questions",
    faqs: [
      {
        q: "Does silver diamine fluoride hurt?",
        a: "No. It is brushed onto the tooth, so there is no drilling or injection. Some people notice a metallic taste for a short time.",
      },
      {
        q: "Will SDF stain my teeth?",
        a: "Yes. It turns the decayed area dark or black, while healthy parts of the tooth are not stained.",
      },
      {
        q: "Is SDF safe for children?",
        a: "SDF is widely used in children. Your dentist will review your child's health and teeth before recommending it.",
      },
      {
        q: "How many times does SDF need to be applied?",
        a: "It is often reapplied at follow-up visits. Your dentist will suggest a schedule based on the cavity.",
      },
      {
        q: "Can a filling be placed after SDF?",
        a: "In many cases, yes. A tooth-colored filling can sometimes be placed over the treated area to improve its look and protect the tooth.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "tooth-decay",
    metaTitle: "Tooth Decay in Feasterville, PA",
    metaDescription:
      "Tooth decay in Feasterville, PA: what causes it, early warning signs, how decay moves toward the nerve, the treatment options and how to stop it from spreading.",
    crumb: "Tooth Decay",
    h1: "Tooth Decay in Feasterville, PA",
    lead: "How decay starts, how it progresses and how to stop it early.",
    intro: {
      eyebrow: "Decay explained",
      title: "A Slow Process You Can Interrupt",
      text: "Tooth decay is the gradual breakdown of tooth structure caused by acid from bacteria. It develops in stages, and the earlier it is found, the simpler treatment tends to be. Here is what to know.",
    },
    topics: [
      {
        title: "What Is Tooth Decay?",
        body: [
          "Decay happens when bacteria in plaque produce acid that dissolves minerals from the enamel. Saliva and fluoride help repair the surface between acid attacks, but when the balance tips toward acid over time, the tooth weakens and a cavity forms.",
        ],
      },
      {
        title: "What Causes Tooth Decay?",
        body: [
          "Frequent sugary or starchy foods and drinks, plaque that is not removed, dry mouth, too little fluoride, and receding gums that expose softer root surfaces all raise the risk. How often you snack matters as much as how much sugar you eat.",
        ],
      },
      {
        title: "What Are the Signs of Tooth Decay?",
        body: [
          "Early decay is usually silent and may show only as a white spot. Later signs include sensitivity to sweets, cold or heat, visible holes or dark spots, food catching in a tooth, pain when biting and a lingering ache.",
        ],
      },
      {
        title: "How Does Decay Progress, and When Is It Irreversible?",
        body: [
          "Decay moves from the enamel into the dentin, the softer layer underneath, and then toward the pulp, which holds the nerve. Very early enamel changes can sometimes be reversed with fluoride and better habits. Once a cavity has formed, the lost tooth structure does not grow back and needs to be repaired.",
          "If decay reaches the pulp, it can lead to infection, an abscess and bone loss around the root.",
        ],
      },
      {
        title: "How Is Tooth Decay Treated?",
        body: [
          "Options range from fluoride for early spots to fillings for cavities, crowns for teeth with large areas of damage, and root canal treatment when the nerve is involved. A tooth that cannot be saved may need to be removed and replaced.",
          "In some cases, silver diamine fluoride may be used to help keep a cavity from growing.",
        ],
      },
      {
        title: "How Can You Stop Decay From Spreading?",
        body: [
          "Regular checkups and X-rays help find decay while it is still small. At home, brush twice a day with fluoride toothpaste, clean between your teeth daily, and cut back on frequent snacking and sweet drinks.",
        ],
      },
    ],
    related: [
      { href: "/cavities", label: "Cavities" },
      { href: "/dental-fillings", label: "Dental Fillings" },
      { href: "/root-canal-treatment", label: "Root Canals" },
    ],
    faqEyebrow: "Tooth decay questions",
    faqs: [
      {
        q: "Is tooth decay painful?",
        a: "Often not in the early stages. Pain usually appears once decay is deeper or close to the nerve.",
      },
      {
        q: "Can tooth decay be reversed?",
        a: "Only the very earliest enamel changes may be reversed. A cavity that has already formed needs treatment.",
      },
      {
        q: "When should I see a dentist about tooth decay?",
        a: "Keep up with regular checkups, and call sooner if you notice sensitivity, pain, a hole or a dark spot.",
      },
      {
        q: "Can decay spread to other teeth?",
        a: "The bacteria and habits that cause decay affect the whole mouth, so one cavity can be a sign that other teeth are at risk.",
      },
      {
        q: "Can decay form under a filling or crown?",
        a: "Yes. Decay can start at the edges of older fillings and crowns, which is one reason regular exams matter.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "tooth-pain",
    metaTitle: "Tooth Pain in Feasterville, PA",
    metaDescription:
      "Tooth pain in Feasterville, PA: common toothache causes, when it may not be dental, what to do for severe pain or swelling and how a dentist finds the source.",
    crumb: "Tooth Pain",
    h1: "Tooth Pain in Feasterville, PA",
    lead: "Finding out why a tooth hurts is the first step toward lasting relief.",
    intro: {
      eyebrow: "Toothache help",
      title: "When a Tooth Hurts, Find the Cause",
      text: "Tooth pain is a signal that something needs attention. It can come from decay, a crack, gum problems or even your sinuses. If you have severe pain or swelling, call our office at (215) 357-1306 promptly.",
    },
    topics: [
      {
        title: "How Can I Stop Tooth Pain Fast?",
        body: [
          "The surest route to lasting relief is having the tooth examined so the cause can be treated. Until then, an over-the-counter pain reliever taken as directed on the label, rinsing with warm salt water, and avoiding very hot, cold or sugary foods may help.",
          "Do not place aspirin directly on the gum, since it can burn the tissue.",
        ],
      },
      {
        title: "What Are Common Causes of Tooth Pain?",
        body: [
          "Cavities, cracked or broken teeth, worn enamel or exposed roots, loose or damaged fillings, gum disease, infection or abscess, erupting or impacted wisdom teeth, and grinding or clenching are among the most common causes.",
          "Your dentist will examine the area, take X-rays and may test how the tooth reacts to cold or pressure. Treatment then depends on the cause, from a filling or bite adjustment to root canal treatment or removal of the tooth.",
        ],
      },
      {
        title: "Can Tooth Pain Come From Something Other Than a Tooth?",
        body: [
          "Yes. Sinus congestion can make the upper back teeth ache, and jaw joint problems, nerve conditions and, rarely, heart problems can cause pain that is felt in the teeth or jaw. If your teeth turn out to be healthy, your dentist may suggest seeing your physician.",
        ],
      },
      {
        title: "What Does a Constant, Dull Toothache Mean?",
        body: [
          "A lingering ache can point to deep decay, an inflamed or infected nerve, or a problem in the gum or bone around the tooth. Pain that wakes you at night or throbs on its own is worth having checked soon.",
        ],
      },
      {
        title: "When Is Tooth Pain an Emergency?",
        body: [
          "Call promptly if you have severe pain, swelling in your face or gums, a fever, a bad taste or pus, or a tooth that has been knocked out or broken.",
          "If swelling spreads toward your eye or neck, or you have trouble breathing or swallowing, go to the nearest emergency room or call 911.",
        ],
      },
      {
        title: "Is Pain Normal After Dental Treatment?",
        body: [
          "Some tenderness or sensitivity after a filling, crown, extraction, implant, bridge or new denture is common and usually improves over several days. Pain that gets worse instead of better, a bite that feels high, or a denture that rubs and causes sore spots should be checked so it can be adjusted.",
        ],
      },
    ],
    related: [
      { href: "/emergency-dentist", label: "Emergency Dentistry" },
      { href: "/root-canal-treatment", label: "Root Canals" },
      { href: "/tmj-treatment", label: "TMJ/TMD Treatment" },
    ],
    faqEyebrow: "Tooth pain questions",
    faqs: [
      {
        q: "Should I wait to see if a toothache goes away?",
        a: "Pain that fades does not always mean the problem is gone. It is best to have it checked, especially if it keeps coming back.",
      },
      {
        q: "Can a tooth infection go away on its own?",
        a: "No. A tooth infection needs dental treatment, and antibiotics alone do not remove the source.",
      },
      {
        q: "Why does my tooth hurt with cold drinks?",
        a: "Sensitivity to cold can come from worn enamel, exposed roots, decay or a cracked tooth.",
      },
      {
        q: "Why does my tooth hurt when I bite down?",
        a: "Pain when biting can mean a crack, a filling that sits too high, decay or inflammation around the root.",
      },
      {
        q: "How quickly can I be seen for tooth pain?",
        a: "Call our office at (215) 357-1306 and let us know you are in pain so our team can advise you on next steps.",
      },
    ],
    ctaTitle: CTA,
  },
];
