"""Final: 1.5 Pandas şablonları (Bölüm 15 tamamı + Bölüm 19 defteri).

Parametreli şablonlar: her konu için küçük rastgele veri üreten "kurulum" fonksiyonları (HAVUZ) hem çıktı sorusu
(secmeli) hem ifade tablosu (tablo) üretir; boşluk soruları BOSLUK havuzundan; kavram soruları KAVRAM havuzundan.
Kullanıcı kararları: zaman serisinden yalnızca pd.to_datetime ve tarihle loc (resample/date_range/.dt yok);
describe/quantile yalnızca 1.5 altında (korelasyon pandas içeriğinde yok → sorulmaz). İçerik dışı metotlar kullanılmaz.
"""

import random

import ara_sinav as ara
from final_sinav import bosluk_kaydet, havuz_kaydet, kavram_kaydet, sonuc_kaydet

ADLAR = ["Ali", "Ece", "Can", "Ada", "Mert", "Selin"]


def _veri(n=4, eksik=True):
    """ad / puan / sinif sütunlu küçük tablo sözlüğü; puan'da en az bir NaN (eksik=True)."""
    adlar = random.sample(ADLAR, n - 1)
    adlar.insert(random.randrange(n), random.choice(adlar))  # bir ad tekrarlı
    puan = [random.randint(5, 19) * 5 for _ in range(n)]
    if eksik:
        puan[random.randrange(n)] = None
    sinif = [random.choice("AB") for _ in range(n)]
    sinif[0], sinif[-1] = "A", "B"
    return {"ad": adlar, "puan": puan, "sinif": sinif}


def _df_kod(veri=None, ad="df"):
    return f"{ad} = pd.DataFrame({veri or _veri()})"


# Her öğe: () → (kurulum, [ifadeler], açıklama). Secmeli birini doğru seçer, diğerleri yanlış şık; tablo hepsini sorar.

def h_series():
    h = random.sample("abcde", 4)
    a = pd_s([random.randint(1, 9) for _ in range(3)], h[:3])
    b = pd_s([random.randint(1, 9) * 10 for _ in range(3)], h[1:])
    return (f"a = {a}\nb = {b}", ["(a + b).tolist()", "(a + b).sum()", "(a + b).dropna().tolist()",
                                  "(a + b).index.tolist()"],
            "Series aritmetiği konuma değil index ETİKETİNE göre hizalanır: sonuç index'i iki index'in birleşimidir, "
            "yalnızca bir tarafta olan etiketler NaN olur.")


def pd_s(degerler, index):
    return f"pd.Series({degerler}, index={list(index)})"


def h_inceleme():
    veri = _veri(random.choice([4, 5]))
    grup = random.choice([
        ["df['puan'].count()", "len(df['puan'])", "df['puan'].isna().sum()", "len(df.columns)"],
        ["df.shape", "df.head(2).shape", "df[['puan']].shape", "df.describe().shape"],
        ["df['puan'].quantile(0.5)", "df['puan'].median()", "df['puan'].mean()", "df['puan'].quantile(0.75) - df['puan'].quantile(0.25)"],
    ])
    return (_df_kod(veri), grup,
            "count() NaN'ları saymaz, len() tüm satırları sayar; shape (satır, sütun) özniteliktir; describe() yalnızca sayısal sütunları "
            "özetler (count, mean, std, min, %25, %50, %75, max → 8 satır); quantile(0.5) medyandır, Q3 − Q1 = IQR.")


def h_io():
    satir = [[random.randint(1, 9) for _ in range(2)] for _ in range(random.choice([2, 3]))]
    ayrac = random.choice([",", ";"])
    metin = "\\n".join([ayrac.join("ab")] + [ayrac.join(map(str, s)) for s in satir])
    sep = "" if ayrac == "," else ", sep=';'"
    return (f"import io\nmetin = \"{metin}\"",
            [f"pd.read_csv(io.StringIO(metin){sep}).shape", f"pd.read_csv(io.StringIO(metin){sep}, header=None).shape",
             f"pd.read_csv(io.StringIO(metin){sep}, usecols=['b']).columns.tolist()", f"pd.read_csv(io.StringIO(metin){sep}, index_col='a').shape"],
            "read_csv ilk satırı başlık sayar (header=None verilirse o da veri satırı olur); usecols yalnızca seçilen sütunları okur, "
            "index_col o sütunu index yapar (sütun sayısından düşer); ayraç virgül değilse sep= verilmelidir.")


def h_secim():
    n = random.randint(5, 7)
    a = random.randint(0, 2)
    b = a + random.randint(2, 3)
    veri = {"x": [random.randint(1, 9) * 10 for _ in range(n)]}
    return (f"x = pd.DataFrame({veri})", [f"len(x.loc[{a}:{b}])", f"len(x.iloc[{a}:{b}])", f"x.loc[{a}:{b}, 'x'].tolist()", f"x.iloc[{a}:{b}, 0].tolist()"],
            "loc etiketle seçer ve bitiş etiketi DAHİLDİR; iloc konumla seçer ve bitiş HARİÇTİR (Python dilimi gibi).")


def h_filtre():
    veri = _veri(5)
    t = random.choice([50, 60, 70])
    return (_df_kod(veri), [f"df.loc[df['puan'] > {t}, 'ad'].tolist()", f"len(df[(df['puan'] > {t}) & (df['sinif'] == 'A')])",
                            f"len(df[(df['puan'] > {t}) | (df['sinif'] == 'A')])", f"len(df[~(df['sinif'] == 'A')])"],
            "Maske koşulu sağlanan satırları seçer; NaN ile karşılaştırma False olur (satır düşer). & ve, | veya, ~ değil; "
            "her koşul parantez içinde yazılmalıdır.")


def h_eksik():
    v = random.sample(range(1, 9), 3)
    return ("", [f"pd.Series({v}).dtype", f"pd.Series([{v[0]}, {v[1]}, None]).dtype", f"pd.Series([{v[0]}, {v[1]}, None], dtype='Int64').dtype",
                 f"pd.Series(['x', None]).dtype"],
            "np.nan float olduğu için NaN içeren tam sayı sütunu float64'e yükseltilir; 'Int64' (büyük I) eksik değer destekleyen tam sayı tipidir.")


def h_doldur():
    s = [float(random.randint(1, 9)) for _ in range(4)]
    for i in random.sample([1, 2], random.choice([1, 2])):
        s[i] = None
    return (f"s = pd.Series({s})", ["s.fillna(0).tolist()", "s.ffill().tolist()", "s.bfill().tolist()", "s.fillna(s.mean()).tolist()"],
            "fillna(0) sabitle, ffill() önceki geçerli değerle, bfill() sonraki geçerli değerle doldurur; mean() NaN'ları atlayarak hesaplanır. "
            "Bu metotlar yeni nesne döndürür (atama yapılmalı).")


def h_birlestir():
    a = {"k": sorted(random.choices([1, 2, 3], k=3)), "x": ["a", "b", "c"]}
    b = {"k": random.sample([2, 3, 4], 2), "y": ["p", "q"]}
    return (f"a = pd.DataFrame({a})\nb = pd.DataFrame({b})",
            ["len(pd.merge(a, b, on='k'))", "len(pd.merge(a, b, on='k', how='left'))", "len(pd.merge(a, b, on='k', how='right'))",
             "len(pd.merge(a, b, on='k', how='outer'))", "pd.concat([a, b]).shape", "pd.concat([a, b], axis=1).shape",
             "pd.concat([a, b]).index.tolist()", "pd.concat([a, b], ignore_index=True).index.tolist()"][slice(*random.choice([(0, 4), (4, 8)]))],
            "merge varsayılanı how='inner' (iki tabloda ortak anahtarlar); left/right bir tablonun tüm satırlarını, outer hepsini tutar; "
            "tekrarlı anahtar satırları çoğaltır. concat varsayılan axis=0 alt alta yığar ve orijinal index'leri korur (ignore_index=True 0..n-1); "
            "axis=1 index'e göre yan yana ekler.")


def h_groupby():
    veri = _veri(random.choice([4, 5]))
    return (_df_kod(veri), ["df.groupby('sinif')['puan'].mean().tolist()", "df.groupby('sinif')['puan'].transform('mean').tolist()",
                            "df.groupby('sinif')['puan'].count().tolist()", "df.groupby('sinif')['puan'].sum().tolist()",
                            "len(df.groupby('sinif').filter(lambda g: len(g) >= 3))"],
            "agg/mean grup başına TEK değer verir; transform orijinal uzunlukta sonuç verip grup değerini her satıra yayar; "
            "count NaN'ı saymaz; filter koşulu sağlamayan grubu tamamen atar.")


def h_reshape():
    veri = _veri(4, eksik=False)
    aylar = random.sample(["ocak", "subat", "mart"], random.choice([2, 3]))
    w = {"ad": ["A", "B"], **{a: [random.randint(1, 9), random.randint(1, 9)] for a in aylar}}
    return (f"{_df_kod(veri)}\nw = pd.DataFrame({w})",
            ["w.melt(id_vars='ad').shape", "w.shape", "df.pivot_table(values='puan', index='sinif')['puan'].tolist()",
             "df.pivot_table(values='puan', index='sinif', aggfunc='sum')['puan'].tolist()"],
            "melt geniş tabloyu uzuna çevirir: satır sayısı = satır × eritilen sütun, sütunlar id + variable + value. "
            "pivot_table uzunu geniş yapar; varsayılan aggfunc ortalamadır (mean).")


def h_zaman():
    gun = sorted(random.sample(range(1, 29), 4))
    tarihler = [f"2024-0{random.choice([1, 2])}-{g:02d}" for g in gun]
    tarihler.sort()
    a, b = sorted(random.sample(tarihler, 2))
    return (f"t = pd.to_datetime({tarihler})\nts = pd.Series({list(range(1, 5))}, index=t)",
            random.choice([["(t.max() - t.min()).days", "(t[2] - t[0]).days", "(t[3] - t[1]).days", "(t[1] - t[0]).days"],
                           [f"ts.loc['{a}':'{b}'].tolist()", "ts.iloc[1:3].tolist()", f"ts.loc['{a}':].tolist()", f"ts.loc[:'{b}'].tolist()"],
                           ["pd.Series(" + str(tarihler) + ").dtype", "pd.Series(t).dtype", "type(t.max() - t.min()).__name__", "type(t[0]).__name__"]]),
            "pd.to_datetime metni tarihe (datetime64[ns]) çevirir; metin olarak tutulan tarih sütunu object tipindedir. İki Timestamp'in farkı "
            "Timedelta'dır (.days gün sayısı). Tarih index'inde loc ile tarih aralığı seçilebilir; bitiş tarihi dahildir.")


def h_ham():
    i = [random.randint(1, 9) for _ in range(3)]
    f = [random.randint(1, 9) + 0.5 for _ in range(3)]
    return (f"df = pd.DataFrame({{'i': {i}, 'f': {f}}})",
            ["df.to_numpy().dtype", "df[['i']].to_numpy().dtype", "df['f'].to_numpy().dtype", "df.to_numpy().shape"],
            "to_numpy() tüm sütunları ortak bir tipe yükseltir: int + float → float64; string sütun varsa object. Sonuç (satır, sütun) dizisidir.")


def h_istatistik():
    a = [random.randint(1, 9) for _ in range(3)]
    a[random.randrange(3)] = None
    b = [random.randint(1, 9) for _ in range(3)]
    return (f"df = pd.DataFrame({{'a': {a}, 'b': {b}}})",
            ["df.sum().tolist()", "df.sum(skipna=False).tolist()", "df.sum(axis=1).tolist()", "df['b'].cumsum().tolist()",
             "((df['b'] - df['b'].mean()) / df['b'].std()).round(2).tolist()"],
            "Toplama metotları varsayılan olarak sütun bazında (axis=0) ve skipna=True ile çalışır; skipna=False NaN'ı yayar, axis=1 satır toplar. "
            "cumsum aynı uzunlukta kümülatif toplam verir; z-skoru (x − ort) / std (pandas std ddof=1).")


def h_karsilastirma():
    s = [float(random.randint(1, 9)) for _ in range(3)]
    s[random.randrange(3)] = None
    d = {"a": [random.randint(-3, 9) for _ in range(3)], "b": [random.randint(1, 9) for _ in range(3)]}
    return (f"s = pd.Series({s})\ndf = pd.DataFrame({d})",
            ["(s == s).all()", "s.equals(s)", "(df > 0).all().tolist()", "(df > 0).any().all()"],
            "NaN kendine eşit değildir: (s == s) NaN konumunda False olur; equals() aynı konumdaki NaN'ları eşit sayar. "
            "all() hepsi, any() en az biri True mu diye bakar (varsayılan sütun bazında).")


def h_frekans():
    veri = _veri(5, eksik=False)
    return (_df_kod(veri), ["df['ad'].value_counts().max()", "len(df['ad'].value_counts())", "df['sinif'].value_counts()['A']",
                            "pd.crosstab(df['ad'], df['sinif']).shape"],
            "value_counts() her değerin kaç kez geçtiğini (çoktan aza) sayar; crosstab iki sütunun frekans tablosunu (satır × sütun) çıkarır.")


HAVUZ = {"pd-series": h_series, "pd-inceleme": h_inceleme, "pd-io": h_io, "pd-secim": h_secim, "pd-filtre": h_filtre, "pd-eksik": h_eksik,
         "pd-doldur": h_doldur, "pd-birlestir": h_birlestir, "pd-groupby": h_groupby, "pd-reshape": h_reshape, "pd-zaman": h_zaman,
         "pd2-ham": h_ham, "pd2-istatistik": h_istatistik, "pd2-karsilastirma": h_karsilastirma, "pd2-birlestir": h_frekans}


havuz_kaydet("1.5", HAVUZ, "fp")


# ---------------- Sonuç tablosu: merge / groupby / melt / pivot_table / sub (DataFrame'in tamamı) ----------------

def _sonuc_merge():
    a = {"k": random.sample([1, 2, 3], 3), "x": ["a", "b", "c"]}
    b = {"k": random.sample([2, 3, 4], 2), "y": ["p", "q"]}
    how = random.choice(["inner", "left", "right", "outer"])
    return (f"a = pd.DataFrame({a})\nb = pd.DataFrame({b})\nsonuc = pd.merge(a, b, on='k', how='{how}')",
            f"pd.merge(a, b, on='k', how='{how}')", "inner ortak anahtarları, left soldakilerin, right sağdakilerin, outer hepsini tutar; "
            "karşılığı olmayan hücreler NaN olur.")


def _sonuc_groupby():
    veri = _veri(5)
    islem = random.choice(["agg(['mean', 'count'])", "agg(['sum', 'max'])"])
    return (f"{_df_kod(veri)}\nsonuc = df.groupby('sinif')['puan'].{islem}", f"df.groupby('sinif')['puan'].{islem}",
            "groupby böl-uygula-birleştir yapar: her sınıf için bir satır; count, mean ve sum NaN'ları atlar.")


def _sonuc_melt():
    aylar = random.sample(["ocak", "subat", "mart"], 2)
    w = {"ad": random.sample(["A", "B", "C"], 2), **{a: [random.randint(1, 9), random.randint(1, 9)] for a in aylar}}
    return (f"w = pd.DataFrame({w})\nsonuc = w.melt(id_vars='ad', var_name='ay', value_name='v')",
            "w.melt(id_vars='ad', var_name='ay', value_name='v')", "melt önce ilk eritilen sütunun tüm satırlarını, sonra sonrakini yazar; "
            "satır sayısı = satır × eritilen sütun.")


def _sonuc_pivot():
    veri = _veri(5, eksik=False)
    veri["donem"] = [random.choice(["G", "B"]) for _ in range(5)]
    agg = random.choice(["", ", aggfunc='sum'"])
    return (f"{_df_kod(veri)}\nsonuc = df.pivot_table(values='puan', index='sinif', columns='donem'{agg})",
            f"df.pivot_table(values='puan', index='sinif', columns='donem'{agg})",
            "pivot_table index × columns hücrelerine values'u toplar; varsayılan aggfunc ortalamadır; değeri olmayan hücre NaN.")


def _sonuc_sub():
    d = {"X": [random.randint(1, 9) for _ in range(3)], "Y": [random.randint(1, 9) for _ in range(3)]}
    islem = random.choice(["df.sub(df.iloc[0], axis='columns')", "df.sub(df['Y'], axis=0)"])
    return (f"df = pd.DataFrame({d})\nsonuc = {islem}", islem,
            "axis='columns' (=1) bir satırı her satırdan sütun etiketlerine göre hizalayarak çıkarır; axis=0 (='rows') bir sütunu her sütundan "
            "index'e göre hizalayarak çıkarır.")


def _sonuc(f):
    """(kurulum, ifade, açıklama) → sonuc_kaydet biçimi: soru ifadeden, gösterilen kod son satırı print(ifade) yapılmış kurulum."""
    def g():
        kurulum, ifade, aciklama = f()
        return (kurulum, f"{ifade} sonucunu tamamla (index dahil)", aciklama, True, kurulum.rsplit("\n", 1)[0] + f"\nprint({ifade})")
    return g


SONUC = {"pd-birlestir": _sonuc_merge, "pd2-birlestir": _sonuc_merge, "pd-groupby": _sonuc_groupby,
         "pd-reshape": lambda: random.choice([_sonuc_melt, _sonuc_pivot])(), "pd2-hizalama": _sonuc_sub}
sonuc_kaydet("1.5", {k: _sonuc(f) for k, f in SONUC.items()}, "fp")


# ---------------- Boşluk doldurma (kod) ----------------

def b_io():
    ayrac = random.choice([";", "|"])
    n = random.choice([2, 3])
    satir = [ayrac.join(str(random.randint(1, 9)) for _ in range(n)) for _ in range(random.randint(2, 4))]
    baslik = ayrac.join("abc"[:n])
    metin = "\\n".join([baslik] + satir)
    return (f"import io\nmetin = \"{metin}\"\nprint(pd.read_csv(io.StringIO(metin), ___='{ayrac}').shape)", "sep", ["delimiter"],
            "Ayraç virgül değilse sep= (takma adı delimiter=) verilir.")


def b_secim():
    a, b = random.choice([(1, 3), (0, 2), (2, 4)])
    hangi = random.choice(["loc", "iloc"])
    return (f"x = pd.DataFrame({{'x': [10, 20, 30, 40, 50]}})\nprint(len(x.___[{a}:{b}]))", hangi, [],
            "loc etiketle seçer (bitiş dahil), iloc konumla (bitiş hariç).")


def b_filtre():
    veri = _veri(5)
    t = random.choice([50, 60, 70])
    op = random.choice(["&", "|"])
    kod = f"{_df_kod(veri)}\nprint(len(df[(df['puan'] > {t}) ___ (df['sinif'] == 'A')]))"
    if ara.calistir(kod.replace("___", "&"))[0] == ara.calistir(kod.replace("___", "|"))[0]:
        return None
    return (kod, op, [], "& iki koşulun ikisini de, | en az birini sağlayan satırları seçer (and/or Series'te çalışmaz).")


def b_doldur():
    s = [1.0, None, None, 4.0]
    random.shuffle(s)
    if s[0] is None or s[-1] is None:
        s = [2.0, None, 5.0, None, 8.0]
    hangi = random.choice(["ffill", "bfill"])
    return (f"s = pd.Series({s})\nprint(s.___().tolist())", hangi, ["ffill", "bfill"], "ffill önceki, bfill sonraki geçerli değerle doldurur.")


def b_birlestir():
    a = {"k": [1, 2, 2], "x": ["a", "b", "c"]}
    b = {"k": [2, 3], "y": ["p", "q"]}
    how = random.choice(["left", "right", "outer", "inner"])
    return (f"a = pd.DataFrame({a})\nb = pd.DataFrame({b})\nprint(pd.merge(a, b, on='k', how='___')['k'].tolist())", how,
            ["inner", "left", "right", "outer"], "how: inner ortak, left soldaki tüm, right sağdaki tüm, outer bütün anahtarlar.")


def b_concat():
    return ("a = pd.DataFrame({'v': [1, 2]})\nb = pd.DataFrame({'v': [3, 4]})\nprint(pd.concat([a, b], ___=True).index.tolist())", "ignore_index",
            [], "concat orijinal index'leri korur; ignore_index=True 0..n-1 index üretir.")


def b_groupby():
    veri = _veri(5)
    f = random.choice(["mean", "max", "min", "median"])
    return (f"{_df_kod(veri)}\nprint(df['puan'].fillna(df.groupby('sinif')['puan'].transform('___')).tolist())", f,
            ["mean", "max", "min", "median", "sum"], "Eksik değer kendi grubunun istatistiğiyle doldurulur: transform grup değerini her satıra yayar.")


def b_reshape():
    hangi = random.choice(["melt", "pivot_table"])
    if hangi == "melt":
        aylar = random.sample(["ocak", "subat", "mart", "nisan"], random.randint(2, 3))
        w = {"ad": ["A", "B"], **{a: [random.randint(1, 9), random.randint(1, 9)] for a in aylar}}
        return (f"w = pd.DataFrame({w})\nprint(w.___(id_vars='ad').shape)", "melt", [],
                "melt geniş tabloyu uzuna çevirir (satır × eritilen sütun).")
    d = {"s": random.choices("AB", k=3) + ["A", "B"], "p": [random.randint(1, 9) * 10 for _ in range(5)]}
    return (f"df = pd.DataFrame({d})\nprint(df.___(values='p', index='s')['p'].tolist())", "pivot_table", [],
            "pivot_table uzunu geniş yapar; varsayılan aggfunc ortalama.")


def b_zaman():
    gun = sorted(random.sample(range(1, 29), 2))
    return (f"t = pd.___(['2024-01-{gun[0]:02d}', '2024-02-{gun[1]:02d}'])\nprint((t.max() - t.min()).days)", "to_datetime", [],
            "pd.to_datetime metni tarihe çevirir; iki tarihin farkı Timedelta (.days).")


def b_istatistik():
    hangi = random.choice([("skipna", "False"), ("axis", "1")])
    a, b = [random.randint(1, 9) for _ in range(3)], [random.randint(1, 9) for _ in range(3)]
    a[random.randrange(3)] = None
    return (f"df = pd.DataFrame({{'a': {a}, 'b': {b}}})\nprint(df.sum(___={hangi[1]}).tolist())", hangi[0], [],
            "skipna=False NaN'ı yayar; axis=1 satır bazında toplar.")


def b_karsilastirma():
    s = [float(random.randint(1, 9)) for _ in range(random.randint(3, 5))]
    s[random.randrange(len(s))] = None
    return (f"s = pd.Series({s})\nprint(s.___(s))", "equals", [], "equals aynı konumdaki NaN'ları eşit sayar; s == s NaN'da False verir.")


def b_ham():
    i, f = [random.randint(1, 9) for _ in range(2)], [random.randint(1, 9) + 0.5 for _ in range(2)]
    return (f"df = pd.DataFrame({{'i': {i}, 'f': {f}}})\nprint(df.___().dtype)", "to_numpy", ["to_numpy"],
            "to_numpy() DataFrame'i NumPy dizisine çevirir; ortak tip float64.")


BOSLUK = {"pd-io": b_io, "pd-secim": b_secim, "pd-filtre": b_filtre, "pd-doldur": b_doldur, "pd-birlestir": lambda: random.choice([b_birlestir, b_concat])(),
          "pd-groupby": b_groupby, "pd-reshape": b_reshape, "pd-zaman": b_zaman, "pd2-istatistik": b_istatistik,
          "pd2-karsilastirma": b_karsilastirma, "pd2-ham": b_ham}


bosluk_kaydet("1.5", BOSLUK, "fp")


# ---------------- Kavram (içerik: ozetler/15-pandas.md, 19-pandas-ek.md) ----------------

KAVRAM = [
    ("pd-groupby", "df.groupby('Sex') tek başına ne döndürür?", "Henüz hesaplama yapmayan bir DataFrameGroupBy nesnesi",
     ["Her grubun ortalamasını içeren DataFrame", "Grup adlarının listesi", "Sex sütununa göre sıralanmış DataFrame"],
     "groupby yalnızca böler; hesap agg/mean/transform çağrılınca yapılır."),
    ("pd-groupby", "transform ile agg arasındaki fark nedir?", "transform orijinalle aynı uzunlukta sonuç verir, agg grup başına tek değer",
     ["agg orijinal uzunlukta, transform grup başına tek değer verir", "İkisi de aynı sonucu verir", "transform yalnızca string sütunlarda çalışır"],
     "transform grup değerini her satıra yayar (ör. grup ortalamasıyla doldurma)."),
    ("pd-birlestir", "pd.merge(..., validate='one_to_one') neyi değiştirir?", "Çıktıyı değiştirmez; anahtar benzersiz değilse hata (MergeError) verir",
     ["Tekrarlı anahtarları otomatik siler", "Birleştirmeyi outer yapar", "Yalnızca ilk eşleşmeyi tutar"], "validate bir varsayımı denetler."),
    ("pd-birlestir", "Aynı yapıdaki aylık raporları alt alta eklemek için hangisi kullanılır?", "pd.concat",
     ["pd.merge", "df.groupby", "df.pivot_table"], "concat yığar; merge anahtarla bağlar (SQL JOIN)."),
    ("pd-filtre", "if df['Age'] > 30: satırı ne yapar?", "ValueError: The truth value of a Series is ambiguous",
     ["Yaşı 30'dan büyük satırları seçer", "İlk satıra bakar", "Her zaman True olur"], "Series'in tek bir doğruluk değeri yoktur; maske kullanılır."),
    ("pd-io", "df.to_csv('v.csv') ile yazılıp pd.read_csv('v.csv') ile okunan tabloda fazladan hangi sütun çıkar?", "Unnamed: 0",
     ["index", "level_0", "Hiçbiri"], "to_csv varsayılan olarak index'i de yazar; index=False ile önlenir."),
    ("pd-reshape", "Uzun (long) tabloyu geniş (wide) tabloya çeviren fonksiyon hangisidir?", "pivot_table",
     ["melt", "concat", "merge"], "melt geniş → uzun, pivot_table uzun → geniş."),
    ("pd-zaman", "İki Timestamp'in farkının tipi nedir?", "Timedelta", ["Timestamp", "Period", "int"], "Fark bir süredir: Timedelta."),
    ("pd-inceleme", "df.describe() varsayılan olarak hangi sütunları özetler?", "Yalnızca sayısal sütunları",
     ["Tüm sütunları", "Yalnızca metin sütunlarını", "Yalnızca eksik değer içeren sütunları"], "count, mean, std, min, çeyrekler, max sayısal sütunlar içindir."),
    ("pd-inceleme", "IQR (çeyrekler açıklığı) nasıl hesaplanır?", "df['x'].quantile(0.75) - df['x'].quantile(0.25)",
     ["df['x'].max() - df['x'].min()", "df['x'].quantile(0.5)", "df['x'].std() * 2"], "Q3 − Q1 = IQR."),
    ("pd2-karsilastirma", "NaN içeren s için (s == s).all() neden False olur?", "NaN kendine eşit değildir",
     ["== eksik değerleri siler", "all() boş Series'te False döner", "Series karşılaştırılamaz"], "equals() ise aynı konumdaki NaN'ları eşit sayar."),
]

CUMLE = [
    ("pd-secim", "loc ___ göre, iloc ___ göre seçer; loc'ta dilimin bitişi dahildir.", [["etikete", "etiket"], ["konuma", "konum"]]),
    ("pd-io", "CSV'ye index'i yazmamak için to_csv(..., ___=False) kullanılır.", [["index"]]),
    ("pd-birlestir", "pd.merge'de how parametresinin varsayılan değeri ___'dır.", [["inner", "'inner'"]]),
    ("pd-reshape", "pivot_table'da aggfunc verilmezse hücreler ___ ile toplanır.", [["mean", "ortalama"]]),
    ("pd-zaman", "Metin olarak tutulan tarih sütunu pd.___ ile datetime64[ns] tipine çevrilir.", [["to_datetime"]]),
    ("pd-filtre", "Maskelerde 've' için ___, 'veya' için ___, 'değil' için ~ kullanılır.", [["&"], ["|"]]),
    ("pd-groupby", "Gruplanmış veride orijinal uzunlukta sonuç veren metot ___, grup başına tek değer veren ___'dır.", [["transform"], ["agg", "aggregate"]]),
    ("pd2-istatistik", "Toplama metotlarında NaN'ları atlamayı belirleyen parametre ___'dır (varsayılan True).", [["skipna"]]),
]


KAVRAM_TABLO = {
    "pd-zaman": ("Açıklamaya uyan pandas zaman tipini yaz", ["Açıklama", "Tip"],
                 [["Tek bir an (tarih + saat)", "Timestamp"], ["Timestamp'lerden oluşan index", "DatetimeIndex"],
                  ["Süre; iki Timestamp'in farkı", "Timedelta"], ["Bir zaman aralığı (ay, çeyrek…)", "Period"]],
                 "Timestamp tek an, DatetimeIndex Timestamp'lerden oluşan index, Timedelta süre, Period aralıktır."),
    "pd-birlestir": ("Kalan anahtarlara göre pd.merge'in how değerini yaz", ["Kalan anahtarlar", "how"],
                     [["Yalnızca iki tabloda da olanlar", "inner"], ["Soldaki tablonun tüm anahtarları", "left"],
                      ["Sağdaki tablonun tüm anahtarları", "right"], ["Herhangi birinde olan tüm anahtarlar", "outer"]],
                     "inner kesişim (varsayılan), left soldakiler, right sağdakiler, outer birleşim."),
    "pd-reshape": ("İşlemi yapan fonksiyonu/metodu yaz", ["İşlem", "Fonksiyon"],
                   [["Geniş tabloyu uzun (long) tabloya çevirmek", "melt"], ["Uzun tabloyu geniş tabloya çevirip hücreleri toplamak", "pivot_table"],
                    ["Aynı yapıdaki tabloları alt alta yığmak", "concat"], ["İki tabloyu ortak anahtarla bağlamak", "merge"]],
                   "melt geniş → uzun, pivot_table uzun → geniş; concat yığar, merge anahtarla bağlar."),
}


kavram_kaydet("1.5", "fp", KAVRAM, CUMLE, KAVRAM_TABLO)
