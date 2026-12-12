# OSSD rehberi — İngilizce sürüm ve iki dilli teslim

12 Aralık 2026. Kullanıcının İngilizce çeviri, kart ve tüm karşılıklarını ekleme talebi uygulandı. Bu belge önceki “İngilizce hazırlanmadı” kayıtlarının güncel karşılığıdır.

## İngilizce içerik

- Başlık: **A New Era for the Canadian High School Diploma: OSSD Reliability and the Importance of Choosing the Right Institution**.
- Giriş, 9 ana bölüm, tablo, 10 soruluk liste, sonuç, daha fazla bilgi bölümü, kaynakça ve editoryal açıklama çevrildi.
- Mevcut Türkçe sürümdeki editoryal düzeltmeler esas alındı. Eski partnerlik sayfası, kaldırılan özel teyit cümleleri ve PDF sayfa notları geri eklenmedi.
- 13 kaynağın orijinal İngilizce başlıkları ve URL’leri aynı bırakıldı. Bibliyografik açıklamalar ve tarihler çevrildi. Kaynaklar yeniden araştırılmış veya şirket içi onaylar alınmış sayılmaz.
- Üç bilgi grafiği, istatistik biçimi (56.2%), kaynak başvuruları, tablo erişilebilirlik metni, breadcrumb, içindekiler, kaynaklara geri dönüş, CTA ve tarih etiketleri İngilizceleştirildi.
- İngilizce Guides kartı ilk sırada. İngilizce Finansal Okuryazarlık ve TVO ILC rehberlerinden ilgili rehber bağlantıları eklendi.
- Türkçe ve İngilizce sürümler mevcut yerel yayın durumunu ve 12 Aralık 2026 yayın tarihini paylaşır. Canlı deployment yapılmadı.

## SEO ve dil yönlendirmeleri

- Her dilin kendine ait canonical, title, description, OG/Twitter ve özgün 1200×630 paylaşım görseli var.
- İki makalede gerçek karşılıklı tr/en hreflang ve görünür dil bağlantıları var. Navbar’ın mevcut dil değiştirme davranışı bu slug’lar için 308 canonical yönlendirmeleriyle doğru çeviriye ulaşıyor; kullanıcıya ait Navbar dosyası değiştirilmedi.
- Article/Organization/BreadcrumbList şeması dil, başlık, bölüm anchor’ları, kaynakça ve görsel açısından ilgili sürümle eşleşiyor. Her dilde 13 citation var.
- Sitemap iki dilin URL’lerini birer kez ve iki hreflang alternatifiyle içeriyor. Her iki rehber hub’ının lastModified bilgisi de yayın durumuna bağlı.
- Draft, eksik/geçersiz tarih ve güncelleme tarihi korumaları iki dilde geçerli olmaya devam ediyor; şu an kullanıcı talebi doğrultusunda yayın durumu açık.

## Kontroller

- Final `npm run build`: başarılı, TypeScript aşaması başarılı.
- `npx tsc --noEmit --incremental false`: başarılı.
- Değişen dosyaların ESLint kontrolü ve `git diff --check`: başarılı.
- `node scripts/check-ossd-publication.mjs`: başarılı. İki dilin paragraf sayıları, bölüm başına referans dizisi, 10 soru, tablo yapısı, 13 kaynak URL’si, metadata, şema ve sitemap karşılıkları test ediliyor. Draft/boş-geçersiz tarih senaryoları yalnız bellekte çalışıyor.
- Production-mode HTTP: TR/EN makale, iki görsel, iki hub, İngilizce iki backlink ve ilgili iç linkler 200. Yanlış dildeki slug’lar 308 ile gerçek çevrilmiş slug’a yönleniyor.
- Production sitemap: iki makale için birer kayıt, her kayıtta iki dil alternatifi.
- Tarayıcı: İngilizce html lang=en; tek H1, 13 kaynak, eksik anchor yok, güvensiz harici bağlantı yok. Navbar ve makale içi dil geçişleri, kaynak anchor’ı çalışıyor.
- Responsive: 320/390/768/1440 px İngilizce makalede yatay taşma yok; 320 px Guides kartı taşmıyor; mobil tablo kendi içinde kayıyor.
- İngilizce paylaşım görseli PNG olarak üretildi ve görsel olarak incelendi.
- Önceki genel repository lint kontrolünde kapsam dışı 81 hata / 3 uyarı bulunuyordu. Bu turda değişen dosyalar temiz; genel repository için tüm sorunlar giderildi iddiası yoktur.

## Yerel adresler

Geliştirme sunucusu, mevcut port:

- http://127.0.0.1:3319/en/ossd-reliability-and-the-tvo-ilc-difference
- http://127.0.0.1:3319/en/guides
- http://127.0.0.1:3319/tr/ossd-guvenilirligi-ve-tvo-ilc-farki

Final iki dilli production build:

- http://127.0.0.1:3323/en/ossd-reliability-and-the-tvo-ilc-difference
- http://127.0.0.1:3323/en/guides
- http://127.0.0.1:3323/en/ossd-reliability-and-the-tvo-ilc-difference/share-image
- http://127.0.0.1:3323/tr/ossd-guvenilirligi-ve-tvo-ilc-farki
- http://127.0.0.1:3323/sitemap.xml

Komut: `npm run start -- --hostname 127.0.0.1 --port 3323`. Daha eski 3322 örneği bu yeni çeviriden önce başlatılmıştır; güncel iki dilli production incelemesinde 3323 kullanılmalıdır.

## Eklenen/değişen dosyalar

Yeni:

- `src/components/guides/ossd-reliability/content-en.ts`
- `src/components/guides/ossd-reliability/ArticleEn.tsx`
- `src/app/(main)/[locale]/ossd-reliability-and-the-tvo-ilc-difference/page.tsx`
- `src/app/(main)/[locale]/ossd-reliability-and-the-tvo-ilc-difference/share-image/route.tsx`
- `docs/ossd-english-local-review.md`

Mevcut rehber altyapısına sınırlı güncellemeler:

- `src/lib/ossd-reliability.ts`: iki dilin yolları, görseli, tarih biçimi, sitemap alternatifleri.
- `src/components/guides/ossd-reliability/seo.ts`, `schema.ts`, `RelatedGuide.tsx`: dil parametreli üretim.
- `src/components/guides/ossd-reliability/Article.tsx`: İngilizce sürüme görünür bağlantı.
- `src/app/(main)/[locale]/guides/page.tsx`: yeni İngilizce kart.
- `src/app/(main)/[locale]/what-is-tvo-and-tvo-ilc/page.tsx`: ilgili rehber bağlantısı.
- `src/components/guides/financial-literacy/Article.tsx`: iki dilde ilgili rehber.
- `src/app/sitemap.ts`, `src/middleware.ts`: gerçek dil karşılıkları.
- `scripts/check-ossd-publication.mjs`: iki dilli doğrulama.

Ana sayfa, mevcut Navbar değişiklikleri, analytics ve kullanıcıya ait diğer değişiklikler korundu. Yeni bağımlılık, üçüncü taraf görsel veya PDF eklenmedi. Git add/stage, commit, push, PR ve deployment yapılmadı.
