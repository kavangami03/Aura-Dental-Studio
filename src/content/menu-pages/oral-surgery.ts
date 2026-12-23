/* Oral Surgery menu pages, written on 2026-12-21. Section order and topics loosely follow the
   client's reference site (mathesondentistry.com); every sentence is original, and nothing specific
   to that practice (names, offers, prices, technology, testimonials, success figures) is carried
   over. General patient education only: all clinical copy needs dentist review before launch. */
import type { PageContent } from "../types";

const CTA = "Let's Talk About Your Smile";

export const oralSurgeryPages: PageContent[] = [
  // ---------------------------------------------------------------------------------------------
  {
    slug: "bone-grafting",
    metaTitle: "Bone Grafting in Feasterville, PA",
    metaDescription:
      "Bone grafting in Feasterville, PA: how socket preservation and ridge augmentation rebuild the jawbone for implants, what to expect and how healing works.",
    crumb: "Bone Grafting",
    h1: "Bone Grafting in Feasterville, PA",
    lead: "Rebuilding the jawbone so teeth and implants have a firm foundation.",
    intro: {
      eyebrow: "Jawbone support",
      title: "When the Jawbone Needs Rebuilding",
      text: "After a tooth is lost, the bone that held it can slowly shrink. A bone graft adds volume back to the jaw so it can support a dental implant or keep the area stable. Here is what the treatment involves and how to tell whether it applies to you.",
    },
    topics: [
      {
        title: "What Is Bone Grafting?",
        body: [
          "Bone grafting is a procedure that places graft material in an area of the jaw where bone is thin or missing. Over the following months, your body uses the graft as a framework and gradually replaces it with its own new bone.",
          "Graft material can come from several sources, including your own bone, donor bone or synthetic materials. Your dentist will explain which option suits the size and location of the area being treated.",
        ],
      },
      {
        title: "Why Does the Jawbone Shrink?",
        body: [
          "The roots of your teeth stimulate the bone around them every time you chew. When a tooth is removed or lost, that stimulation stops and the bone in that spot often begins to thin and lose height.",
          "Gum disease, infection, injury and long-term denture wear can also wear bone away. The longer a gap is left, the more bone may be lost.",
        ],
      },
      {
        title: "Socket Preservation After an Extraction",
        body: [
          "Socket preservation is a graft placed directly into the empty socket at the time a tooth is removed. It helps hold the shape of the ridge while the area heals, which can make a future implant or bridge easier to place and better looking.",
        ],
      },
      {
        title: "What Is Ridge Augmentation?",
        body: [
          "Ridge augmentation rebuilds the height or width of the jaw ridge when bone has already been lost. Graft material is placed along the ridge and is usually covered with a protective membrane while it heals.",
          "Depending on how much bone is needed, implants may be placed at the same visit or after the graft has had time to mature. Your dentist will tell you which approach fits your case, or whether a specialist referral is the better option.",
        ],
      },
      {
        title: "What Are the Benefits of Bone Grafting?",
        body: [
          "A graft can make implant treatment possible for people who were told they did not have enough bone. It can also help keep the natural contour of the jaw and face, support nearby teeth and give a replacement tooth a more natural gum line.",
        ],
      },
      {
        title: "What Is Recovery Like?",
        body: [
          "Most people have some swelling and soreness for a few days, which is usually managed with cold packs and the pain relief your dentist recommends. Soft foods, gentle rinsing and avoiding smoking all help the site heal.",
          "The graft itself takes several months to fuse with your bone. Follow-up visits let the team check progress before the next step of treatment.",
        ],
      },
    ],
    related: [
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/sinus-lift", label: "Sinus Lift" },
      { href: "/cbct-scans", label: "CBCT Scans" },
    ],
    faqEyebrow: "Bone grafting questions",
    faqs: [
      {
        q: "Does everyone need a bone graft before an implant?",
        a: "No. Many patients have enough bone already. Your dentist checks bone height and width with X-rays or a 3D scan before recommending a graft.",
      },
      {
        q: "Is bone grafting painful?",
        a: "The area is numbed during treatment, so you should feel pressure rather than pain. Mild soreness afterward is common and usually eases within a few days.",
      },
      {
        q: "How long does a bone graft take to heal?",
        a: "Healing time varies with the size of the graft and your health, but it often takes several months before an implant can be placed.",
      },
      {
        q: "Can a graft be done at the same time as an extraction?",
        a: "Often, yes. Placing graft material in the socket right after an extraction is called socket preservation.",
      },
      {
        q: "What can affect how well a graft heals?",
        a: "Smoking, uncontrolled diabetes, some medications and poor oral hygiene can slow healing. Your dentist will review your health history before treatment.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "gum-grafting",
    metaTitle: "Gum Grafting in Feasterville, PA",
    metaDescription:
      "Gum grafting in Feasterville, PA: what causes gum recession, signs you may need a graft, how the procedure is done and what to expect while your gums heal.",
    crumb: "Gum Grafting",
    h1: "Gum Grafting in Feasterville, PA",
    lead: "Covering exposed roots and protecting teeth from further gum recession.",
    intro: {
      eyebrow: "Receding gums",
      title: "When Your Gums Start to Pull Back",
      text: "Gum recession can make teeth look longer, feel sensitive and become more prone to decay near the root. A gum graft adds healthy tissue where the gum line has worn away. Here is how it works and when it may help.",
    },
    topics: [
      {
        title: "What Is Gum Grafting?",
        body: [
          "Gum grafting is a minor surgical procedure that places healthy gum tissue over an area where the gums have receded. The new tissue covers exposed root surfaces and thickens the gum so it is better able to resist further recession.",
        ],
      },
      {
        title: "What Causes Gum Recession?",
        body: [
          "Gum disease is one of the most common causes. Plaque and tartar that build up along the gum line can inflame the gums and damage the tissue and bone that hold teeth in place.",
          "Brushing too hard, grinding or clenching, crooked teeth, tobacco use, injury and naturally thin gum tissue can also play a part. Finding the cause matters, because it helps prevent the recession from returning.",
        ],
      },
      {
        title: "Signs You May Need a Gum Graft",
        body: [
          "You may notice teeth that look longer than before, sensitivity to cold or sweets near the gum line, a notch you can feel at the base of a tooth, or gums that look uneven. Some people have no symptoms at all, which is why regular checkups are helpful.",
        ],
      },
      {
        title: "How Is Gum Grafting Done?",
        body: [
          "The area is numbed and any active gum disease is treated first. Tissue is then taken, often from the roof of the mouth, or a donor material is used, and it is secured over the exposed root with small stitches.",
          "There are several grafting techniques. Your dentist will explain which one suits the amount of recession you have, or tell you if a periodontist referral is the better option.",
        ],
      },
      {
        title: "Recovery and Aftercare",
        body: [
          "Expect some tenderness at the graft site, and at the palate if tissue was taken from there. Soft, cool foods, avoiding the area when brushing for a short time and following your rinse instructions all help healing.",
          "Most people return to normal routines within a few days, while the gum continues to mature over the following weeks. A soft toothbrush and a gentle technique help protect the result long term.",
        ],
      },
    ],
    related: [
      { href: "/periodontics", label: "Periodontics" },
      { href: "/laser-periodontal-therapy", label: "Laser Periodontal Therapy" },
      { href: "/gum-recontouring", label: "Gum Recontouring" },
    ],
    faqEyebrow: "Gum grafting questions",
    faqs: [
      {
        q: "Can receded gums grow back on their own?",
        a: "Gum tissue that has receded does not usually grow back by itself. Treatment can stop it from getting worse, and a graft can cover exposed roots.",
      },
      {
        q: "Does a gum graft hurt?",
        a: "The area is numbed during the procedure. Afterward, soreness is common for a few days and is usually manageable with the care your dentist recommends.",
      },
      {
        q: "How long does it take to heal?",
        a: "The surface often feels comfortable within one to two weeks, while the tissue keeps strengthening for several weeks after that.",
      },
      {
        q: "Will a gum graft reduce sensitivity?",
        a: "Covering an exposed root often reduces sensitivity in that area, though results vary from person to person.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "impacted-teeth",
    metaTitle: "Impacted Teeth in Feasterville, PA",
    metaDescription:
      "Impacted teeth in Feasterville, PA: what causes a tooth to stay trapped, warning signs, how it is diagnosed and the treatment options your dentist may suggest.",
    crumb: "Impacted Teeth",
    h1: "Impacted Teeth in Feasterville, PA",
    lead: "Finding and treating teeth that cannot come in the way they should.",
    intro: {
      eyebrow: "Trapped teeth",
      title: "When a Tooth Cannot Fully Come In",
      text: "Sometimes a tooth stays partly or completely under the gum or bone. This is called an impacted tooth. It is most common with wisdom teeth, but it can happen with other teeth too. Here is what to look for and how it is treated.",
    },
    topics: [
      {
        title: "What Is an Impacted Tooth?",
        body: [
          "A tooth is impacted when something blocks it from erupting into its normal position. Common reasons include a jaw that is too small for all the teeth, crowding, a tooth growing in at an angle, or extra gum or bone in the way.",
          "A tooth can be partially impacted, where part of it has broken through the gum, or completely impacted, where it stays fully covered by gum or bone.",
        ],
      },
      {
        title: "What Are the Symptoms of an Impacted Tooth?",
        body: [
          "Many impacted teeth cause no symptoms and are found on routine X-rays. When symptoms do appear, they can include pain or tenderness at the back of the mouth, swollen or bleeding gums, jaw stiffness, a bad taste or bad breath.",
        ],
      },
      {
        title: "Can an Impacted Tooth Affect Your Health?",
        body: [
          "A partly erupted tooth can trap food and bacteria under the gum, which may lead to infection, decay or gum disease. An impacted tooth can also press on the tooth next to it, and in some cases a fluid-filled cyst can form around it.",
          "Not every impacted tooth causes trouble, which is why your dentist will weigh the risks of removal against the risks of leaving it in place.",
        ],
      },
      {
        title: "How Is an Impacted Tooth Diagnosed?",
        body: [
          "Diagnosis starts with an exam and X-rays, often a panoramic image that shows the whole jaw. When the tooth sits close to a nerve or sinus, a 3D scan may be recommended to plan treatment more precisely.",
        ],
      },
      {
        title: "What Are the Treatment Options?",
        body: [
          "If an impacted tooth is not causing problems, monitoring it with regular X-rays may be reasonable. If it is causing pain, infection or damage, removal is often recommended. In some cases where the roots sit very close to a nerve, only the crown of the tooth is removed.",
          "Removal usually involves numbing the area, opening the gum and sometimes dividing the tooth into sections so it can be taken out gently. Your dentist will tell you if a specialist referral is the better option.",
        ],
      },
      {
        title: "Can Teeth Other Than Wisdom Teeth Be Impacted?",
        body: [
          "Yes. The upper canines (eye teeth) are the next most common. Instead of removing an impacted canine, the usual approach is to uncover the tooth and work with an orthodontist to guide it into place with braces.",
        ],
      },
    ],
    related: [
      { href: "/wisdom-teeth-removal", label: "Wisdom Teeth Removal" },
      { href: "/cbct-scans", label: "CBCT Scans" },
      { href: "/orthodontics", label: "Orthodontics" },
    ],
    faqEyebrow: "Impacted teeth questions",
    faqs: [
      {
        q: "Does every impacted tooth need to come out?",
        a: "No. Some can be watched over time if they are not causing problems. Your dentist will explain the pros and cons for your situation.",
      },
      {
        q: "What does a horizontally impacted wisdom tooth mean?",
        a: "It means the tooth is lying on its side and pushing toward the tooth in front of it. These teeth are more likely to cause problems and are often recommended for removal.",
      },
      {
        q: "What is recovery like after removing an impacted tooth?",
        a: "Swelling and soreness are common for a few days. Rest, soft foods and following your aftercare instructions help the area heal.",
      },
      {
        q: "What affects the cost of treatment?",
        a: "Cost depends on the tooth's position, how complex the removal is and the type of anesthesia used. Our team can give you an estimate before treatment begins.",
      },
      {
        q: "When should I call the office after surgery?",
        a: "Call if you have heavy bleeding, fever, swelling that worsens after a few days, or pain that is not controlled by your medication.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "periodontics",
    metaTitle: "Periodontics in Feasterville, PA",
    metaDescription:
      "Periodontics in Feasterville, PA: how gum disease is diagnosed and treated, from deep cleanings to gum surgery and grafting, plus the ongoing care that follows.",
    crumb: "Periodontics",
    h1: "Periodontics in Feasterville, PA",
    lead: "Care for the gums and bone that keep your teeth in place.",
    intro: {
      eyebrow: "Gum health",
      title: "Healthy Gums Hold Your Smile Together",
      text: "Your gums and the bone beneath them anchor every tooth in your mouth. When gum disease takes hold, it can quietly damage that support. Periodontal care focuses on finding gum problems early and treating them before teeth are at risk.",
    },
    topics: [
      {
        title: "What Is Periodontics?",
        body: [
          "Periodontics is the area of dentistry that deals with the gums and the bone supporting the teeth. It covers preventing, diagnosing and treating gum disease, as well as procedures that repair or replace gum and bone tissue.",
          "Gum health matters beyond the mouth too. Research has linked gum disease with conditions such as diabetes and heart disease, so keeping your gums healthy is part of looking after your overall health.",
        ],
      },
      {
        title: "How Is Gum Disease Diagnosed?",
        body: [
          "A periodontal exam measures the small space between each tooth and the gum, called a pocket. Deeper pockets, bleeding, gum recession and loose teeth can all point to gum disease. X-rays show whether the bone around the teeth has been affected.",
        ],
      },
      {
        title: "Scaling and Root Planing",
        body: [
          "Scaling and root planing is a deep cleaning that removes plaque and tartar from below the gum line and smooths the root surfaces so the gums can reattach. It is often the first step in treating gum disease and is done with the area numbed.",
        ],
      },
      {
        title: "Gum Grafting and Periodontal Surgery",
        body: [
          "When deep cleaning is not enough, other procedures may help. Pocket reduction surgery cleans deep pockets and reshapes the gum, regenerative treatment aims to rebuild lost bone and tissue, and gum grafting covers roots exposed by recession.",
          "Your dentist will tell you which treatment suits your condition, and whether a specialist referral is the better option.",
        ],
      },
      {
        title: "Can You Get Dental Implants After Gum Disease?",
        body: [
          "Often, yes. Gum disease needs to be under control first, and some patients need bone grafting to rebuild support. Healthy gums are also important for keeping implants in good condition over time.",
        ],
      },
      {
        title: "Why Is Maintenance Care Important?",
        body: [
          "Gum disease can return if plaque builds up again. Periodontal maintenance visits are usually scheduled more often than standard cleanings, so the team can check pocket depths and clean areas that are hard to reach at home.",
        ],
      },
    ],
    related: [
      { href: "/deep-teeth-cleaning", label: "Deep Teeth Cleaning" },
      { href: "/gum-grafting", label: "Gum Grafting" },
      { href: "/laser-periodontal-therapy", label: "Laser Periodontal Therapy" },
    ],
    faqEyebrow: "Periodontics questions",
    faqs: [
      {
        q: "What are the early signs of gum disease?",
        a: "Red, puffy or bleeding gums, bad breath that does not go away and gums that look like they are pulling back are common early signs.",
      },
      {
        q: "Can gum disease be reversed?",
        a: "Early gum disease, called gingivitis, can usually be reversed with professional cleaning and good home care. More advanced gum disease can be controlled, but lost bone does not usually return on its own.",
      },
      {
        q: "Is a deep cleaning painful?",
        a: "The area is numbed, so most people feel little discomfort during treatment. Gums may be tender for a few days afterward.",
      },
      {
        q: "How often will I need periodontal maintenance?",
        a: "Many patients are seen every three to four months, but your dentist will set a schedule based on how your gums respond.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "sedation-dentistry",
    metaTitle: "Sedation Dentistry in Feasterville, PA",
    metaDescription:
      "Sedation dentistry in Feasterville, PA: who it may help, the common types of dental sedation, how to prepare for your visit and what recovery usually involves.",
    crumb: "Sedation Dentistry",
    h1: "Sedation Dentistry in Feasterville, PA",
    lead: "Options to help you feel calmer and more comfortable during dental care.",
    intro: {
      eyebrow: "Comfortable care",
      title: "Dental Care Without the Dread",
      text: "Feeling nervous about the dentist is common, and it keeps many people from getting care they need. Sedation uses medication to help you relax during treatment. Here is an overview of the common options and what to ask before your visit.",
    },
    topics: [
      {
        title: "Who Might Benefit From Sedation?",
        body: [
          "Sedation may help people with dental anxiety, a strong gag reflex, sensitive teeth or difficulty sitting still, as well as patients having longer or more involved procedures such as wisdom tooth removal or implant surgery.",
          "It is not suitable for everyone. Some medical conditions, medications and pregnancy can affect whether sedation is safe, which is why a health review comes first.",
        ],
      },
      {
        title: "What Are the Common Types of Dental Sedation?",
        body: [
          "Nitrous oxide, often called laughing gas, is breathed in through a small mask and wears off quickly once it is stopped. Oral sedation uses a prescribed pill taken before the appointment to produce a deeper, drowsy calm.",
          "IV sedation delivers medication through a vein, so the level can be adjusted during treatment. General anesthesia puts you fully to sleep and is usually reserved for complex surgery or special situations. Our team will explain which options are available and suitable for you.",
        ],
      },
      {
        title: "How Is Sedation Different From General Anesthesia?",
        body: [
          "With most forms of sedation you stay awake or lightly drowsy and can still respond to the team, though you may remember little of the visit afterward. General anesthesia is different: you are completely unconscious and need closer monitoring of your breathing and vital signs.",
        ],
      },
      {
        title: "Is Sedation Dentistry Safe?",
        body: [
          "When patients are screened carefully and monitored during treatment, dental sedation is generally considered safe. Before your visit you will be asked about your health, medications, allergies and any past reactions to anesthesia.",
          "Children can also receive sedation in some cases, but dosing and safety steps differ from those for adults. Your dentist will explain what is appropriate for your child.",
        ],
      },
      {
        title: "How Do I Prepare for a Sedation Appointment?",
        body: [
          "Follow any fasting instructions exactly as given, take or pause medications only as your dentist directs, and wear comfortable clothing. For most types of sedation beyond nitrous oxide, you will need a responsible adult to drive you home and stay with you for a while.",
        ],
      },
      {
        title: "Side Effects and Recovery",
        body: [
          "Drowsiness, a dry mouth, mild nausea or a headache can occur and usually pass within hours. Plan to rest for the remainder of the day, avoid driving or making important decisions until the effects have fully worn off, and call the office if anything concerns you.",
        ],
      },
    ],
    related: [
      { href: "/wisdom-teeth-removal", label: "Wisdom Teeth Removal" },
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/impacted-teeth", label: "Impacted Teeth" },
    ],
    faqEyebrow: "Sedation questions",
    faqs: [
      {
        q: "Which types of sedation do you offer?",
        a: "Options depend on your health and the treatment planned. Our team will explain which choices are available and suitable for you during your consultation.",
      },
      {
        q: "Will I be asleep during treatment?",
        a: "With most sedation you stay awake but relaxed. General anesthesia is the option that puts you fully to sleep.",
      },
      {
        q: "Can I drive myself home?",
        a: "After nitrous oxide many people can, once your dentist confirms it is safe. After oral or IV sedation or general anesthesia, you will need someone to drive you.",
      },
      {
        q: "Do I still need a local anesthetic?",
        a: "Usually, yes. Sedation helps you relax, while the local anesthetic numbs the area being treated.",
      },
      {
        q: "How do I ask about sedation?",
        a: "Mention it when you book or call the office. We will review your health history and talk through the options before your treatment.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "sinus-lift",
    metaTitle: "Sinus Lift in Feasterville, PA",
    metaDescription:
      "Sinus lift in Feasterville, PA: why upper jaw bone may be too thin for implants, how a sinus lift adds bone, the treatment steps and aftercare tips.",
    crumb: "Sinus Lift",
    h1: "Sinus Lift in Feasterville, PA",
    lead: "Adding bone to the upper jaw so back teeth can be replaced with implants.",
    intro: {
      eyebrow: "Upper jaw implants",
      title: "Making Room for Implants in the Upper Jaw",
      text: "The upper back teeth sit just below the sinuses. When bone in that area is thin, there may not be enough height to hold a dental implant. A sinus lift adds bone beneath the sinus floor so an implant has solid support.",
    },
    topics: [
      {
        title: "What Is a Sinus Lift?",
        body: [
          "A sinus lift, also called sinus augmentation, is a type of bone graft for the upper back jaw. The thin membrane lining the floor of the sinus is gently raised, and bone graft material is placed in the space created underneath it.",
        ],
      },
      {
        title: "Why Might You Need a Sinus Lift?",
        body: [
          "After upper back teeth are lost, the bone often shrinks while the sinus can expand downward into the space. Gum disease, long-term tooth loss and the natural shape of some people's sinuses can all leave too little bone for an implant.",
          "Your dentist measures the available bone with X-rays or a 3D scan to see whether a sinus lift is needed.",
        ],
      },
      {
        title: "How Is the Sinus Lift Procedure Done?",
        body: [
          "Treatment begins with an exam and imaging to plan the graft. On the day of the procedure, the area is numbed, the gum is opened to reach the bone, the sinus membrane is lifted, and graft material is packed into the space before the gum is closed.",
          "The graft usually heals for several months before an implant is placed, although in some cases with enough existing bone the implant can go in at the same visit. Your dentist will tell you which approach fits your case, or whether a specialist referral is the better option.",
        ],
      },
      {
        title: "What Are the Benefits of a Sinus Lift?",
        body: [
          "A sinus lift can make implant treatment possible for patients who were told they lacked enough upper jaw bone. Added bone gives the implant a stable base, which supports chewing and helps the replacement tooth look natural at the gum line.",
        ],
      },
      {
        title: "Recovery and Aftercare",
        body: [
          "Mild swelling, bruising or a small nosebleed can happen in the first few days. To protect the graft, avoid blowing your nose, sneeze with your mouth open, skip straws and smoking, and take any medications exactly as prescribed.",
          "Call the office if you notice increasing pain, fever or a sense that graft material is coming out through your nose.",
        ],
      },
    ],
    related: [
      { href: "/bone-grafting", label: "Bone Grafting" },
      { href: "/dental-implants", label: "Dental Implants" },
      { href: "/cbct-scans", label: "CBCT Scans" },
    ],
    faqEyebrow: "Sinus lift questions",
    faqs: [
      {
        q: "Is a sinus lift painful?",
        a: "The area is numbed during the procedure. Most people describe some pressure and then mild soreness for a few days afterward.",
      },
      {
        q: "How long before I can get my implant?",
        a: "Often several months, so the graft can mature into solid bone. Sometimes the implant can be placed at the same time.",
      },
      {
        q: "Will a sinus lift affect my breathing or sinuses?",
        a: "The graft sits below the sinus lining, so it does not usually affect breathing. Some congestion or a stuffy feeling can occur while you heal.",
      },
      {
        q: "Does everyone getting upper implants need a sinus lift?",
        a: "No. It is only needed when there is not enough bone height under the sinus. Your dentist will check this on your scans.",
      },
    ],
    ctaTitle: CTA,
  },

  // ---------------------------------------------------------------------------------------------
  {
    slug: "wisdom-teeth-removal",
    metaTitle: "Wisdom Teeth Removal in Feasterville, PA",
    metaDescription:
      "Wisdom teeth removal in Feasterville, PA: signs of a problem wisdom tooth, types of impaction, what happens during extraction and tips for an easier recovery.",
    crumb: "Wisdom Teeth Removal",
    h1: "Wisdom Teeth Removal in Feasterville, PA",
    lead: "Checking and, when needed, removing third molars before they cause trouble.",
    intro: {
      eyebrow: "Third molars",
      title: "Do Your Wisdom Teeth Need to Come Out?",
      text: "Wisdom teeth usually appear in the late teens or early twenties. Some come in without trouble, but many do not have enough room. Here is how to recognize a problem wisdom tooth and what removal involves.",
    },
    topics: [
      {
        title: "What Are Wisdom Teeth?",
        body: [
          "Wisdom teeth are the third and last set of molars at the very back of the mouth. Most people have up to four, though some have fewer or none. Because they arrive last, there is often not enough space in the jaw for them to come in straight.",
        ],
      },
      {
        title: "What Are the Symptoms of an Impacted Wisdom Tooth?",
        body: [
          "Common signs include pain or pressure at the back of the jaw, swollen or tender gums, difficulty opening your mouth, a bad taste and bad breath. A partly erupted tooth can also lead to repeated gum infections around it.",
          "Some impacted wisdom teeth cause no symptoms but can still damage the neighboring molar or affect the bone over time, which is why regular X-rays are useful.",
        ],
      },
      {
        title: "What Are the Types of Wisdom Tooth Impaction?",
        body: [
          "A soft tissue impaction means the tooth has cleared the bone but is still covered by gum. A partial bony impaction means part of the tooth is still in the jawbone, and a complete bony impaction means it is fully encased in bone.",
          "Wisdom teeth can also be angled forward, backward, straight up or lying on their side. The position helps your dentist decide whether removal is recommended and how complex it will be.",
        ],
      },
      {
        title: "How Are Wisdom Teeth Removed?",
        body: [
          "The area is numbed with a local anesthetic, and sedation may be offered for comfort. A tooth that has fully come in can often be removed much like any other tooth. An impacted tooth may need a small opening in the gum and may be removed in sections.",
          "Your dentist will tell you whether your wisdom teeth can be removed in the office or if a specialist referral is the better option.",
        ],
      },
      {
        title: "Tips for an Easier Recovery",
        body: [
          "Bite on gauze as directed, rest for the first day, use cold packs for swelling and stick to soft foods. Avoid straws, smoking and vigorous rinsing for the first few days to protect the blood clot in the socket.",
          "Losing that clot too early can cause a painful condition called dry socket. Call the office if pain gets worse after a few days, or if you have fever, heavy bleeding or swelling that keeps increasing.",
        ],
      },
    ],
    related: [
      { href: "/impacted-teeth", label: "Impacted Teeth" },
      { href: "/sedation-dentistry", label: "Sedation Dentistry" },
      { href: "/emergency-dentist", label: "Emergency Dentist" },
    ],
    faqEyebrow: "Wisdom teeth questions",
    faqs: [
      {
        q: "Do all wisdom teeth need to be removed?",
        a: "No. Wisdom teeth that are healthy, fully erupted and easy to clean may be left in place and monitored at your checkups.",
      },
      {
        q: "What is the best age to have wisdom teeth removed?",
        a: "Removal is often easier in the late teens or early twenties, when roots are not fully formed, but your dentist will base timing on your X-rays.",
      },
      {
        q: "How long does recovery take?",
        a: "Many people feel much better within a few days, and the gums continue to heal over the following weeks.",
      },
      {
        q: "What can I eat after wisdom tooth removal?",
        a: "Start with soft, cool foods such as yogurt, smoothies eaten with a spoon, mashed potatoes and soup that is not too hot, then add more as you feel comfortable.",
      },
      {
        q: "Will I be awake during the procedure?",
        a: "With local anesthetic alone you stay awake but numb. Ask our team which sedation options are available if you would prefer to be more relaxed.",
      },
    ],
    ctaTitle: CTA,
  },
];
