"""Final: Module 2 Data Visualization şablonları (Bölüm 17, 18 + Bölüm 5 liste-grafik).

Grafik çizdirilmez: Agg arka ucuyla nesne özellikleri (ax.shape, type(...).__name__, get_size_inches, line.get_color/marker/
linestyle, get_title/xlim, np.histogram, plt.bar/pie dönüş değerleri) sorulur; her şablon sonunda plt.close('all').
Kavram sorularının kaynağı ozetler/17-gorsel-ilkeler.md ve 18-grafik-turleri.md. Korelasyon (df.corr) kullanıcı kararıyla
yalnızca 1.5 altındadır → burada sorulmaz. sns.load_dataset kullanılmaz (internet gerekir); veri elle yazılmış küçük tablolardır.
"""

import functools
import os
import random

os.environ.setdefault("MPLBACKEND", "Agg")
import matplotlib  # noqa: E402

matplotlib.use("Agg")
import matplotlib.pyplot as plt  # noqa: E402

import ara_sinav as ara  # noqa: E402
from final_sinav import bosluk_kaydet, havuz_kaydet, kavram_kaydet  # noqa: E402

PLT = "import matplotlib.pyplot as plt"
SNS = "import seaborn as sns"


def kapat(f):
    """Şablon öncesi/sonrası açık figürleri kapatır (bellek ve 'o anki figür' karışmasın)."""
    @functools.wraps(f)
    def sar(*a):
        plt.close("all")
        try:
            return f(*a)
        finally:
            plt.close("all")
    return sar


# Her öğe: () → (kurulum, [ifadeler], açıklama)

def h_mimari():
    y = [random.randint(1, 9) for _ in range(3)]
    b = [random.randint(1, 9) for _ in range(random.randint(2, 4))]
    return (f"{PLT}\nfig, ax = plt.subplots()\nline, = ax.plot({y})\nbars = ax.bar({list(range(1, len(b) + 1))}, {b})",
            ["type(line).__name__", "type(bars[0]).__name__", "type(ax.xaxis).__name__", "type(fig).__name__", "ax.figure is fig", "len(bars)"],
            "Görünen her öğe bir Artist'tir: ax.plot Line2D, ax.bar Rectangle'lar döndürür; Figure ⊃ Axes ⊃ Axis (ax.xaxis bir XAxis). "
            "Bir Axes tek bir Figure'a aittir (ax.figure is fig).")


def h_subplot():
    r, c = random.choice([(1, 2), (2, 1), (2, 3), (3, 2), (1, 3), (3, 1), (2, 2)])
    w, h = random.choice([(6, 4), (8, 4), (6, 9), (10, 5)])
    return (f"{PLT}\nfig, ax = plt.subplots({r}, {c}, figsize=({w}, {h}))",
            ["ax.shape", "len(fig.axes)", "ax.ndim", "fig.get_size_inches().tolist()"],
            "plt.subplots(satır, sütun) Figure ve Axes dizisi döndürür: tek satır ya da sütunda dizi 1 boyutludur (shape (n,)), aksi hâlde "
            "(satır, sütun). İlk sayı satırdır (2, 1 → alt alta). figsize inç cinsinden (genişlik, yükseklik).")


def h_arayuz():
    v1, v2 = random.randint(1, 20), random.randint(100, 1000)
    paylas = random.choice([True, False])
    baslik = random.choice(["Satış", "Gelir", "Ziyaret"])
    return (f"{PLT}\nfig, (a, b) = plt.subplots(1, 2, sharey={paylas})\na.bar(['x'], [{v1}])\nb.bar(['y'], [{v2}])\na.set_title('{baslik}')",
            ["a.get_ylim() == b.get_ylim()", "a.get_title()", "b.get_title() == ''", "len(fig.axes)"],
            "OO arayüzde başlık ax.set_title ile verilir (pyplot karşılığı plt.title); başlık verilmeyen Axes'in başlığı boş metindir. "
            "sharey=True yan yana grafiklerin aynı y ölçeğini paylaşmasını sağlar (tutarlı ölçek).")


def h_mpl():
    renk, isaret, cizgi = random.choice("rgbk"), random.choice("o^s*"), random.choice(["-", "--", ":", "-."])
    alfa = random.choice([0.3, 0.5, 0.7])
    x, y = random.choice([10, 20, 50]), random.choice([100, 50])
    return (f"{PLT}\nfig, ax = plt.subplots()\nline, = ax.plot([1, 2, 3], {[random.randint(1, 9) for _ in range(3)]}, '{renk}{isaret}{cizgi}', "
            f"alpha={alfa}, label='Seri')\nax.axis([0, {x}, 0, {y}])",
            ["line.get_color()", "line.get_marker()", "line.get_linestyle()", "line.get_alpha()", "ax.get_xlim()", "line.get_label()"],
            "Biçim dizgesi renk + işaretçi + çizgi sırasıyla yazılır (ör. 'ro--' = kırmızı, daire, kesikli); alpha saydamlıktır; "
            "axis([xmin, xmax, ymin, ymax]) eksen sınırlarını verir; label lejantta görünen addır.")


def h_secim():
    v = sorted(random.choices(range(1, 10), k=random.randint(7, 10)))
    b = random.choice([2, 3, 4])
    return (f"veri = {v}", [f"np.histogram(veri, bins={b})[0].tolist()", f"np.histogram(veri, bins={b})[1].tolist()",
                            f"len(np.histogram(veri, bins={b})[1])", f"np.histogram(veri, bins={b + 1})[0].tolist()"],
            "Dağılım (distribution) için histogram: bins aralık sayısıdır, sınır sayısı bins + 1'dir; son aralık iki ucu da içerir. "
            "np.histogram (sayılar, sınırlar) döndürür; grafiği çizmeden aynı sayıları verir.")


def h_pandas():
    s = dict(zip(random.sample(["C", "Q", "S", "T"], 3), [random.randint(0, 9) for _ in range(3)]))
    tur = random.choice(["bar", "barh"])
    baslik = random.choice(["Limana göre", "Gruplara göre", "Sayım"])
    return (f"{PLT}\ns = pd.Series({s})\nfig, ax = plt.subplots()\nax = s.plot(kind='{tur}', title='{baslik}', ax=ax)",
            ["type(ax).__name__", "ax.get_title()", "len(ax.patches)", "type(ax.patches[0]).__name__"],
            "Series/DataFrame .plot(kind=...) çizimi Matplotlib'e bırakır ve bir Axes döndürür; title= başlığı verir; "
            "çubuk grafikte her değer bir Rectangle (ax.patches) olur. df.plot(kind='scatter') için x= ve y= zorunludur.")


def h_seaborn():
    g = random.sample(["a", "b", "c"], random.choice([2, 3]))
    veri = {"x": list(range(1, 2 * len(g) + 1)), "y": [random.randint(1, 9) for _ in range(2 * len(g))], "g": sorted(g * 2)}
    return (f"{PLT}\n{SNS}\ndf = pd.DataFrame({veri})\nax = sns.scatterplot(data=df, x='x', y='y')\ngrid = sns.relplot(data=df, x='x', y='y', col='g')",
            ["type(ax).__name__", "type(grid).__name__", "grid.axes.shape", "len(df)"],
            "Axes-level fonksiyonlar (scatterplot, barplot, heatmap) Axes döndürür ve ax= alır; figure-level fonksiyonlar (relplot, catplot, "
            "displot) kendi figürünü açar, FacetGrid döndürür ve col/row ile her grup için ayrı panel çizer.")


def h_barplot():
    g = random.sample(["A", "B", "C"], 2)
    y = [random.randint(1, 9) for _ in range(4)]
    veri = {"g": [g[0], g[0], g[1], g[1]], "y": y}
    return (f"{PLT}\n{SNS}\ndf = pd.DataFrame({veri})\nfig, (a1, a2) = plt.subplots(1, 2)\nsns.barplot(data=df, x='g', y='y', ax=a1)\n"
            f"sns.barplot(data=df, x='g', y='y', estimator=sum, ax=a2)",
            ["[float(p.get_height()) for p in a1.patches]", "[float(p.get_height()) for p in a2.patches]", "len(a1.patches)"],
            "sns.barplot aynı x için varsayılan olarak ORTALAMAYI (ve güven aralığını) çizer; toplam için estimator=sum verilir.")


def h_liste():
    secim = random.choice(["bar", "pie", "plot"])
    if secim == "bar":
        x, y = random.sample(range(0, 30, 10), 3), [random.randint(1, 9) * 100 for _ in range(3)]
        gen = random.choice(["", ", 5"])
        return (f"{PLT}\ncubuklar = plt.bar({sorted(x)}, {y}{gen})",
                ["len(cubuklar)", "cubuklar[0].get_width()", "cubuklar[1].get_height()", "type(cubuklar[0]).__name__"],
                "plt.bar(sol_kenarlar, yukseklikler) her değer için bir çubuk (Rectangle) çizer; varsayılan genişlik 0.8'dir, "
                "üçüncü argüman genişliği verir.")
    if secim == "pie":
        v = [random.randint(1, 4) * 100 for _ in range(3)]
        return (f"{PLT}\ndilimler, metinler = plt.pie({v}, labels=['1. çeyrek', '2. çeyrek', '3. çeyrek'])",
                ["len(dilimler)", "metinler[1].get_text()", "round((dilimler[0].theta2 - dilimler[0].theta1) / 360 * 100)", "type(dilimler[0]).__name__"],
                "plt.pie her değer için bir dilim çizer; dilimin payı değerin toplama oranıdır (açı = 360 × değer / toplam); labels dilim adlarıdır.")
    y = [random.randint(0, 5) for _ in range(5)]
    return (f"{PLT}\ncizgi, = plt.plot([0, 1, 2, 3, 4], {y}, marker='o')\nbaslik = plt.title('Sales by Year')\nsinir = plt.xlim(0, {random.choice([4, 5, 6])})",
            ["cizgi.get_marker()", "baslik.get_text()", "sinir", "cizgi.get_ydata().tolist()"],
            "plt.plot çizgi (Line2D listesi) döndürür; marker='o' noktaları daireyle işaretler; plt.title başlık metnini, plt.xlim eksen sınırlarını ayarlar.")


HAVUZ = {"gv-mimari": h_mimari, "gt-subplot": h_subplot, "gv-arayuz": h_arayuz, "gt-mpl": h_mpl, "gt-secim": h_secim, "gt-pandas": h_pandas,
         "gv-seaborn": h_seaborn, "gt-seaborn": h_barplot, "liste-grafik": h_liste}


havuz_kaydet("M2", HAVUZ, "fp-g", sar=kapat)


# ---------------- Boşluk doldurma (kod; çıktı nesne özelliğinden) ----------------

def b_arayuz():
    baslik = random.choice(["Satış", "Gelir", "Ziyaret"])
    hangi = random.choice(["title", "xlabel", "ylabel"])
    return (f"{PLT}\nfig, ax = plt.subplots()\nax.___('{baslik}')\nprint(ax.get_{hangi}())", f"set_{hangi}", [],
            "OO arayüzde ayarlayıcılar set_ önekiyle başlar: ax.set_title / set_xlabel / set_ylabel (pyplot: plt.title / xlabel / ylabel).")


def b_mpl():
    ad = random.choice(["Satış", "Gider", "Tahmin"])
    return (f"{PLT}\nfig, ax = plt.subplots()\nax.plot([1, 2], [3, 4], ___='{ad}')\nax.legend()\nprint(ax.get_legend().get_texts()[0].get_text())",
            "label", [], "Lejantta görünecek ad label= ile verilir; label olmadan legend() boş kalır.")


def b_subplot():
    r, c = random.choice([(2, 1), (1, 2), (2, 3), (3, 2)])
    return (f"{PLT}\nfig, ax = plt.___({r}, {c})\nprint(ax.shape)", "subplots", [],
            "plt.subplots(satır, sütun) Figure ve Axes dizisini birlikte döndürür.")


def b_figsize():
    w, h = random.choice([(6, 4), (8, 3), (5, 9)])
    return (f"{PLT}\nfig, ax = plt.subplots(___=({w}, {h}))\nprint(fig.get_size_inches().tolist())", "figsize", [],
            "figsize=(genişlik, yükseklik) inç cinsinden figür boyutudur.")


def b_secim():
    v = sorted(random.choices(range(1, 10), k=8))
    b = random.choice([2, 3, 4, 5])
    return (f"sayilar, sinirlar = np.histogram({v}, ___={b})\nprint(len(sayilar), len(sinirlar))", "bins", [],
            "bins histogramın aralık sayısıdır; sınır sayısı bins + 1.")


def b_seaborn():
    return (f"{PLT}\n{SNS}\ndf = pd.DataFrame({{'g': ['A', 'A', 'B'], 'y': {[random.randint(1, 9) for _ in range(3)]}}})\n"
            "fig, ax = plt.subplots()\nsns.barplot(data=df, x='g', y='y', estimator=___, ax=ax)\n"
            "print([float(v) for v in ax.containers[0].datavalues])", "sum", [],
            "barplot varsayılan olarak ortalamayı çizer; toplam için estimator=sum.")


def b_pandas():
    tur = random.choice(["bar", "barh", "line"])
    return (f"{PLT}\ns = pd.Series({{'a': 1, 'b': 3}})\nax = s.plot(___='{tur}', title='T')\nprint(type(ax).__name__, ax.get_title())", "kind", [],
            "Pandas çiziminde grafik türü kind= ile seçilir; .plot bir Axes döndürür.")


def b_liste():
    m = random.choice(["o", "s", "^"])
    return (f"{PLT}\ncizgi, = plt.plot([0, 1, 2], [3, 1, 2], ___='{m}')\nprint(cizgi.get_marker())", "marker", [],
            "marker= veri noktalarının işaretçisidir ('o' daire, 's' kare, '^' üçgen).")


BOSLUK = {"gv-arayuz": b_arayuz, "gt-mpl": b_mpl, "gt-subplot": lambda: random.choice([b_subplot, b_figsize])(), "gt-secim": b_secim,
          "gt-seaborn": b_seaborn, "gt-pandas": b_pandas, "liste-grafik": b_liste}


bosluk_kaydet("M2", BOSLUK, "fp-g", sar=kapat)


# ---------------- Kavram (kaynak: ozetler/17-gorsel-ilkeler.md, 18-grafik-turleri.md) ----------------

GRAFIK = [("aylık satışların yıl boyunca değişimi (eğilim)", "Çizgi grafik", "Trend"), ("5 ürünün satışlarının sıralaması", "Çubuk grafik", "Ranking"),
          ("öğrenci yaşlarının dağılımı", "Histogram", "Distribution"), ("boy ile kilo arasındaki ilişki", "Saçılım grafiği (scatter)", "Correlation"),
          ("bütçenin kalemlere göre payları", "Pasta grafik", "Proportion")]
GRAFIK_YANLIS = ["Çizgi grafik", "Çubuk grafik", "Histogram", "Saçılım grafiği (scatter)", "Pasta grafik"]

KAVRAM = [
    ("gv-murekkep", "Data-Ink Ratio nasıl tanımlanır?", "Data-Ink / Total Ink", ["Total Ink / Data-Ink", "Renk sayısı / eksen sayısı",
     "Veri noktası / piksel sayısı"], "Veri dışı mürekkep silinerek oran 1.0'a yaklaştırılır; ama açık ızgara gibi okumaya yardım eden öğeler kalabilir."),
    ("gv-murekkep", "Korelasyon gibi anlamlı bir orta noktası olan veri için hangi palet türü uygundur?", "Diverging (ör. coolwarm)",
     ["Sequential (ör. viridis)", "Qualitative (ör. tab10)", "Tek renk"], "Qualitative sırasız kategoriler, sequential düşük→yüksek sayısal, diverging orta noktalı veri içindir."),
    ("gv-murekkep", "Sırasız kategoriler (ör. şehirler) için hangi palet türü kullanılır?", "Qualitative (ör. tab10)",
     ["Sequential (ör. viridis)", "Diverging (ör. coolwarm)", "Gri tonlama"], "Qualitative palet sırasız kategorileri ayırt eder."),
    ("gv-murekkep", "Çubuk grafikte y eksenini 0'dan başlatmamak neden hatadır?", "Kesilmiş eksen farkları olduğundan büyük gösterir",
     ["Grafik çizilemez", "Renkler bozulur", "Lejant kaybolur"], "Kesilmiş y ekseni farkı abartır; çubukta y 0'dan başlamalıdır."),
    ("gv-murekkep", "Aşırı yüklenmiş tek bir grafik yerine ne önerilir?", "Small multiples (aynı ölçekli küçük grafikler)",
     ["Çift eksenli grafik", "3B pasta grafik", "Daha çok renk"], "Çift eksen sahte korelasyon izlenimi verebilir; small multiples aynı ölçeği paylaşır."),
    ("gv-temel", "Analistin veriyi kendisi için keşfettiği görselleştirme amacı hangisidir?", "Exploration", ["Explanation", "Decoration", "Enclosure"],
     "Exploration analist içindir; explanation içgörüyü bir izleyiciye aktarır."),
    ("gv-temel", "Seaborn'da hue ile aynı grubu aynı renkle göstermek hangi Gestalt ilkesine dayanır?", "Similarity (benzerlik)",
     ["Proximity (yakınlık)", "Enclosure (çevreleme)", "Continuity (süreklilik)"], "Similarity: aynı renk = aynı grup."),
    ("gv-mimari", "Axes ile Axis arasındaki fark nedir?", "Axes çizim bölgesidir, Axis o bölgedeki tek bir sayı doğrusu (ölçek ve tick'ler)",
     ["İkisi aynı nesnedir", "Axis birden çok Axes içerir", "Axes yalnızca 3B grafiklerde vardır"], "Figure ⊃ Axes ⊃ Axis."),
    ("gv-arayuz", "OO arayüzün pyplot'a göre üstünlüğü nedir?", "Hangi figür/eksenin değiştiği açıktır; kod durumsuz ve belirlenimci olur",
     ["Daha az satır gerektirir", "Yalnızca OO ile grafik kaydedilir", "pyplot Seaborn ile çalışmaz"], "pyplot 'o anki' figürü hedefler."),
    ("gt-mpl", "Grafiği dosyaya kaydederken hangi sıra doğrudur?", "Önce fig.savefig(...), sonra plt.show()",
     ["Önce plt.show(), sonra fig.savefig(...)", "Sıra önemli değildir", "savefig yalnızca show içinde çağrılır"],
     "show() sonrası kaydedilen dosya boş olabilir; etiketler kesiliyorsa bbox_inches='tight'."),
    ("gt-subplot", "plt.subplot(2, 2, 0) neden hata verir?", "Alt grafik sırası 1'den başlar", ["En fazla 2 alt grafik olabilir",
     "subplot yalnızca tek satırla çalışır", "0 yalnızca figsize içinde geçerlidir"], "plt.subplot(r, c, i) ile i 1..r·c arasıdır."),
    ("gv-seaborn", "Seaborn hangi veri biçimini tercih eder?", "Tidy (long-form): her satır bir gözlem", ["Wide-form: her yıl ayrı sütun",
     "Yalnızca NumPy dizileri", "Yalnızca sözlükler"], "Wide-form veri melt ile long-form'a çevrilir."),
]

CUMLE = [
    ("gv-murekkep", "Data-Ink Ratio = Data-Ink / ___ Ink; hedef oranı 1.0'a yaklaştırmaktır.", [["Total", "toplam"]]),
    ("gv-temel", "Görselleştirmenin iki amacı: analist için ___, izleyiciye aktarmak için ___.", [["exploration", "keşif"], ["explanation", "açıklama"]]),
    ("gv-mimari", "Matplotlib hiyerarşisi: ___ (tuval) → Axes (çizim bölgesi) → ___ (ölçek ve tick'ler).", [["Figure"], ["Axis"]]),
    ("gv-arayuz", "pyplot'taki plt.title() çağrısının OO karşılığı ax.___() 'dir.", [["set_title"]]),
    ("gv-seaborn", "Figure-level seaborn fonksiyonları (relplot, catplot) ___ nesnesi döndürür.", [["FacetGrid"]]),
    ("gt-secim", "Kategorilerin payını (proportion) göstermek için ___ grafik, dağılım için ___ kullanılır.", [["pasta", "pie"], ["histogram", "hist"]]),
    ("gt-mpl", "Kaydedilen PNG'de etiketler kesiliyorsa savefig'e bbox_inches='___' verilir.", [["tight"]]),
]

KAVRAM_TABLO = {
    "gt-secim": ("Sorunun türüne uygun grafiği yaz", ["Soru türü", "Grafik"],
                 [["Ranking (sıralama)", ["bar", "çubuk", "barh"]], ["Proportion (oran)", ["pie", "pasta"]], ["Trend (eğilim)", ["line", "çizgi"]],
                  ["Distribution (dağılım)", ["hist", "histogram"]], ["Correlation (ilişki)", ["scatter", "saçılım"]]],
                 "Ranking → bar/barh, Proportion → pie, Trend → çizgi, Distribution → hist/kde/kutu, Correlation → scatter/pairplot/heatmap."),
    "gv-temel": ("Gestalt ilkesini grafikteki karşılığıyla eşleştir", ["Grafikteki karşılığı", "İlke"],
                 [["İlgili grafikleri yan yana koymak", ["Proximity", "yakınlık"]], ["Seaborn hue: aynı renk = aynı grup", ["Similarity", "benzerlik"]],
                  ["Zaman serisinde bir dönemi gölgelemek", ["Enclosure", "çevreleme"]], ["Zamansal eğilim için çizgi grafik", ["Continuity", "süreklilik"]]],
                 "Proximity yakınlık, Similarity benzerlik, Enclosure çevreleme, Continuity süreklilik."),
    "gv-arayuz": ("pyplot çağrısının OO (nesne yönelimli) karşılığını yaz", ["pyplot", "OO"],
                  [["plt.title()", ["ax.set_title()", "ax.set_title", "set_title"]], ["plt.xlabel()", ["ax.set_xlabel()", "ax.set_xlabel", "set_xlabel"]],
                   ["plt.xlim()", ["ax.set_xlim()", "ax.set_xlim", "set_xlim"]], ["plt.savefig()", ["fig.savefig()", "fig.savefig", "savefig"]]],
                  "Ayarlayıcılar Axes'te set_ önekiyle, kaydetme Figure'da (fig.savefig) yapılır."),
    "gv-murekkep": ("Veriye uygun palet türünü yaz", ["Veri", "Palet türü"],
                    [["Sırasız kategoriler (tab10)", ["Qualitative", "kategorik"]], ["Düşükten yükseğe sayısal değer (viridis)", ["Sequential", "sıralı"]],
                     ["Anlamlı orta noktalı veri, ör. korelasyon (coolwarm)", ["Diverging", "ıraksak"]]],
                    "Qualitative sırasız kategoriler, sequential düşük→yüksek, diverging orta noktalı veri içindir."),
}


def _grafik_secimi():
    senaryo, dogru, tur = random.choice(GRAFIK)
    return (f"Veri sorusu: {senaryo}. Hangi grafik en uygundur?", dogru, random.sample([g for g in GRAFIK_YANLIS if g != dogru], 3),
            f"Soru türü {tur}: Ranking → çubuk, Proportion → pasta, Trend → çizgi, Distribution → histogram, Correlation → saçılım.")


kavram_kaydet("M2", "fp-g", KAVRAM + [("gt-secim", _grafik_secimi)], CUMLE, KAVRAM_TABLO)
