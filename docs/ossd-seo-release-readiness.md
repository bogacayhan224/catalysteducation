> Güncel durum: Kullanıcının sonraki talebiyle draft kaldırıldı ve yayın tarihi dolduruldu. Bu belge önceki aşamanın kaydıdır; güncel testler ve aktarım listesi için [ossd-release-handoff.md](./ossd-release-handoff.md) dosyasını esas alın.

# OSSD rehberi — SEO/GEO ve yayın hazırlığı

12 Aralık 2026 · Yalnız localhost · **Henüz yayınlanmadı**

## Talimatların yeniden değerlendirilmesi

`AGENTS.md`, paket README’si, CODEX-TASK.md, kaynak metin/metadata ve mevcut rehberler yeniden incelendi. Sonraki kullanıcı düzeltmeleri ilk dosyadaki metin kurallarının önüne geçer: partnerlik kaynağı kaldırılmıştır, 13 kaynak vardır, PDF sayfa notları ve istenen uyarı cümleleri geri getirilmemiştir. Ana sayfa ve analytics değişmedi. Yeni bağımlılık, ticari PDF, üçüncü taraf görsel, commit, push, PR veya deployment yoktur.

## Hazırlanan altyapı

- `src/lib/ossd-reliability.ts`: Bu rehbere özel merkezi yayın durumu, gerçek tarih doğrulaması, canonical ve görsel adresleri. Şu an `draft: true`, `datePublished: null`, `dateModified: null`. Draft kapatılsa bile geçerli, saat dilimli yayın tarihi verilmeden production açılmaz. Güncelleme tarihi yayın tarihinden önce olamaz. Araştırma tarihi yayın tarihi olarak kullanılmaz.
- `src/components/guides/ossd-reliability/seo.ts`: Title, description, kurumsal yazar bağlantısı, www canonical, article OG ve Twitter, 1200×630 özgün görsel, Türkçe locale. Sahte İngilizce hreflang yok. Yayında index/follow ve büyük görsel önizlemesi; taslakta noindex/nofollow. OG yayın/güncelleme tarihleri gerçek durumla aynı kaynaktan gelir.
- `schema.ts`: Birbiriyle @id üzerinden ilişkili Article, Organization ve BreadcrumbList. 13 gerçek kaynak için citation; makale bölümleri için görünür başlıklarla aynı fragment adreslerine hasPart; süre ve aynı paylaşım görseli. Taslakta JSON-LD yayınlanmaz. FAQ, rating veya uydurma uzman/yazar eklenmedi.
- Makale sayfası: Yayın durumuna göre taslak etiketi ve görünür yayın/güncelleme tarihleri. Başlıklar, kaynaklar, tablo ve mevcut editoryal kapsam korunur.
- `share-image/route.tsx`: Özgün tipografik PNG, 1200×630. Dış servise/veri indirmeye ihtiyaç duymadan Next ImageResponse ile üretilir. Taslak production’da görsel route’u da 404 verir; public klasörüne taslak içerik eklenmez.
- `src/app/sitemap.ts`: Yayın koşulu sağlandığında rehber URL’si tek kez eklenir. Gerçek yayın/güncelleme tarihi lastModified olur. Türkçe Rehberler hub’ının lastModified değeri de aynı tarihle güncellenir. İngilizce karşılık icat edilmez. Şu an taslak olduğu için XML’de URL yoktur.
- `src/middleware.ts`: Route, dil, paylaşım görseli ve X-Robots-Tag aynı yayın koşuluna bağlı. Taslak Türkçe geliştirme ortamında açık; production ve İngilizce adres 404. Yayın sonrası Türkçe sayfa erişimi hazırdır.
- `RelatedGuide.tsx`: Kart tarihini ve görünürlüğünü aynı koşuldan alır. Finansal Okuryazarlık ve TVO/TVO ILC rehberlerine ilgili rehber bağlantıları eklendi. Draft production’da bu bağlantılar üretilmez. Önceki rehber sıralaması değişmedi; ana sayfaya kart eklenmedi.
- Mevcut robots.txt’nin allow ve sitemap bildirimi doğrulandı; diğer sayfaların taranmasını etkileyecek genel robots değişikliği yapılmadı.

## GEO yaklaşımı

İçerik HTML olarak sunulur; soru biçiminde bölüm başlıkları, kavram tablosu, 10 soruluk liste, anlaşılır kurumsal roller, görünür araştırma tarihi, çıkar ilişkisi açıklaması ve kaynak anchor’ları korunur. Bölüm adresleri yapılandırılmış verilerle eşleşir. Gizli özetler, anahtar kelime doldurma, uydurma FAQ, AI botlarına özel istisna veya index garantisi eklenmedi.

Google’ın [generative AI arama rehberi](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) doğrultusunda temel SEO, okunabilir içerik, iç bağlantılar ve doğru kaynaklandırma esas alındı. [Article rehberi](https://developers.google.com/search/docs/appearance/structured-data/article) doğrultusunda görünür içerikle uyumlu yazar, görsel ve gerçek yayın tarihleri hazırlandı. Bu çalışma AI alıntısı veya sıralama garantisi değildir.

## Doğrulama

| Kontrol | Sonuç |
| --- | --- |
| `node scripts/check-ossd-publication.mjs` | Başarılı. Taslak, eksik/geçersiz/takvim dışı tarih, onaylı yayın ve geriye tarihli güncelleme senaryoları; metadata, 13 citation, Article/BreadcrumbList/Organization ve sitemap tutarlılığı doğrulandı. Yayın senaryosu yalnız bellekte çalışır; gerçek draft dosyası değiştirilmez. |
| Görevde değişen dosyaların ESLint kontrolü | Başarılı, hata/uyarı yok. |
| `npm run build` | Son sürüm başarılı, exit 0; TypeScript aşaması başarılı. |
| `npx tsc --noEmit --incremental false` | Başarılı. |
| `git diff --check` | Başarılı. |
| `npm run lint` | Önceki kapsam dışı 81 hata ve 3 uyarı devam ediyor. Bu görevde değiştirilen dosyalar temiz. |
| Development makale / görsel / liste / iki backlink | HTTP 200; kart ve bağlantılar mevcut; görsel PNG, 56 KB civarı, görsel olarak incelendi. |
| Production-mode makale / İngilizce karşılık / görsel | HTTP 404, noindex/nofollow header. |
| Production-mode liste / iki backlink / sitemap | HTTP 200; yeni taslak slug’ı HTML/XML’de bulunmuyor. |
| robots.txt | HTTP 200; www production sitemap adresi mevcut. |
| Tarayıcı | Canonical doğru; yeni og:image adresi doğru; noindex/nofollow; hreflang yok; taslak JSON-LD yok; tek H1, 13 kaynak, eksik anchor yok, PDF sayfa notu yok. |
| Console | Makaleye ilişkin hata görülmedi. Mevcut ortak html scroll-behavior için Next.js uyarısı var; kullanıcıya ait ortak layout değiştirilmedi. |

Mevcut kullanıcı değişiklikleri bu turun başındaki dosya özetleriyle karşılaştırıldı. Ana sayfa, mesajlar, ortak layout ve analytics dosyaları korunmuştur. Yalnız yukarıda belirtilen rehber/SEO dosyaları değişti.

## Yerel inceleme

- http://127.0.0.1:3319/tr/ossd-guvenilirligi-ve-tvo-ilc-farki
- http://127.0.0.1:3319/tr/ossd-guvenilirligi-ve-tvo-ilc-farki/share-image
- http://127.0.0.1:3319/tr/rehberler
- `npm run dev -- --hostname 127.0.0.1 --port 3319`
- Production-mode koruma testi: `npm run start -- --hostname 127.0.0.1 --port 3321` (deployment değildir).

## Yayın onayından sonra uygulanacak adımlar

1. Şirket içi güncel affiliate yetkisi, Türkiye programı sınav/mezuniyet/transkript prosedürleri ve Bristol/Sydney kapsam teyitlerini tamamlayın. Mevcut açıklamalar bir kabul garantisi oluşturmaz. Önceki kaynak erişim belirsizlikleri için `ossd-reliability-local-review.md` raporundaki kayıtları kullanın; bu SEO turunda dış kaynakların tümü yeniden doğrulanmadı.
2. Açık yayın onayıyla `reliabilityPublication` içinde draft kapatılır, gerçek ilk yayın zamanı ISO 8601 ve saat dilimiyle girilir. İlk yayında dateModified null bırakılabilir. ResearchAsOf ayrı kalır.
3. Kontrol script’i şu anda checked-in draft güvenliğini zorunlu kılar. Yayın onayında script’in başlangıç beklentisi de onaylı yayın durumuna uyarlanmalıdır; test matrisi korunmalıdır. Ardından lint, typecheck, build ve production-mode testleri tekrarlanır.
4. Gerçek production-mode HTML’de tarih, index/follow, JSON-LD, OG image, tek sitemap kaydı ve iki backlink kontrol edilir. Açıklanan onaylı yayın senaryosu şimdilik yalnız bellek testidir; yayındaki site doğrulaması değildir.
5. Kullanıcı ayrıca yetkilendirirse commit/push/deploy yapılır. Canlı URL’nin 200, görselin 200, robots ve canonical’ın doğru olduğu doğrulanır. Canlı ortamda Google Rich Results Test/URL Inspection ve Search Console sitemap kontrolü yapılır. Bu turda Search Console’a gönderim veya canlı indeksleme talebi yapılmadı.

Bu dosya önceki yerel raporun SEO/yayın altyapısıyla ilgili ileriye dönük notlarının güncel karşılığıdır.
