# SE 422 — Python & Veri Bilimi Çalışma Uygulaması

SE 422 Introduction to Data Science dersinin slayt destelerini, Jupyter defterlerini ve ödevlerini (641 slayt + 7 defter) Duolingo tarzında,
dersi ilk kez alan birinin öğrenebileceği şekilde öğreten uygulama. Her bölüm bir slayt destesine,
her ders bir slayt aralığına karşılık gelir.

| # | Bölüm | Kaynak |
|---|-------|--------|
| 1 | Python Temelleri | Week2_1 |
| 2 | Karar ve Döngü Yapıları | week3_partI_Control |
| 3 | Fonksiyonlar | week3_part2_Functions |
| 4 | Dosyalar ve İstisnalar | week3_part3_Files_Exceptions |
| 5 | Listeler ve Demetler | week4_Lists_and_Tuples |
| 6 | String'ler | week4_MoreStrings |
| 7 | Sözlükler ve Kümeler | week4_Dictionaries_and_Sets |
| 8 | Sınıflar ve OOP | week4_Classes_OOP |
| 9 | Kalıtım ve Çok Biçimlilik | week4_Inheritance_Polymorph |
| 10 | Özyineleme | week5_Recursion |
| 11 | Veritabanı Programlama | week5_Database_Programming |
| 12 | Python Ortamları | Week5_Environments |
| 13 | NumPy Bölüm 1 | NumPy_part1 |
| 14 | NumPy Bölüm 2 | NumPy_part2 |
| 15 | Pandas | Pandas |
| 16 | Ödev 1 – Sınav kavramları (isteğe bağlı) | Homework 1 |
| 17 | Veri Görselleştirme: İlkeler ve Mimari | python_visual |
| 18 | Grafik Türleri ve Uygulama | Visualization.ipynb |
| 19 | Pandas: Ek İçerik | Pandas_Content.ipynb |
| 20 | Lineer Cebir: Vektörler ve Matrisler | matrix_vectors.ipynb |
| 21 | İstatistik ve Olasılık | Descriptive_Statistics / Probability / Inferential_statistics |
| 22 | SciPy ve Tahmine Dayalı Modelleme | Scipy_Short_Introduction / Predictive_Modeling |
| 23 | Sınıflandırma ve Kümeleme | Classification / Clustering |
| 24 | Ödev 2 – Kavramlar (isteğe bağlı) | Homework 2 (`content/odev2.md`) |

Bölüm 17–24 ara sınav kapsamı dışındadır. Final başlıkları: Bölüm 19 → 1.5 (Pandas), 17–18 → M2, 20–21 → M3, 22–23 → M4, 24 → HW2. Terminal, Matplotlib/Seaborn grafiklerini çıktının altında resim olarak gösterir.

- 126 ders, 960 soru (çoktan seçmeli, doğru/yanlış, boşluk doldurma, sıralama, eşleştirme, çıktı yazma),
  45 otomatik kontrol edilen kod alıştırması
- **Benzer sorularla pekiştirme:** yanlış cevaplanan sorunun yerine aynı dersten yeni üretilmiş benzer bir soru gelir;
  Pekiştir bölümü de ezber yerine her seferinde yeni sorular sorar (hesaplama, hepsini seç, hatayı bul,
  kodu tamamla, satır sıralama, hangisi doğru/yanlış, doğru/yanlış). Her ders için sorular sunucuda üretilir
  ve gerçek kod çalıştırılarak doğrulanır.
- **Barem (ders takibi):** ders ve bölüm bazında ağırlıklı başarı puanı, Güçlü / Orta / Zayıf ölçeği,
  dikkat edilmesi gereken konular ve son hatalar, ilgili slayt notuna ve benzer soru pekiştirmesine tek tıkla geçiş
- **Final sınavı:** tüm dersler bitip zayıf soru kalmayınca açılır; 25 soru, her bölümden en az bir tane,
  her seferinde gerçek kodla yeniden üretilir, görülen sorular tekrar gelmez; geçme notu %80
- **Terminal:** gerçek Python + NumPy + pandas; satır numaralı ve renklendirmeli kod editörü, Ctrl/⌘ + Enter ile çalıştır,
  Durdur / Temizle / Kodu sıfırla / Kopyala, stdout ve stderr ayrı renkte, çalışma süresi, hata satırı vurgusu ve
  "Bu hata ne demek?" Türkçe açıklaması, sürüklenebilir ayırıcı ve tam ekran
- **Süre tahmini:** her bölüm için içerikten hesaplanan süre (`static/sure.js`), kalan süre ve aktif çalışma süresi;
  yeterli veri olunca "Senin hızına göre" kişiselleştirilir
- **Notlarım:** her slayta Markdown not, otomatik kayıt (`veri/notlar.json` + tarayıcı yedeği), seçili metni/kodu nota ekleme,
  JSON dışa/içe aktarma, bölüm notları PDF'i ve kapak + içindekiler + sayfa numaralı not kitapçığı
- **Bölüm özetleri:** her bölüm için slayt sırasını izleyen konu anlatımı PDF'i (`static/ozetler/`), tümü tek PDF'te de var

## Ara sınav (Module 1)

- **Kapsam haritası:** `static/sinav-kapsam.json` (tek kaynak) → `python3 kapsam_raporu.py` ile `SINAV_KAPSAM.md` üretilir.
  Bölüm başlıklarında, sağ panelde ve slaytlarda "Ara sınav" rozeti; kapsam dışı slaytlar soluk; "Sadece ara sınav konuları" filtresi
  (Öğren ve Notlar sayfasında; zayıf konu önerilerini de sınırlar). Sağ panelde "Ara sınav kapsamı için kalan" süre.
- **Slayt dışı içerik:** Bölüm 0 "Veri bilimi nedir?" (1.1) ve Pandas "Veri temizleme: tekrarlar ve tutarsızlıklar" (Ek bilgi, pandas dokümantasyonu).
  İkisi de isteğe bağlıdır; öğrenme yolunda sırayı bekletmez.
- **Ara sınav denemesi** (menü): çoktan seçmeli, boşluk doldurma (yazarak) ve tablo tamamlama; geri sayım, kalan soru başına süre,
  işaretle ve sonra dön, soru gezgini, süre bitince otomatik teslim; sonuçta tip ve konu bazında başarı, soru başına süre.
- Sorular `ara_sinav.py` ile üretilir; `.venv/bin/python ara_sinav_kontrol.py` her şablonun referans cevabını gerçek çalıştırmayla doğrular.
  Homework 1 gelince `content/README.md`'deki biçimle `content/odev1.sorular.json` eklenir; sorular havuza otomatik katılır.

## Final sınavı (Module 1–4)

- **Kapsam haritası:** `static/final-kapsam.json` (tek kaynak) → `python3 kapsam_raporu.py` ile `FINAL_KAPSAM.md` üretilir (elle yazılmaz).
- **Başlıklar ve varsayılan ağırlıklar:** 1.1 %2 · 1.2 %8 · 1.3 %2 · 1.4 %8 · 1.5 Pandas %25 · M2 Data Visualization %18 ·
  M3 Linear Algebra & Statistics %18 · M4 Predictive Modeling %19. Homework 1 ayrı başlık değildir; kavramları 1.2/1.4 altında sorulur.
  SQL (Bölüm 11) kapsamı "belirsiz" kalır, soru üretilmez.
- **Homework 2 ayrı bölüm:** 12 soru, Task A/B/C = 5/4/3; puanı 40/35/25 ağırlıkla 100 üzerinden, genel puandan ayrı hesaplanır.
- **Final sınavı** (menü, "Ara sınav denemesi"nin altında): varsayılan 30 ana soru + 12 HW2 sorusu, 80 dk (ayarlanabilir);
  ağırlıklar ayar ekranında değiştirilebilir. HW2 gezginde ayrı grup olarak görünür, süre tektir. Sonuçta genel puan, ayrı HW2 puanı
  (görev bazında), tip/konu bazında başarı ve soru başına süre görünür. Sonuçlar ilerleme kaydına girer (şema v3, `finalSinavlar`).
- **Arayüz:** bölüm/ders başlıklarında ve slaytlarda "Final" rozeti; "Sadece final konuları" filtresi (Öğren, Notlar, zayıf konu önerileri;
  ara sınav filtresiyle birlikte açılırsa iki kapsamın birleşimi gösterilir); sağ panelde "Final kapsamı için kalan" süre.
- **Dosyalar:** `final_sinav.py` (/api/final-sinav), `final_sablon_pandas.py`, `final_sablon_gorsel.py`, `final_sablon_m34.py`,
  `final_sablon_hw2.py`, `static/final-sinav.js` (deneme motoru `static/ara-sinav.js` ile ortak).
- **Doğrulama:** `.venv/bin/python final_sinav_kontrol.py` (tam kontrol; `--hizli` ile kısa duman kontrolü). Soru üreten her dersin
  arayüzde final kapsamında görünmesini de denetler.
- **Tarayıcıda uçtan uca test (isteğe bağlı):** Playwright `requirements.txt`'de yoktur; ayrı bir ortama kur: `python3 -m venv /tmp/e2e-venv && /tmp/e2e-venv/bin/pip install playwright && /tmp/e2e-venv/bin/playwright install chromium`, sonra `/tmp/e2e-venv/bin/python e2e_final.py` (kendi sunucusunu geçici veri klasörü ve boş tarayıcı profiliyle açar; gerçek ilerlemeye dokunmaz).
- **Yeniden adlandırma:** 25 soruluk eski "Final sınavı" (sinav.py) artık **Genel tekrar sınavı** adıyla görünür; id/route/kayıt anahtarları aynıdır.

## Kurulum (bir kez)

```bash
python3 -m venv .venv
.venv/bin/python -m pip install -r requirements.txt
```

Bölüm özetlerini (ozetler/*.md) değiştirince kod çıktılarını ve PDF'leri yeniden üretmek için:

```bash
python3 ozet_pdf_uret.py            # çıktıları gerçek çalıştırmayla yazar, static/ozetler/*.pdf üretir
python3 ozet_pdf_uret.py --kontrol  # yalnızca çıktılar güncel mi diye bakar
```

## Çalıştırma

```bash
python3 app.py
```

Tarayıcıda **http://127.0.0.1:8001** adresini aç.

> **Hep bu adresten aç; localhost ile 127.0.0.1 farklı sayılır.** Tarayıcı depolaması adrese bağlıdır:
> `http://localhost:8001` ile `http://127.0.0.1:8001` iki ayrı site gibi davranır ve her birinin ilerlemesi ayrı tutulur.
> Uygulama her açılışta bu tarayıcının kaydını sunucudaki kopyayla birleştirdiği için eski adreste kalan ilerleme
> kaybolmaz: localhost adresini bir kez açman, ilerlemenin 127.0.0.1'e taşınması için yeterli.

### İlerleme nerede saklanır?

| Veri | Yer |
| --- | --- |
| Tamamlanan dersler, XP/seri, soru ustalığı, barem, deneme/sınav sonuçları, kodlar, süreler, ayarlar | Tarayıcıda `localStorage["se422-ders-v1"]` + sunucu kopyası `veri/ilerleme.json` |
| Notlar | `veri/notlar.json` (+ tarayıcıda `localStorage["se422-notlar"]` yedeği) |
| Yedekler | `veri/yedekler/` — göç ve içe aktarma öncesi `yedek-<tarih>-<sebep>.json`, ayrıca son 14 günün `ilerleme-gunluk-<tarih>.json` dosyaları |

- `veri/` klasörü `.gitignore`'dadır; `git pull` kişisel verinin üzerine yazmaz. Klasör ve dosyalar ilk kullanımda kendiliğinden oluşur.
- Kayıtta bir şema sürümü (`schemaVersion`) bulunur. Uygulama açılırken eski sürümlü bir kayıt gelirse önce yedeği alınır,
  sonra göç çalışır: değişen id'ler yenilerine taşınır (`static/kayit.js` → `ID_ESLESME`), yeni bölümler boş ilerlemeyle eklenir, hiçbir kayıt silinmez.
- Sunucu, farklı tarayıcı ve adreslerden gelen kayıtları **birleştirir** (tamamlananlar birleşir, XP/süre için büyük olan, sınav ve deneme geçmişi birleşir).
- Başka klasöre, tarayıcıya ya da cihaza taşımak için: **Barem → 💾 İlerleme yedeği → İlerlemeyi dışa aktar (JSON)**,
  yeni yerde **İçe aktar**. Dosya notları da içerir. İçe aktarma mevcut ilerlemeyi silmez, birleştirir.

## Dosyalar

- `static/mufredat/*.js` — bölüm başına bir dosya (anlatım kartları ve sorular)
- `alistirmalar.py` — kod alıştırmaları ve kontrol kuralları
- `sinav.py`, `sinav_python.py` — final sınavı soru şablonları
- `varyant.py`, `kavramlar.py` — benzer soru üreticisi ve ders başına kavram bankası
- `static/sure.js` — süre tahmini formülü · `static/editor.js` — terminal kod editörü ve hata açıklamaları ·
  `static/notlar.js` — Notlarım paneli
- `pdf_uret.py` — not PDF'leri (reportlab + `fontlar/` altındaki DejaVu fontları) · `ozet_pdf_uret.py` — özet PDF'leri ·
  `ozetler/*.md` — bölüm özetlerinin kaynağı
- `veri/notlar.json`, `veri/ilerleme.json`, `veri/yedekler/` — notların, ilerlemenin sunucu kopyası ve yedekler (kişisel veri, git'e eklenmez)
- `static/kayit.js` — ilerleme kaydı: şema sürümü, göç, yedek, sunucuyla birleştirme, dışa/içe aktarma
- `testler_ozellikler.py` — süre formülü, terminal, not API'si, PDF'ler ve özetlerin testleri: `.venv/bin/python testler_ozellikler.py`
- `testler.py` — tüm slaytların kapsandığını, cevapların gerçek çıktıyla aynı olduğunu ve sınavların doğruluğunu test eder:
  `.venv/bin/python testler.py` (Node.js gerekir)
