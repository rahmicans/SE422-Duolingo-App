"""Final HW2 bölümü şablonları (Task A / B / C → hw2-a / hw2-b / hw2-c).

Ödevin (content/odev2.md) kavramları FARKLI küçük veriyle sorulur; ödevin tabloları, sayıları ve adları (OrderID 101…, Electronics/Clothing,
meyve fiyatları, sepet denklemleri, 10 milyon) kullanılmaz ve birebir çözüm verilmez. Task C: gerçek zamanlama ölçülmez, verilen sabit
sürelerle Speedup hesaplanır. Kayıt final_sinav.havuz_kaydet & co. ile; başlık HW2, görev konudan (final-kapsam.json hw2.gorevler).
"""

import random

import ara_sinav as ara  # noqa: F401
from final_sinav import bosluk_kaydet, havuz_kaydet, kavram_kaydet, sonuc_kaydet
from final_sablon_m34 import _sistem, _ters_matris

HW2 = "HW2"
KATEGORI = [("kitap", ["kitap", "KITAP", "Kitap "]), ("oyuncak", ["oyuncak", "Oyuncak", "OYUNCAK"]),
            ("ev esyasi", ["ev esyasi", "EV ESYASI", "Ev Esyasi"]), ("spor", ["spor", "SPOR", "Spor"])]
URUNLER = ["cay", "kahve", "su", "simit", "pogaca"]
GUNLER = ["Pzt", "Sal", "Car", "Per"]


def _siparis():
    """Kirli sipariş tablosu: tekrarlı satır, eksik Tutar/Iade, karışık yazımlı Kategori (ödevden farklı sütun/değerler)."""
    while True:
        kat = random.sample(KATEGORI, 3)
        satirlar = []
        for i in range(5):
            _, yazimlar = kat[i % 3]
            satirlar.append([200 + i, random.choice(yazimlar), random.randint(2, 30) * 10, random.choice(["Evet", "Hayir", "Hayir"])])
        satirlar[random.randrange(1, 5)][2] = None
        satirlar[random.randrange(1, 5)][3] = None
        satirlar.insert(random.randint(1, 5), list(satirlar[0]))  # tekrarlı satır
        tutar = [s[2] for s in satirlar[1:] if s[2] is not None]
        if len(set(tutar)) > 1:
            break
    sutun = list(zip(*satirlar))
    veri = {"SiparisNo": list(sutun[0]), "Kategori": list(sutun[1]), "Tutar": list(sutun[2]), "Iade": list(sutun[3])}
    return f"df = pd.DataFrame({veri})"


TEMIZLE = ("temiz = df.drop_duplicates()\n"
           "temiz = temiz.fillna({'Tutar': temiz['Tutar'].mean(), 'Iade': 'Hayir'})\n"
           "temiz['Kategori'] = temiz['Kategori'].str.strip().str.title()")


def _satis():
    urun = random.sample(URUNLER, 3)
    gun = GUNLER[:random.choice([2, 3])]
    satis = {g: [random.randint(1, 12) for _ in urun] for g in gun}
    fiyat = [random.choice([3, 4, 6, 7, 8]) for _ in urun]
    return (f"fiyat = pd.Series({fiyat}, index={urun})\nsatis = pd.DataFrame({satis}, index={urun})  # satır: ürün, sütun: gün",
            urun, gun)


# ---------------- HAVUZ ----------------

def h_a():
    kurulum = _siparis()
    if random.random() < 0.5:
        return (kurulum, ["df.duplicated().sum()", "df.drop_duplicates().shape", "df['Tutar'].isna().sum()", "df.isna().sum().sum()",
                          "df['Kategori'].nunique()", "df['Kategori'].str.strip().str.title().nunique()"],
                "duplicated() tekrar eden satırları (ilki hariç) işaretler; drop_duplicates() onları siler. isna().sum() eksikleri sayar. "
                "Yazım farkları ('kitap', 'KITAP', 'Kitap ') ayrı kategori sayılır; str.strip().str.title() ile birleşir.")
    return (kurulum + "\n" + TEMIZLE,
            ["round(temiz['Tutar'].mean(), 2)", "round(df['Tutar'].mean(), 2)", "len(temiz)", "(temiz['Iade'] == 'Hayir').sum()",
             "len(temiz[temiz['Iade'] == 'Hayir'])", "sorted(temiz['Kategori'].unique())"],
            "Sıra önemlidir: önce tekrarlar silinir, sonra eksik Tutar KALAN satırların ortalamasıyla doldurulur (tekrarlı satır ortalamayı "
            "kaydırır). fillna sözlükle sütun başına farklı değer alır; filtre maskeyle: temiz[temiz['Iade'] == 'Hayir'].")


def h_b():
    if random.random() < 0.6:
        kurulum, urun, gun = _satis()
        k = random.choice([2, 3, 10])
        return (kurulum + "\ngelir = satis.T @ fiyat",
                ["satis.T.shape", "satis.shape", "gelir.tolist()", "(gelir + " + str(k) + ").tolist()", "gelir.index.tolist()",
                 "satis.sum(axis=1).tolist()"],
                "satis (ürün × gün) transpoz edilince gün × ürün olur; satis.T @ fiyat her günün gelirini verir (fiyat index'i satis.T'nin "
                "sütunlarıyla hizalanır). Skaler eklemek (+ k) her güne aynı ücreti ekler (broadcast).")
    A, B = _sistem()
    return (f"A = np.array({A})  # satır: sepet, sütun: ürün adedi\nB = np.array({B})  # sepet tutarları",
            ["np.round(np.linalg.inv(A) @ B, 2) + 0.0", "np.round(np.linalg.solve(A, B), 2) + 0.0", "np.round(B @ np.linalg.inv(A), 2) + 0.0",
             "np.round(np.linalg.inv(A), 3) + 0.0", "A.shape"],
            "A·x = B: x = A⁻¹·B (np.linalg.inv(A) @ B) ya da np.linalg.solve(A, B). Sıra önemlidir: B @ A⁻¹ farklı (yanlış) sonuç verir.")


def h_c():
    t_loop = random.choice([1.8, 2.4, 3.6, 4.5, 6.0])
    t_vec = random.choice([0.006, 0.012, 0.015, 0.03])
    n = random.choice([1_000, 50_000, 2_000_000])
    a, b = random.choice([(0.1, 0.2), (0.1, 0.7), (0.3, 0.6), (0.7, 0.1)])
    return (f"t_dongu = {t_loop}   # saniye (for döngüsü)\nt_vektor = {t_vec}  # saniye (.sum())\nn = {n}\n"
            f"x = np.zeros(n)\ntoplam = {a} + {b}",
            ["round(t_dongu / t_vektor)", "round(t_vektor / t_dongu, 4)", "x.nbytes", "x.astype(np.float32).nbytes",
             f"toplam == {round(a + b, 10)}", f"bool(np.isclose(toplam, {round(a + b, 10)}))"],
            "Speedup = Time_Loop / Time_Vector (ters bölme 1'den küçük çıkar). float64 eleman başına 8 bayt (float32: 4). "
            "Kayan nokta toplamları son basamakta farklı olabilir: == yerine np.isclose kullanılır.")


HAVUZ = {"hw2-a": h_a, "hw2-b": h_b, "hw2-c": h_c}
havuz_kaydet(HW2, HAVUZ, "fh")


# ---------------- SONUC ----------------

def s_a():
    while True:
        kurulum = _siparis() + "\n" + TEMIZLE + ("\nsonuc = temiz[temiz['Iade'] == 'Hayir'].groupby('Kategori')['Tutar']"
                                                ".agg(['sum', 'count']).round(2).sort_values('sum', ascending=False)")
        _, ad = ara.calistir(kurulum)
        if ad["sonuc"]["sum"].is_unique and len(ad["sonuc"]) > 1:
            break
    return (kurulum, "Temizlenmiş, iadesiz siparişlerde kategori başına toplam ve adet (toplama göre azalan) tablosunu tamamla",
            "Sıra: tekrarları sil → eksikleri doldur → kategori yazımını düzelt → filtrele → groupby + agg(['sum', 'count']) → "
            "sort_values(ascending=False).", True)


def s_b():
    if random.random() < 0.6:
        kurulum, _, _ = _satis()
        return (kurulum + "\nsonuc = (satis.T @ fiyat).to_frame('gelir')", "satis.T @ fiyat günlük gelir tablosunu tamamla (index dahil)",
                "Her gün: Σ(adet × fiyat). Transpoz sonrası satırlar gün olur.", True)
    A = _ters_matris()
    return (f"A = np.array({A})\nsonuc = pd.DataFrame(np.round(np.linalg.inv(A), 3) + 0.0)", "np.linalg.inv(A) sonucunu tamamla (3 ondalık)",
            "A @ np.linalg.inv(A) = I (birim matris); tekil matrisin tersi yoktur.", False)


def s_c():
    t_loop = random.choice([1.2, 2.5, 4.0, 5.4])
    olcum = random.sample([0.004, 0.01, 0.02, 0.05, 0.1], 3)
    return (f"t_dongu = {t_loop}\nt_vektor = {olcum}  # üç farklı vektörleştirme denemesi (s)\n"
            "sonuc = pd.DataFrame({'t_vektor': t_vektor, 'speedup': [round(t_dongu / t, 1) for t in t_vektor]})",
            f"Döngü süresi {t_loop} s iken her vektörleştirme süresi için Speedup değerini tamamla (1 ondalık)",
            "Speedup = Time_Loop / Time_Vector: vektör süresi azaldıkça speedup artar.", False)


sonuc_kaydet(HW2, {"hw2-a": s_a, "hw2-b": s_b, "hw2-c": s_c}, "fh")


# ---------------- BOSLUK ----------------

def b_a():
    kurulum = _siparis()
    kod, dogru, adaylar = random.choice([
        ("temiz = df.___()\nprint(len(temiz))", "drop_duplicates", ["drop_duplicates", "dropna", "copy"]),
        ("print(df['Kategori'].str.strip().str.___().nunique())", "title", ["title", "upper", "lower", "strip"]),
        ("print(df.fillna({'Tutar': df['Tutar'].___()})['Tutar'].round(2).tolist())", "mean", ["mean", "median", "max", "min"]),
        ("temiz = df.fillna({'Iade': 'Hayir'})\nprint(len(temiz[temiz['Iade'] ___ 'Hayir']))", "==", ["==", "!="]),
        ("print(df.groupby('Kategori')['Tutar'].sum().sort_values(ascending=___).index[0])", "False", ["False", "True"]),
    ])
    return (kurulum + "\n" + kod, dogru, adaylar,
            "drop_duplicates tekrarları siler; str.title() her kelimenin baş harfini büyütür; fillna ortalamayla doldurur; "
            "maske == ile filtrelenir; sort_values(ascending=False) büyükten küçüğe sıralar.")


def b_b():
    if random.random() < 0.6:
        kurulum, _, _ = _satis()
        kod, dogru = random.choice([("gelir = satis.___ @ fiyat\nprint(gelir.tolist())", "T"),
                                    ("gelir = satis.T ___ fiyat\nprint(gelir.tolist())", "@")])
        return (kurulum + "\n" + kod, dogru, ["T", "@", "*"], "Gün × ürün matrisi (satis.T) @ ürün fiyatları = günlük gelir.")
    A, B = _sistem()
    return (f"A = np.array({A})\nB = np.array({B})\nx = np.linalg.___(A) @ B\nprint(np.round(x, 2) + 0.0)", "inv", ["inv", "solve"],
            "x = A⁻¹·B: np.linalg.inv(A) @ B.")


def b_c():
    t_loop, t_vec = random.choice([2.4, 3.0, 4.8]), random.choice([0.012, 0.02, 0.03])
    return random.choice([
        (f"t_dongu, t_vektor = {t_loop}, {t_vec}\nspeedup = t_dongu ___ t_vektor\nprint(round(speedup))", "/", ["/", "*", "-", "+"],
         "Speedup = Time_Loop / Time_Vector."),
        (f"x = np.arange({random.randint(5, 40)})\ntoplam = 0\nfor v in x:\n    toplam += v\nprint(toplam == x.___())", "sum", ["sum", "max", "mean"],
         "Vektörleştirilmiş toplam .sum() döngüyle aynı sonucu verir (çok daha hızlı)."),
    ])


bosluk_kaydet(HW2, {"hw2-a": b_a, "hw2-b": b_b, "hw2-c": b_c}, "fh")


# ---------------- Kavram ----------------

KAVRAM = [
    ("hw2-a", "Tekrarlı satırlar SİLİNMEDEN eksik tutarlar ortalamayla doldurulursa ne olur?",
     "Tekrarlanan satırın değeri ortalamaya fazladan katılır; doldurma değeri kayar",
     ["Hiçbir şey değişmez", "fillna hata verir", "Tekrarlar otomatik silinir"], "Önce drop_duplicates, sonra fillna(mean)."),
    ("hw2-a", "'kitap', 'KITAP' ve 'Kitap ' değerleri groupby'da neden üç ayrı grup olur?",
     "Büyük/küçük harf ve boşluk farkı yüzünden metinler farklıdır", ["groupby metinleri sıralar", "NaN değer vardır", "Kategori sütunu sayısaldır"],
     "str.strip().str.title() ile hepsi 'Kitap' olur."),
    ("hw2-a", "Kategori başına toplam ve sipariş sayısını tek adımda veren ifade hangisidir?", "df.groupby('Kategori')['Tutar'].agg(['sum', 'count'])",
     ["df.groupby('Kategori').sort_values('Tutar')", "df['Kategori'].value_counts().sum()", "df.agg('Kategori', 'sum')"],
     "agg birden çok toplama fonksiyonunu birlikte uygular; count NaN'ları saymaz."),
    ("hw2-b", "satis tablosu satırlarda ürün, sütunlarda gün içeriyor; günlük geliri hangisi verir?", "satis.T @ fiyat",
     ["satis @ fiyat", "satis * fiyat", "fiyat @ satis.T"], "(gün × ürün) @ (ürün) = (gün). satis @ fiyat'ta iç boyutlar/etiketler uyuşmaz."),
    ("hw2-b", "'Sepet 1: 3 defter + 2 kalem = 13 TL; Sepet 2: 1 defter + 4 kalem = 11 TL' sistemi A·x = B olarak yazılırsa A nedir?",
     "[[3, 2], [1, 4]] (satır: sepet, sütun: ürün)", ["[[3, 1], [2, 4]]", "[[13, 11]]", "[[3, 2, 13], [1, 4, 11]]"],
     "Her satır bir sepet (denklem), her sütun bir ürünün adedi; B sepet tutarları."),
    ("hw2-c", "Vektörleştirmenin for döngüsünden hızlı olmasının temel nedeni nedir?",
     "Döngü derlenmiş C kodunda, Python yorumlayıcısının eleman başı yükü olmadan çalışır",
     ["Daha az sayı toplanır", "Sonuç yuvarlanır", "Python döngüleri paralel çalışır"], "NumPy .sum() tek çağrıda tüm diziyi işler."),
    ("hw2-c", "Döngü 3 s, vektörleştirme 0.015 s sürdüyse Speedup kaçtır?", "200", ["0.005", "45", "2.985"], "Speedup = 3 / 0.015 = 200."),
    ("hw2-c", "İki yöntemin toplamı son basamakta farklıysa nasıl karşılaştırılır?", "np.isclose(s1, s2)", ["s1 == s2", "s1 is s2", "round(s1) == s2"],
     "Kayan nokta toplamı işlem sırasına bağlıdır; toleranslı karşılaştırma gerekir."),
]

CUMLE = [
    ("hw2-a", "Tekrarlı satırları silmek için df.___(), Title Case için df['Kategori'].str.___() kullanılır.", [["drop_duplicates"], ["title"]]),
    ("hw2-a", "Sonucu büyükten küçüğe sıralamak için sort_values(___=False) verilir.", [["ascending"]]),
    ("hw2-b", "DataFrame'in satır ve sütunlarını yer değiştirmek için ___ (transpoz) kullanılır; matris çarpımı ___ işleciyle yapılır.",
     [["T", ".T", "transpose", "transpose()"], ["@"]]),
    ("hw2-b", "A·x = B'nin çözümü x = A⁻¹·B'dir; A⁻¹ np.linalg.___(A) ile hesaplanır.", [["inv"]]),
    ("hw2-c", "Speedup = Time_Loop ___ Time_Vector.", [["/"]]),
    ("hw2-c", "Süre ölçmek için time modülünde time.___() kullanılır (yüksek çözünürlüklü sayaç).", [["perf_counter", "perf_counter()", "time", "time()"]]),
]

KAVRAM_TABLO = {
    "hw2-a": ("Temizleme adımı için kullanılan pandas metodunu yaz", ["Adım", "Metot"],
              [["Tekrarlı satırları silmek", "drop_duplicates"], ["Eksik değerleri doldurmak", "fillna"],
               ["Metni Title Case yapmak", "str.title"], ["Kategoriye göre gruplamak", "groupby"], ["Değere göre sıralamak", "sort_values"]],
              "drop_duplicates → fillna → str.title → filtre → groupby/agg → sort_values."),
    "hw2-c": ("Speedup = Time_Loop / Time_Vector tablosunu tamamla", ["Time_Loop (s) / Time_Vector (s)", "Speedup"],
              [["2.0 / 0.01", ["200", "200.0"]], ["1.5 / 0.03", ["50", "50.0"]], ["4.0 / 0.05", ["80", "80.0"]], ["0.9 / 0.009", ["100", "100.0"]]],
              "Döngü süresi vektörleştirme süresine bölünür."),
}
kavram_kaydet(HW2, "fh", KAVRAM, CUMLE, KAVRAM_TABLO)
