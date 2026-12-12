/** Publication is a separate, explicitly approved step. Never infer a date from researchAsOf. */
export interface ReliabilityPublication {
  draft: boolean;
  datePublished: string | null;
  dateModified: string | null;
}
export const reliabilityPublication: ReliabilityPublication = {
  draft: false,
  datePublished: "2026-12-12T22:25:57+03:00",
  dateModified: null,
};
export const reliabilitySite = "https://www.catalysteducation.ca";
export const reliabilitySlug = "ossd-guvenilirligi-ve-tvo-ilc-farki";
export type ReliabilityLocale = "tr" | "en";
export const reliabilityPaths = {tr: `/tr/${reliabilitySlug}`, en: "/en/ossd-reliability-and-the-tvo-ilc-difference"} as const;
export const reliabilityLanguages = {tr: reliabilitySite + reliabilityPaths.tr, en: reliabilitySite + reliabilityPaths.en};
export const reliabilityPath = `/tr/${reliabilitySlug}`;
export const reliabilityUrl = reliabilitySite + reliabilityPath;
export const reliabilityImagePath = `${reliabilityPath}/share-image`;
export const reliabilityImage = {
  url: reliabilitySite + reliabilityImagePath,
  width: 1200,
  height: 630,
  alt: "OSSD güvenilirliği — Diplomanın adı kadar, onu veren kurum da önemlidir. Catalyst Education araştırma rehberi.",
};
function validDate(value: string | null): value is string {
  return value !== null && /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}(?:Z|[+-]\d{2}:\d{2})$/.test(value) && Number.isFinite(Date.parse(value)) && new Date(`${value.slice(0, 10)}T00:00:00Z`).toISOString().slice(0, 10) === value.slice(0, 10);
}
export function isReliabilityPublished(state = reliabilityPublication): boolean {
  return !state.draft && validDate(state.datePublished) &&
    (state.dateModified === null || (validDate(state.dateModified) && Date.parse(state.dateModified) >= Date.parse(state.datePublished)));
}
export function isReliabilityVisible(environment = process.env.NODE_ENV, state = reliabilityPublication): boolean {
  return environment === "development" || isReliabilityPublished(state);
}
export function reliabilityImageFor(locale: ReliabilityLocale = "tr") {
  return {...reliabilityImage, url: reliabilityLanguages[locale] + "/share-image",
    alt: locale === "tr" ? reliabilityImage.alt : "OSSD reliability — The institution behind a diploma matters as much as its name. A Catalyst Education research guide."};
}
export function reliabilitySitemapEntries(state = reliabilityPublication) {
  if (!isReliabilityPublished(state)) return [];
  return Object.values(reliabilityPaths).map(path => ({url: reliabilitySite + path,
    lastModified: new Date((state.dateModified ?? state.datePublished)!), changeFrequency: "monthly" as const,
    priority: 0.8, alternates: {languages: reliabilityLanguages}}));
}
export function reliabilityDateLabel(value: string, locale: ReliabilityLocale = "tr") {
  return new Intl.DateTimeFormat(locale === "tr" ? "tr-TR" : "en-CA", {day:"numeric",month:"long",year:"numeric",timeZone:"Europe/Istanbul"}).format(new Date(value));
}
