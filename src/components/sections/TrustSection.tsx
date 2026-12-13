import Link from "next/link";
import Image from "next/image";
import { getLocale, getTranslations } from "next-intl/server";
import { Landmark, History, GraduationCap, ShieldCheck, FileCheck2, Users, FileBadge, ExternalLink, ArrowRight } from "lucide-react";
import { trustEvidence } from "@/lib/trust-evidence";

const evidence = [
  { key: "public", icon: Landmark },
  { key: "history", icon: History },
  { key: "teachers", icon: GraduationCap },
  { key: "integrity", icon: ShieldCheck },
  { key: "records", icon: FileCheck2 },
  { key: "support", icon: Users },
] as const;
const linkStyle = "flex items-start sm:items-center gap-4 py-5 group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500";

export async function TrustSection() {
  const t = await getTranslations("trustSection");
  const locale = await getLocale() === "en" ? "en" : "tr";
  return (
    <section aria-labelledby="institutional-trust-title" className="w-full bg-white py-10 md:py-14 border-t border-warm-300">
      <div className="container mx-auto px-4 md:px-6 max-w-[1280px]">
        <div className="rounded-3xl bg-warm-200 p-4 sm:p-6 md:p-8">
          <div className="text-center max-w-5xl mx-auto mb-6 md:mb-8">
            <div className="flex justify-center mb-5">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-warm-200 bg-white px-4 py-1.5 shadow-sm">
                <Image src="/tvo-ilc-logo.svg" alt="TVO ILC" width={48} height={22} className="flex-shrink-0" loading="eager" />
                <span className="h-3 w-px bg-warm-200 flex-shrink-0" />
                <span className="text-xs text-warm-600 font-medium">{t("badge")}</span>
              </div>
            </div>
            <h2 id="institutional-trust-title" className="text-2xl md:text-3xl font-bold leading-tight text-brand-500">{t("title")}</h2>
            <p className="text-sm md:text-base text-warm-700 mt-3 leading-relaxed">{t("intro")}</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {evidence.map(({key, icon: Icon}) => (
              <div key={key} className="rounded-2xl border border-warm-300 bg-white p-5 md:p-6 min-w-0">
                <Icon aria-hidden="true" className="h-6 w-6 text-brand-500 mb-4" />
                <h3 className="font-semibold text-base md:text-lg text-warm-800">{t(`${key}Title`)}</h3>
                <p className="mt-2 text-sm text-warm-700 leading-relaxed">{t(`${key}Desc`)}</p>
              </div>
            ))}
          </div>
          <div className="mt-4 bg-white rounded-2xl px-5 md:px-6 divide-y divide-warm-300">
            <Link href={`/${locale}/diploma#diploma-responsibilities-title`} className={linkStyle}>
              <FileBadge aria-hidden="true" className="h-6 w-6 text-brand-500 shrink-0 mt-1 sm:mt-0" />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold text-base md:text-lg text-warm-800 group-hover:text-brand-500">{t("partnershipTitle")}</span>
                <span className="block text-sm text-warm-700 mt-1 leading-relaxed">{t("partnershipDesc")}</span>
              </span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-500 shrink-0 mt-1 sm:mt-0" />
            </Link>
            <a href={trustEvidence.authority} target="_blank" rel="noopener noreferrer" className={linkStyle}>
              <ExternalLink aria-hidden="true" className="h-6 w-6 text-brand-500 shrink-0 mt-1 sm:mt-0" />
              <span className="flex-1 min-w-0">
                <span className="block font-semibold text-base md:text-lg text-warm-800 group-hover:text-brand-500">{t("officialTitle")}</span>
                <span className="block text-sm text-warm-700 mt-1 leading-relaxed">{t("officialDesc")}</span>
              </span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-brand-500 shrink-0 mt-1 sm:mt-0" />
            </a>
          </div>
          <details className="mt-4 text-xs text-warm-600">
            <summary className="cursor-pointer w-fit underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500">{t("sourcesLabel")}</summary>
            <ul className="mt-3 space-y-2 list-disc pl-4 leading-relaxed">
              {(["history", "teachers", "learning"] as const).map(source => (
                <li key={source}><a href={trustEvidence[source]} target="_blank" rel="noopener noreferrer" className="text-brand-500 underline underline-offset-4">{t(`source${source}`)}</a></li>
              ))}
            </ul>
          </details>
        </div>
      </div>
    </section>
  );
}
