import { TurkishGuideCard } from "@/components/ui/TurkishGuideCard";
import { isReliabilityVisible, isReliabilityPublished, reliabilityPaths, reliabilityPublication, reliabilityDateLabel, type ReliabilityLocale } from "@/lib/ossd-reliability";
import { guide as trGuide } from "./content";
import { guide as enGuide } from "./content-en";

export function reliabilityGuideCard(locale: ReliabilityLocale = "tr") {
  const guide = locale === "tr" ? trGuide : enGuide;
  return {
    tag:guide.category,title:guide.title,description:guide.excerpt,href:reliabilityPaths[locale],
    readTime:`${guide.readingTimeMinutes} ${locale === "tr" ? "dk okuma" : "min read"}`,live:true,
    date:isReliabilityPublished() ? reliabilityDateLabel(reliabilityPublication.datePublished!, locale) : locale === "tr" ? "Taslak · Araştırma: 12 Aralık 2026" : "Draft · Research: December 12, 2026",
  };
}
export function RelatedReliabilityGuide({locale = "tr"}: {locale?: ReliabilityLocale}) {
  if (!isReliabilityVisible()) return null;
  return <section className="border-t border-warm-300 bg-white py-12"><div className="mx-auto max-w-[1280px] px-4 md:px-6">
    <h2 className="mb-6 text-2xl font-bold text-warm-800">{locale === "tr" ? "Akademik Güvenilirlik Rehberi" : "Academic Reliability Guide"}</h2>
    <div className="max-w-2xl"><TurkishGuideCard guide={reliabilityGuideCard(locale)} locale={locale} /></div>
  </div></section>;
}
