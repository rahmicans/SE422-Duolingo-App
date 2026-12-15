// Bölüm 22 — Scipy_Short_Introduction.ipynb ve Predictive_Modeling.ipynb
// (Moodle: "Predictive Modeling, Classification, Clustering, Scipy and scikit learn", 14–20 Aralık).
// Predictive_Modeling defteri yalnızca anlatım içerir; regresyon örnekleri burada NumPy/scikit-learn ile küçük verilerle yazıldı.

const PM = (defter, bolum) => ({ etiket: `${defter}.ipynb · ${bolum}` });

UNITELER.push({
  id: "u-model", renk: "turkuaz", baslik: "SciPy ve Tahmine Dayalı Modelleme", kaynak: "Scipy_Short_Introduction / Predictive_Modeling", slaytSayisi: 0,
  altBaslik: "scipy.stats, dağılım nesneleri, çarpıklık/basıklık, model türleri, overfitting, bias-variance, lineer regresyon, R², MSE",
  dersler: [
    {
      id: "sp-stats", baslik: "scipy.stats ile istatistik",
      adimlar: [
        O("scipy.stats ne işe yarar?", undefined, `
          <p><code>scipy.stats</code>, SciPy'ın istatistik alt paketidir; çok sayıda istatistik fonksiyonu ve olasılık dağılımı içerir.</p>
          <ol><li><b>Olasılık dağılımları:</b> Normal, Binom, Poisson, Üstel, t, Ki-kare, F... PDF/PMF, CDF, rastgele sayı, kantil (ters CDF), veriye dağılım uydurma.</li>
          <li><b>Betimsel istatistik:</b> ortalama, varyans, std, çarpıklık, basıklık, yüzdelikler.</li>
          <li><b>İstatistiksel testler:</b> t-testleri (tek/iki örneklem, eşleştirilmiş), ANOVA, ki-kare, korelasyon (Pearson, Spearman), parametrik olmayan testler (Mann-Whitney U, Kruskal-Wallis); güven aralıkları.</li>
          <li><b>Diğer:</b> çekirdek yoğunluk tahmini, regresyon, sağkalım analizi...</li></ol>`,
          PM("Scipy_Short_Introduction", "Introduction")),
        O("Çarpıklık (skewness) ve basıklık (kurtosis)", undefined, `
          <ul><li><b>Skewness:</b> dağılımın <b>asimetrisi</b>. Pozitif → kuyruk <b>sağa</b> uzar; negatif → <b>sola</b>. Simetrik dağılımda ≈ 0.</li>
          <li><b>Kurtosis:</b> dağılımın "kuyrukluluğu", yani verinin ne kadarının kuyruklarda, ne kadarının merkezde olduğu. Yüksek → ağır kuyruk, sivri tepe; düşük → hafif kuyruk, basık. <code>stats.kurtosis</code> varsayılan olarak <b>fazlalık (excess)</b> basıklığı verir: normal dağılım için ≈ 0.</li></ul>`,
          { ...PM("Scipy_Short_Introduction", "Descriptive"), kod: "from scipy import stats\nsag = [1, 1, 2, 2, 3, 10]\nprint(round(stats.skew(sag), 3))\nprint(round(stats.skew([1, 2, 3, 4, 5]), 3))\nprint(round(stats.kurtosis([1, 2, 3, 4, 5]), 3))" }),
        O("Dağılım nesneleri: rvs, pdf, cdf, ppf", undefined, `
          <p><code>norm_dist = stats.norm(loc=5, scale=2)</code> ortalaması 5, std'si 2 olan bir normal dağılım <b>nesnesi</b> oluşturur:</p>
          <ul><li><code>.rvs(size=10)</code>: bu dağılımdan 10 rastgele örnek</li>
          <li><code>.pdf(x=6)</code>: 6'daki olasılık <b>yoğunluğu</b> (6'yı gözlemenin göreli olabilirliği)</li>
          <li><code>.cdf(x=6)</code>: X ≤ 6 olasılığı → <b>0.691</b></li>
          <li><code>.ppf(q)</code>: CDF'nin tersi (kantil): <code>ppf(0.5)</code> = 5 (medyan)</li></ul>`,
          { ...PM("Scipy_Short_Introduction", "stats.norm"), kod: "from scipy import stats\nnorm_dist = stats.norm(loc=5, scale=2)\nprint(len(norm_dist.rvs(size=10)))\nprint(f'PDF at x=6: {norm_dist.pdf(x=6):.3f}')\nprint(f'CDF up to x=6: {norm_dist.cdf(x=6):.3f}')\nprint(norm_dist.ppf(0.5))" }),
        O("Tek örneklem t-testi ile karar", undefined, `
          <p><code>stats.ttest_1samp(data, popmean=0)</code> verinin ortalamasının 0'dan anlamlı biçimde farklı olup olmadığını test eder; <b>t istatistiği</b> ve <b>p-değeri</b> döndürür.</p>
          <p>%95 güvenle karar: <code>if p_value &lt; 0.05:</code> "ortalama 0'dan anlamlı biçimde farklı", değilse "anlamlı fark yok". Defterdeki çalıştırmada t = −1.147, p = 0.254 → fark anlamlı değil.</p>`,
          { ...PM("Scipy_Short_Introduction", "ttest_1samp"), kod: "from scipy import stats\ndata = np.array([0.3, -0.2, 0.5, 0.1, -0.4, 0.2, 0.0, 0.6])\nt_statistic, p_value = stats.ttest_1samp(data, popmean=0)\nprint(f'T-statistic: {t_statistic:.3f}  P-value: {p_value:.3f}')\nprint('anlamlı fark' if p_value < 0.05 else 'anlamlı fark yok')" }),
        C("from scipy import stats\nprint(round(stats.norm(loc=5, scale=2).cdf(5), 2))", ["0.5", "0.2", "5.0", "0.69"], "Normal dağılım ortalaması etrafında simetrik: X ≤ ortalama olasılığı 0.5."),
        C("from scipy import stats\nprint(stats.norm(loc=10, scale=3).ppf(0.5))", ["10.0", "0.5", "3.0", "0.1330"], "ppf CDF'nin tersidir; 0.5 kantili medyan = ortalama = 10."),
        S("Sağa uzun kuyruklu bir dağılımın (ör. gelir) çarpıklığı nasıldır?", ["Pozitif", "Negatif", "Sıfır", "Tanımsız"], "Kuyruk sağa uzuyorsa skewness pozitiftir."),
        E(["rvs", "Rastgele örnek"], ["pdf", "Yoğunluk"], ["cdf", "X ≤ x olasılığı"], ["ppf", "Ters CDF (kantil)"]),
        S("Normal dağılan bir veri için stats.kurtosis yaklaşık ne döndürür?", ["0", "3", "1", "−3"], "stats.kurtosis varsayılan olarak excess (fazlalık) basıklık verir: normal için 3 − 3 = 0."),
      ],
    },
    {
      id: "pm-giris", baslik: "Tahmine dayalı modelleme: türler ve süreç",
      adimlar: [
        O("Tahmine dayalı modelleme nedir?", undefined, `
          <p><b>Predictive modeling</b>, geçmiş ve güncel veriyi analiz ederek gelecekteki sonuçları tahmin eden istatistiksel bir tekniktir. Makine öğrenmesi algoritmalarıyla veride örüntü ve ilişkiler bulup <b>yeni, görülmemiş veri</b> için tahmin yapan bir matematiksel model kurar.</p>
          <table><tr><th>Model türü</th><th>Tahmin ettiği</th><th>Örnek algoritmalar</th></tr>
          <tr><td><b>Classification</b></td><td><b>Kategorik</b> sonuç (spam / değil)</td><td>Logistic Regression, SVM, Decision Tree, Random Forest, Naive Bayes</td></tr>
          <tr><td><b>Regression</b></td><td><b>Sürekli</b> sonuç (ev fiyatı, satış)</td><td>Linear, Polynomial, Support Vector Regression, Regression Trees</td></tr>
          <tr><td><b>Clustering</b></td><td>Benzer noktaları <b>gruplar</b> (müşteri segmentasyonu)</td><td>K-Means, Hierarchical</td></tr>
          <tr><td><b>Time Series</b></td><td>Zamanla değişen veriyi tahmin (hisse, hava)</td><td>ARIMA, Exponential Smoothing</td></tr></table>
          <p><b>Uygulamalar:</b> finans (dolandırıcılık tespiti, risk), pazarlama (müşteri kaybı/churn), sağlık (teşhis), perakende (talep tahmini), üretim (kestirimci bakım).</p>`,
          PM("Predictive_Modeling", "Types")),
        O("Modelleme süreci", undefined, `
          <ol><li><b>Problemi tanımla</b>: iş problemi ve istenen sonuç</li><li><b>Veri toplama</b></li>
          <li><b>Veri hazırlama</b>: temizleme, dönüştürme, eksik/aykırı değerler</li>
          <li><b>Özellik mühendisliği (feature engineering)</b>: mevcutlardan yeni özellikler</li>
          <li><b>Model seçimi</b></li><li><b>Eğitim (training)</b>: verinin eğitim kısmıyla</li>
          <li><b>Değerlendirme (evaluation)</b>: ayrı bir test kısmıyla</li><li><b>İnce ayar (tuning)</b>: parametreleri optimize et</li>
          <li><b>Dağıtım (deployment)</b>: üretim ortamına al</li><li><b>İzleme (monitoring)</b>: performansı takip et, gerekirse yeniden eğit</li></ol>`,
          PM("Predictive_Modeling", "Process")),
        O("Temel kavramlar ve zorluklar", undefined, `
          <ul><li><b>Features / predictors / independent variables:</b> tahmin için kullanılan girdiler (X).</li>
          <li><b>Target / dependent variable:</b> tahmin edilen çıktı (y).</li>
          <li><b>Training data</b> modeli eğitir; <b>test data</b> görülmemiş veride performansı ölçer.</li></ul>
          <table><tr><th></th><th>Overfitting (aşırı uyum)</th><th>Underfitting (yetersiz uyum)</th></tr>
          <tr><td>Model</td><td>Çok karmaşık; eğitim verisindeki <b>gürültüyü</b> de öğrenir</td><td>Çok basit; temel örüntüyü yakalayamaz</td></tr>
          <tr><td>Belirti</td><td>Eğitimde çok iyi, yeni veride kötü</td><td>Eğitimde de testte de kötü</td></tr>
          <tr><td>Hata</td><td><b>Yüksek varyans</b></td><td><b>Yüksek bias</b></td></tr></table>
          <p><b>Bias-variance dengesi:</b> Bias, modelin basitleştirici varsayımlarından gelen hata; variance, modelin eğitim verisindeki dalgalanmalara duyarlılığından gelen hata. Amaç toplam hatayı en aza indiren dengeyi bulmak.</p>
          <p>Diğer zorluklar: veri kalitesi, yorumlanabilirlik (derin öğrenme zor yorumlanır), hesaplama kaynakları.</p>`,
          { ...PM("Predictive_Modeling", "Key Concepts"), kod: "from sklearn.model_selection import train_test_split\nX = np.arange(20).reshape(10, 2)\ny = np.arange(10)\nX_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42)\nprint(X_train.shape, X_test.shape, len(y_test))" }),
        S("Ev fiyatını (sürekli bir sayı) tahmin etmek hangi model türüdür?", ["Regression", "Classification", "Clustering", "Association"], "Sürekli sonuç → regresyon; kategorik sonuç → sınıflandırma."),
        S("Model eğitim verisinde %99, test verisinde %60 doğruluk veriyor. Sorun nedir?", ["Overfitting (yüksek varyans)", "Underfitting (yüksek bias)", "Veri sızıntısı yok, model iyi", "Test verisi çok büyük"], "Eğitimde çok iyi, yeni veride kötü: model gürültüyü ezberlemiş."),
        E(["Overfitting", "Yüksek varyans"], ["Underfitting", "Yüksek bias"], ["Feature", "Bağımsız değişken"], ["Target", "Bağımlı değişken"]),
        SR("Modelleme sürecini sırala", ["Problemi tanımla", "Veri toplama", "Veri hazırlama", "Model eğitimi", "Model değerlendirme", "Dağıtım ve izleme"], [], " → ", "Problem → veri → hazırlık → eğitim → değerlendirme (test verisiyle) → dağıtım/izleme."),
        C("from sklearn.model_selection import train_test_split\nX = np.zeros((50, 3))\nX_tr, X_te = train_test_split(X, test_size=0.2, random_state=0)\nprint(len(X_tr), len(X_te))", ["40 10", "10 40", "50 10", "45 5"], "test_size=0.2 → 50'nin %20'si (10) test, 40 eğitim."),
        DY("Model performansı, eğitimde kullanılan veriyle ölçülmelidir.", false, "Değerlendirme modelin hiç görmediği test verisiyle yapılır; aksi halde overfitting fark edilmez."),
      ],
    },
    {
      id: "pm-regresyon", baslik: "Lineer regresyon",
      adimlar: [
        O("Basit ve çoklu lineer regresyon", undefined, `
          <p><b>Regresyon analizi</b>, bağımlı değişken ile bir ya da daha çok bağımsız değişken arasındaki ilişkiyi tahmin eder. <b>Lineer regresyon</b> veriye en iyi uyan doğruyu (çoklu durumda hiper düzlemi) bulur.</p>
          <ul><li><b>Basit:</b> <code>y = mx + b</code>: m eğim, b y-kesişimi.</li>
          <li><b>Çoklu:</b> <code>y = b + m₁x₁ + m₂x₂ + ... + mₙxₙ</code></li></ul>
          <p>"En iyi" doğru, hataların karelerinin toplamını en aza indirir (<b>en küçük kareler</b>). NumPy'da <code>np.polyfit(x, y, 1)</code> → [eğim, kesişim]; scikit-learn'de <code>LinearRegression().fit(X, y)</code> → <code>coef_</code>, <code>intercept_</code>.</p>`,
          { ...PM("Predictive_Modeling", "Linear Regression"), kod: "from sklearn.linear_model import LinearRegression\nx = np.array([1, 2, 3, 4, 5])\ny = np.array([3, 5, 7, 9, 11])          # y = 2x + 1\nm, b = np.polyfit(x, y, 1)\nprint(round(m, 3), round(b, 3))\nmodel = LinearRegression().fit(x.reshape(-1, 1), y)\nprint(model.coef_.round(3), round(model.intercept_, 3))\nprint(model.predict([[10]]).round(3))" }),
        O("Varsayımlar", undefined, `
          <ul><li><b>Doğrusallık (linearity):</b> bağımsız ve bağımlı değişken arasındaki ilişki doğrusal.</li>
          <li><b>Bağımsızlık:</b> gözlemler birbirinden bağımsız.</li>
          <li><b>Homoscedasticity:</b> artıkların (residuals) varyansı bağımsız değişkenin her düzeyinde sabit.</li>
          <li><b>Normallik:</b> artıklar normal dağılır.</li>
          <li><b>Çoklu bağlantı (multicollinearity) yok ya da az:</b> bağımsız değişkenler birbiriyle yüksek korelasyonlu değil.</li></ul>`,
          PM("Predictive_Modeling", "Assumptions")),
        O("Modeli yorumlamak", undefined, `
          <ul><li><b>Kesişim (b):</b> tüm bağımsız değişkenler 0 iken bağımlı değişkenin değeri. Bağımsız değişkenin 0 olması imkânsızsa pratik anlamı olmayabilir.</li>
          <li><b>Katsayı/eğim (m):</b> bağımsız değişkendeki <b>1 birim artışta</b> (diğerleri sabitken) bağımlı değişkenin beklenen değişimi. İşareti ilişkinin <b>yönünü</b> gösterir.</li>
          <li><b>p-değeri:</b> her katsayı için "katsayı = 0 (ilişki yok)" hipotezini test eder; p &lt; 0.05 → katsayı istatistiksel olarak anlamlı.</li>
          <li><b>Güven aralığı:</b> gerçek katsayının %95 güvenle bulunduğu aralık.</li></ul>`,
          PM("Predictive_Modeling", "Interpretation")),
        Y("x = np.array([0, 1, 2, 3])\ny = np.array([1, 4, 7, 10])\nm, b = np.polyfit(x, y, 1)\nprint(round(m, 2), round(b, 2))", "3.0 1.0", "Veri tam olarak y = 3x + 1 doğrusunda: eğim 3, kesişim 1."),
        S("maas = 2000 + 150·deneyim_yılı modelinde 150 neyi ifade eder?", ["Her ek deneyim yılında maaşın beklenen artışı", "Deneyimsiz birinin maaşı", "Modelin hata payı", "Deneyim ile maaş arasındaki korelasyon"], "Eğim: bağımsız değişkendeki 1 birimlik artışın bağımlı değişkene etkisi. 2000 kesişimdir."),
        E(["Homoscedasticity", "Artık varyansı sabit"], ["Multicollinearity", "Bağımsızlar birbirine bağlı"], ["Intercept", "x = 0 iken y"], ["Coefficient", "1 birim etkisi"]),
        DY("Bir katsayının p-değeri 0.40 ise o değişkenin etkisi istatistiksel olarak anlamlıdır.", false, "p ≥ 0.05 → 'katsayı = 0' hipotezi reddedilemez; anlamlı değildir."),
      ],
    },
    {
      id: "pm-metrik", baslik: "Model değerlendirme ve iyileştirme",
      adimlar: [
        O("Regresyon metrikleri", undefined, `
          <table><tr><th>Metrik</th><th>Formül / anlam</th><th>İyi değer</th></tr>
          <tr><td><b>R²</b></td><td>1 − SSE/SST: bağımlı değişkendeki varyansın modelce açıklanan oranı (0–1)</td><td>Yüksek</td></tr>
          <tr><td><b>Adjusted R²</b></td><td>Değişken sayısına göre düzeltilmiş R²; gereksiz değişken eklemeyi cezalandırır</td><td>Yüksek</td></tr>
          <tr><td><b>MSE</b></td><td>Hataların karelerinin ortalaması</td><td>Düşük</td></tr>
          <tr><td><b>RMSE</b></td><td>√MSE; bağımlı değişkenle <b>aynı birimde</b></td><td>Düşük</td></tr>
          <tr><td><b>MAE</b></td><td>Mutlak hataların ortalaması; MSE/RMSE'ye göre aykırı değerlere <b>daha az duyarlı</b></td><td>Düşük</td></tr></table>
          <p>SSE: hata kareleri toplamı Σ(y − ŷ)²; SST: toplam kareler Σ(y − ȳ)².</p>`,
          { ...PM("Predictive_Modeling", "Model Evaluation"), kod: "from sklearn.metrics import mean_squared_error, mean_absolute_error, r2_score\ny = np.array([3, 5, 7, 9])\ny_pred = np.array([2.5, 5.5, 7, 10])\nmse = np.mean((y - y_pred) ** 2)\nprint(mse, mean_squared_error(y, y_pred))\nprint(np.sqrt(mse), mean_absolute_error(y, y_pred))\nsse = ((y - y_pred) ** 2).sum(); sst = ((y - y.mean()) ** 2).sum()\nprint(1 - sse / sst, r2_score(y, y_pred))" }),
        O("Artık (residual) analizi", undefined, `
          <p><b>Artık</b> = gözlenen − tahmin. Varsayımları kontrol etmek için:</p>
          <ul><li><b>Residuals vs fitted:</b> desen olmamalı (rastgele saçılım) → doğrusallık ve homoscedasticity sağlanıyor.</li>
          <li><b>Scale-location:</b> standartlaştırılmış artıklarla aynı kontrol.</li>
          <li><b>Artıkların histogramı</b> yaklaşık normal olmalı; <b>Q-Q plot</b>'ta noktalar düz bir çizgi üzerinde olmalı.</li></ul>`,
          PM("Predictive_Modeling", "Residual Analysis")),
        O("Kategorik değişkenler ve iyileştirme", undefined, `
          <p><b>Kategorik değişkenler</b> sayıya çevrilmeden regresyonda kullanılamaz:</p>
          <ul><li><b>Dummy variables:</b> k kategori için <b>k − 1</b> adet 0/1 sütun (biri referans kategori). <code>pd.get_dummies(df, drop_first=True)</code></li>
          <li><b>One-hot encoding:</b> referans dahil <b>her kategori</b> için bir sütun (makine öğrenmesi kütüphanelerinde yaygın).</li></ul>
          <p><b>Tanı ve iyileştirme:</b></p>
          <ul><li><b>Aykırı değerler:</b> doğruyu orantısız etkiler; artık grafikleri, Cook's distance, leverage ile bulunur.</li>
          <li><b>Multicollinearity:</b> korelasyon matrisi ya da <b>VIF</b> ile tespit edilir.</li>
          <li><b>Heteroscedasticity:</b> bağımlı değişkeni dönüştürmek ya da ağırlıklı en küçük kareler.</li>
          <li><b>Feature scaling:</b> standardizasyon/normalizasyon; gradient descent gibi algoritmalara yardımcı olur.</li>
          <li><b>Regularization:</b> overfitting'e karşı ceza terimi. <b>Ridge</b>: katsayıların <b>karesiyle</b> orantılı ceza. <b>Lasso</b>: <b>mutlak değeriyle</b> orantılı; bazı katsayıları tam 0'a indirerek <b>özellik seçimi</b> yapar.</li></ul>`,
          { ...PM("Predictive_Modeling", "Categorical Predictors"), kod: "df = pd.DataFrame({'renk': ['kırmızı', 'mavi', 'yeşil', 'mavi']})\nprint(pd.get_dummies(df, dtype=int))\nprint(pd.get_dummies(df, drop_first=True, dtype=int))" }),
        Y("y = np.array([2, 4, 6])\ny_pred = np.array([3, 4, 5])\nprint(np.mean((y - y_pred) ** 2))", "0.6666666666666666", "Hatalar −1, 0, 1 → kareler 1, 0, 1 → ortalama 2/3."),
        C("y = np.array([1, 2, 3])\ny_pred = np.array([1, 2, 3])\nsse = ((y - y_pred) ** 2).sum()\nsst = ((y - y.mean()) ** 2).sum()\nprint(1 - sse / sst)", ["1.0", "0.0", "-1.0", "Hata verir"], "Tahminler kusursuz: SSE = 0 → R² = 1."),
        C("df = pd.DataFrame({'sehir': ['A', 'B', 'C', 'A']})\nprint(pd.get_dummies(df, drop_first=True).shape)", ["(4, 2)", "(4, 3)", "(3, 2)", "(4, 1)"], "3 kategori, drop_first=True → k − 1 = 2 dummy sütun."),
        E(["RMSE", "Hedefle aynı birim"], ["MAE", "Aykırıya daha az duyarlı"], ["Lasso", "Katsayıyı 0'a indirir"], ["VIF", "Multicollinearity tespiti"]),
        S("Hangi metrik hedef değişkenle aynı birimde yorumlanır?", ["RMSE", "MSE", "R²", "Adjusted R²"], "RMSE = √MSE; MSE birimin karesindedir, R² birimsizdir."),
        DY("Modele işe yaramaz bir değişken eklemek normal R²'yi düşürmez, ama adjusted R²'yi düşürebilir.", true, "R² değişken eklenince azalmaz; adjusted R² gereksiz değişkenleri cezalandırır."),
      ],
    },
  ],
});
