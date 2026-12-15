// Bölüm 21 — Descriptive_Statistics.ipynb, Probability.ipynb, Inferential_statistics.ipynb
// (Moodle: "Linear Algebra, Statistic and Probability", 7–13 Aralık).
// Rastgele veri kullanan örneklerde çıktı test edilmez; test edilenler sabit verilerle çalışır.

const IST = (defter, bolum) => ({ etiket: `${defter}.ipynb · ${bolum}` });
const SINAV_PUANLARI = "exam_scores = [78, 85, 92, 68, 95, 75, 88, 72, 80, 90, 85, 78, 65, 98, 82]\n";

UNITELER.push({
  id: "u-ist", renk: "yesil", baslik: "İstatistik ve Olasılık", kaynak: "Descriptive / Probability / Inferential", slaytSayisi: 0,
  altBaslik: "Ortalama, medyan, mod, varyans, std, olasılık, koşullu olasılık, Bayes, dağılımlar, hipotez testi, güven aralığı",
  dersler: [
    {
      id: "ist-merkez", baslik: "Merkezi eğilim: ortalama, medyan, mod",
      adimlar: [
        O("Betimsel istatistik nedir?", undefined, `
          <p>Bu bölüm hocanın üç defterini işler: <b>Descriptive_Statistics</b>, <b>Probability</b> ve <b>Inferential_statistics</b>.</p>
          <p><b>Betimsel (descriptive) istatistik</b> bir veri setinin temel özelliklerini <b>özetler ve tanımlar</b>. Örneklemden popülasyon hakkında çıkarım yapan <b>çıkarımsal (inferential)</b> istatistiğin aksine yalnızca gözleneni anlatır.</p>
          <table><tr><th>Kategori</th><th>Ne anlatır?</th><th>Ölçüler</th></tr>
          <tr><td><b>Merkezi eğilim</b></td><td>Verinin "tipik" değeri</td><td>Mean, Median, Mode</td></tr>
          <tr><td><b>Yayılım (dispersion)</b></td><td>Veri ne kadar dağınık?</td><td>Variance, Standard Deviation, Range, IQR</td></tr></table>`,
          IST("Descriptive_Statistics", "Introduction")),
        O("Ortalama (mean) ve aykırı değer", undefined, `
          <p><b>Ortalama:</b> tüm değerlerin toplamı / değer sayısı → <code>x̄ = Σx / n</code>. NumPy: <code>np.mean(data)</code>.</p>
          <ul><li><b>Avantaj:</b> tüm veri noktalarını kullanır, yaygın bilinir.</li>
          <li><b>Dezavantaj:</b> <b>aykırı değerlere (outlier) duyarlıdır</b>; tek bir uç değer ortalamayı ciddi biçimde kaydırır.</li></ul>
          <p>Örnek: 1–10 sayılarının ortalaması 5.5; son değer 10 yerine 100 olunca ortalama <b>14.5</b>'e çıkar.</p>`,
          { ...IST("Descriptive_Statistics", "Mean"), kod: "data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\ndata_with_outlier = [1, 2, 3, 4, 5, 6, 7, 8, 9, 100]\nprint(np.mean(data), np.mean(data_with_outlier))" }),
        O("Medyan ve mod", undefined, `
          <p><b>Medyan:</b> veri sıralandığında <b>ortadaki</b> değer; eleman sayısı çiftse ortadaki iki değerin ortalaması. Aykırı değerlerden <b>etkilenmez</b>: yukarıdaki iki listenin medyanı da 5.5'tir. Çarpık verilerde (gelir gibi) tipik değeri ortalamadan iyi gösterir.</p>
          <p><b>Mod:</b> en sık görülen değer. Tek modlu (unimodal), çok modlu (multimodal) ya da modsuz olabilir; <b>kategorik</b> veride de kullanılabilir. SciPy: <code>stats.mode(data)</code> → <code>.mode</code> ve <code>.count</code>; Pandas: <code>Series.mode()</code>.</p>`,
          { ...IST("Descriptive_Statistics", "Median / Mode"), kod: "from scipy import stats\nprint(np.median([1, 2, 3, 4, 5, 6, 7, 8, 9, 100]))\nm = stats.mode([1, 2, 2, 3, 4, 4, 4, 5])\nprint(f'Mode: {m.mode}, Count: {m.count}')\nprint(pd.Series(['a', 'b', 'a']).mode().tolist())" }),
        Y("print(np.mean([2, 4, 6, 100]))", "28.0", "(2 + 4 + 6 + 100) / 4 = 28.0; tek aykırı değer ortalamayı çok yükseltti."),
        Y("print(np.median([2, 4, 6, 100]))", "5.0", "Sıralı 4 değer: ortadaki ikisi 4 ve 6 → (4 + 6) / 2 = 5.0. Aykırı değer medyanı etkilemedi."),
        C("from scipy import stats\nm = stats.mode([3, 1, 3, 2, 3, 1])\nprint(m.mode, m.count)", ["3 3", "1 2", "3 6", "2 1"], "3 değeri 3 kez geçiyor: en sık değer."),
        S("Gelir verisinde birkaç milyarder var. Tipik geliri en iyi hangisi gösterir?", ["Medyan", "Ortalama", "Varyans", "Maksimum"], "Medyan aykırı değerlere dayanıklıdır; ortalama milyarderler yüzünden yukarı kayar."),
        E(["Mean", "Aykırı değere duyarlı"], ["Median", "Ortadaki değer"], ["Mode", "En sık değer"], ["Descriptive", "Gözleneni özetler"]),
        DY("Mod yalnızca sayısal verilerde hesaplanabilir.", false, "Mod en sık görülen değerdir; kategorik veride de (ör. en sık renk) kullanılır."),
      ],
    },
    {
      id: "ist-yayilim", baslik: "Yayılım: varyans, standart sapma, görselleştirme",
      adimlar: [
        O("Varyans ve ddof", undefined, `
          <p><b>Varyans</b>, her değerin ortalamadan farkının karesinin ortalamasıdır; verinin ortalama etrafında ne kadar dağıldığını gösterir.</p>
          <ul><li><b>Popülasyon varyansı:</b> <code>σ² = Σ(x − μ)² / N</code> → <code>np.var(data)</code> (varsayılan <code>ddof=0</code>).</li>
          <li><b>Örneklem varyansı:</b> <code>s² = Σ(x − x̄)² / (n − 1)</code> → <code>np.var(data, ddof=1)</code>. <code>n − 1</code> (Bessel düzeltmesi) örneklemden popülasyon varyansını yansız tahmin eder.</li></ul>
          <p>1–10 için: popülasyon varyansı <b>8.25</b>, örneklem varyansı <b>9.1667</b>.</p>`,
          { ...IST("Descriptive_Statistics", "Variance"), kod: "data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nprint(np.var(data))\nprint(np.var(data, ddof=1))\nprint(pd.Series(data).var())   # pandas varsayılanı ddof=1" }),
        O("Standart sapma", undefined, `
          <p><b>Standart sapma</b> varyansın karekökü: <code>np.std(data)</code> (örneklem için <code>ddof=1</code>). Verinin ortalamadan ortalama uzaklığını <b>verinin kendi biriminde</b> verir (varyans ise birimin karesindedir).</p>
          <p>1–10 için: <b>2.8723</b> (popülasyon), <b>3.0277</b> (örneklem). Küçük std → değerler ortalamaya yakın; büyük std → dağınık.</p>`,
          { ...IST("Descriptive_Statistics", "Standard Deviation"), kod: "data = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]\nprint(round(np.std(data), 4), round(np.std(data, ddof=1), 4))\nprint(np.isclose(np.std(data) ** 2, np.var(data)))" }),
        O("Histogram ve kutu grafiği", undefined, `
          <ul><li><b>Histogram:</b> veriyi aralıklara (bin) bölüp her aralıktaki sıklığı gösterir; dağılımın şeklini (simetri, çarpıklık, tepe sayısı) görmeyi sağlar. <code>plt.hist(data, bins=30)</code> ya da <code>sns.histplot(data, kde=True)</code> (yoğunluk eğrisi ekler).</li>
          <li><b>Kutu grafiği:</b> medyan, çeyrekler ve aykırı değerleri özetler. Kutu <b>IQR = Q3 − Q1</b>'dir; bıyıklar genelde 1.5×IQR'a kadar uzanır, dışındaki noktalar <b>aykırı değer</b> olarak çizilir.</li></ul>
          <p>Defterdeki sınav puanları örneği: ortalama 82.07, medyan 82.0, mod 78 (2 kez), varyans 87.53, std 9.36.</p>`,
          { ...IST("Descriptive_Statistics", "Visualization"), kod: SNS + "from scipy import stats\n" + SINAV_PUANLARI + "print(f'Mean: {np.mean(exam_scores):.2f}  Median: {np.median(exam_scores)}')\nprint(f'Variance: {np.var(exam_scores):.2f}  Std: {np.std(exam_scores):.2f}')\nq1, q3 = np.percentile(exam_scores, [25, 75])\nprint('IQR:', q3 - q1)\nfig, ax = plt.subplots(1, 2, figsize=(8, 3))\nax[0].hist(exam_scores, bins=10, edgecolor='black')\nsns.boxplot(y=exam_scores, ax=ax[1])" }),
        C("print(np.var([2, 4, 6]))", ["2.6666666666666665", "4.0", "2.0", "1.632993161855452"], "Ortalama 4; kare farklar 4, 0, 4 → 8 / 3 (ddof=0)."),
        Y("print(np.var([2, 4, 6], ddof=1))", "4.0", "Örneklem varyansı: 8 / (3 − 1) = 4.0."),
        Y("print(np.std([2, 4, 6], ddof=1))", "2.0", "Örneklem std = √4 = 2.0."),
        C("print(pd.Series([2, 4, 6]).std())", ["2.0", "1.632993161855452", "4.0", "2.6666666666666665"], "pandas std varsayılan olarak ddof=1 (örneklem) kullanır."),
        S("Standart sapma neden varyanstan daha kolay yorumlanır?", ["Verinin kendi birimindedir (varyans birimin karesindedir)", "Her zaman daha küçüktür", "Aykırı değerlerden etkilenmez", "Negatif olabilir"], "Std = √varyans; cm cinsinden veride std de cm'dir, varyans cm²'dir."),
        E(["ddof=0", "Popülasyon (N'e böl)"], ["ddof=1", "Örneklem (n − 1'e böl)"], ["IQR", "Q3 − Q1"], ["kde=True", "Yoğunluk eğrisi"]),
        K("ist-ozet"),
      ],
    },
    {
      id: "ol-temel", baslik: "Olasılık temelleri: örnek uzay ve olaylar",
      adimlar: [
        O("Örnek uzay, olay ve olasılık", undefined, `
          <p><b>Olasılık</b> bir olayın gerçekleşme ihtimalinin ölçüsüdür: <b>0</b> (imkânsız) ile <b>1</b> (kesin) arasında bir sayı.</p>
          <ul><li><b>Örnek uzay (Ω ya da S):</b> bir deneyin tüm olası sonuçları. Zar: <code>{1, 2, 3, 4, 5, 6}</code>; para: <code>{Yazı, Tura}</code>.</li>
          <li><b>Olay (E):</b> örnek uzayın bir alt kümesi. Çift gelmesi: <code>{2, 4, 6}</code>; 7 gelmesi: <code>{}</code> (imkânsız olay).</li>
          <li><b>P(E) = olaydaki sonuç sayısı / toplam sonuç sayısı</b> (sonuçlar eşit olasılıklıysa).</li></ul>
          <p>Zarda: P(çift) = 3/6 = 0.5; P(4'ten büyük) = 2/6 ≈ 0.33; P(7) = 0.</p>`,
          { ...IST("Probability", "Sample Space"), kod: "def probability(event, sample_space):\n    return len(event) / len(sample_space)\n\nS = {1, 2, 3, 4, 5, 6}\nE = {2, 4, 6}\nprint(probability(E, S))\nprint(probability({5, 6}, S))" }),
        O("Küme işlemleri ve tümleyen", undefined, `
          <ul><li><b>Birleşim A ∪ B:</b> A ya da B ya da ikisi birden. Python: <code>A | B</code></li>
          <li><b>Kesişim A ∩ B:</b> hem A hem B. Python: <code>A &amp; B</code></li>
          <li><b>Tümleyen A' (Aᶜ):</b> A'nın gerçekleşmemesi: <code>S - A</code>. <b>P(A') = 1 − P(A)</b></li></ul>
          <p>Zarda A = çift {2, 4, 6}, B = 4'ten büyük {5, 6}: A ∪ B = {2, 4, 5, 6}, A ∩ B = {6}. D = {1, 3} ise Dᶜ = {2, 4, 5, 6}.</p>
          <p>Defterde <code>matplotlib_venn</code> paketinin <code>venn2</code> fonksiyonu ile Venn şeması çizilir.</p>`,
          { ...IST("Probability", "Set Operations"), kod: "S = {1, 2, 3, 4, 5, 6}\nA = {2, 4, 6}\nB = {5, 6}\nprint(A | B, A & B, S - {1, 3})\nprint(1 - len(A) / len(S))" }),
        Y("S = {1, 2, 3, 4, 5, 6}\nA = {2, 4, 6}\nB = {4, 5, 6}\nprint(sorted(A & B))", "[4, 6]", "Kesişim: hem çift hem 4 ve üstü → {4, 6}."),
        C("S = set(range(1, 7))\nA = {1, 2}\nprint(len(S - A) / len(S))", ["0.6666666666666666", "0.3333333333333333", "4", "0.5"], "Tümleyen 4 sonuç: 4/6 = 1 − 2/6."),
        S("Bir zarda 7 gelme olasılığı nedir?", ["0 (imkânsız olay, boş küme)", "1/7", "1/6", "1"], "7 örnek uzayda yok; olay boş kümedir."),
        E(["A ∪ B", "A | B"], ["A ∩ B", "A & B"], ["Aᶜ", "S - A"], ["P(Aᶜ)", "1 − P(A)"]),
        DY("Bir olayın olasılığı 1.2 olabilir.", false, "Olasılık her zaman 0 ile 1 arasındadır."),
      ],
    },
    {
      id: "ol-kosullu", baslik: "Koşullu olasılık, bağımsızlık ve Bayes",
      adimlar: [
        O("Koşullu olasılık ve bağımsızlık", undefined, `
          <p><b>Koşullu olasılık</b> P(A|B): B'nin gerçekleştiği <b>bilindiğinde</b> A'nın olasılığı.</p>
          <p style="text-align:center"><b>P(A|B) = P(A ∩ B) / P(B)</b> &nbsp; (P(B) &gt; 0)</p>
          <p><b>Bağımsız olaylar:</b> birinin gerçekleşmesi diğerinin olasılığını değiştirmez: P(A|B) = P(A), eşdeğeri <b>P(A ∩ B) = P(A) · P(B)</b>. Ör. iki kez para atmak.</p>
          <p>Defterdeki iki para örneği: A = ilk para tura, B = ikinci para tura. P(A) = P(B) = 0.5, P(A ∩ B) = 0.25 = 0.5 · 0.5 → bağımsız.</p>`,
          { ...IST("Probability", "Conditional / Independent"), kod: "def probability(event, space):\n    return len(event) / len(space)\n\nS = {('H', 'H'), ('H', 'T'), ('T', 'H'), ('T', 'T')}\nA = {('H', 'H'), ('H', 'T')}\nB = {('H', 'H'), ('T', 'H')}\npA, pB, pAB = probability(A, S), probability(B, S), probability(A & B, S)\nprint(pA, pB, pAB, pAB == pA * pB)\nprint('P(A|B) =', pAB / pB)" }),
        O("Toplam olasılık yasası ve Bayes teoremi", undefined, `
          <p><b>Toplam olasılık:</b> B₁…Bₙ örnek uzayı parçalıyorsa (ayrık ve birleşimi Ω): <code>P(A) = Σ P(A|Bᵢ) · P(Bᵢ)</code></p>
          <p><b>Bayes teoremi</b> yeni kanıtla olasılığı günceller:</p>
          <p style="text-align:center"><b>P(A|B) = P(B|A) · P(A) / P(B)</b>, &nbsp; P(B) = P(B|A)P(A) + P(B|Aᶜ)P(Aᶜ)</p>
          <ul><li><b>P(A)</b>: önsel (prior) olasılık</li><li><b>P(B|A)</b>: olabilirlik (likelihood)</li><li><b>P(A|B)</b>: sonsal (posterior) olasılık</li></ul>`,
          IST("Probability", "Bayes' Theorem")),
        O("Örnek: tıbbi test", undefined, `
          <p>A = hastalık, B = pozitif test. P(A) = 0.01 (nüfusun %1'i hasta), P(B|A) = 0.95 (duyarlılık), P(B|Aᶜ) = 0.05 (yanlış pozitif oranı).</p>
          <p>P(B) = 0.95·0.01 + 0.05·0.99 = 0.059 → <b>P(A|B) = 0.0095 / 0.059 ≈ 0.161</b></p>
          <p>Oldukça doğru bir teste rağmen pozitif çıkan birinin gerçekten hasta olma olasılığı yalnızca <b>%16.1</b>'dir; çünkü hastalık nadirdir. Ders: <b>taban oranları (base rates)</b>, yani önsel olasılıklar, mutlaka hesaba katılmalı.</p>`,
          { ...IST("Probability", "Medical Diagnosis"), kod: "P_A = 0.01\nP_B_given_A = 0.95\nP_B_given_not_A = 0.05\nP_B = P_B_given_A * P_A + P_B_given_not_A * (1 - P_A)\nP_A_given_B = P_B_given_A * P_A / P_B\nprint(f'P(B): {P_B:.3f}')\nprint(f'P(A|B): {P_A_given_B:.3f}')" }),
        Y("prior = 0.2\nlikelihood = 0.8\nevidence = 0.4\nprint(round(likelihood * prior / evidence, 2))", "0.4", "Posterior = likelihood · prior / evidence = 0.16 / 0.4 = 0.4."),
        C("P_A, P_B_A, P_B_nA = 0.5, 0.9, 0.1\nP_B = P_B_A * P_A + P_B_nA * (1 - P_A)\nprint(round(P_B_A * P_A / P_B, 2))", ["0.9", "0.5", "0.45", "0.1"], "P(B) = 0.45 + 0.05 = 0.5 → P(A|B) = 0.45 / 0.5 = 0.9."),
        S("P(A) = 0.3, P(B) = 0.5 ve A ile B bağımsız. P(A ∩ B) nedir?", ["0.15", "0.8", "0.2", "0.6"], "Bağımsızlıkta P(A ∩ B) = P(A)·P(B) = 0.3·0.5."),
        S("P(A ∩ B) = 0.2 ve P(B) = 0.4 ise P(A|B) nedir?", ["0.5", "0.08", "0.2", "0.6"], "P(A|B) = 0.2 / 0.4 = 0.5."),
        E(["P(A)", "Prior (önsel)"], ["P(B|A)", "Likelihood"], ["P(A|B)", "Posterior (sonsal)"], ["P(A ∩ B) = P(A)P(B)", "Bağımsızlık"]),
        DY("Bir test %95 doğruysa, pozitif çıkan kişinin hasta olma olasılığı her zaman %95'tir.", false, "Hastalık nadirse (taban oranı düşükse) sonsal olasılık çok daha düşüktür; örnekte %16.1."),
        K("ol-bayes"),
      ],
    },
    {
      id: "ol-dagilim", baslik: "Olasılık dağılımları ve merkezi limit teoremi",
      adimlar: [
        O("Kesikli dağılımlar: Bernoulli ve Binom", undefined, `
          <ul><li><b>Bernoulli:</b> tek deneme, iki sonuç (başarı p, başarısızlık 1 − p). Ör. tek para atışı.</li>
          <li><b>Binom:</b> n bağımsız Bernoulli denemesindeki başarı sayısı. <code>stats.binom(n, p)</code>; <code>.pmf(k)</code> (olasılık kütle fonksiyonu) tam olarak k başarı olasılığını verir.</li></ul>
          <p>Defterde <code>n = 10, p = 0.5</code> için <code>plt.bar(x, binomial.pmf(x))</code> çizilir: 5 civarında tepe yapan simetrik bir dağılım.</p>`,
          { ...IST("Probability", "Discrete Distributions"), kod: MPL + "from scipy import stats\nbinomial = stats.binom(10, 0.5)\nx = np.arange(0, 11)\nplt.bar(x, binomial.pmf(x))\nplt.title('Binomial Distribution')\nprint(round(binomial.pmf(5), 4))\nprint(round(binomial.pmf(x).sum(), 4))\nprint(binomial.mean())" }),
        O("Sürekli dağılımlar: Normal ve Üstel", undefined, `
          <ul><li><b>Normal (Gauss):</b> çan eğrisi; ortalama μ ve std σ ile belirlenir. <code>stats.norm(mu, sigma)</code>; <code>.pdf(x)</code> olasılık <b>yoğunluk</b> fonksiyonu, <code>.cdf(x)</code> ≤ x olma olasılığı. Değerlerin yaklaşık %68'i μ ± σ, %95'i μ ± 2σ içindedir.</li>
          <li><b>Üstel (exponential):</b> olaylar arası bekleme süresi; λ oranı için <code>stats.expon(scale=1/λ)</code>.</li></ul>
          <p>Sürekli dağılımda tek bir noktanın olasılığı 0'dır; olasılık bir <b>aralığın</b> eğri altındaki alanıdır: P(a ≤ X ≤ b) = cdf(b) − cdf(a).</p>`,
          { ...IST("Probability", "Continuous Distributions"), kod: MPL + "from scipy import stats\nnormal = stats.norm(0, 1)\nx = np.linspace(-4, 4, 100)\nplt.plot(x, normal.pdf(x)); plt.title('Normal Distribution')\nprint(round(normal.cdf(0), 3))\nprint(round(normal.cdf(1) - normal.cdf(-1), 4))\nprint(round(stats.expon(scale=1 / 0.5).mean(), 2))" }),
        O("Merkezi limit teoremi ve veriden olasılık", undefined, `
          <p><b>Merkezi limit teoremi (CLT):</b> Popülasyon dağılımı ne olursa olsun, yeterince büyük örneklemlerin <b>ortalamalarının</b> dağılımı <b>normale yaklaşır</b>. Defterde 5 zarın ortalaması 1000 kez hesaplanıp histogramı çizilir: zar düzgün dağılsa da ortalamalar çan eğrisi oluşturur.</p>
          <p><b>Veriden olasılık:</b> Bir veri setinde göreli sıklıklar olasılık tahminidir: <code>df['Outcome'].value_counts() / len(df)</code> (ya da <code>value_counts(normalize=True)</code>).</p>`,
          { ...IST("Probability", "Central Limit Theorem"), kod: MPL + "rng = np.random.default_rng(0)\nmeans = rng.integers(1, 7, size=(1000, 5)).mean(axis=1)\nplt.hist(means, bins=20, edgecolor='black'); plt.title('5 zarın ortalaması')\nprint(round(means.mean(), 1))\ndf = pd.DataFrame({'Outcome': ['A', 'B', 'A', 'A', 'B', 'C', 'B']})\nprint((df['Outcome'].value_counts() / len(df)).round(3))" }),
        C("from scipy import stats\nprint(round(stats.binom(3, 0.5).pmf(3), 3))", ["0.125", "0.5", "0.375", "1.0"], "3 atışta 3 tura: 0.5³ = 0.125."),
        C("from scipy import stats\nprint(stats.norm(0, 1).cdf(0))", ["0.5", "0.0", "0.3989422804014327", "1.0"], "Standart normal simetriktir; 0'ın altında kalma olasılığı yarıdır. (0.3989 pdf(0)'dır.)"),
        Y("df = pd.DataFrame({'o': ['A', 'B', 'A', 'A']})\nprint(df['o'].value_counts(normalize=True)['A'])", "0.75", "A 4 gözlemin 3'ünde: göreli sıklık 0.75."),
        E(["Binom", "n denemede başarı sayısı"], ["Normal", "Çan eğrisi"], ["Üstel", "Bekleme süresi"], ["CLT", "Ortalamalar normale yaklaşır"]),
        S("Binom gibi kesikli bir dağılımda tam olarak k olasılığını hangisi verir?", ["pmf(k)", "pdf(k)", "cdf(k)", "rvs(k)"], "pmf: olasılık kütle fonksiyonu (kesikli). pdf sürekli dağılımlar için yoğunluk, cdf birikimli olasılıktır."),
        DY("Merkezi limit teoremine göre yalnızca normal dağılan popülasyonlardan alınan örneklem ortalamaları normale yaklaşır.", false, "CLT'nin gücü buradadır: popülasyon dağılımı ne olursa olsun (zar gibi düzgün dağılım dahil) örneklem ortalamaları normale yaklaşır."),
      ],
    },
    {
      id: "ist-cikarim", baslik: "Çıkarımsal istatistik: hipotez testi ve güven aralığı",
      adimlar: [
        O("Popülasyon, örneklem, parametre, istatistik", undefined, `
          <p><b>Çıkarımsal istatistik</b>, bir <b>örneklemden</b> elde edilen veriyle <b>popülasyon</b> hakkında sonuç çıkarır; tüm popülasyonu incelemek pratik değilse kullanılır.</p>
          <table><tr><th>Kavram</th><th>Anlamı</th></tr>
          <tr><td>Population</td><td>İlgilendiğimiz tüm grup</td></tr><tr><td>Sample</td><td>Veri topladığımız alt küme</td></tr>
          <tr><td>Parameter</td><td>Popülasyonun sayısal özelliği (μ)</td></tr><tr><td>Statistic</td><td>Örneklemin sayısal özelliği (x̄)</td></tr></table>
          <p>Amaçlar: <b>tahmin (estimation)</b> ve <b>hipotez testi</b>.</p>`,
          IST("Inferential_statistics", "Introduction")),
        O("Hipotez testinin adımları", undefined, `
          <ol><li><b>H₀ ve Hₐ'yı belirle.</b> H₀ (sıfır hipotezi): "etki yok", mevcut durum; çürütmeye çalıştığımız. Hₐ (alternatif): desteklemek istediğimiz etki/fark.</li>
          <li><b>Anlamlılık düzeyi α</b>: H₀ doğruyken onu reddetme olasılığı; genelde <b>0.05</b>.</li>
          <li><b>Test istatistiğini hesapla</b>: veri H₀ altında beklenenden ne kadar sapıyor?</li>
          <li><b>p-değeri</b>: H₀ doğruysa, gözlenen kadar uç bir test istatistiği elde etme olasılığı.</li>
          <li><b>Karar:</b> <b>p &lt; α → H₀ reddedilir</b> (güçlü kanıt). p ≥ α → H₀ <b>reddedilemez</b> (yeterli kanıt yok; "H₀ kanıtlandı" denmez).</li></ol>
          <table><tr><th>Test</th><th>Ne zaman?</th></tr>
          <tr><td>Tek / çift kuyruklu</td><td>Hₐ yön belirtiyorsa (&gt;, &lt;) tek, belirtmiyorsa (≠) çift kuyruk</td></tr>
          <tr><td>Z-testi</td><td>Büyük örneklem (n ≥ 30), popülasyon std'si biliniyor</td></tr>
          <tr><td>t-testi</td><td>Küçük örneklem ya da popülasyon std'si bilinmiyor</td></tr>
          <tr><td>Ki-kare</td><td>Kategorik veri</td></tr><tr><td>ANOVA</td><td>Çok grubun ortalamalarını karşılaştırma</td></tr></table>`,
          IST("Inferential_statistics", "Hypothesis Testing")),
        O("Tek örneklem t-testi", undefined, `
          <p>"Kadınların ortalama boyu 165 cm'den farklı mı?" → H₀: μ = 165, Hₐ: μ ≠ 165 (çift kuyruk). Popülasyon std'si bilinmediği için t-testi:</p>
          <p><code>t_statistic, p_value = stats.ttest_1samp(sample, 165)</code></p>
          <p>Tek kuyruklu (Hₐ: μ &gt; 165) için <code>alternative='greater'</code> verilebilir ya da t istatistiğinden <code>stats.t.sf(t, n − 1)</code> (survival function = 1 − CDF) ile p hesaplanır.</p>`,
          { ...IST("Inferential_statistics", "t-test"), kod: "from scipy import stats\nnp.random.seed(42)\nsample_heights = np.random.normal(168, 7, 100)\nt_statistic, p_value = stats.ttest_1samp(sample_heights, 165)\nprint(f'T-statistic: {t_statistic:.3f}  P-value: {p_value:.4f}')\nprint('Reject H0' if p_value <= 0.05 else 'Fail to reject H0')\nprint(stats.ttest_1samp(sample_heights, 165, alternative='greater').pvalue < p_value)" }),
        O("Güven aralığı", undefined, `
          <p><b>Güven aralığı (CI)</b>, popülasyon parametresini belirli bir güvenle içermesi beklenen değer aralığıdır: <b>nokta tahmini ± hata payı</b>. Yaygın düzeyler %90, %95, %99.</p>
          <p><code>stats.t.interval(0.95, len(x) − 1, loc=np.mean(x), scale=stats.sem(x))</code> (<code>sem</code>: ortalamanın standart hatası = s / √n).</p>
          <p><b>Yorum:</b> Popülasyondan tekrar tekrar örneklem alıp her biri için %95 CI hesaplasak, bu aralıkların yaklaşık <b>%95'i</b> gerçek parametreyi içerir.</p>
          <ul><li>Güven düzeyi arttıkça aralık <b>genişler</b>; örneklem büyüdükçe <b>daralır</b>.</li>
          <li><b>Testle ilişki:</b> Varsayılan değer (ör. 165) %95 CI'nin <b>dışındaysa</b> H₀ α = 0.05'te reddedilir; içindeyse reddedilemez.</li></ul>`,
          { ...IST("Inferential_statistics", "Confidence Intervals"), kod: "from scipy import stats\nx = np.array([160, 165, 170, 175, 168, 172, 166, 169])\nfor cl in [0.90, 0.95, 0.99]:\n    alt, ust = stats.t.interval(cl, len(x) - 1, loc=np.mean(x), scale=stats.sem(x))\n    print(cl, round(alt, 2), round(ust, 2), 'genişlik', round(ust - alt, 2))" }),
        O("Hata türleri ve testin gücü", undefined, `
          <table><tr><th></th><th>H₀ gerçekte doğru</th><th>H₀ gerçekte yanlış</th></tr>
          <tr><td>H₀ reddedildi</td><td><b>Tip I hata</b> (yanlış pozitif), olasılığı α</td><td>Doğru karar</td></tr>
          <tr><td>H₀ reddedilmedi</td><td>Doğru karar</td><td><b>Tip II hata</b> (yanlış negatif), olasılığı β</td></tr></table>
          <p><b>Testin gücü (power) = 1 − β</b>: H₀ yanlışken onu doğru şekilde reddetme olasılığı. Etki büyüklüğü (effect size, ör. (168 − 165)/7), örneklem büyüklüğü ve α arttıkça güç artar. Defterde <code>statsmodels.stats.power.tt_solve_power</code> ile hesaplanır.</p>`,
          IST("Inferential_statistics", "Errors and Power")),
        S("p-değeri 0.03 ve α = 0.05. Karar nedir?", ["H₀ reddedilir", "H₀ reddedilemez", "H₀ kanıtlanmış olur", "α değiştirilmeli"], "p < α → H₀ reddedilir; sonuç istatistiksel olarak anlamlıdır."),
        S("p-değeri 0.20 ve α = 0.05 iken doğru ifade hangisi?", ["H₀'ı reddetmek için yeterli kanıt yok", "H₀ doğrudur, kanıtlandı", "Hₐ doğrudur", "Tip I hata yapıldı"], "p ≥ α → H₀ reddedilemez; bu H₀'ın kanıtlandığı anlamına gelmez."),
        E(["Tip I hata", "Doğru H₀'ı reddetmek"], ["Tip II hata", "Yanlış H₀'ı reddetmemek"], ["Power", "1 − β"], ["α", "Anlamlılık düzeyi"]),
        S("Popülasyon std'si bilinmeyen 20 kişilik bir örneklemle ortalamayı test edeceksiniz. Hangi test?", ["t-testi", "Z-testi", "Ki-kare", "ANOVA"], "Küçük örneklem ve bilinmeyen popülasyon std'si → t-testi."),
        C("from scipy import stats\nx = [1, 2, 3, 4, 5]\nprint(round(stats.sem(x), 4))", ["0.7071", "1.5811", "1.4142", "2.5"], "sem = s / √n = 1.5811 / √5 ≈ 0.7071 (s örneklem std'si, ddof=1)."),
        DY("Güven düzeyi %95'ten %99'a çıkarılınca güven aralığı daralır.", false, "Daha yüksek güven için daha geniş bir aralık gerekir."),
        DY("%95 güven aralığı (166, 170) ise H₀: μ = 165, α = 0.05'te reddedilir.", true, "165 aralığın dışında → H₀ reddedilir."),
        B("Hipotez testinde karar", "p-değeri α'dan ___ ise H₀ reddedilir; değilse H₀ ___.", ["küçük", "reddedilemez"], ["küçük", "reddedilemez", "büyük", "kabul edilir"], "p < α → reddet; aksi halde 'reddedilemez' denir, 'kabul edilir/kanıtlandı' denmez.", true),
      ],
    },
  ],
});
