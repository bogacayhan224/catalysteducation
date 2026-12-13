> Güncel durum: Kullanıcının sonraki talebiyle draft kaldırıldı ve yayın tarihi dolduruldu. Bu belge önceki aşamanın kaydıdır; güncel testler ve aktarım listesi için [ossd-release-handoff.md](./ossd-release-handoff.md) dosyasını esas alın.

# OSSD güvenilirliği — yerel inceleme raporu

Kontrol tarihi: 12 Aralık 2026. Durum: **draft: true**. Commit, push, PR ve deploy yapılmadı.

## Yerel adresler

- Rehber: http://127.0.0.1:3319/tr/ossd-guvenilirligi-ve-tvo-ilc-farki
- Liste: http://127.0.0.1:3319/tr/rehberler
- Referans rehber: http://127.0.0.1:3319/tr/kanada-finansal-okuryazarlik-egitimi
- Komut: `npm run dev -- --hostname 127.0.0.1 --port 3319`
- Production-mode koruma testi localhost:3320 üzerinde `npm run start -- --hostname 127.0.0.1 --port 3320` ile yapıldı. Bu bir deployment değildir.

## Değişiklikler

Yeni dosyalar:
- `src/components/guides/ossd-reliability/schema.ts`: Yayın için hazırlanmış Article/BreadcrumbList üreticisi, 14 kaynak için Article.citation; draft durumunda çalıştırılmaz. Uydurma yayın tarihi eklemez.
- `src/components/guides/ossd-reliability/content.ts`: Kullanıcının metninin ve metadata’sının TS içeriğine aktarımı. 9 ana bölüm, sonuç, 10 soru, tablo, editoryal açıklama, araştırma tarihi ve 14 kaynak korundu. Okuma süresi gövde kelime sayısı / 200 ile yaklaşık 11 dakika hesaplandı.
- `src/components/guides/ossd-reliability/Article.tsx`: Semantik makale, içindekiler, kaynak anchor’ları, güvenli harici bağlantılar, gerçek iç bağlantılar, özgün HTML/CSS istatistik/kurumsal roller/akademik unsurlar grafikleri ve mevcut TurkishGuideCTA.
- `src/components/guides/ossd-reliability/article.module.css`: Yalnız makaleye özgü responsive stiller; mevcut bordo/krem tasarım token’ları ve site fontları. Tipografik özgün kapak; üçüncü taraf görsel veya ImageGen kullanılmadı.
- `src/app/(main)/[locale]/ossd-guvenilirligi-ve-tvo-ilc-farki/page.tsx`: Türkçe-only route, canonical, OG/Twitter, noindex/nofollow ve production erişim engeli.

Değiştirilen mevcut dosyalar:
- `src/app/(main)/[locale]/rehberler/page.tsx`: Mevcut kart bileşeniyle yalnız development ortamında görünen kart eklendi. Mevcut rehberler aynı sırada kaldı.
- `src/middleware.ts`: Yalnız yeni slug için production 404, development Türkçe-only, X-Robots-Tag ve sahte alternate header engeli.

Ana sayfa, ortak rehber dizisi, analytics, mesaj dosyaları ve ortak UI değiştirilmedi. Başlangıçta değiştirilmiş olan dosyaların SHA-256 özetleri son durumla aynı. Yeni bağımlılık, PDF veya üçüncü taraf görsel eklenmedi.

## Test sonuçları

| Kontrol | Sonuç |
| --- | --- |
| `npm run build` | Başarılı, exit 0. Mevcut middleware deprecation ve edge/static-generation uyarıları var. |
| `npx tsc --noEmit --incremental false` | Build sonrası başarılı, exit 0. İlk eşzamanlı deneme üretilen route tipleriyle çakıştı; build sonrası tekrar geçti. |
| Değiştirilen/yeni TS dosyalarında ESLint | Başarılı, exit 0. |
| `npm run lint` | Başarısız: görev dışındaki mevcut dosyalarda 81 hata, 3 uyarı. Çoğu react/no-unescaped-entities; ConsentContext ve CookiePreferencesModal set-state-in-effect; FinalCTA/LeadForm/og uyarıları. Bu dosyalar bu görevde değiştirilmedi. |
| `git diff --check` | Başarılı. |
| Development detay / liste | 200; taslak sayfa ve kart mevcut. |
| Development İngilizce taslak URL | 404, X-Robots-Tag: noindex, nofollow. |
| Production Türkçe ve İngilizce detay | Gerçek HTTP 404; X-Robots-Tag: noindex, nofollow. |
| Production rehber listesi / sitemap | 200; taslak slug’ı ikisinde de yok. |
| İç linkler: OSSD, TVO ILC, contact | Gerçek HTTP 200. |
| Tarayıcı metadata | Tek H1, noindex/nofollow; hreflang yok; 14 benzersiz kaynak ID’si; eksik kaynak/TOC anchor yok. |
| Harici bağlantı güvenliği | 14 bağlantının tamamında noopener noreferrer. |
| Responsive | 320/390/768/1440 px: belge genişliği viewport’u aşmıyor. Mobil tablo kendi kapsayıcısında kayıyor. |
| Etkileşim | Karttan detay açıldı; kaynak anchor’ı ve geri dönüş çalıştı; klavye focus outline görüldü. Kaynak anchor’ı sticky header altında görünür. |
| Tarayıcı console | Rehber kontrolünde error/warn kaydı yok. Tam ağ kaydı veya otomatik WCAG denetimi yapılmadı. |

Repository’de test script’i bulunmuyor. Ekran görüntüleri araç içinde incelendi; repository’ye ekran görüntüsü dosyası eklenmedi. Production’da içerik engellendiğinden Article/BreadcrumbList JSON-LD taslağa basılmıyor; gerçek yayın tarihi atanmadı. Article/BreadcrumbList üreticisi ve 14 kaynaklı Article.citation hazır; draft kapatılmadan çıktı üretilmez. Yayın aşamasında gerçek yayın tarihi eklenerek etkinleştirilmeli. Önceki rehberlerden backlink eklenmedi; yayın aşamasına bırakıldı. Bu değişiklik tek başına draft bayrağını kapatarak yayımlanmaz; development-only guard da ancak yayın onayıyla değiştirilmelidir.

## Kaynak/link kontrol tablosu

URL erişimi, tüm iddiaların veya kabul uygunluğunun doğrulanması anlamına gelmez. Erişim engelleri 404 olarak raporlanmadı; URL tahmin edilmedi.

| No | Kaynak / orijinal URL | Durum ve belirsizlik |
| --- | --- | --- |
| 1 | [Upgraded — Inside Ontario’s for-profit school system](https://www.theglobeandmail.com/canada/article-ontario-for-profit-school-system-online-courses-teachers-education/) | Web aracı: erişim engeli / paywall belirsizliği. Kırık link kabul edilmedi; URL değiştirilmedi. |
| 2 | [Ontario Education Ministry races to investigate problems with for-profit schools amid oversight gaps](https://www.theglobeandmail.com/canada/article-ontario-ministry-of-education-investigate-for-profit-schools-oversight/) | Web aracı: erişim engeli / paywall belirsizliği. Kırık link kabul edilmedi; URL değiştirilmedi. |
| 3 | [Ontario Education Minister’s office assumes oversight of private-school file](https://www.theglobeandmail.com/canada/article-ontario-education-ministers-office-assumes-oversight-of-private-school/) | Web aracı: erişim engeli / paywall belirsizliği. Kırık link kabul edilmedi; URL değiştirilmedi. |
| 4 | [Private-school issues have eroded credibility of Ontario high-school diploma, U.K. university says](https://www.theglobeandmail.com/canada/article-private-school-issues-eroded-creditability-ontario-high-school-diploma/) | Web aracı: erişim engeli / paywall belirsizliği. Kırık link kabul edilmedi; URL değiştirilmedi. |
| 5 | [The answer to breaking the vicious loop of grade inflation](https://www.theglobeandmail.com/opinion/editorials/article-sunday-editorial-grade-inflation-standardized-university-entrance-exam/) | Web aracı: erişim engeli / paywall belirsizliği. Kırık link kabul edilmedi; URL değiştirilmedi. |
| 6 | [China — International students: Entry requirements](https://www.bristol.ac.uk/international/countries/china.html) | Açıldı. Çin sayfasının online/distance kısıtı görüldü; Türkiye/TVO ILC için özel teyit gerekli. |
| 7 | [Recognised qualifications](https://www.sydney.edu.au/study/applying/how-to-apply/undergraduate/recognised-qualifications.html) | Açıldı. TVO ILC kurum doğrulaması ayrıca teyit edilmeli; bu kontrolde kurum statüsü doğrulanmadı. |
| 8 | [Repeated courses and non-day school courses](https://uwaterloo.ca/future-students/admissions/repeated-courses) | Açıldı. Eylül 2027 için normal okul dışı derslere ceza uygulanmayacağı metinde doğrulandı. |
| 9 | [Private schools](https://www.ontario.ca/page/private-schools) | Web aracı açamadı; gerçek tarayıcıda açıldı, özel okul statüsü ve kredi yetkisi metni görüldü. |
| 10 | [Responsibility for publicly funded elementary and secondary education](https://www.ontario.ca/page/responsibility-publicly-funded-elementary-and-secondary-education#section-11) | Web aracı erişemedi; içerik bağımsız olarak yeniden doğrulanamadı. |
| 11 | [Global Partners — Partner with us!](https://globalpartners.ilc.org/) | Açıldı. Global Partners sayfası erişilebilir; Catalyst özel yetki/sözleşmesi doğrulanmadı. |
| 12 | [Ontario Schools — Additional course and program delivery options](https://www.ontario.ca/document/ontario-schools-kindergarten-grade-12-policy-and-program-requirements/additional-course-and-program-delivery-options#section-3) | Web aracı erişemedi; içerik bağımsız olarak yeniden doğrulanamadı. |
| 13 | [How it works](https://global.ilc.org/pages/how-it-works) | Açıldı. 110 saat, sertifikalı öğretmen, sıralı ödev ve canlı gözetmen bilgileri görüldü. Global/affiliate ayrımı korunuyor. |
| 14 | [Ontario Schools — Student records, attendance and transfers](https://www.ontario.ca/document/ontario-schools-kindergarten-grade-12-policy-and-program-requirements/student-records) | Web aracı erişemedi; PLAR bölümünün içeriği bağımsız olarak yeniden doğrulanamadı. |

## Yayın öncesi editoryal kontrol

- Güncel Catalyst affiliate yetkisinin kapsamını ve geçerliliğini şirket içinde teyit edin. Kullanıcının verdiği metindeki ortaklık açıklaması korundu; özel sözleşmeler okunmadı veya yayımlanmadı.
- Türkiye affiliate öğrencileri için güncel mezuniyet, sınav/gözetmen, denklik ve transkript gönderim prosedürlerini doğrulayın. Kamuya açık Global modeli affiliate kuralı olarak sunmayın.
- Bristol Çin sayfasının Türkiye/TVO ILC adaylarına uygulanışını, Sydney’nin TVO ILC doğrulama statüsünü ve öğrenci/bölüm özel kabul şartlarını teyit edin. Waterloo örneği Eylül 2027 bağlamındadır.
- [1]–[5] haberlerinin ücretli erişimle canlı kontrolünü ve [10], [12], [14] resmî kaynak metinlerinin son teyidini tamamlayın.
- Metin, kaynakça, özgün grafikler ve mobil okuma deneyimini localhost üzerinde inceleyin.
- Yayın onayından sonra gerçek yayın tarihi, Article/BreadcrumbList ve citation verileri, sitemap kaydı, robots/route guard ve ilgili rehber backlinkleri ayrı yayın görevi olarak ele alınmalı. Ana sayfa için ayrıca talimat bekleniyor.


## Kullanıcı incelemesi sonrası editoryal revizyon

- Kullanıcının istediği grafik notu, Bristol ve Sydney özel teyit cümleleri ve grafik altındaki affiliate/transkript özel prosedür cümlesi kaldırıldı.
- OSSD geçerliliğine ilişkin negatif cümle şu şekilde değiştirildi: “Bu gelişmeler, OSSD programlarında doğru kurum seçiminin ve akademik kalite güvencesinin önemini öne çıkarıyor.”
- Eski [11] Global Partners bağlantısı ve yalnız bu kaynağa dayanan tarihçe/FILM paragrafı kaldırıldı. Kaynaklar ve grafik atıfları 1–13 olarak yeniden numaralandırıldı. Önceki rapordaki 14 kaynak sayısı tarihsel ilk sürüme aittir; güncel sayfa 13 kaynaktır. JSON-LD citation kaynakçadan otomatik türetilir.
- Ticari inceleme: Kalan dış bağlantılar araştırma ve akademik politika kaynaklarıdır. Eski [13], yeni [12] TVO Global “How it works” sayfasında doğrudan başvuru CTA’sı bulunması nedeniyle dolaylı ziyaretçi kaybı ihtimali vardır. Bununla birlikte bu kaynak 110 saat, öğretmen değerlendirmesi, aşamalı ödev ve gözetmenli final iddialarını destekler; kaynaklandırmayı korumak için bu revizyonda kaldırılmadı. Alternatif resmî bilgi kaynağı bulunursa değiştirilebilir.
- Tekrarlayan kabul garantisi ve usulsüzlük riski açıklamaları metni savunmacı gösterebilir. İleride tek bir açık kapsam notunda toplanabilir. Üniversite kabul sınırları, Global/affiliate ayrımı, araştırmanın sınırları ve ortaklık açıklaması akademik güven için korunmuştur.
- Gözetmenli sınav ve transkript bölümlerindeki bilgi alma yönlendirmeleri Catalyst ekibine yönlendirilebilir; henüz bu ek metin değişiklikleri uygulanmadı.
- Draft, localhost, ana sayfaya dokunmama ve commit/push/deploy yapmama sınırları korunuyor.
