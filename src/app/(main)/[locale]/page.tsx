import type { Metadata } from "next";
import { Suspense } from "react";
import { getLocale } from "next-intl/server";
import { ogImage } from "@/lib/og";
import { Hero } from "@/components/sections/Hero";
import { TrustSection } from "@/components/sections/TrustSection";
import { FeaturedResearch } from "@/components/sections/FeaturedResearch";
import { AcademicReviewSection } from "@/components/sections/AcademicReviewSection";
import { ValueProp } from "@/components/sections/ValueProp";
import { Process } from "@/components/sections/Process";
import { AudiencePathways } from "@/components/sections/AudiencePathways";
// import { CertificatesIntro } from "@/components/sections/CertificatesIntro";
import { TestimonialsSection } from "@/components/sections/TestimonialsSection";

const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://catalyst-education-web.vercel.app";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const isEn = locale === "en";
  const title = isEn
    ? "Canadian High School Diploma in Turkey | Catalyst Education"
    : "Kanada Lise Diploması (OSSD - Ontario Secondary School Diploma) Türkiye | Catalyst Education";
  const description = isEn
    ? "Explore the TVO ILC OSSD pathway from Türkiye with Catalyst Education: sourced research, local student support and a free academic preliminary review."
    : "Türkiye’den TVO ILC OSSD yolunu keşfedin. Catalyst Education ile kaynaklandırılmış rehberler, yerel öğrenci desteği ve ücretsiz akademik ön değerlendirme.";
  const url = `${SITE_URL}/${locale}`;

  return {
    title,
    description,
    alternates: {
      canonical: url,
      languages: { tr: `${SITE_URL}/tr`, en: `${SITE_URL}/en` },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: "Catalyst Education",
      type: "website",
      locale: isEn ? "en_US" : "tr_TR",
      images: ogImage(title),
    },
    twitter: { card: "summary_large_image", title, description, images: [ogImage(title)[0].url] },
  };
}

const orgSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Catalyst Education",
  url: SITE_URL,
  logo: `${SITE_URL}/logo.png`,
  description:
    "TVO ILC OSSD programı için yerel öğrenci desteği ve kaynaklandırılmış Kanada eğitim rehberleri sunan Catalyst Education.",
  contactPoint: {
    "@type": "ContactPoint",
    contactType: "customer support",
    availableLanguage: ["Turkish", "English"],
  },
};

export default async function Home() {
  const locale = await getLocale();
  const localizedOrgSchema = {
    ...orgSchema,
    description: locale === "en"
      ? "Catalyst Education provides local student support for the TVO ILC OSSD pathway and sourced guides to Canadian education."
      : orgSchema.description,
  };
  return (
    <div className="flex flex-col min-h-screen">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localizedOrgSchema) }}
      />
      <main className="flex-1">
        {/* Hero — diploma pathway and preliminary review offer */}
        <Hero />

        {/* Institutional evidence, then the published research guide */}
        <TrustSection />
        <FeaturedResearch />

        {/* 3. Value Props — diploma benefits */}
        <ValueProp />

        {/* 4. Process — how the diploma pathway works */}
        <Process />

        {/* 5. Student Outcomes / Testimonials — CMS-driven, fallback if empty */}
        <Suspense fallback={null}>
          <TestimonialsSection />
        </Suspense>

        {/* 6. Audience Pathways — 2-card segment selector */}
        <AudiencePathways />
        <AcademicReviewSection />

        {/* 6. Certificates Intro — Ontario Tech / Brilliant Catalyst programs */}
        {/* <CertificatesIntro /> */}
      </main>
    </div>
  );
}
