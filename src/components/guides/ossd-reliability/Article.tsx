import type { ReactNode } from "react";
import Link from "next/link";
import { BookOpen, ShieldCheck, GraduationCap, FileCheck, ClipboardCheck, UserCheck, LibraryBig } from "lucide-react";
import { TurkishGuideCTA } from "@/components/sections/TurkishGuideCTA";
import { guide, sections } from "./content";
import styles from "./article.module.css";
import { publicationSchema } from "./schema";
import { isReliabilityPublished, reliabilityPublication, reliabilityDateLabel } from "@/lib/ossd-reliability";

function inline(text: string): ReactNode[] {
  return text.split(/(\*\*[^*]+\*\*|\*[^*]+\*|\[[^\]]+\]\(https?:\/\/[^)]+\)|\[\d+\])/g).map((part, i) => {
    const link = part.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
    if (link) return <a key={i} href={link[2]} target="_blank" rel="noopener noreferrer">{inline(link[1])}</a>;
    const ref = part.match(/^\[(\d+)\]$/);
    if (ref) return <a key={i} href={`#ref-${ref[1]}`} aria-label={`Kaynak ${ref[1]}`}>[{ref[1]}]</a>;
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
      return <div key={i} className={styles.table} tabIndex={0} role="region" aria-label="OSSD kavramları karşılaştırma tablosu"><table><thead><tr>{rows[0].map(cell=><th key={cell} scope="col">{inline(cell)}</th>)}</tr></thead><tbody>{rows.slice(1).map((row,n)=><tr key={n}>{row.map((cell,j)=><td key={j}>{inline(cell)}</td>)}</tr>)}</tbody></table></div>;
    }
    if (/^\d+\. /.test(block)) return <ol key={i} start={Number(block.match(/^\d+/)?.[0])}>{block.split("\n").map((line,j)=>{const n=line.match(/^(\d+)\. /)?.[1]; return <li key={j} id={bibliography?`ref-${n}`:undefined}>{inline(line.replace(/^\d+\. /,""))}{bibliography&&<> <a className={styles.back} href="#kaynak-atiflari" aria-label="İçindekilere dön">↑ İçindekiler</a></>}</li>;})}</ol>;
    if (block.startsWith("- ")) return <ul key={i}>{block.split("\n").map((line,j)=><li key={j}>{inline(line.slice(2))}</li>)}</ul>;
    return <p key={i}>{inline(block)}</p>;
  });
}
function AuditFigure() {
 return <figure className={styles.figure} aria-labelledby="audit-caption"><p className={styles.eyebrow}>Denetim kapsamı · 30 Kasım 2026</p><div className={styles.stat}><strong>438 <span>/ yaklaşık 779</span></strong><b>≈ %56,2</b></div><div className={styles.bar} aria-hidden="true"><span /></div><figcaption id="audit-caption">Haberde belirtilen denetimin hedeflediği okul sayısı / diploma verme yetkisi bulunan yaklaşık özel okul sayısı. <a href="#ref-2">Kaynak [2]</a></figcaption></figure>;
}
function RolesFigure() {
 const roles=[["Ontario hükümeti / Eğitim Bakanlığı","Kamu gözetimi ve eğitim politikaları"],["TVO","Ontario Educational Communications Authority"],["TVO ILC","Uzaktan eğitim ve kredi / diploma yetkisi"],["Catalyst Education","Yerel program desteği"]];
 return <figure className={styles.figure}><p className={styles.eyebrow}>Kurumsal roller</p><ol className={styles.roles}>{roles.map(([name,role])=><li key={name}><strong>{name}</strong><span>{role}</span></li>)}</ol><figcaption>Roller ve ilişkiler gösterilmiştir; şema doğrudan bir yönetim hiyerarşisi değildir. Catalyst Education’ın yerel destek rolü rehberdeki ortaklık açıklamasına dayanır. <a href="#ref-10">[10]</a></figcaption></figure>;
}
function AcademicFigure() {
 const cards=[[UserCheck,"Sertifikalı öğretmenler"],[BookOpen,"Bağımsız öğrenme"],[ClipboardCheck,"Aşamalı ödev"],[ShieldCheck,"Gözetmenli final"],[GraduationCap,"Akademik denklik"],[FileCheck,"Doğrulanabilir kayıtlar"]] as const;
 return <figure className={styles.figure}><p className={styles.eyebrow}>Akademik sürecin altı unsuru</p><div className={styles.cards}>{cards.map(([Icon,title])=><div key={title}><Icon aria-hidden="true" size={24}/><strong>{title}</strong></div>)}</div><figcaption><a href="#ref-11">[11]</a>–<a href="#ref-13">[13]</a>: eğitim politikaları ve kamuya açık Global öğrenme modeli. Global koşulları affiliate koşullarıyla aynı kabul edilmemelidir.</figcaption></figure>;
}
export function ReliabilityArticle() {
 const structuredData = publicationSchema();
 return <main className={styles.article}>
  {structuredData && <script type="application/ld+json" dangerouslySetInnerHTML={{__html: JSON.stringify(structuredData).replace(/</g, "\\u003c")}}/>}
  <article>
  <header className={styles.hero}><div className={styles.heroInner}>
   <nav aria-label="Sayfa yolu"><Link href="/tr">Ana Sayfa</Link><span> / </span><Link href="/tr/rehberler">Rehberler</Link><span> / Akademik Güvenilirlik</span></nav>
   <nav aria-label="Language"><Link href="/en/ossd-reliability-and-the-tvo-ilc-difference" hrefLang="en">English</Link></nav>
   <p className={styles.eyebrow}><LibraryBig aria-hidden="true" size={16}/> {guide.category}{!isReliabilityPublished() && " · Taslak / Yerel önizleme"}</p>
   <h1>{guide.title}</h1><p className={styles.excerpt}>{guide.excerpt}</p>
   <p className={styles.meta}>Catalyst Education · {guide.readingTimeMinutes} dk okuma · Araştırma tarihi: <time dateTime={guide.researchAsOf}>12 Aralık 2026</time>{isReliabilityPublished() && <> · Yayın tarihi: <time dateTime={reliabilityPublication.datePublished!}>{reliabilityDateLabel(reliabilityPublication.datePublished!)}</time>{reliabilityPublication.dateModified && <> · Güncelleme: <time dateTime={reliabilityPublication.dateModified}>{reliabilityDateLabel(reliabilityPublication.dateModified)}</time></>}</>}</p>
   <div className={styles.cover}><span>Araştırma rehberi / OSSD</span><p>Diplomanın adı kadar,<br/><strong>onu veren kurum da önemlidir.</strong></p><span>Kurumsal yapı · Akademik süreç · Doğrulanabilir kaynaklar</span></div>
  </div></header>
  <div className={styles.layout}>
   <aside><nav id="kaynak-atiflari" aria-label="İçindekiler" className={styles.toc}><strong>İçindekiler</strong><ol>{sections.slice(1).map(s=><li key={s.id}><a href={`#${s.id}`}>{s.title}</a></li>)}</ol></nav></aside>
   <div className={styles.body}>{sections.map((section,i)=><section key={section.id} id={section.id}>{i>0&&<h2>{section.title}</h2>}<Body text={section.body} bibliography={section.title==="Kaynakça ve referanslar"}/>{i===3&&<AuditFigure/>}{i===6&&<RolesFigure/>}{i===7&&<AcademicFigure/>}{section.title==="Kanada lise diploması hakkında daha fazla bilgi"&&<p><Link href="/tr/ossd-nedir">OSSD rehberi</Link> · <Link href="/tr/tvo-ve-tvo-ilc-nedir">TVO ve TVO ILC rehberi</Link> · <Link href="/tr/contact">Catalyst Education ile iletişim</Link></p>}</section>)}</div>
  </div></article><TurkishGuideCTA/></main>;
}
