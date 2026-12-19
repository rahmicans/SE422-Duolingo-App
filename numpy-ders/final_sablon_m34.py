"""Final: Module 3 (lineer cebir, istatistik/olasılık, sp-stats) ve Module 4 (modelleme, sınıflandırma, kümeleme) şablonları.

Parametreli: HAVUZ (kurulum + ifade grubu → seçmeli + ifade tablosu), SONUC (sonuç DataFrame'i → tablo), BOSLUK (tek boşluklu kod),
KAVRAM / CUMLE / KAVRAM_TABLO. Kayıt final_sinav.havuz_kaydet & co. ile (aynı fonksiyonlar M3 ve M4 konularına).
Kullanıcı kararları: sp-stats M3'e sayılır; korelasyon/describe/quantile M3/M4'te sorulmaz (yalnızca 1.5). İçerik dışı ve kullanılmayan:
det, özdeğer, rank, trace, lineer cebir başlığında norm (np.linalg.norm yalnızca km-kmeans mesafesinde), model.score, cross-validation,
Pipeline, KNN/ağaç/RF, GridSearch, DBSCAN, classification_report. Kayan nokta: sonuçlar round/np.round ile (+ 0.0: -0.0 olmasın);
KMeans etiketleri keyfi → yalnızca etiketten bağımsız değerler (sorted(bincount), şekil, inertia) sorulur; random_state sabit.
"""

import random

import ara_sinav as ara  # noqa: F401 - şablon modülleri aynı ortamı paylaşır
from final_sinav import bosluk_kaydet, havuz_kaydet, kavram_kaydet, sonuc_kaydet

M3 = ["la-vektor", "la-carpim", "la-matris", "la-ozellik", "ist-merkez", "ist-yayilim", "ol-temel", "ol-kosullu", "ol-dagilim",
      "ist-cikarim", "sp-stats"]
M4 = ["pm-giris", "pm-regresyon", "pm-metrik", "sn-lojistik", "sn-surec", "sn-metrik", "km-kmeans", "km-degerlendirme"]
BASLIK = {**{k: "M3" for k in M3}, **{k: "M4" for k in M4}}


def _v(n=3, a=-3, b=6):
    return [random.randint(a, b) for _ in range(n)]


def _m(r, c, a=-2, b=5):
    return [_v(c, a, b) for _ in range(r)]


def _ters_matris():
    """Tersi kısa ondalıklı 2×2 tam sayı matris (det ∈ {±1, ±2, ±4}); ödev/içerik örneği [[2,1],[1,3]] dışarıda."""
    while True:
        A = _m(2, 2, -3, 5)
        det = A[0][0] * A[1][1] - A[0][1] * A[1][0]
        if det in (1, -1, 2, -2, 4, -4) and A not in ([[2, 1], [1, 3]], [[1, 3], [2, 1]]):
            return A


def _sistem():
    A = _ters_matris()
    x = [random.randint(1, 6) for _ in range(2)]
    B = [A[0][0] * x[0] + A[0][1] * x[1], A[1][0] * x[0] + A[1][1] * x[1]]
    return A, B


def _ikili_etiket(n=8):
    """Her iki sınıfı da içeren gerçek/tahmin listeleri; TP, FP, FN en az 1 (paydalar sıfır olmasın)."""
    while True:
        y = [random.randint(0, 1) for _ in range(n)]
        t = [random.randint(0, 1) for _ in range(n)]
        tp = sum(a == b == 1 for a, b in zip(y, t))
        fp = sum(a == 0 and b == 1 for a, b in zip(y, t))
        fn = sum(a == 1 and b == 0 for a, b in zip(y, t))
        if tp and fp and fn and 0 in y:
            return y, t


def _kumeler():
    """İyi ayrışmış iki/üç grup (boyutları farklı) → KMeans hep aynı bölmeyi bulur."""
    k = random.choice([2, 3])
    boyut = random.sample([2, 3, 4], k)
    merkez = random.sample([(0, 0), (10, 0), (0, 10), (10, 10)], k)
    X = [[mx + random.randint(0, 2), my + random.randint(0, 2)] for (mx, my), n in zip(merkez, boyut) for _ in range(n)]
    return k, X


# ---------------- HAVUZ: () → (kurulum, [ifadeler], açıklama) ----------------

def h_vektor():
    return (f"a = np.array({_v()})\nb = np.array({_v()})",
            ["a + b", "2 * a", "a - b", "-1 * b", "a.tolist() + b.tolist()"],
            "NumPy vektörlerinde + ve skalerle çarpma eleman eleman yapılır; Python listelerinde + iki listeyi uç uca ekler. "
            "Farklı uzunluktaki (2,) ve (3,) vektörler toplanamaz (ValueError).")


def h_carpim():
    return (f"a = np.array({_v()})\nb = np.array({_v()})",
            ["np.dot(a, b)", "a * b", "np.cross(a, b)", "np.dot(a, np.cross(a, b))", "np.dot(a, a)"],
            "np.dot / @ iç (nokta) çarpımdır: eleman çarpımlarının TOPLAMI, tek sayı. a * b eleman eleman çarpımdır (vektör). "
            "np.cross yalnızca 3B vektörler içindir ve sonuç a ile b'ye diktir: dot(a, a × b) = 0.")


def h_matris():
    m, n, p = random.sample([2, 3, 4], 3)
    return (f"A = np.array({_m(m, n)})\nB = np.array({_m(n, p)})\nv = np.array({_v(n)})",
            ["(A @ B).shape", "A.T.shape", "(B.T @ A.T).shape", "A @ v", "(A @ B)[0, 0]"],
            "(m×n) @ (n×p) → (m×p): iç boyutlar eşit olmalı, sonuç dış boyutları alır. A @ v, A'nın her satırının v ile nokta çarpımıdır "
            "(uzunluk m). Transpoz boyutları ters çevirir; (AB)ᵀ = BᵀAᵀ.")


def h_ozellik():
    A, B = _sistem()
    d = random.sample([1, 2, 4, 5, 8], 2)
    C = _m(2, 2, 0, 4)
    return (f"A = np.array({A})\nB = np.array({B})\nD = np.array([[{d[0]}, 0], [0, {d[1]}]])\nC = np.array({C})",
            ["np.linalg.inv(D)", "np.round(np.linalg.solve(A, B), 2) + 0.0", "np.round(np.linalg.inv(A) @ B, 2) + 0.0",
             "np.allclose(A @ np.linalg.inv(A), np.eye(2))", "bool((A @ C == C @ A).all())", "A.T.shape"],
            "Köşegen matrisin tersi köşegen elemanlarının tersleridir (köşegen dışı 0 kalır). A·x = B'nin çözümü x = A⁻¹·B = "
            "np.linalg.solve(A, B); sonuç float'tır. A·A⁻¹ = I (float karşılaştırması için np.allclose). Matris çarpımı genelde değişmeli değildir (AB ≠ BA).")


def h_merkez():
    while True:
        x = random.sample(range(1, 15), 3)
        x.insert(random.randrange(4), random.choice(x))  # tek mod
        aykiri = random.choice([50, 100, 200])
        if len(set(x)) == 3:
            break
    return (f"import statistics\nx = {x}",
            ["np.mean(x)", "np.median(x)", "statistics.mode(x)", f"np.mean(x + [{aykiri}])", f"np.median(x + [{aykiri}])"],
            "Ortalama aykırı değerden çok etkilenir, medyan (sıralı ortadaki değer; çift sayıda veride ortadaki ikisinin ortalaması) "
            "az etkilenir. np.median float döndürür; mod en sık değerdir (statistics.mode).")


def h_yayilim():
    x = random.sample(range(1, 12), random.choice([4, 5]))
    return (f"x = {x}",
            ["round(np.var(x), 3)", "round(np.var(x, ddof=1), 3)", "round(np.std(x), 3)", "round(pd.Series(x).std(), 3)",
             "max(x) - min(x)", "np.percentile(x, 75) - np.percentile(x, 25)"],
            "np.var/np.std varsayılan ddof=0 (popülasyon, n'e böler); ddof=1 örneklem (n−1'e böler). pandas .std() varsayılanı ddof=1'dir. "
            "Açıklık max − min, IQR = Q3 − Q1 (np.percentile 75 − 25).")


def h_olay():
    A = sorted(random.sample(range(1, 7), random.choice([2, 3])))
    B = sorted(random.sample(range(1, 7), 3))
    return (f"S = {{1, 2, 3, 4, 5, 6}}\nA = {set(A)}\nB = {set(B)}",
            ["round(len(A & B) / len(S), 3)", "round(len(A | B) / len(S), 3)", "round(1 - len(A) / len(S), 3)",
             "sorted(A & B)", "sorted(A | B)", "round(len(A & B) / len(B), 3)"],
            "Eşit olasılıklı örnek uzayda P(E) = |E| / |S|. Kesişim (ve) &, birleşim (veya) |, tümleyen P(A') = 1 − P(A). "
            "Koşullu P(A|B) = |A∩B| / |B|.")


def h_kosullu():
    if random.random() < 0.5:
        pa, pb = random.choice([0.3, 0.4, 0.5, 0.6]), random.choice([0.2, 0.4, 0.5, 0.8])
        pab = round(min(pa, pb) * random.choice([0.25, 0.5]), 2)
        return (f"p_A, p_B, p_AB = {pa}, {pb}, {pab}",
                ["round(p_AB / p_B, 3)", "round(p_AB / p_A, 3)", "round(p_A * p_B, 3)", "round(p_A + p_B - p_AB, 3)"],
                "P(A|B) = P(A∩B) / P(B) ve P(A|B) ≠ P(B|A). Bağımsız olaylarda P(A∩B) = P(A)·P(B); P(A∪B) = P(A) + P(B) − P(A∩B).")
    on, du, ya = random.choice([0.01, 0.02, 0.05, 0.1]), random.choice([0.8, 0.9, 0.95]), random.choice([0.05, 0.1, 0.2])
    return (f"onsel = {on}        # P(hastalık)\nduyarlilik = {du}   # P(pozitif | hasta)\nyanlis_pozitif = {ya}  # P(pozitif | sağlam)\n"
            "p_pozitif = duyarlilik * onsel + yanlis_pozitif * (1 - onsel)",
            ["round(p_pozitif, 4)", "round(duyarlilik * onsel / p_pozitif, 3)", "round(duyarlilik * onsel, 4)", "round(1 - onsel, 2)"],
            "Bayes: P(H|+) = P(+|H)·P(H) / P(+); payda toplam olasılıktır: P(+) = P(+|H)P(H) + P(+|H')P(H'). "
            "Nadir hastalıkta pozitif test sonrası olasılık beklenenden düşük çıkar.")


def h_dagilim():
    n, p = random.choice([3, 4, 5, 6]), random.choice([0.2, 0.5])
    k = random.randint(1, n - 1)
    z = random.choice([-1, 0, 1, 2])
    return (f"from scipy import stats\nn, p, k = {n}, {p}, {k}",
            ["round(stats.binom.pmf(k, n, p), 4)", "round(stats.binom.cdf(k, n, p), 4)", "round(n * p, 2)",
             f"round(stats.norm.cdf({z}), 4)", "round(stats.norm.ppf(0.975), 2)"],
            "binom.pmf(k, n, p) = P(X = k), binom.cdf(k, n, p) = P(X ≤ k); binom beklenen değeri n·p. norm.cdf(z) = P(Z ≤ z) "
            "(cdf(0) = 0.5), ppf cdf'nin tersidir (ppf(0.975) ≈ 1.96).")


def h_cikarim():
    mu = random.choice([50, 60, 70])
    puan = [mu + random.randint(-4, 12) for _ in range(6)]
    return (f"from scipy import stats\npuan = {puan}\nsonuc = stats.ttest_1samp(puan, {mu})",
            ["round(sonuc.statistic, 3)", "bool(sonuc.pvalue < 0.05)", "round(stats.sem(puan), 3)", "round(np.mean(puan), 2)",
             "len(puan) - 1"],
            "ttest_1samp örneklem ortalamasını verilen μ₀ ile karşılaştırır (iki yönlü); p < α ise H₀ reddedilir. "
            "Standart hata sem = s / √n (s: ddof=1); serbestlik derecesi n − 1.")


def h_spstats():
    m, s = random.choice([5, 10, 50, 100]), random.choice([2, 3, 5])
    v = random.choice([[1, 2, 3, 10], [1, 8, 9, 10], [2, 2, 3, 3, 20], [1, 18, 19, 20, 20]])
    return (f"from scipy import stats\nX = stats.norm(loc={m}, scale={s})\nv = {v}",
            ["round(X.cdf(" + str(m) + "), 2)", "round(X.ppf(0.5), 2)", "round(X.cdf(" + str(m + s) + "), 4)",
             "bool(stats.skew(v) > 0)", "round(stats.norm.cdf(1.96), 3)"],
            "norm(loc=μ, scale=σ): cdf(μ) = 0.5 ve ppf(0.5) = μ (ppf cdf'nin tersi); cdf(μ + σ) ≈ 0.8413. "
            "Sağa uzun kuyruk (büyük aykırı) → skew > 0, sola uzun kuyruk → skew < 0.")


def h_giris():
    n, ts = random.choice([10, 20, 40, 50]), random.choice([0.2, 0.25, 0.3, 0.5])
    return (f"from sklearn.model_selection import train_test_split\nX = np.arange({2 * n}).reshape({n}, 2)\ny = np.arange({n})\n"
            f"X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size={ts}, random_state=0)",
            ["X_tr.shape", "X_te.shape", "y_tr.shape", "len(y_te)", "X.shape"],
            "train_test_split satırları ayırır, sütun sayısı değişmez; test_size oran olarak verilir (test = ⌈n·test_size⌉). "
            "Dönüş sırası: X_train, X_test, y_train, y_test.")


def h_regresyon():
    b0, b1 = random.randint(1, 9), random.choice([-3, -2, 2, 3, 4, 5])
    x = sorted(random.sample(range(0, 10), 4))
    y = [b0 + b1 * xi for xi in x]
    x0 = random.randint(10, 15)
    return (f"from sklearn.linear_model import LinearRegression\nX = np.array({[[xi] for xi in x]})\ny = np.array({y})\n"
            "model = LinearRegression().fit(X, y)",
            ["round(model.coef_[0], 2)", "round(model.intercept_, 2)", f"np.round(model.predict([[{x0}]]), 2)",
             "np.round(np.polyfit(X.ravel(), y, 1), 2)", "model.coef_.shape"],
            "ŷ = b₀ + b₁x: coef_ eğim (x bir birim artınca ŷ'nin değişimi), intercept_ kesişim. X iki boyutlu olmalı (n×1). "
            "predict dizi döndürür; np.polyfit(x, y, 1) [eğim, kesişim] sırasıyla verir.")


def h_metrik():
    if random.random() < 0.3:
        k = random.choice([2, 3, 4])
        sehir = [random.choice("ABCD"[:k]) for _ in range(5)]
        sehir[:k] = list("ABCD"[:k])
        return (f"df = pd.DataFrame({{'sehir': {sehir}, 'm2': {_v(5, 50, 150)}}})",
                ["pd.get_dummies(df).shape", "pd.get_dummies(df, drop_first=True).shape", "df['sehir'].nunique()",
                 "pd.get_dummies(df, drop_first=True, dtype=int).sum().sum()"],
                "get_dummies k kategoriyi k sütuna açar (sayısal sütun aynen kalır); drop_first=True ilk kategoriyi atar → k − 1 sütun. "
                "dtype verilmezse sütunlar True/False'tur.")
    while True:
        y, t = _v(4, 1, 9), _v(4, 1, 9)
        if len(set(y)) > 1 and y != t:
            break
    return (f"from sklearn.metrics import mean_squared_error\ny = np.array({y})\nt = np.array({t})  # tahmin",
            ["round(np.mean((y - t) ** 2), 3)", "round(np.sqrt(np.mean((y - t) ** 2)), 3)", "round(np.mean(np.abs(y - t)), 3)",
             "round(1 - np.sum((y - t) ** 2) / np.sum((y - y.mean()) ** 2), 3)", "round(mean_squared_error(y, t), 3)"],
            "MSE = ortalama(kare hata), RMSE = √MSE (hedefle aynı birim), MAE = ortalama(|hata|) (aykırıya daha az duyarlı). "
            "R² = 1 − SSE/SST; model ortalamadan kötüyse negatif olabilir.")


def h_lojistik():
    z = sorted(random.sample([-4, -3, -2, -1, 1, 2, 3, 4], 3))
    return (f"z = np.array({z})\np = 1 / (1 + np.exp(-z))",
            ["np.round(p, 4)", "(p >= 0.5).astype(int)", "1 / (1 + np.exp(-0))", "bool(((p > 0) & (p < 1)).all())", "int((p >= 0.5).sum())"],
            "Sigmoid σ(z) = 1 / (1 + e⁻ᶻ) her z'yi (0, 1) aralığına taşır; σ(0) = 0.5. Eşik 0.5: z ≥ 0 → sınıf 1, z < 0 → sınıf 0.")


def h_surec():
    n0, n1 = random.choice([(6, 2), (8, 2), (6, 4), (4, 4)])
    y = [0] * n0 + [1] * n1
    renk = [random.choice(["kirmizi", "mavi", "yesil"]) for _ in range(3)] + ["kirmizi", "mavi"]
    x = random.sample(range(1, 10), 3)
    return (f"from sklearn.model_selection import train_test_split\nfrom sklearn.preprocessing import StandardScaler, OneHotEncoder\n"
            f"y = np.array({y})\nX = np.arange({len(y)}).reshape(-1, 1)\n"
            "X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, stratify=y, random_state=0)\n"
            f"Z = StandardScaler().fit_transform(np.array({[[v] for v in x]}))\nrenk = pd.DataFrame({{'renk': {renk}}})",
            ["int(y_te.sum())", "len(y_te)", "np.round(Z.ravel(), 2) + 0.0", "round(float(Z.mean()), 2) + 0.0",
             "OneHotEncoder().fit_transform(renk).shape"],
            "stratify=y sınıf oranlarını eğitim ve test kümelerinde korur. StandardScaler (x − ort) / std (ddof=0) ile ortalamayı 0, "
            "std'yi 1 yapar. OneHotEncoder k kategoriye k sütun açar (drop verilmezse).")


def h_sn_metrik():
    y, t = _ikili_etiket()
    return (f"from sklearn.metrics import confusion_matrix, accuracy_score, precision_score, recall_score, f1_score\n"
            f"y = {y}\nt = {t}  # tahmin",
            ["confusion_matrix(y, t).ravel().tolist()", "confusion_matrix(t, y).ravel().tolist()",
             "confusion_matrix(y, t).ravel()[::-1].tolist()", "round(accuracy_score(y, t), 3)", "round(precision_score(y, t), 3)",
             "round(recall_score(y, t), 3)", "round(f1_score(y, t), 3)"],
            "sklearn confusion_matrix düzeni [[TN, FP], [FN, TP]] (satır gerçek, sütun tahmin); ravel() → tn, fp, fn, tp. "
            "Argüman sırası (y_true, y_pred) önemlidir: yer değiştirince FP ile FN yer değiştirir. "
            "Precision = TP / (TP + FP), Recall = TP / (TP + FN), F1 = 2PR / (P + R), Accuracy = (TP + TN) / toplam.")


def h_kmeans():
    if random.random() < 0.5:
        a, d = _v(2, 0, 5), random.choice([(3, 4), (6, 8), (5, 12), (4, 3), (0, 5)])
        b = [a[0] + d[0], a[1] + random.choice([1, -1]) * d[1]]
        return (f"a = np.array({a})\nb = np.array({b})",
                ["np.linalg.norm(a - b)", "np.abs(a - b).sum()", "np.sqrt(((a - b) ** 2).sum())", "(a - b).sum()"],
                "Öklid mesafesi √Σ(aᵢ − bᵢ)² (np.linalg.norm(a − b)), Manhattan mesafesi Σ|aᵢ − bᵢ|. K-means varsayılan olarak Öklid kullanır.")
    k, X = _kumeler()
    return (f"from sklearn.cluster import KMeans\nX = np.array({X})\nkm = KMeans(n_clusters={k}, n_init=10, random_state=0).fit(X)",
            ["sorted(np.bincount(km.labels_).tolist())", "km.cluster_centers_.shape", "len(km.labels_)", "len(set(km.labels_))"],
            "KMeans her noktaya bir küme etiketi (labels_) ve her kümeye bir merkez (cluster_centers_, k × özellik) verir. "
            "Etiket numaraları keyfidir; küme boyutları (bincount) ise bölmeye bağlıdır.")


def h_km_deger():
    n = random.choice([2, 3])
    etiket = [i for i in range(2) for _ in range(n)]
    perm = [5 if e == 0 else 9 for e in etiket] if random.random() < 0.5 else [1 - e for e in etiket]
    X = [[e * 10 + random.randint(0, 1), random.randint(0, 1)] for e in etiket]
    bozuk = etiket[:-1] + [0]
    return (f"from sklearn.metrics import adjusted_rand_score, silhouette_score, davies_bouldin_score\nX = np.array({X})\n"
            f"etiket = {etiket}\nbaska = {perm}\nbozuk = {bozuk}",
            ["round(adjusted_rand_score(etiket, baska), 2)", "round(adjusted_rand_score(etiket, bozuk), 2)",
             "bool(silhouette_score(X, etiket) > silhouette_score(X, bozuk))",
             "bool(davies_bouldin_score(X, etiket) < davies_bouldin_score(X, bozuk))", "len(set(baska))"],
            "ARI dış metriktir: etiket adları farklı olsa da aynı bölme → 1.0. Silhouette (−1…1) yüksek iyi, Davies-Bouldin düşük iyidir; "
            "iyi ayrışmış bölme ikisinde de daha iyi çıkar.")


HAVUZ = {"la-vektor": h_vektor, "la-carpim": h_carpim, "la-matris": h_matris, "la-ozellik": h_ozellik, "ist-merkez": h_merkez,
         "ist-yayilim": h_yayilim, "ol-temel": h_olay, "ol-kosullu": h_kosullu, "ol-dagilim": h_dagilim, "ist-cikarim": h_cikarim,
         "sp-stats": h_spstats, "pm-giris": h_giris, "pm-regresyon": h_regresyon, "pm-metrik": h_metrik, "sn-lojistik": h_lojistik,
         "sn-surec": h_surec, "sn-metrik": h_sn_metrik, "km-kmeans": h_kmeans, "km-degerlendirme": h_km_deger}
havuz_kaydet(BASLIK, HAVUZ, "fm")


# ---------------- SONUC: () → (kurulum, soru, açıklama, index_bos); kurulum `sonuc` DataFrame'ini kurar ----------------

def s_matris():
    A, B = _m(2, 2, -2, 5), _m(2, 2, -2, 5)
    islem = random.choice(["A @ B", "A * B", "B @ A"])
    return (f"A = np.array({A})\nB = np.array({B})\nsonuc = pd.DataFrame({islem})",
            f"{islem} sonucunun hücrelerini doldur",
            "@ matris çarpımıdır: (i, j) hücresi A'nın i. satırı ile B'nin j. sütununun nokta çarpımı. * eleman eleman çarpımdır. AB ≠ BA.", False)


def s_ters():
    A = _ters_matris()
    return (f"A = np.array({A})\nsonuc = pd.DataFrame(np.round(np.linalg.inv(A), 3) + 0.0)",
            "np.linalg.inv(A) sonucunu tamamla (3 ondalık)",
            "A @ np.linalg.inv(A) = I (birim matris). Tekil matrisin tersi yoktur (np.linalg.inv LinAlgError verir).", False)


def s_karisiklik():
    y, t = _ikili_etiket()
    return (f"from sklearn.metrics import confusion_matrix\ny = {y}\nt = {t}  # tahmin\n"
            "sonuc = pd.DataFrame(confusion_matrix(y, t), index=['gercek 0', 'gercek 1'], columns=['tahmin 0', 'tahmin 1'])",
            "confusion_matrix(y, t) karışıklık matrisini doldur",
            "sklearn düzeni [[TN, FP], [FN, TP]]: satırlar gerçek sınıf (0, 1), sütunlar tahmin. TN sol üst, TP sağ alt.", False)


def s_metrik_tablo():
    tp, fp, fn, tn = random.randint(5, 40), random.randint(1, 15), random.randint(1, 15), random.randint(5, 40)
    return (f"tp, fp, fn, tn = {tp}, {fp}, {fn}, {tn}\n"
            "sonuc = pd.DataFrame({'deger': [round((tp + tn) / (tp + fp + fn + tn), 3), round(tp / (tp + fp), 3), "
            "round(tp / (tp + fn), 3), round(tn / (tn + fp), 3)]}, index=['accuracy', 'precision', 'recall', 'specificity'])",
            "TP, FP, FN, TN verildi: metrikleri hesapla (3 ondalık)",
            "Accuracy = (TP + TN) / toplam, Precision = TP / (TP + FP), Recall = TP / (TP + FN), Specificity = TN / (TN + FP).", False)


def s_artik():
    b0, b1 = random.randint(1, 5), random.randint(1, 3)
    x = sorted(random.sample(range(0, 8), 3))
    y = [b0 + b1 * xi + random.randint(-2, 2) for xi in x]
    return (f"b0, b1 = {b0}, {b1}  # ŷ = b0 + b1·x\nx = np.array({x})\ny = np.array({y})\ny_hat = b0 + b1 * x\n"
            "sonuc = pd.DataFrame({'x': x, 'y': y, 'y_hat': y_hat, 'artik': y - y_hat, 'kare': (y - y_hat) ** 2})",
            "Doğru ŷ = b0 + b1·x için tahmin, artık (y − ŷ) ve kare hata sütunlarını doldur",
            "Artık = gözlenen − tahmin (y − ŷ); MSE kare hataların ortalaması, RMSE onun karekökü.", True)


SONUC = {"la-matris": s_matris, "la-ozellik": s_ters, "sn-metrik": lambda: random.choice([s_karisiklik, s_metrik_tablo])(),
         "pm-metrik": s_artik}
sonuc_kaydet(BASLIK, SONUC, "fm")


# ---------------- BOSLUK: () → (kod, doğru, adaylar, açıklama) ----------------

def _bos(on, kod, dogru, adaylar, aciklama):
    return (on + kod, dogru, adaylar, aciklama)


def b_ozellik():
    A, B = _sistem()
    kod, dogru = random.choice([("x = np.linalg.___(A) @ B\nprint(np.round(x, 2) + 0.0)", "inv"),
                                ("x = np.linalg.___(A, B)\nprint(np.round(x, 2) + 0.0)", "solve"),
                                ("x = np.linalg.solve(A, B)\nprint(np.allclose(A @ x, ___))", "B")])
    return (f"A = np.array({A})\nB = np.array({B})\n" + kod, dogru, [],
            "x = A⁻¹·B (np.linalg.inv(A) @ B) ya da np.linalg.solve(A, B); doğrulama: A @ x ≈ B (np.allclose).")


def b_regresyon():
    b0, b1 = random.randint(1, 9), random.randint(2, 5)
    kod, dogru = random.choice([("model = LinearRegression().___(X, y)\nprint(round(model.coef_[0], 2))", "fit"),
                                ("model = LinearRegression().fit(X, y)\nprint(np.round(model.___([[10]]), 2))", "predict")])
    return (f"from sklearn.linear_model import LinearRegression\nX = np.array([[1], [2], [3], [4]])\ny = {b0} + {b1} * X.ravel()\n" + kod,
            dogru, [], "fit(X, y) modeli eğitir; predict(X_yeni) tahmin döndürür.")


BOSLUK = {
    "la-vektor": lambda: _bos(f"a = np.array({_v()})\nb = np.array({_v()})\n", "print(a ___ b)", "+", ["+", "-", "*", "@"],
                              "Vektör toplama eleman eleman: a + b."),
    "la-carpim": lambda: _bos(f"a = np.array({_v()})\nb = np.array({_v()})\n", "print(np.___(a, b))", random.choice(["dot", "cross"]),
                              ["dot", "cross", "multiply", "add"], "np.dot iç çarpım (tek sayı), np.cross dış çarpım (3B vektör)."),
    "la-matris": lambda: (lambda m, n, p: _bos(f"A = np.ones(({m}, {n}))\nB = np.ones(({n}, {p}))\n", "print((A ___ B).shape)", "@",
                                               ["@", "*", "+"], "Matris çarpımı @ (ya da np.dot): (m×n)(n×p) → (m×p)."))(*random.sample([2, 3, 4], 3)),
    "la-ozellik": lambda: b_ozellik(),
    "ist-merkez": lambda: (lambda f: _bos(f"x = {random.sample(range(1, 30), 5)}\n", "print(np.___(x))", f, ["mean", "median", "max", "min"],
                                          "np.mean ortalama, np.median sıralı ortadaki değer."))(random.choice(["mean", "median"])),
    "ist-yayilim": lambda: _bos(f"x = {random.sample(range(1, 12), 4)}\n",
                                "print(round(np.std(x, ddof=___), 3) == round(pd.Series(x).std(), 3))", "1", ["0", "1"],
                                "pandas .std() örneklem std'sidir (ddof=1); NumPy'de varsayılan ddof=0."),
    "ol-dagilim": lambda: random.choice([
        _bos(f"from scipy import stats\n", f"print(round(stats.binom.___({random.randint(1, 3)}, 4, 0.5), 4))", random.choice(["pmf", "cdf"]),
             ["pmf", "cdf", "sf"], "pmf P(X = k), cdf P(X ≤ k), sf P(X > k)."),
        _bos("from scipy import stats\n", "print(round(stats.norm.___(0.975), 2))", "ppf", ["ppf", "cdf", "pdf"],
             "ppf cdf'nin tersidir: ppf(0.975) ≈ 1.96.")]),
    "ist-cikarim": lambda: _bos(f"from scipy import stats\npuan = {[60 + random.randint(-3, 12) for _ in range(6)]}\n",
                                "sonuc = stats.___(puan, 60)\nprint(round(sonuc.statistic, 3))", "ttest_1samp", [],
                                "Tek örneklem t-testi: stats.ttest_1samp(örneklem, μ₀)."),
    "sp-stats": lambda: (lambda m: _bos(f"from scipy import stats\nX = stats.norm(loc={m}, scale=2)\n", f"print(round(X.___({m}), 2))",
                                        "cdf", ["cdf", "pdf", "ppf"], "cdf(μ) = 0.5; ppf olasılık alır, pdf yoğunluktur (olasılık değil)."))(
        random.choice([5, 10, 20])),
    "pm-giris": lambda: (lambda n, ts: _bos(
        f"from sklearn.model_selection import train_test_split\nX = np.arange({2 * n}).reshape({n}, 2)\ny = np.arange({n})\n",
        f"X_tr, X_te, y_tr, y_te = train_test_split(X, y, ___={ts}, random_state=0)\nprint(X_te.shape)", "test_size",
        ["test_size", "train_size"], "test_size test kümesinin oranıdır (test = ⌈n·test_size⌉ satır)."))(
        random.choice([10, 20, 40]), random.choice([0.2, 0.25, 0.3])),
    "pm-regresyon": lambda: b_regresyon(),
    "pm-metrik": lambda: random.choice([
        _bos(f"y = np.array({_v(4, 1, 9)})\nt = np.array({_v(4, 1, 9)})\n", "print(round(np.mean((y - t) ___ 2), 3))", "**", ["**", "*"],
             "MSE: hataların karesinin ortalaması (** 2)."),
        _bos("df = pd.DataFrame({'sehir': ['A', 'B', 'C', 'A'], 'm2': [80, 95, 120, 60]})\n",
             "print(pd.get_dummies(df, ___=True).shape)", "drop_first", [], "drop_first=True: k kategori → k − 1 kukla sütun.")]),
    "sn-lojistik": lambda: _bos(f"z = np.array({sorted(random.sample([-3, -2, -1, 1, 2, 3], 3))})\n",
                                "p = 1 / (1 + np.___(-z))\nprint((p >= 0.5).astype(int))", "exp", ["exp", "log", "sqrt"],
                                "Sigmoid 1 / (1 + e⁻ᶻ): np.exp."),
    "sn-surec": lambda: random.choice([
        _bos("from sklearn.model_selection import train_test_split\ny = np.array([0] * 8 + [1] * 2)\nX = np.arange(10).reshape(-1, 1)\n",
             "X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.5, random_state=0, ___=y)\nprint(int(y_te.sum()))", "stratify", [],
             "stratify=y sınıf oranını korur: testte 1 tane 1 sınıfı."),
        _bos(f"from sklearn.preprocessing import StandardScaler\nX = np.array({[[v] for v in random.sample(range(1, 10), 2)]})\n",
             "print(StandardScaler().___(X).ravel())", "fit_transform", [], "fit_transform: ortalama/std'yi öğrenir ve dönüştürür.")]),
    "sn-metrik": lambda: (lambda y, t, f: _bos(f"from sklearn.metrics import precision_score, recall_score, accuracy_score\ny = {y}\nt = {t}\n",
                                               "print(round(___(y, t), 3))", f, ["precision_score", "recall_score", "accuracy_score"],
                                               "Precision TP/(TP+FP), Recall TP/(TP+FN), Accuracy doğru/toplam."))(
        *_ikili_etiket(), random.choice(["precision_score", "recall_score"])),
    "km-kmeans": lambda: random.choice([
        (lambda k, X: _bos(f"from sklearn.cluster import KMeans\nX = np.array({X})\n",
                           "km = KMeans(n_clusters=___, n_init=10, random_state=0).fit(X)\nprint(km.cluster_centers_.shape)", str(k),
                           ["2", "3", "4"], "n_clusters küme sayısıdır; cluster_centers_ şekli (k, özellik sayısı)."))(*_kumeler()),
        _bos(f"a = np.array({_v(2, 0, 5)})\nb = np.array({_v(2, 6, 9)})\n", "print(np.___(a - b).sum())", "abs", ["abs", "square", "sqrt"],
             "Manhattan mesafesi Σ|aᵢ − bᵢ|.")]),
}


bosluk_kaydet(BASLIK, BOSLUK, "fm")


# ---------------- Kavram (içerik: ozetler/20–23) ----------------

KAVRAM = [
    ("la-vektor", "a = np.array([1, 2]) ve b = np.array([1, 2, 3]) için a + b ne olur?", "ValueError (şekiller (2,) ve (3,) uyumsuz)",
     ["[2 4 3]", "[1 2 1 2 3]", "[2 4]"], "Broadcast yalnızca boyutlar eşit ya da biri 1 ise çalışır."),
    ("la-matris", "Hangi çarpım TANIMSIZDIR?", "(3×4) @ (3×4)", ["(3×4) @ (4×2)", "(2×3) @ (3×5)", "(4×1) @ (1×4)"],
     "İç boyutlar (soldakinin sütun sayısı, sağdakinin satır sayısı) eşit olmalı."),
    ("la-ozellik", "np.linalg.inv(np.array([[1, 2], [2, 4]])) ne olur?", "LinAlgError: matris tekil (tersi yok)",
     ["[[1. 0.5] [0.5 0.25]]", "[[-4. 2.] [2. -1.]]", "Birim matris"], "İkinci satır birincinin 2 katı: matris tekil, tersi yoktur."),
    ("la-ozellik", "Hangisi genelde YANLIŞTIR?", "AB = BA", ["A(v + u) = Av + Au", "I·v = v", "(AB)ᵀ = BᵀAᵀ"],
     "Matris çarpımı değişmeli değildir; dağılma özelliği ve birim matris kuralları geçerlidir."),
    ("ist-merkez", "Birkaç milyarderin bulunduğu bir şehirde 'tipik' geliri en iyi hangisi gösterir?", "Medyan",
     ["Ortalama", "Maksimum", "Standart sapma"], "Medyan aykırı değerlerden etkilenmez; ortalama milyarderlerle yukarı çekilir."),
    ("ist-yayilim", "np.std(x) ile pd.Series(x).std() neden farklı çıkar?", "NumPy varsayılanı ddof=0, pandas varsayılanı ddof=1",
     ["pandas eksik değerleri sıfır sayar", "NumPy mutlak sapma hesaplar", "İkisi her zaman aynıdır"], "ddof=1 n − 1'e böler (örneklem)."),
    ("ist-cikarim", "p = 0.03 ve α = 0.05 ise karar nedir?", "H₀ reddedilir", ["H₀ kabul edilir ve kanıtlanır", "H₁ reddedilir", "Karar verilemez"],
     "p < α → H₀ reddedilir. p ≥ α ise H₀ reddedilemez (kanıtlanmış olmaz)."),
    ("ist-cikarim", "Tip I hata nedir?", "Doğru olan H₀'ı reddetmek (olasılığı α)", ["Yanlış olan H₀'ı reddetmemek", "Örneklemi yanlış seçmek",
                                                                                     "p değerini 1'den büyük bulmak"],
     "Tip II hata: yanlış olan H₀'ı reddetmemek (β)."),
    ("ist-cikarim", "Güven düzeyi %95'ten %99'a çıkarılırsa güven aralığı ne olur?", "Genişler", ["Daralır", "Değişmez", "Ortalaması kayar"],
     "Daha yüksek güven için daha geniş aralık gerekir."),
    ("ol-dagilim", "Hangisi kesikli bir dağılımdır?", "Binom", ["Normal", "Üstel", "Düzgün (sürekli)"], "Binom sayım (0, 1, …, n) verir."),
    ("ol-dagilim", "Merkezi limit teoremi ne söyler?", "Örneklem ortalamalarının dağılımı n büyüdükçe normale yaklaşır",
     ["Popülasyon normal olmalıdır", "Her veri normal dağılır", "Varyans n ile artar"], "Popülasyon normal olmasa da ortalamalar normale yaklaşır."),
    ("sp-stats", "scipy.stats'ta pdf neyi döndürür?", "Olasılık yoğunluğunu (sürekli dağılımda olasılık değil)",
     ["P(X ≤ x)", "Ters cdf değerini", "Rastgele örnek"], "cdf P(X ≤ x), ppf ters cdf, rvs rastgele örnek üretir."),
    ("sp-stats", "Normal dağılım için stats.kurtosis (varsayılan, Fisher) yaklaşık kaçtır?", "0", ["3", "1", "−3"],
     "Varsayılan fazlalık basıklıktır (excess): normal için ≈ 0 (Pearson tanımında 3)."),
    ("pm-giris", "Ev fiyatı tahmini hangi problem türüdür?", "Regresyon", ["Sınıflandırma", "Kümeleme", "Boyut indirgeme"],
     "Sürekli sayısal hedef → regresyon; etiketsiz gruplama → kümeleme."),
    ("pm-giris", "Eğitim doğruluğu %99, test doğruluğu %60 ise model ne yaşıyor?", "Aşırı öğrenme (overfitting)",
     ["Eksik öğrenme (underfitting)", "Veri sızıntısı yok, model iyi", "Yüksek bias"], "Eğitime ezber, yeni veride kötü: overfitting."),
    ("pm-regresyon", "maas = 2000 + 150·yil modelinde 150 neyi gösterir?", "Yıl bir artınca maaşın beklenen artışını (eğim)",
     ["Başlangıç maaşını (kesişim)", "Hata terimini", "R² değerini"], "Eğim katsayısı birim artışın etkisidir."),
    ("pm-regresyon", "Ridge ile Lasso arasındaki fark nedir?", "Lasso bazı katsayıları tam 0 yapabilir, Ridge yalnızca küçültür",
     ["Ridge katsayıları 0 yapar, Lasso büyütür", "İkisi aynıdır", "Lasso yalnızca sınıflandırmada kullanılır"], "L1 (Lasso) özellik seçimi yapar."),
    ("pm-metrik", "Hedefle aynı birimde olan hata metriği hangisidir?", "RMSE", ["MSE", "R²", "SSE"], "RMSE = √MSE; MSE birimin karesidir."),
    ("sn-lojistik", "Lojistik regresyon hangi tür problem için kullanılır?", "Sınıflandırma", ["Regresyon (sürekli tahmin)", "Kümeleme", "Boyut indirgeme"],
     "Adında regresyon olsa da olasılık → sınıf üretir."),
    ("sn-surec", "predict_proba ne döndürür?", "Her sınıfın olasılığını (n × sınıf sayısı, satır toplamı 1)",
     ["Yalnızca tahmin edilen sınıfı", "Modelin doğruluğunu", "Katsayıları"], "predict sınıf etiketi, predict_proba olasılıklar."),
    ("sn-metrik", "Kanser taramasında kaçırılan hasta (FN) çok pahalıysa hangi metrik öne çıkar?", "Recall (duyarlılık)",
     ["Precision", "Accuracy", "Specificity"], "Recall = TP / (TP + FN): FN'leri cezalandırır. Spam filtresinde (FP pahalı) precision öne çıkar."),
    ("sn-metrik", "AUC = 0.5 ne anlama gelir?", "Model rastgele tahminden iyi değil", ["Kusursuz sınıflandırıcı", "Her zaman yanlış", "Eşik 0.5"],
     "AUC 1 kusursuz, 0.5 rastgele."),
    ("km-kmeans", "Dirsek (elbow) yönteminde K nasıl seçilir?", "WCSS düşüşünün belirgin şekilde yavaşladığı nokta",
     ["WCSS'nin en düşük olduğu K", "K = veri sayısı", "WCSS'nin en yüksek olduğu K"], "K = n → WCSS = 0 olur ama anlamsızdır."),
    ("km-kmeans", "K-means'te 'atama' adımında ne yapılır?", "Her nokta en yakın merkeze atanır",
     ["Merkezler kümenin ortalamasına taşınır", "K rastgele seçilir", "Etiketler sıralanır"], "Sonra güncelleme: merkez = kümenin ortalaması."),
    ("km-degerlendirme", "Hangisi DÜŞÜK olduğunda daha iyi kümelemeyi gösterir?", "Davies-Bouldin indeksi",
     ["Silhouette skoru", "Calinski-Harabasz skoru", "Adjusted Rand Index"], "Silhouette, CH ve ARI yüksek iyidir."),
    ("km-degerlendirme", "Hangisi bir kümeleme uygulaması DEĞİLDİR?", "Ev fiyatı tahmini", ["Müşteri segmentasyonu", "Anomali tespiti",
                                                                                          "Görüntü sıkıştırma (renk azaltma)"],
     "Ev fiyatı tahmini etiketli bir regresyon problemidir."),
]

CUMLE = [
    ("la-matris", "(m×n) @ (n×p) çarpımının sonucu ___ × ___ boyutundadır.", [["m"], ["p"]]),
    ("la-ozellik", "A·x = B sistemini çözen fonksiyon np.linalg.___'dır; x = A⁻¹·B için np.linalg.___ kullanılır.", [["solve"], ["inv"]]),
    ("ist-yayilim", "Örneklem varyansı için NumPy'de ___=1 verilir (n − 1'e bölünür).", [["ddof"]]),
    ("ist-cikarim", "p değeri α'dan küçükse H₀ ___.", [["reddedilir", "reddedilir.", "red"]]),
    ("ol-kosullu", "P(A|B) = P(A ∩ B) / P(___).", [["B"]]),
    ("pm-giris", "Modeli eğitmek için ___, yeni veri için tahmin üretmek için ___ metodu çağrılır.", [["fit"], ["predict"]]),
    ("pm-metrik", "RMSE, ___'nin kareköküdür.", [["MSE", "mse"]]),
    ("sn-metrik", "Precision = TP / (TP + ___), Recall = TP / (TP + ___).", [["FP", "fp"], ["FN", "fn"]]),
    ("km-kmeans", "K-means'te küme sayısını belirleyen parametre ___'dır.", [["n_clusters"]]),
]

KAVRAM_TABLO = {
    "pm-giris": ("Problem türünü yaz (regresyon / sınıflandırma / kümeleme)", ["Senaryo", "Tür"],
                 [["Ev fiyatını tahmin etmek", ["regresyon", "Regresyon"]], ["E-postanın spam olup olmadığı", ["sınıflandırma", "Sınıflandırma", "siniflandirma"]],
                  ["Etiketsiz müşterileri gruplamak", ["kümeleme", "Kümeleme", "kumeleme"]],
                  ["Yarınki sıcaklığı (°C) tahmin etmek", ["regresyon", "Regresyon"]],
                  ["Tümörün iyi/kötü huylu olması", ["sınıflandırma", "Sınıflandırma", "siniflandirma"]]],
                 "Sürekli hedef → regresyon, kategori → sınıflandırma, etiket yok → kümeleme."),
    "km-degerlendirme": ("Metrik için hangi yön daha iyidir? (yüksek / düşük)", ["Metrik", "İyi olan"],
                         [["Silhouette", ["yüksek", "Yüksek", "yuksek"]], ["Davies-Bouldin", ["düşük", "Düşük", "dusuk"]],
                          ["Calinski-Harabasz", ["yüksek", "Yüksek", "yuksek"]], ["Adjusted Rand Index", ["yüksek", "Yüksek", "yuksek"]],
                          ["WCSS (inertia), aynı K için", ["düşük", "Düşük", "dusuk"]]],
                         "Silhouette, CH, ARI yüksek; Davies-Bouldin ve WCSS düşük iyidir."),
    "sp-stats": ("Açıklamaya uyan scipy.stats dağılım metodunu yaz", ["Açıklama", "Metot"],
                 [["Birikimli olasılık P(X ≤ x)", "cdf"], ["cdf'nin tersi: olasılıktan değere (kantil)", "ppf"],
                  ["Olasılık yoğunluğu (sürekli dağılım)", "pdf"], ["Dağılımdan rastgele örnek üretir", "rvs"]],
                 "cdf birikimli olasılık, ppf onun tersi (kantil), pdf yoğunluk, rvs rastgele örnek."),
    "sn-metrik": ("Metriğin formülündeki paydayı yaz", ["Metrik", "Payda"],
                  [["Precision", ["TP + FP", "TP+FP"]], ["Recall", ["TP + FN", "TP+FN"]], ["Specificity", ["TN + FP", "TN+FP"]],
                   ["Accuracy", ["TP + TN + FP + FN", "TP+TN+FP+FN", "toplam"]]],
                  "Pay: precision ve recall'da TP, specificity'de TN, accuracy'de TP + TN."),
}
kavram_kaydet(BASLIK, "fm", KAVRAM, CUMLE, KAVRAM_TABLO)
