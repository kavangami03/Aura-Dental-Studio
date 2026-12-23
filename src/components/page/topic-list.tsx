import { CircleCheck, Phone } from "lucide-react";
import type { PageContent } from "@/content/types";
import { site } from "@/config/site";
import { Eyebrow } from "@/components/ui/eyebrow";
import Image, { type StaticImageData } from "next/image";

/**
 * The page's explanatory copy. Default ("guide"): a sticky heading column and a numbered list.
 * Pages without a separate intro use their first topic ("Understanding …") as the heading.
 * Under the intro, an "In this guide" card lists the topics as jump links (and ends with a call
 * row) and stays in view, so the column is not left empty beside a long list.
 */
export function TopicList({
  page,
  variant = "guide",
  photo,
}: {
  page: PageContent;
  /** Photo for the "cards" layout (see sectionPhoto in site-map.ts). */
  photo?: { src: StaticImageData; alt: string };
  /** Each menu has its own layout:
   * "guide"     sticky intro column + numbered list + "In this guide" card (Implant Services)
   * "cards"     centred header, photo beside a numbered list (Family Dentistry)
   * "editorial" centred header, photo + navy lead panel, topics in centred rows of 3 (About Us)
   * "board"     navy section, centred header, checklist blocks + call strip (Patient Info) */
  variant?: "guide" | "cards" | "editorial" | "board";
}) {
  const { intro, topics } = splitTopics(page);
  if (variant === "cards" && photo)
    return <TopicSplit intro={intro} topics={topics} photo={photo} />;
  if (variant === "editorial" && photo)
    return <TopicEditorial intro={intro} topics={topics} photo={photo} />;
  if (variant === "board") return <TopicBoard intro={intro} topics={topics} />;
  /* Long lists get the guide card; it (not the intro) stays in view, so it fits short screens. */
  const guide = topics.length > 2;

  return (
    <section
      id="overview"
      className="deco deco-letter-r scroll-mt-header border-t border-line section"
    >
      <div className="container-site grid grid-cols-12 gap-x-grid gap-y-12">
        <div className="col-span-5 max-bp1024:col-span-12">
          <div className={guide ? undefined : "sticky top-[calc(var(--spacing-header)+2rem)]"}>
            <Eyebrow>{intro.eyebrow || "What to know"}</Eyebrow>
            <h2 className="mt-5 type-h2">{intro.title}</h2>
            {intro.text && <p className="mt-6 type-lead">{intro.text}</p>}
          </div>

          {guide && (
            <nav
              aria-label="In this guide"
              className="sticky top-[calc(var(--spacing-header)+2rem)] mt-10 overflow-hidden rounded-card theme-brand max-bp1024:hidden"
            >
              <p className="px-7 pt-6 type-eyebrow text-eyebrow">In this guide</p>
              <ol className="mt-3 px-7 pb-4">
                {topics.map((t, i) => (
                  <li key={t.title} className="border-t border-line first:border-t-0">
                    <a
                      href={`#topic-${i + 1}`}
                      className="group flex items-baseline gap-4 py-2.5 text-copy transition-colors duration-300 hover:text-heading-em"
                    >
                      <span className="w-6 shrink-0 font-display text-eyebrow italic tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span className="type-small underline-offset-4 group-hover:underline">
                        {t.title}
                      </span>
                    </a>
                  </li>
                ))}
              </ol>
              <a
                href={site.phoneHref}
                className="group flex items-center justify-between gap-4 border-t border-line px-7 py-4"
              >
                <span className="type-small text-copy">Questions? Talk with our team</span>
                <span className="flex items-center gap-2 font-medium whitespace-nowrap text-ink transition-colors duration-300 group-hover:text-heading-em">
                  <Phone aria-hidden className="size-4 text-accent" />
                  {site.contact.phone}
                </span>
              </a>
            </nav>
          )}
        </div>

        {topics.length > 0 && (
          <ol className="col-span-7 border-b border-line max-bp1024:col-span-12">
            {topics.map((t, i) => (
              <li
                key={t.title}
                id={`topic-${i + 1}`}
                className="grid scroll-mt-header grid-cols-[5.5rem_1fr] gap-x-6 border-t border-line py-9 max-bp576:grid-cols-1 max-bp576:gap-y-3"
              >
                <span
                  aria-hidden
                  className="font-display text-h3 leading-none font-normal text-eyebrow italic tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h4">{t.title}</h3>
                  {t.body.map((para) => (
                    <p key={para.slice(0, 40)} className="mt-3 max-w-[62ch] type-body">
                      {para}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/** The intro block and the topics below it. Pages without an intro use their first topic. */
function splitTopics(page: PageContent) {
  const intro = page.intro ?? {
    eyebrow: "What to know",
    title: page.topics[0]?.title ?? page.crumb,
    text: page.topics[0]?.body.join(" ") ?? "",
  };
  return { intro, topics: page.intro ? page.topics : page.topics.slice(1) };
}

/**
 * Family Dentistry layout: a centred header, then a photo (sticky on desktop, with a small call
 * card) beside every topic as a numbered list with large gold numbers and hairlines. Everything
 * is visible. ≤1023px the photo becomes a wide banner above the list.
 */
function TopicSplit({
  intro,
  topics,
  photo,
}: {
  intro: NonNullable<PageContent["intro"]>;
  topics: PageContent["topics"];
  photo: { src: StaticImageData; alt: string };
}) {
  return (
    <section id="overview" className="scroll-mt-header border-t border-line section-sm">
      <div className="container-site">
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          <Eyebrow center>{intro.eyebrow || "What to know"}</Eyebrow>
          <h2 className="mt-5 type-h2">{intro.title}</h2>
          {intro.text && <p className="mt-4 type-lead max-w-4xl">{intro.text}</p>}
        </div>

        <div className="mt-10 grid grid-cols-12 gap-x-grid gap-y-8">
          <div className="col-span-5 max-bp1024:col-span-12">
            <figure className="sticky top-[calc(var(--spacing-header)+2rem)] overflow-hidden rounded-card max-bp1024:static">
              <div className="relative aspect-[4/5] max-h-[calc(100svh-var(--spacing-header)-4rem)] w-full max-bp1024:aspect-[16/9] max-bp576:aspect-[4/3]">
                <Image
                  src={photo.src}
                  alt={photo.alt}
                  fill
                  placeholder="blur"
                  sizes="(max-width: 1023px) 92vw, 40vw"
                  className="object-cover"
                />
              </div>
              <a
                href={site.phoneHref}
                className="absolute inset-x-4 bottom-4 flex items-center justify-between gap-4 rounded-card bg-canvas/95 px-5 py-4 transition-colors duration-300 hover:bg-canvas"
              >
                <span className="type-small text-copy">Questions about this?</span>
                <span className="flex items-center gap-2 font-medium whitespace-nowrap text-ink">
                  <Phone aria-hidden className="size-4 text-accent" />
                  {site.contact.phone}
                </span>
              </a>
            </figure>
          </div>

          <ol className="col-span-7 max-bp1024:col-span-12">
            {topics.map((t, i) => (
              <li
                key={t.title}
                id={`topic-${i + 1}`}
                className="grid scroll-mt-header grid-cols-[clamp(3.5rem,2.75rem+2vw,5.5rem)_minmax(0,1fr)] gap-x-4 border-b border-line py-[clamp(1.25rem,1rem+1vw,2rem)] first:border-t max-bp576:grid-cols-[3rem_minmax(0,1fr)]"
              >
                <span
                  aria-hidden
                  className="font-display text-[clamp(2.25rem,1.6rem+2vw,3.75rem)] leading-[0.9] text-eyebrow italic tabular-nums"
                >
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="type-h4">{t.title}</h3>
                  {t.body.map((para) => (
                    <p key={para.slice(0, 40)} className="mt-3 max-w-[62ch] type-body">
                      {para}
                    </p>
                  ))}
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}

type Intro = NonNullable<PageContent["intro"]>;

function CentredHeader({ intro }: { intro: Intro }) {
  return (
    <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
      <Eyebrow center>{intro.eyebrow || "What to know"}</Eyebrow>
      <h2 className="mt-5 type-h2">{intro.title}</h2>
      {intro.text && <p className="mt-4 type-lead max-w-4xl">{intro.text}</p>}
    </div>
  );
}

/**
 * About Us layout, a photo bento: a centred header, then a large photo beside a navy panel that
 * holds the first topic, then the other topics in rows of three with aligned tops and gold
 * hairlines. A short last row is centred, so there are never holes. 3 → 2 → 1 per row.
 */
function TopicEditorial({
  intro,
  topics,
  photo,
}: {
  intro: Intro;
  topics: PageContent["topics"];
  photo: { src: StaticImageData; alt: string };
}) {
  const [lead, ...rest] = topics;
  const num = (i: number) => String(i + 1).padStart(2, "0");
  return (
    <section id="overview" className="scroll-mt-header border-t border-line section-sm">
      <div className="container-site">
        <CentredHeader intro={intro} />

        <div className="mt-10 grid grid-cols-12 gap-[clamp(1rem,0.5rem+1vw,1.5rem)]">
          <figure className="relative col-span-7 min-h-[24rem] overflow-hidden rounded-card max-bp1024:col-span-12 max-bp1024:aspect-[21/9] max-bp1024:min-h-0 max-bp576:aspect-[4/3]">
            <Image
              src={photo.src}
              alt={photo.alt}
              fill
              placeholder="blur"
              sizes="(max-width: 1023px) 92vw, 56vw"
              className="object-cover"
            />
          </figure>
          {lead && (
            <article
              id="topic-1"
              className="col-span-5 scroll-mt-header rounded-card p-[clamp(1.5rem,0.75rem+2vw,3.25rem)] theme-brand max-bp1024:col-span-12"
            >
              <span
                aria-hidden
                className="block font-display text-[clamp(2.75rem,2rem+2.5vw,4.5rem)] leading-none text-eyebrow italic"
              >
                01
              </span>
              <h3 className="mt-4 type-h3">{lead.title}</h3>
              {lead.body.map((para) => (
                <p key={para.slice(0, 40)} className="mt-4 type-body">
                  {para}
                </p>
              ))}
            </article>
          )}
        </div>

        {rest.length > 0 && (
          <ol className="mt-[clamp(2.5rem,1.5rem+2vw,4rem)] flex flex-wrap justify-center gap-x-[clamp(1.5rem,0.75rem+2vw,3.5rem)] gap-y-[clamp(2rem,1.5rem+1.5vw,3.5rem)]">
            {rest.map((t, j) => (
              <li
                key={t.title}
                id={`topic-${j + 2}`}
                className="basis-[calc((100%-2*clamp(1.5rem,0.75rem+2vw,3.5rem))/3)] scroll-mt-header border-t-2 border-accent pt-5 max-bp1024:basis-[calc((100%-clamp(1.5rem,0.75rem+2vw,3.5rem))/2)] max-bp768:basis-full"
              >
                <div className="flex items-baseline gap-3">
                  <span
                    aria-hidden
                    className="font-display text-h4 leading-none text-eyebrow italic tabular-nums"
                  >
                    {num(j + 1)}
                  </span>
                  <h3 className="type-h4">{t.title}</h3>
                </div>
                {t.body.map((para) => (
                  <p key={para.slice(0, 40)} className="mt-3 max-w-[64ch] type-body">
                    {para}
                  </p>
                ))}
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}

/**
 * Patient Info layout, a practical checklist board: a navy section with a centred header,
 * topics as hairline-ruled blocks in two columns (an odd last block spans both), each led by a
 * gold check and a 01 / 06 count, and a call strip to close.
 */
function TopicBoard({ intro, topics }: { intro: Intro; topics: PageContent["topics"] }) {
  const odd = topics.length % 2 === 1;
  return (
    <section id="overview" className="scroll-mt-header section-sm theme-brand">
      <div className="container-site">
        <CentredHeader intro={intro} />

        <ol className="mt-10 grid grid-cols-2 border-t border-line max-bp992:grid-cols-1">
          {topics.map((t, i) => (
            <li
              key={t.title}
              id={`topic-${i + 1}`}
              className={`grid scroll-mt-header grid-cols-[auto_minmax(0,1fr)] gap-x-5 border-b border-line py-[clamp(1.5rem,1rem+1.25vw,2.5rem)] odd:pr-[clamp(1.5rem,0.5rem+2.5vw,4rem)] even:border-l even:pl-[clamp(1.5rem,0.5rem+2.5vw,4rem)] max-bp992:px-0! max-bp992:even:border-l-0 ${
                odd && i === topics.length - 1 ? "col-span-2 max-bp992:col-span-1" : ""
              }`}
            >
              <CircleCheck aria-hidden className="mt-1 size-7 text-accent max-bp576:size-6" />
              <div>
                <p className="type-eyebrow text-eyebrow tabular-nums">
                  {String(i + 1).padStart(2, "0")} / {String(topics.length).padStart(2, "0")}
                </p>
                <h3 className="mt-2 type-h4">{t.title}</h3>
                <div
                  className={
                    odd && i === topics.length - 1
                      ? "columns-2 gap-x-12 max-bp992:columns-1"
                      : undefined
                  }
                >
                  {t.body.map((para) => (
                    <p
                      key={para.slice(0, 40)}
                      className="mt-3 max-w-[66ch] break-inside-avoid type-body"
                    >
                      {para}
                    </p>
                  ))}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <a
          href={site.phoneHref}
          className="group mt-8 flex flex-wrap items-center justify-between gap-x-8 gap-y-3 rounded-card border border-line px-[clamp(1.25rem,0.75rem+1.5vw,2.5rem)] py-5 transition-colors duration-300 hover:bg-white/5"
        >
          <span className="type-lead text-copy">
            Questions about anything on this page? Call us.
          </span>
          <span className="flex items-center gap-3 font-display text-h4 whitespace-nowrap text-ink">
            <Phone
              aria-hidden
              className="size-5 text-accent transition-transform duration-500 ease-out-expo group-hover:-rotate-12"
            />
            {site.contact.phone}
          </span>
        </a>
      </div>
    </section>
  );
}
