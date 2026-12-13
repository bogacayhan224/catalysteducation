import { getTranslations } from "next-intl/server";
import { LeadForm } from "@/components/sections/LeadForm";

export async function AcademicReviewSection() {
  const t = await getTranslations("academicReview");
  return (
    <section id="academic-review" aria-labelledby="academic-review-title" className="scroll-mt-40 bg-warm-100 border-t border-warm-300 py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6 max-w-[1280px] grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-start">
        <div className="max-w-xl">
          <p className="text-xs font-semibold uppercase tracking-widest text-brand-500 mb-3">{t("eyebrow")}</p>
          <h2 id="academic-review-title" className="text-2xl md:text-3xl font-bold text-warm-800">{t("title")}</h2>
          <p className="mt-4 text-warm-700 leading-relaxed">{t("description")}</p>
          <p className="mt-5 text-sm text-warm-700 leading-relaxed border-l-2 border-brand-500 pl-4">{t("scope")}</p>
        </div>
        <div className="w-full max-w-lg"><LeadForm defaultProgramType="diploma" requireEmail requireGrade /></div>
      </div>
    </section>
  );
}
