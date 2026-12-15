import type { PageContent } from "@/content/types";
import { Eyebrow } from "@/components/ui/eyebrow";

/**
 * The page's explanatory copy: a sticky heading column and a numbered list of topics.
 * Pages without a separate intro use their first topic ("Understanding …") as the heading.
 */
export function TopicList({ page }: { page: PageContent }) {
  const intro = page.intro ?? {
    eyebrow: "What to know",
    title: page.topics[0]?.title ?? page.crumb,
    text: page.topics[0]?.body.join(" ") ?? "",
  };
  const topics = page.intro ? page.topics : page.topics.slice(1);

  return (
    <section
      id="overview"
      className="deco deco-letter-r scroll-mt-header border-t border-line section"
    >
      <div className="container-site grid grid-cols-12 gap-x-grid gap-y-12">
        <div className="col-span-5 max-bp1024:col-span-12">
          <div className="sticky top-[calc(var(--spacing-header)+2rem)]">
            <Eyebrow>{intro.eyebrow || "What to know"}</Eyebrow>
            <h2 className="mt-5 type-h2">{intro.title}</h2>
            {intro.text && <p className="mt-6 type-lead">{intro.text}</p>}
          </div>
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
