import { getTranslations } from "next-intl/server";
import { GraduationCap, Users } from "lucide-react";
import { trustEvidence } from "@/lib/trust-evidence";

export async function DiplomaResponsibilities() {
  const t = await getTranslations("diplomaResponsibilities");
  return (
    <section aria-labelledby="diploma-responsibilities-title" className="bg-warm-100 py-12 md:py-16 border-t border-warm-300">
      <div className="container mx-auto px-4 md:px-6 max-w-[1280px]">
        <p className="text-xs font-semibold uppercase tracking-widest text-brand-500 mb-3">{t("eyebrow")}</p>
        <h2 id="diploma-responsibilities-title" className="scroll-mt-40 text-2xl md:text-3xl font-bold text-warm-800 max-w-3xl">{t("title")}</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mt-7">
          {([{key: "academic", icon: GraduationCap}, {key: "local", icon: Users}] as const).map(({key, icon: Icon}) => (
            <div key={key} className="rounded-2xl border border-warm-300 bg-white p-6 md:p-8">
              <Icon aria-hidden="true" className="h-6 w-6 text-brand-500 mb-4" />
              <h3 className="text-lg font-semibold text-warm-800">{t(`${key}Title`)}</h3>
              <ul className="mt-4 space-y-3 text-sm text-warm-700 leading-relaxed list-disc pl-5">
                {[1,2,3].map(n => <li key={n}>{t(`${key}${n}`)}</li>)}
              </ul>
            </div>
          ))}
        </div>
        <p className="mt-6 text-sm text-warm-700 leading-relaxed max-w-4xl">{t("scope")}</p>
        <a href={trustEvidence.authority} target="_blank" rel="noopener noreferrer" className="inline-block mt-3 text-xs font-medium text-brand-500 underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-brand-500">{t("source")}</a>
      </div>
    </section>
  );
}
