import createMiddleware from "next-intl/middleware";
import { NextResponse, type NextRequest } from "next/server";
import { financialLiteracyPaths } from "@/lib/financial-literacy-paths";

import { isReliabilityVisible, isReliabilityPublished, reliabilitySlug, reliabilityPaths } from "@/lib/ossd-reliability";

const localize = createMiddleware({
  locales: ["en", "tr"],
  defaultLocale: "tr",
  localePrefix: "always",
});

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;
  // Both genuine translations share publication guards and canonical locale slugs.
  const englishSlug = reliabilityPaths.en.slice(4);
  const segments = pathname.split("/");
  const articleSlug = segments.find(segment => segment === reliabilitySlug || segment === englishSlug);
  if (articleSlug) {
    const suffix = pathname.split(articleSlug)[1].replace(/\/$/, "");
    if (!isReliabilityVisible() || !["", "/share-image"].includes(suffix)) {
      return new NextResponse("Not Found", {status:404,headers:{"X-Robots-Tag":"noindex, nofollow"}});
    }
    const locale = pathname.startsWith("/en/") ? "en" : pathname.startsWith("/tr/") ? "tr" : articleSlug === englishSlug ? "en" : "tr";
    const destination = reliabilityPaths[locale] + suffix;
    if (pathname.replace(/\/$/, "") !== destination) {
      const url = request.nextUrl.clone(); url.pathname = destination;
      return NextResponse.redirect(url, 308);
    }
    const response = localize(request);
    response.headers.delete("link");
    if (!isReliabilityPublished()) response.headers.set("X-Robots-Tag","noindex, nofollow");
    return response;
  }
  const trSlug = financialLiteracyPaths.tr.slice(3);
  const enSlug = financialLiteracyPaths.en.slice(3);
  const destination = pathname === trSlug || pathname === `/tr${enSlug}`
    ? financialLiteracyPaths.tr
    : pathname === enSlug || pathname === `/en${trSlug}`
      ? financialLiteracyPaths.en
      : undefined;

  if (destination) {
    const url = request.nextUrl.clone();
    url.pathname = destination;
    return NextResponse.redirect(url, 308);
  }

  const response = localize(request);
  if (pathname === financialLiteracyPaths.tr || pathname === financialLiteracyPaths.en) {
    // The localized pages declare the correct alternate slugs in their metadata.
    response.headers.delete("link");
  }
  return response;
}

export const config = {
  matcher: [
    "/((?!_next|studio|api|.*\\..*).*)"]
};
