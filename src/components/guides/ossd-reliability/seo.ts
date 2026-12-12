import type { Metadata } from "next";
import { guide as trGuide } from "./content";
import { guide as enGuide } from "./content-en";
import { isReliabilityPublished, reliabilityPublication, type ReliabilityPublication, type ReliabilityLocale, reliabilityLanguages, reliabilityImageFor } from "@/lib/ossd-reliability";

export function reliabilityMetadata(state: ReliabilityPublication = reliabilityPublication, locale: ReliabilityLocale = "tr"): Metadata {
  const guide = locale === "tr" ? trGuide : enGuide;
  const pageUrl = reliabilityLanguages[locale];
  const image = reliabilityImageFor(locale);
  const published = isReliabilityPublished(state);
  return {
    title: guide.metaTitle,
    description: guide.metaDescription,
    authors: [{name:guide.author,url:`https://www.catalysteducation.ca/${locale}/about`}],
    alternates: {canonical:pageUrl,languages:published ? reliabilityLanguages : {}},
    robots: published
      ? {index:true,follow:true,googleBot:{index:true,follow:true,"max-image-preview":"large","max-snippet":-1,"max-video-preview":-1}}
      : {index:false,follow:false},
    openGraph: {
      title:guide.ogTitle,description:guide.ogDescription,url:pageUrl,siteName:guide.author,
      type:"article",locale:locale === "tr" ? "tr_TR" : "en_CA",alternateLocale:[locale === "tr" ? "en_CA" : "tr_TR"],images:[image],
      ...(published ? {publishedTime:state.datePublished!,...(state.dateModified ? {modifiedTime:state.dateModified}: {})}: {}),
    },
    twitter:{card:"summary_large_image",title:guide.ogTitle,description:guide.ogDescription,images:[image]},
  };
}
