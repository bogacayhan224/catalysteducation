import * as tr from "./content";
import * as en from "./content-en";
import { isReliabilityPublished, reliabilityPublication, reliabilitySite, type ReliabilityPublication, type ReliabilityLocale, reliabilityLanguages, reliabilityImageFor } from "@/lib/ossd-reliability";

/** Only emit publication data when both approval and a genuine publication date are set. */
export function publicationSchema(state: ReliabilityPublication = reliabilityPublication, locale: ReliabilityLocale = "tr") {
  if (!isReliabilityPublished(state)) return null;
  const {guide, sections} = locale === "tr" ? tr : en;
  const pageUrl = reliabilityLanguages[locale];
  const image = reliabilityImageFor(locale);
  const organization = {"@id":`${reliabilitySite}/#organization`};
  const citation = Array.from(sections.at(-1)!.body.matchAll(/\[\*([^*]+)\*\]\((https?:\/\/[^)]+)\)/g),
    match=>({"@type":"CreativeWork",name:match[1],url:match[2]}));
  return {"@context":"https://schema.org","@graph":[
    {"@type":"Organization",...organization,name:guide.author,url:reliabilitySite,
      logo:{"@type":"ImageObject",url:`${reliabilitySite}/logo.png`}},
    {"@type":"Article","@id":`${pageUrl}#article`,url:pageUrl,
      headline:guide.title,description:guide.metaDescription,inLanguage:locale === "tr" ? "tr-TR" : "en-CA",articleSection:guide.category,
      author:organization,publisher:organization,mainEntityOfPage:{"@type":"WebPage","@id":pageUrl},
      image:{"@type":"ImageObject",url:image.url,width:image.width,height:image.height,caption:image.alt},datePublished:state.datePublished,
      ...(state.dateModified ? {dateModified:state.dateModified}: {}),
      timeRequired:`PT${guide.readingTimeMinutes}M`,citation,
      hasPart:sections.slice(1,-1).map(section=>({"@type":"WebPageElement","@id":`${pageUrl}#${section.id}`,name:section.title})),
    },
    {"@type":"BreadcrumbList","@id":`${pageUrl}#breadcrumb`,itemListElement:[
      {"@type":"ListItem",position:1,name:locale === "tr" ? "Ana Sayfa" : "Home",item:`${reliabilitySite}/${locale}`},
      {"@type":"ListItem",position:2,name:locale === "tr" ? "Rehberler" : "Guides",item:`${reliabilitySite}/${locale}/${locale === "tr" ? "rehberler" : "guides"}`},
      {"@type":"ListItem",position:3,name:guide.title,item:pageUrl},
    ]},
  ]};
}
