// Bölüm 24 — Ödev 2: kavramlar (content/odev2.md). Task A: veri temizleme ve analiz, Task B: lineer cebir ile gelir,
// Task C: döngü ve vektörleştirme hız karşılaştırması.
// Ödev 1 bölümü gibi bu bölüm de ödevin TAM ÇÖZÜMÜ DEĞİLDİR: kavramlar ödevdekinden farklı, küçük verilerle gösterilir.

const HW2_UYARI = `<p class="uyari-kutu">📝 <b>Bu bölüm ödevin çözümü değildir.</b> Ödevdeki adımların kullandığı kavramları,
  ödevdekinden <b>farklı</b> küçük verilerle gösterir. Ödev metni: <code>content/odev2.md</code></p>`;
const SIPARIS_KOD = "df = pd.DataFrame({\n" +
  "    'ID': [1, 2, 2, 3, 4, 5],\n" +
  "    'Kategori': ['Books', 'toys', 'toys', 'BOOKS', 'Garden Tools', 'books'],\n" +
  "    'Tutar': [40.0, 10.0, 10.0, None, 30.0, 20.0],\n" +
  "    'Iade': ['No', None, None, 'Yes', 'No', 'No'],\n" +
  "})\n";

UNITELER.push({
  id: "u-hw2", istegeBagli: true, renk: "pembe", baslik: "Ödev 2 – Kavramlar", kaynak: "Homework 2", slaytSayisi: 0,
  altBaslik: "Veri temizleme (tekrar, eksik, tutarsızlık), groupby, transpoz ve matris çarpımı, ters matris, vektörleştirme hızı",
  dersler: [
    {
      id: "hw2-a", baslik: "Task A: Veri temizleme ve kategori analizi",
      adimlar: [
        O("Görev ve kirli veri", undefined, `${HW2_UYARI}
          <p><b>Görev (özet):</b> Bir elektronik mağazasının sipariş verisi "kirli": <b>tekrarlanan satırlar</b>, <b>eksik değerler</b> ve metin sütunlarında <b>tutarsız biçim</b> var. Önce temizlenecek, sonra en iyi performans gösteren ürün kategorileri bulunacak.</p>
          <p>Ödevin 7 adımı: <b>1</b> DataFrame'i oluştur → <b>2</b> tekrarları sil → <b>3</b> eksikleri doldur (Sales_Amount: ortalama, Return_Status: "No") → <b>4</b> kategori adlarını Title Case yap → <b>5</b> sadece iade edilmeyenleri ("No") tut → <b>6</b> kategoriye göre toplam satış ve sipariş sayısı → <b>7</b> toplam satışa göre azalan sırala.</p>
          <p>Aşağıdaki örnekler ödevle <b>aynı yapıda ama farklı</b> bir veriyle (kitap/oyuncak siparişleri) çalışır.</p>
          ${hwBag(["pd-temizlik", "Veri temizleme: tekrarlar ve tutarsızlıklar"], ["pd2-karsilastirma", "Eksik veri ve karşılaştırmalar"])}`,
          { etiket: "Homework 2 · Task A", kod: SIPARIS_KOD + "print(df)\nprint(df.isna().sum())\nprint(df.duplicated().sum())" }),
        O("Adım 2: tekrarları silmek", undefined, `
          <ul><li><code>df.duplicated()</code>: her satır daha önce <b>birebir aynısı</b> görülmüş mü? (ilk görülen False, tekrarları True)</li>
          <li><code>df.drop_duplicates()</code>: tüm sütunları aynı olan tekrar satırları siler, <b>ilkini</b> tutar (<code>keep='first'</code>).</li>
          <li><code>subset=['ID']</code>: yalnızca belirli sütunlara göre tekrar arar. Sistem aynı siparişi iki kez yazdıysa satırlar birebir aynıdır; iki yöntem de aynı sonucu verir.</li>
          <li>Silme sonrası index'te boşluk kalır; <code>reset_index(drop=True)</code> ile 0'dan yeniden numaralanabilir.</li></ul>
          <p><b>Neden önce tekrarlar?</b> Sonraki adımdaki <b>ortalama</b>, tekrar eden satırlar silinmeden hesaplanırsa çift sayılan değer ortalamayı kaydırır.</p>`,
          { etiket: "Homework 2 · Task A", kod: SIPARIS_KOD + "print(df.duplicated().tolist())\ntemiz = df.drop_duplicates().reset_index(drop=True)\nprint(len(df), '→', len(temiz))\nprint(temiz['ID'].tolist())" }),
        O("Adım 3: eksik değerleri doldurmak", undefined, `
          <ul><li><code>df['Tutar'].mean()</code> NaN'ları <b>atlayarak</b> mevcut değerlerin ortalamasını alır.</li>
          <li><code>df['Tutar'] = df['Tutar'].fillna(ortalama)</code>: sonucu sütuna geri ata. (Pandas 2.x'te <code>df['Tutar'].fillna(..., inplace=True)</code> zincirleme atama uyarısı verir.)</li>
          <li>Sabit değer: <code>df['Iade'] = df['Iade'].fillna('No')</code>; ya da tek seferde sözlükle: <code>df.fillna({'Tutar': ortalama, 'Iade': 'No'})</code>.</li></ul>
          <p><b>Sıra etkisi:</b> Örnek veride tekrar satır silinmeden ortalama 22.0, silindikten sonra 25.0 çıkar.</p>`,
          { etiket: "Homework 2 · Task A", kod: SIPARIS_KOD + "print(df['Tutar'].mean())\ndf = df.drop_duplicates()\nort = df['Tutar'].mean()\nprint(ort)\ndf = df.fillna({'Tutar': ort, 'Iade': 'No'})\nprint(df)" }),
        O("Adım 4: metin tutarsızlıkları", undefined, `
          <p>Pandas'ın <code>.str</code> erişicisi string metotlarını tüm sütuna uygular:</p>
          <ul><li><code>.str.title()</code>: her kelimenin ilk harfi büyük, gerisi küçük: <code>'BOOKS'</code> → <code>'Books'</code>, <code>'garden tools'</code> → <code>'Garden Tools'</code>.</li>
          <li><code>.str.lower()</code>, <code>.str.upper()</code>, <code>.str.capitalize()</code> (yalnızca ilk harf büyük).</li>
          <li><code>.str.strip()</code>: baştaki/sondaki boşlukları siler (<code>' Books '</code> gibi gizli tutarsızlıklar).</li></ul>
          <p><b>Neden önemli?</b> Düzeltilmezse <code>groupby</code> 'Books', 'books' ve 'BOOKS'u <b>üç ayrı kategori</b> sayar.</p>`,
          { etiket: "Homework 2 · Task A", kod: "s = pd.Series(['Books', 'BOOKS', ' books', 'garden tools'])\nprint(s.nunique())\nduzgun = s.str.strip().str.title()\nprint(duzgun.tolist(), duzgun.nunique())\nprint('home & garden'.title(), 'HOME & GARDEN'.capitalize())" }),
        O("Adım 5–7: filtrele, grupla, sırala", undefined, `
          <ul><li><b>Filtre:</b> <code>df[df['Iade'] == 'No']</code> (boolean indexing).</li>
          <li><b>Gruplama ve isimli toplama:</b>
          <pre>df.groupby('Kategori').agg(
    Toplam=('Tutar', 'sum'),
    Adet=('ID', 'count'),
)</pre></li>
          <li><b>Sıralama:</b> <code>.sort_values('Toplam', ascending=False)</code> → en yüksek önce.</li></ul>
          <p><code>count</code> NaN olmayan değerleri sayar; satır sayısı için <code>'size'</code> de kullanılabilir.</p>
          ${hwBag(["pd-groupby", "groupby ile gruplama"], ["pd-filtre", "Filtreleme"])}`,
          { etiket: "Homework 2 · Task A", kod: "df = pd.DataFrame({'ID': [1, 2, 3, 4, 5], 'Kategori': ['Books', 'Toys', 'Books', 'Garden', 'Toys'],\n                   'Tutar': [40.0, 10.0, 25.0, 30.0, 20.0], 'Iade': ['No', 'No', 'Yes', 'No', 'No']})\nsonuc = (df[df['Iade'] == 'No']\n         .groupby('Kategori')\n         .agg(Toplam=('Tutar', 'sum'), Adet=('ID', 'count'))\n         .sort_values('Toplam', ascending=False))\nprint(sonuc)" }),
        C(SIPARIS_KOD + "print(len(df.drop_duplicates()))", ["5", "6", "4", "3"], "ID 2'nin iki satırı birebir aynı; biri silinir: 6 → 5."),
        C(SIPARIS_KOD + "print(df['Tutar'].mean(), df.drop_duplicates()['Tutar'].mean())", ["22.0 25.0", "25.0 22.0", "22.0 22.0", "nan 25.0"], "Önce: (40+10+10+30+20)/5 = 22; tekrar silinince: (40+10+30+20)/4 = 25."),
        Y("print(pd.Series(['tOYS', 'BOOKS']).str.title().tolist())", "['Toys', 'Books']", "title() her kelimenin ilk harfini büyük, gerisini küçük yapar."),
        C("s = pd.Series(['Books', 'books', 'BOOKS'])\nprint(s.nunique(), s.str.title().nunique())", ["3 1", "1 1", "3 3", "1 3"], "Düzeltmeden önce 3 farklı yazım, title() sonrası tek kategori."),
        Y("df = pd.DataFrame({'k': ['A', 'B', 'A'], 't': [5, 7, 4]})\nprint(df.groupby('k')['t'].sum().sort_values(ascending=False).index.tolist())", "['A', 'B']", "A toplamı 9, B toplamı 7 → azalan sırada A önce."),
        S("df['Tutar'].fillna(df['Tutar'].mean()) çalıştırıldı ama df değişmedi. Neden?", ["fillna yeni bir Series döndürür; sonuç df['Tutar']'a atanmadı", "mean NaN döndürdü", "fillna sadece string doldurur", "Önce dropna gerekir"], "df['Tutar'] = df['Tutar'].fillna(...) şeklinde geri atanmalı."),
        SR("Task A'nın temizlik sırasını diz", ["drop_duplicates()", "fillna (ortalama ve 'No')", ".str.title()", "Iade == 'No' filtresi", "groupby + agg", "sort_values(ascending=False)"], [], " → ", "Tekrarlar ortalamadan önce silinir; filtre ve gruplama temizlikten sonra yapılır."),
        DY("df.duplicated() bir satırın ilk görülen kopyasını da True olarak işaretler.", false, "Varsayılan keep='first': ilk görülen False, sonraki kopyalar True."),
      ],
    },
    {
      id: "hw2-b", baslik: "Task B: Lineer cebir ile gelir hesabı",
      adimlar: [
        O("Görev: fiyat vektörü ve satış matrisi", undefined, `${HW2_UYARI}
          <p><b>Görev (özet):</b> Bir manav için fiyat vektörü <b>P</b> (Series) ve satış matrisi <b>S</b> (DataFrame; satırlar meyveler, sütunlar günler) oluşturulur. Sonra:</p>
          <ol><li><b>Transpoz:</b> günler satır, meyveler sütun olacak şekilde <code>S_transposed</code>.</li>
          <li><b>Matris çarpımı:</b> (Günler × Meyveler) · (Meyveler × Fiyat) = (Günler × Gelir).</li>
          <li><b>Vektör toplama:</b> her günün gelirine 5$ teslimat ücreti ekle.</li>
          <li><b>Doğrusal sistem:</b> iki "gizemli sepet"ten elma ve muz fiyatını <code>A·x = B</code>, <code>x = A⁻¹·B</code> ile bul.</li></ol>
          <p>Aşağıdaki örnekler farklı ürün ve sayılarla (kırtasiye) çalışır.</p>
          ${hwBag(["la-matris", "Matris çarpımı"], ["la-ozellik", "Ters matris ve sistemler"])}`,
          { etiket: "Homework 2 · Task B", kod: "fiyat = pd.Series({'Kalem': 3, 'Defter': 10})\nsatis = pd.DataFrame({'Cuma': [4, 1], 'Cumartesi': [2, 3]}, index=['Kalem', 'Defter'])\nprint(fiyat)\nprint(satis)\nprint(satis.T)" }),
        O("Transpoz ve etiket hizalı çarpım", undefined, `
          <p><code>S.T</code> (ya da <code>S.transpose()</code>) satır ve sütunları değiştirir: 2 ürün × 2 gün → 2 gün × 2 ürün.</p>
          <p><code>S_T.dot(P)</code> ya da <code>S_T @ P</code>: Pandas çarpımı <b>etiketlere göre hizalar</b>. <code>S_T</code>'nin <b>sütun adları</b>, <code>P</code>'nin <b>index'iyle</b> aynı olmalıdır; değilse <code>ValueError: matrices are not aligned</code> alınır. Sonuç, index'i günler olan bir Series'tir.</p>
          <p>Her gün için: gelir = Σ (o gün satılan adet × birim fiyat), yani bir satırın fiyat vektörüyle <b>nokta çarpımı</b>.</p>`,
          { etiket: "Homework 2 · Task B", kod: "fiyat = pd.Series({'Kalem': 3, 'Defter': 10})\nsatis = pd.DataFrame({'Cuma': [4, 1], 'Cumartesi': [2, 3]}, index=['Kalem', 'Defter'])\ngelir = satis.T @ fiyat\nprint(gelir)\nyanlis = pd.Series([3, 10], index=['kalem', 'defter'])\ntry:\n    satis.T @ yanlis\nexcept ValueError as e:\n    print('ValueError:', e)" }),
        O("Skaler ya da vektör eklemek", undefined, `
          <p>Bir Series'e skaler eklemek her elemana ekler (broadcasting): <code>gelir + 5</code>.</p>
          <p>Aynı index'li bir Series de eklenebilir: <code>gelir + pd.Series(5, index=gelir.index)</code>. Index'ler farklıysa hizalama NaN üretir.</p>`,
          { etiket: "Homework 2 · Task B", kod: "gelir = pd.Series({'Cuma': 22, 'Cumartesi': 36})\nprint(gelir + 5)\nprint(gelir + pd.Series(5, index=gelir.index))\nprint(gelir + pd.Series({'Pazar': 5}))" }),
        O("Gizemli sepetler: A·x = B", undefined, `
          <p>"2 kalem + 1 defter = 16$" ve "1 kalem + 3 defter = 33$" gibi denklemler matris biçiminde yazılır:</p>
          <pre>A = [[2, 1],      x = [kalem, defter]      B = [16, 33]
     [1, 3]]</pre>
          <p><code>A_inv = np.linalg.inv(A)</code>, <code>x = A_inv @ B</code>. Kontrol: <code>A @ x</code> tekrar <code>B</code>'yi vermeli. <code>np.linalg.solve(A, B)</code> aynı sonucu ters matrisi açıkça hesaplamadan (daha kararlı) verir. Ödev özellikle <b>tersini hesaplayıp</b> kullanmayı istiyor.</p>
          <p>Ters matris yalnızca determinant ≠ 0 ise vardır: denklemler birbirinin katıysa (ör. 2 kalem + 1 defter ve 4 kalem + 2 defter) tek çözüm yoktur.</p>`,
          { etiket: "Homework 2 · Task B", kod: "A = np.array([[2, 1], [1, 3]])\nB = np.array([16, 33])\nA_inv = np.linalg.inv(A)\nx = A_inv @ B\nprint(A_inv.round(3))\nprint(x)\nprint(np.allclose(A @ x, B), np.linalg.solve(A, B))" }),
        C("fiyat = pd.Series({'a': 2, 'b': 5})\nsatis = pd.DataFrame({'Pzt': [1, 2], 'Sal': [3, 0]}, index=['a', 'b'])\nprint((satis.T @ fiyat).tolist())", ["[12, 6]", "[6, 12]", "[7, 3]", "Hata verir"], "Pzt: 1·2 + 2·5 = 12; Sal: 3·2 + 0·5 = 6."),
        Y("S = pd.DataFrame({'Pzt': [1, 2], 'Sal': [3, 4]}, index=['x', 'y'])\nprint(S.T.shape, list(S.T.index))", "(2, 2) ['Pzt', 'Sal']", "Transpozda sütun adları (günler) index olur."),
        C("A = np.array([[1, 1], [2, -1]])\nB = np.array([6, 3])\nprint(np.linalg.inv(A) @ B)", ["[3. 3.]", "[6. 3.]", "[2. 4.]", "[1. 5.]"], "x + y = 6 ve 2x − y = 3 → x = 3, y = 3."),
        S("S_T @ P çarpımı 'matrices are not aligned' hatası veriyor. En olası neden?", ["S_T'nin sütun adları P'nin index'iyle aynı değil", "P bir Series olduğu için", "Transpoz alınmadığı için sonuç her zaman hatalı", "Değerler float değil"], "Pandas dot/@ çarpımı etiketleri hizalar; isimler birebir eşleşmeli."),
        E(["S.T", "Satır ↔ sütun"], ["S_T @ P", "Günlük gelir"], ["gelir + 5", "Skaler broadcasting"], ["np.linalg.inv(A) @ B", "x = A⁻¹·B"]),
        DY("(Günler × Meyveler) boyutlu matris, (Meyveler) uzunluğunda bir vektörle çarpılınca sonuç (Günler) uzunluğunda olur.", true, "İç boyut (meyveler) eşleşir ve kaybolur; sonuç her gün için bir gelir değeridir."),
      ],
    },
    {
      id: "hw2-c", baslik: "Task C: Döngü ve vektörleştirme",
      adimlar: [
        O("Görev: 10 milyon işlemin toplamı", undefined, `${HW2_UYARI}
          <p><b>Görev (özet):</b> 10.000.000 rastgele işlem değeri üretilir. <b>Stajyer A</b> toplamı Python <code>for</code> döngüsüyle, <b>Stajyer B</b> NumPy/Pandas vektörleştirmesiyle (<code>.sum()</code>) hesaplar. İki yöntemin süresi ölçülür ve <b>Speedup = Time_Loop / Time_Vector</b> hesaplanır.</p>
          <p><b>Veri üretme:</b> <code>np.random.rand(n)</code> [0, 1) arası; <code>np.random.default_rng(seed).uniform(alt, ust, n)</code> modern ve tekrarlanabilir yol. 10⁷ float64 ≈ <b>80 MB</b> bellek.</p>
          <p>⚠️ Bu uygulamanın terminalinde <b>10 saniyelik süre sınırı</b> var: denemelerde n = 1.000.000 kullan; tam ödevi kendi Python'unda (ya da Jupyter'de) çalıştır.</p>
          ${hwBag(["n-performans", "NumPy performansı ve vektörleştirme"], ["np2-toplama", "Toplama fonksiyonları"])}`,
          { etiket: "Homework 2 · Task C", kod: "rng = np.random.default_rng(42)\nveri = rng.uniform(10, 1000, 1_000_000)\nprint(veri.shape, veri.dtype, veri.nbytes / 1e6, 'MB')\nprint(veri.min() >= 10, veri.max() < 1000)" }),
        O("Süre ölçmek: time.perf_counter", undefined, `
          <p><code>time.perf_counter()</code> kısa süreleri ölçmek için en hassas saattir (<code>time.time()</code> sistem saatidir, çözünürlüğü düşük olabilir):</p>
          <pre>baslangic = time.perf_counter()
... ölçülecek kod ...
sure = time.perf_counter() - baslangic</pre>
          <p>Döngü sürümü bir fonksiyon içinde: <code>toplam = 0</code>, <code>for x in dizi: toplam += x</code>. Daha tutarlı ölçüm için <code>timeit</code> modülü kodu birçok kez çalıştırıp en iyiyi alır.</p>`,
          { etiket: "Homework 2 · Task C", kod: "import time\n\ndef dongu_toplam(dizi):\n    toplam = 0.0\n    for x in dizi:\n        toplam += x\n    return toplam\n\nveri = np.arange(1, 200_001, dtype=float)\nt0 = time.perf_counter(); a = dongu_toplam(veri); t_dongu = time.perf_counter() - t0\nt0 = time.perf_counter(); b = veri.sum(); t_vektor = time.perf_counter() - t0\nprint(a == b, a)\nprint(f'döngü {t_dongu:.4f} s, vektör {t_vektor:.6f} s, speedup ≈ {t_dongu / t_vektor:.0f}x')" }),
        O("Vektörleştirme neden hızlı?", undefined, `
          <ul><li>Döngü <b>C'de</b> çalışır; her eleman için Python yorumlayıcısı devreye girmez.</li>
          <li>Elemanlar <b>bitişik bellekte</b> ve <b>aynı tipte</b>: tip kontrolü, Python nesnesi (float kutusu) oluşturma yok.</li>
          <li>CPU önbelleği ve SIMD komutları verimli kullanılır.</li></ul>
          <p>Sonuç: speedup genelde <b>onlarca ile yüzlerce kat</b> (makineye göre değişir). Ödevde kesin sayı değil, ölçüm yöntemi ve yorum önemlidir.</p>
          <p><b>Ayrıntı:</b> İki toplam son basamaklarda <b>çok az farklı</b> çıkabilir. NumPy <b>ikili (pairwise) toplama</b> kullanır, döngü sırayla toplar; kayan nokta yuvarlama hataları farklı birikir. Karşılaştırmada <code>==</code> yerine <code>np.isclose</code> kullan.</p>`,
          { etiket: "Homework 2 · Task C", kod: "rng = np.random.default_rng(0)\nveri = rng.random(1_000_000)\ndongu = 0.0\nfor x in veri:\n    dongu += x\nprint(dongu == veri.sum(), np.isclose(dongu, veri.sum()))\nprint(abs(dongu - veri.sum()) < 1e-6)" }),
        Y("t_loop = 2.5\nt_vector = 0.01\nprint(round(t_loop / t_vector))", "250", "Speedup = Time_Loop / Time_Vector = 2.5 / 0.01 = 250 kat."),
        C("veri = np.array([0.1, 0.2, 0.3])\ntoplam = 0\nfor x in veri:\n    toplam += x\nprint(np.isclose(toplam, veri.sum()))", ["True", "False", "0.6", "Hata verir"], "Toplamlar en fazla son basamaklarda farklıdır; isclose küçük farkları tolere eder."),
        S("Kısa kod parçalarının süresini ölçmek için en uygun fonksiyon hangisi?", ["time.perf_counter()", "time.sleep()", "datetime.date.today()", "np.random.rand()"], "perf_counter yüksek çözünürlüklü, monoton bir sayaçtır."),
        S("NumPy'ın .sum() metodu Python for döngüsünden neden çok daha hızlı?", ["Döngü C'de, bitişik ve tek tipli bellek üzerinde, Python nesnesi oluşturmadan çalışır", "Sonucu önbellekten okur", "Toplamı yaklaşık hesaplar", "Birden çok bilgisayar kullanır"], "Vektörleştirme: yorumlayıcı yükü ve tip kontrolü olmadan derlenmiş kodda döngü."),
        E(["Time_Loop / Time_Vector", "Speedup"], ["perf_counter", "Süre ölçümü"], ["np.isclose", "Yaklaşık eşitlik"], ["default_rng(42)", "Tekrarlanabilir rastgele"]),
        DY("Döngüyle ve .sum() ile hesaplanan 10 milyon float'ın toplamı her zaman bit bit aynıdır.", false, "Toplama sırası farklı (NumPy pairwise toplar) olduğu için kayan nokta hataları farklı birikebilir."),
      ],
    },
  ],
});
