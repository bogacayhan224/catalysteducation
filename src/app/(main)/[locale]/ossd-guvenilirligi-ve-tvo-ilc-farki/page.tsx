import { notFound } from "next/navigation";
import { ReliabilityArticle } from "@/components/guides/ossd-reliability/Article";
import { reliabilityMetadata } from "@/components/guides/ossd-reliability/seo";
import { isReliabilityVisible } from "@/lib/ossd-reliability";

export const metadata = reliabilityMetadata();
export default async function Page({params}: {params:Promise<{locale:string}>}) {
  if (!isReliabilityVisible() || (await params).locale !== "tr") notFound();
  return <ReliabilityArticle/>;
}
