import { notFound } from "next/navigation";
import { ReliabilityArticleEn } from "@/components/guides/ossd-reliability/ArticleEn";
import { reliabilityMetadata } from "@/components/guides/ossd-reliability/seo";
import { isReliabilityVisible } from "@/lib/ossd-reliability";
export const metadata = reliabilityMetadata(undefined, "en");
export default async function Page({params}: {params:Promise<{locale:string}>}) {
  if (!isReliabilityVisible() || (await params).locale !== "en") notFound();
  return <ReliabilityArticleEn/>;
}
