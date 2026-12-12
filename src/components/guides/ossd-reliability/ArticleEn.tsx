import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck, GraduationCap, FileCheck, ClipboardCheck, UserCheck, LibraryBig } from "lucide-react";
import { TurkishGuideCTA } from "@/components/sections/TurkishGuideCTA";
import { guide, sections } from "./content-en";
import styles from "./article.module.css";
import { publicationSchema } from "./schema";
import { isReliabilityPublished, reliabilityPublication, reliabilityDateLabel } from "@/lib/ossd-reliability";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|\[\d+\])/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{inline(link[1])}</a>;
    const ref = part.match(/^\[(\d+)\]$/);
    if (ref) return <a key={i} href={`#ref-${ref[1]}`} aria-label={`Source ${ref[1]}`}>[{ref[1]}]</a>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2,-2)}</strong>;
    if (part.startsWith("*")) return <em key={i}>{part.slice(1,-1)}</em>;
    return part;
  });
}
function Body({ text, bibliography = false }: { text: string; bibliography?: boolean }) {
  return text.split(/\n\n+/).map((block, i) => {
    if (block.startsWith("### ")) return <h3 key={i}>{inline(block.slice(4))}</h3>;
    if (block.startsWith("|")) {
      const rows=block.split("\n").filter(row=>!/^\|[\s:|\-]+$/.test(row)).map(row=>row.split("|").slice(1,-1).map(cell=>cell.trim()));
      return <div key={i} className={styles.table} tabIndex={0} role="region" aria-label="OSSD terminology comparison table"><table><thead><tr>{rows[0].map(cell=><th key={cell} scope="col">{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,n)=><tr key={n}>{row.map((cell,j)=><td key={j}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    }
    if (/^\d+\. /.test(block)) return <ol key={i} start={Number(block.match(/^\d+/)?.[0])}>{block.split("\n").map((line,j)=>{const n=line.match(/^(\d+)\. /)?.[1]; return <li key={j} id={bibliography?`ref-${n}`:undefined}>{inline(line.replace(/^\d+\. /,""))}{bibliography&&<> <a className={styles.back} href="#source-citations" aria-label="Back to contents">↑ Contents</a></>}</li>;})}</ol>;
    if (block.startsWith("- ")) return <ul key={i}>{block.split("\n").map((line,j)=><li key={j}>{inline(line.slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(block)}</p>;
  });
}
function AuditFigure() {
 return <figure className={styles.figure} aria-labelledby="audit-caption"><p className={styles.eyebrow}>Inspection scope · November 30, 2026</p><div className={styles.stat}><strong>438 <span>/ approximately 779</span></strong><b>≈ 56.2%</b></div><div className={styles.bar} aria-hidden="true"><span /></div><figcaption id="audit-caption">Schools targeted by the inspection reported in the article / approximate number of private schools authorised to grant diplomas. <a href="#ref-2">Source [2]</a></figcaption></figure>;
}
function RolesFigure() {
 const roles=[["Ontario government / Ministry of Education","Public oversight and education policy"],["TVO","Ontario Educational Communications Authority"],["TVO ILC","Distance education and credit- / diploma-granting authority"],["Catalyst Education","Local programme support"]];
 return <figure className={styles.figure}><p className={styles.eyebrow}>Institutional roles</p><ol className={styles.roles}>{roles.map(([name,role])=><li key={name}><strong>{name}</strong><span>{role}</span></li>)}</ol><figcaption>This diagram shows roles and relationships, rather than a direct management hierarchy. Catalyst Education’s local support role is based on the partnership disclosure in this guide. <a href="#ref-10">[10]</a></figcaption></figure>;
}
function AcademicFigure() {
 const cards=[[UserCheck,"Certified teachers"],[BookOpen,"Independent learning"],[ClipboardCheck,"Sequential assignments"],[ShieldCheck,"Supervised final tests"],[GraduationCap,"Academic equivalency"],[FileCheck,"Verifiable records"]] as const;
 return <figure className={styles.figure}><p className={styles.eyebrow}>Six elements of the academic process</p><div className={styles.cards}>{cards.map(([Icon,title])=><div key={title}><Icon aria-hidden="true" size={24}/><strong>{title}</strong></div>)}</div><figcaption><a href="#ref-11">[11]</a>–<a href="#ref-13">[13]</a>: education policies and the publicly available Global learning model. Global requirements should not be assumed to be identical to affiliate requirements.</figcaption></figure>;
}
export function ReliabilityArticleEn() {
 const structuredData = publicationSchema(undefined, "en");
 return <main className={styles.article}>
  {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, "\\u003c")}}/>}
  <article>
  <header className={styles.hero}><div className={styles.heroInner}>
   <nav aria-label="Breadcrumb"><Link href="/en">Home</Link><span> / </span><Link href="/en/guides">Guides</Link><span> / Academic Reliability</span></nav>
   <nav aria-label="Language"><Link href="/tr/ossd-guvenilirligi-ve-tvo-ilc-farki" hrefLang="tr">Türkçe</Link></nav>
   <p className={styles.eyebrow}><LibraryBig aria-hidden="true" size={16}/> {guide.category}{!isReliabilityPublished() && " · Draft / Local preview"}</p>
   <h1>{guide.title}</h1><p className={styles.excerpt}>{guide.excerpt}</p>
   <p className={styles.meta}>Catalyst Education · {guide.readingTimeMinutes} min read · Research as of: <time dateTime={guide.researchAsOf}>December 12, 2026</time>{isReliabilityPublished() && <> · Published: <time dateTime={reliabilityPublication.datePublished!}>{reliabilityDateLabel(reliabilityPublication.datePublished!, "en")}</time>{reliabilityPublication.dateModified && <> · Updated: <time dateTime={reliabilityPublication.dateModified}>{reliabilityDateLabel(reliabilityPublication.dateModified, "en")}</time></>}</>}</p>
   <div className={styles.cover}><span>Research guide / OSSD</span><p>The name of a diploma matters,<br/><strong>and so does the institution behind it.</strong></p><span>Institutional structure · Academic process · Verifiable sources</span></div>
  </div></header>
  <div className={styles.layout}>
   <aside><nav id="source-citations" aria-label="Contents" className={styles.toc}><strong>Contents</strong><ol>{sections.slice(1).map(s=><li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol></nav></aside>
   <div className={styles.body}>{sections.map((section,i)=><section key={section.id} id={section.id}>{i>0&&<h2>{section.title}</h2>}<Body text={section.body} bibliography={section.title==="Sources and references"}/>{i===3&&<AuditFigure/>}{i===6&&<RolesFigure/>}{i===7&&<AcademicFigure/>}{section.title==="Learn more about the Canadian high school diploma"&&<p><Link href="/en/what-is-ossd">OSSD guide</Link> · <Link href="/en/what-is-tvo-and-tvo-ilc">TVO and TVO ILC guide</Link> · <Link href="/en/contact">Contact Catalyst Education</Link></p>}</section>)}</div>
  </div></article><TurkishGuideCTA locale="en" title="Ready to start your Canadian diploma journey?" description="Get a free assessment from our team and find out how the OSSD programme fits your student’s current education." whatsappLabel="Message us on WhatsApp"/></main>;
}
