> Commit öncesi son doğrulama: Tasarım denemesi kullanıcı talebiyle kaldırıldı; yalnız 26 rehber/entegrasyon dosyası aktarım kapsamındadır. Ana sayfa, mesajlar, footer, ortak stiller ve diğer iç sayfa tasarımları son push ile aynıdır. Navbar farkı yalnız yeni iki rehberin kompakt menüsü ve dil geçişidir. Final npm run build/TypeScript, hedefli lint, yayın testleri ve 3324 portunda iki dilli HTTP testleri başarılıdır. Güncel production-mode localhost portu 3324’tür; önceki raporlardaki 3322/3323 önceki inceleme örnekleridir. Kaynak/deployment geçmişi kayıtları tarihsel notlardır. Aktarım hedefi origin/main; Vercel remote’u ayrı kalır.

> Son kapsam kararı: Kullanıcı başarısız tasarım denemesinin kaldırılmasını istedi. Ana sayfa ve diğer tasarım değişiklikleri son push hâline döndürüldü; yalnız rehber paketi kaldı. Navbar’da yalnız yeni TR/EN rehberlerde kompakt menü ve doğru dil geçişi için dar kapsamlı uyarlama vardır. İki dilin güncel kapsamı için ossd-english-local-review.md dosyasına bakın. GitHub hedefi origin/main (catalysteducation); Vercel’e bağlı ikinci repoya push kapsam dışıdır.

> Güncelleme: Kullanıcının sonraki talebiyle İngilizce tam çeviri ve tüm dil karşılıkları da eklendi. Güncel iki dilli kapsam ve testler için [ossd-english-local-review.md](./ossd-english-local-review.md) dosyasına bakın. Aşağıdaki İngilizce yokluğu notları önceki aşamaya aittir.

# OSSD rehberi — GitHub aktarımı öncesi güncel teslim

12 Aralık 2026. Kullanıcının yerel yayın durumuna geçiş ve yayın tarihini doldurma talebi uygulandı. Bu belge önceki draft raporlarının güncel karşılığıdır.

## Güncel durum

- `draft: false`.
- Yayın tarihi: `2026-12-12T22:25:57+03:00`, kullanıcı talebinin uygulandığı yerel yayın hazırlığı zamanı. Görünür tarih: **12 Aralık 2026**. Canlı deployment henüz yapılmadı. Deployment başka tarihe ertelenirse gerçek ilk canlı yayın zamanı ayrıca gözden geçirilmelidir.
- Araştırma tarihi ayrı olarak 12 Aralık 2026; güncelleme tarihi null, uydurma güncelleme eklenmedi.
- Yeni kart Rehberler sayfasında ilk sırada; önceki rehberlerin kendi arasındaki sıra korundu.
- Türkçe makale, OG/Twitter görseli, index/follow, Article/Organization/BreadcrumbList ve 13 kaynaklı citation aktif.
- Sitemap’te canonical Türkçe URL bir kez var; ilgili hub lastModified aynı yayın durumundan geliyor.
- Finansal Okuryazarlık ve TVO/TVO ILC rehberlerinden backlinkler aktif.
- İngilizce çeviri, İngilizce kart ve eşdeğer İngilizce route **hazırlanmadı**. İlk kapsam Türkçe-only idi. İngilizce slug isteği 404; sahte hreflang yok. İngilizce sürüm ayrıca hazırlanıp incelenmelidir.
- Ana sayfa, ortak analytics ve kullanıcının mevcut değişiklikleri korunmuştur.

## Çalışan yerel adresler

Geliştirme: `npm run dev -- --hostname 127.0.0.1 --port 3319`

- http://127.0.0.1:3319/tr/rehberler
- http://127.0.0.1:3319/tr/ossd-guvenilirligi-ve-tvo-ilc-farki

Production build ile localhost: `npm run start -- --hostname 127.0.0.1 --port 3322`

- http://127.0.0.1:3322/tr/rehberler
- http://127.0.0.1:3322/tr/ossd-guvenilirligi-ve-tvo-ilc-farki
- http://127.0.0.1:3322/tr/ossd-guvenilirligi-ve-tvo-ilc-farki/share-image
- http://127.0.0.1:3322/sitemap.xml

## Kontroller

- `npm run build`: başarılı, final yayın durumuyla derlendi; build TypeScript kontrolü başarılı.
- `node scripts/check-ossd-publication.mjs`: başarılı. Checked-in yayın durumu ayrıca kontrol ediliyor; draft/eksik-geçersiz tarih/güncelleme sınırları yalnız bellekte test ediliyor.
- Değiştirilen dosyalarda ESLint ve `git diff --check`: başarılı.
- Gerçek production-mode HTTP: makale/görsel/liste/sitemap/backlink sayfaları 200; İngilizce route 404. Makalede noindex header yok, robots index/follow; JSON-LD’de tam tarih ve 13 citation mevcut. Sitemap kaydı tekil.
- Tarayıcı: ilk kart, görünür yayın tarihi, draft etiketinin kalkması ve üç JSON-LD tipi doğrulandı.
- Repository genel lint sonucu önceki kontrolde 81 hata / 3 uyarı. Bunlar bu görevden önce var olan, kapsam dışı dosyalarda; bu nedenle tüm repository için “lint temiz” denemez. Görevle ilgili dosyalar temizdir.
- Önceki kaynak/affiliate/kabul politikası teyitleri teknik testlerle doğrulanmış sayılmaz; ilgili editoryal inceleme kayıtları önceki raporlarda korunur.

## Rehbere ait aktarım dosyaları

Yeni dosyalar/klasörler:

- `src/lib/ossd-reliability.ts`
- `src/components/guides/ossd-reliability/` (Article.tsx, content.ts, article.module.css, schema.ts, seo.ts, RelatedGuide.tsx)
- `src/app/(main)/[locale]/ossd-guvenilirligi-ve-tvo-ilc-farki/` (page.tsx, share-image/route.tsx)
- `scripts/check-ossd-publication.mjs`
- `docs/ossd-reliability-local-review.md`
- `docs/ossd-seo-release-readiness.md`
- `docs/ossd-release-handoff.md`

Mevcut dosyalardaki sınırlı entegrasyonlar:

- `src/app/(main)/[locale]/rehberler/page.tsx`
- `src/app/(main)/[locale]/tvo-ve-tvo-ilc-nedir/page.tsx`
- `src/components/guides/financial-literacy/Article.tsx`
- `src/app/sitemap.ts`
- `src/middleware.ts`

Repository’de bunların dışında kullanıcıya ait önceden değiştirilmiş/izlenmeyen dosyalar bulunuyor. Gelecekteki commit’te tüm çalışma alanını otomatik eklemek yerine kapsam kullanıcıyla netleştirilmelidir. Bu turda git add/stage, commit, push, PR veya deployment yapılmadı. Bu, GitHub’a aktarılabilir yerel kod hazırlığıdır; canlı yayın teyidi değildir.
