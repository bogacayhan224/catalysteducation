import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";
import { getLocale, getTranslations } from "next-intl/server";
import { guide as trGuide } from "@/components/guides/ossd-reliability/content";
import { guide as enGuide } from "@/components/guides/ossd-reliability/content-en";
import { isReliabilityPublished, reliabilityPublication, reliabilityPaths, reliabilityDateLabel } from "@/lib/ossd-reliability";

export async function FeaturedResearch() {
  // A draft must never be advertised, including in production server-rendered HTML.
  if (!isReliabilityPublished()) return null;
  const locale = await getLocale() === "en" ? "en" : "tr";
  const t = await getTranslations("featuredResearch");
  const guide = locale === "en" ? enGuide : trGuide;
  return (
    <section aria-labelledby="featured-research-title" className="bg-white border-t border-warm-300 py-10 md:py-14">
      <div className="container mx-auto px-4 md:px-6 max-w-[1280px]">
        <article className="grid grid-cols-1 md:grid-cols-[1fr_2fr] gap-6 md:gap-12 border-l-4 border-brand-500 bg-warm-100 p-6 md:p-9 rounded-r-2xl">
          <div>
            <BookOpen aria-hidden="true" className="h-6 w-6 text-brand-500 mb-3" />
            <p className="text-xs font-semibold uppercase tracking-widest text-brand-500">{t("eyebrow")}</p>
            <p className="text-sm text-warm-600 mt-3">{t("published")} <time dateTime={reliabilityPublication.datePublished!}>{reliabilityDateLabel(reliabilityPublication.datePublished!, locale)}</time></p>
            <p className="text-sm text-warm-600 mt-3">{t("byline")}</p>
          </div>
          <div>
            <h2 id="featured-research-title" className="text-xl md:text-2xl font-bold text-warm-800 leading-snug">{guide.title}</h2>
            <p className="mt-4 text-sm md:text-base text-warm-700 leading-relaxed">{t("description")}</p>
            <Link href={reliabilityPaths[locale]} className="inline-flex items-center gap-2 mt-5 font-semibold text-sm text-brand-500 underline underline-offset-4 hover:text-brand-600 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500">{t("cta")}<ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0" /></Link>
          </div>
        </article>
      </div>
    </section>
  );
}
