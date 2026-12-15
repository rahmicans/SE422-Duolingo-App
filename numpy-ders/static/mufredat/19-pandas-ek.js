// Bölüm 19 — Pandas_Content.ipynb ("SHORT INFORMATION FOR PANDAS", ders defteri, slayt yok).
// Defterdeki rastgele sayılar (np.random) yerine sabit değerler kullanılır; df2 ve df3 defterdeki bir çalıştırmanın değerleridir.

const PDC = (bolum) => ({ etiket: `Pandas_Content.ipynb · ${bolum}` });
const DF2_KOD = "df2 = pd.DataFrame({\n    'X': pd.Series([5, 7, 9]),\n    'Y': pd.Series([8, 3, 6, 9]),\n    'Z': pd.Series([0, 3, 6]),\n})\n";
const TABLO_KOD = "table1 = pd.DataFrame({'Student_ID': [101, 102, 103, 104, 105, 106, 107],\n" +
  "                       'Course': ['Math', 'Science', 'English', 'History', 'Math', 'Math', 'Science']})\n" +
  "table2 = pd.DataFrame({'Student_ID': [103, 105, 106, 107, 108, 109, 110],\n" +
  "                       'Grade': [90, 82, 75, 93, 89, 90, 80],\n" +
  "                       'City': ['London', 'Paris', 'Berlin', 'Tokyo', 'New York', 'Ankara', 'Istanbul']})\n";

UNITELER.push({
  id: "u-pd2", renk: "mavi", baslik: "Pandas: Ek İçerik", kaynak: "Pandas_Content.ipynb", slaytSayisi: 0,
  altBaslik: "to_numpy ve dtype, sub ile axis, NaN karşılaştırmaları, eq/gt, all/any, equals, standardizasyon, merge türleri, crosstab",
  dersler: [
    {
      id: "pd2-ham", baslik: "Ham veriye erişim: array, to_numpy, dtype",
      adimlar: [
        O("Series'in içindeki dizi", undefined, `
          <p>Bu bölüm hocanın <b>Pandas_Content.ipynb</b> ("SHORT INFORMATION FOR PANDAS") defterini işler; Bölüm 15'teki Pandas sunumunu tamamlar.</p>
          <ul><li><code>np.random.randn(5)</code>: <b>standart normal</b> dağılımdan (ortalama 0, std 1) 5 sayı.</li>
          <li><code>ser.array</code>: Series'in arkasındaki <b>extension array</b> (ör. <code>NumpyExtensionArray</code>).</li>
          <li><code>ser.to_numpy()</code> ya da <code>np.asarray(ser)</code>: gerçek bir <b>NumPy ndarray</b>.</li>
          <li>Zaman dilimli tarihlerde <code>to_numpy(dtype=object)</code> zaman dilimini korur; <code>dtype="datetime64[ns]"</code> değerleri <b>UTC</b>'ye çevirip zaman dilimini atar.</li></ul>`,
          { ...PDC("to_numpy"), kod: "ser1 = pd.Series([0.5, -1.2, 0.3], index=['I', 'II', 'III'])\nprint(type(ser1.array).__name__)\nprint(type(ser1.to_numpy()).__name__, ser1.to_numpy())\nprint(np.asarray(ser1).dtype)" }),
        O("Tarih index'i, head/tail ve sütun adları", undefined, `
          <ul><li><code>pd.date_range("1/1/2024", periods=30)</code>: 30 günlük bir <code>DatetimeIndex</code> (<code>freq='D'</code>).</li>
          <li><code>pd.DataFrame(np.random.randn(30, 4), index=index, columns=["W", "X", "Y", "Z"])</code>: satırları tarih olan tablo.</li>
          <li><code>head()</code>/<code>tail()</code> varsayılan 5 satır; <code>head(3)</code> ile sayı verilebilir.</li>
          <li><code>df.columns = ["A", "B", "C", "D"]</code>: tüm sütun adlarını bir listeyle değiştirir (uzunluk eşit olmalı).</li>
          <li>Özellikler: Series'in tek ekseni <b>index</b>'tir; DataFrame'in <b>index</b> (satırlar) ve <b>columns</b> (sütunlar) ekseni vardır; <code>shape</code> ndarray ile tutarlıdır.</li></ul>`,
          { ...PDC("date_range"), kod: "index = pd.date_range('1/1/2024', periods=30)\nprint(type(index).__name__, index.freqstr, len(index))\ndf = pd.DataFrame(np.arange(120).reshape(30, 4), index=index, columns=['W', 'X', 'Y', 'Z'])\ndf.columns = ['A', 'B', 'C', 'D']\nprint(df.tail(2))\nprint(df.shape)" }),
        O("Homojen ve heterojen veri", undefined, `
          <p><code>df.to_numpy()</code> ham veriyi döndürür. Ortak dtype sütunlara göre seçilir:</p>
          <ul><li>Tüm sütunlar aynı tipteyse (homojen) dtype o tiptir.</li>
          <li><b>Sadece int ve float</b> varsa sonuç <b>float64</b> olur.</li>
          <li><b>String</b> karışınca sonuç <b>object</b> (<code>dtype('O')</code>) olur.</li></ul>
          <p><b>.values problemi:</b> <code>.values</code> ile tip tespiti yanıltıcı olabilir; DataFrame farklı tipte Series'ler içerebilir ve <code>.values</code> hepsini tek ortak tipe zorlar. Sütun tipleri için <code>df.dtypes</code> ya da <code>df.info()</code> kullanılır.</p>`,
          { ...PDC("dtype"), kod: "df = pd.DataFrame({'a': [1, 2], 'b': [1.5, 2.5]})\nprint(df.to_numpy().dtype)\ndf['E'] = 'Sample'\nprint(df.values.dtype)\nprint(df.dtypes)" }),
        C("df = pd.DataFrame({'a': [1, 2], 'b': [3, 4]})\nprint(df.to_numpy().dtype)", ["int64", "float64", "object", "int32"], "Tüm sütunlar int64 (homojen) → ortak dtype int64."),
        C("df = pd.DataFrame({'a': [1, 2], 'b': [0.5, 1.0]})\nprint(df.to_numpy().dtype)", ["float64", "int64", "object", "mixed"], "Sadece int ve float varsa ortak tip float64 olur."),
        Y("df = pd.DataFrame({'a': [1.0, 2.0], 'E': ['x', 'y']})\nprint(df.values.dtype)", "object", "String sütunu karışınca ortak tip object ('O') olur."),
        S("Bir Series'ten gerçek bir NumPy dizisi almak için hangisi kullanılır?", ["ser.to_numpy()", "ser.array", "ser.index", "ser.dtype"], "to_numpy() (ya da np.asarray(ser)) ndarray döndürür; .array bir pandas extension array'dir."),
        DY("np.random.randn(5) 0 ile 1 arasında düzgün (uniform) dağılmış 5 sayı üretir.", false, "randn standart normal dağılımdan (ortalama 0, std 1) örnekler; negatif değerler de çıkar. Uniform için np.random.rand kullanılır."),
        Y("index = pd.date_range('1/1/2024', periods=30)\nprint(index[-1].day)", "30", "1 Ocak'tan başlayan 30 günlük aralığın son günü 30 Ocak."),
      ],
    },
    {
      id: "pd2-hizalama", baslik: "Satır ve sütunla işlem: sub ve axis",
      adimlar: [
        O("Farklı uzunlukta Series'lerden DataFrame", undefined, `
          <p>Defterde <code>df2</code>, uzunlukları farklı Series'lerden kurulur. Pandas Series'leri <b>index'e göre hizalar</b>; eksik kalan hücreler <b>NaN</b> olur ve NaN float olduğu için o sütunlar <b>float64</b>'e döner.</p>
          <p>Ayrıca bir satır <code>arow = df2.iloc[1]</code>, bir sütun <code>acolumn = df2["Y"]</code> alınır.</p>`,
          { ...PDC("matching / broadcasting"), kod: DF2_KOD + "print(df2)\nprint(df2.dtypes)\narow = df2.iloc[1]\nacolumn = df2['Y']\nprint(arow.tolist(), acolumn.tolist())" }),
        O("Her sütundan bir satırı çıkarmak: axis='columns'", undefined, `
          <p><code>df2.sub(arow, axis="columns")</code> (ya da <code>axis=1</code>): <code>arow</code>'un etiketleri <b>sütun adlarıyla</b> eşleşir.</p>
          <ul><li>X sütununun her değerinden <code>arow['X']</code> çıkar,</li><li>Y sütunundan <code>arow['Y']</code>,</li><li>Z sütunundan <code>arow['Z']</code>.</li></ul>
          <p>Sonuçta 1. satır tamamen 0 olur (kendisinden çıkarıldı). <code>df2 - arow</code> da aynı şeyi yapar, çünkü varsayılan hizalama sütunlara göredir.</p>`,
          { ...PDC("sub axis=columns"), kod: DF2_KOD + "arow = df2.iloc[1]\nprint(df2.sub(arow, axis='columns'))" }),
        O("Her satırdan bir sütunu çıkarmak: axis=0", undefined, `
          <p><code>df2.sub(acolumn, axis=0)</code> (eşdeğerleri <code>axis="index"</code> ve <code>axis="rows"</code>): <code>acolumn</code>'un etiketleri <b>satır index'iyle</b> eşleşir; her satırın tüm değerlerinden o satırdaki Y değeri çıkarılır.</p>
          <p>Y sütunu kendisinden çıkarıldığı için tamamen 0 olur.</p>
          <p><b>Neden eşitlik tablosunda False var?</b> <code>df2.sub(arow, axis="columns") == df2.sub(arow, axis=1)</code> iki tarafı aynı olsa da NaN hücrelerde <b>False</b> verir, çünkü <code>np.nan == np.nan</code> → <b>False</b>.</p>`,
          { ...PDC("sub axis=0"), kod: DF2_KOD + "acolumn = df2['Y']\nprint(df2.sub(acolumn, axis=0))\nprint(np.nan == np.nan)\nprint((df2.sub(acolumn, axis='rows') == df2.sub(acolumn, axis='index')).loc[3].tolist())" }),
        C(DF2_KOD + "print(df2.sub(df2.iloc[1], axis='columns').loc[0].tolist())", ["[-2.0, 5.0, -3.0]", "[2.0, -5.0, 3.0]", "[0.0, 0.0, 0.0]", "[-3.0, 0.0, -8.0]"], "0. satır [5, 8, 0], 1. satır [7, 3, 3] → [5−7, 8−3, 0−3] = [−2, 5, −3]."),
        C(DF2_KOD + "print(df2.sub(df2['Y'], axis=0).loc[0].tolist())", ["[-3.0, 0.0, -8.0]", "[-2.0, 5.0, -3.0]", "[3.0, 0.0, 8.0]", "[5.0, 8.0, 0.0]"], "0. satırdaki Y değeri 8: [5−8, 8−8, 0−8] = [−3, 0, −8]."),
        Y("print(np.nan == np.nan)", "False", "NaN hiçbir şeye, kendisine bile eşit değildir; eksik değer kontrolü için isna() kullanılır."),
        E(["axis='columns'", "axis=1"], ["axis='index'", "axis=0"], ["np.nan == np.nan", "False"], ["Kısa Series'ten sütun", "NaN ile doldurulur"]),
        S("df2.sub(acolumn, axis=0) ile hangisi eşdeğer DEĞİLDİR?", ["df2.sub(acolumn, axis='columns')", "df2.sub(acolumn, axis='index')", "df2.sub(acolumn, axis='rows')", "Hepsi eşdeğerdir"], "0, 'index' ve 'rows' aynıdır; 'columns' (1) ise etiketleri sütun adlarıyla eşleştirir."),
        DY("Farklı uzunluktaki Series'lerden DataFrame kurulunca kısa sütunların int dtype'ı korunur.", false, "Eksik hücreler NaN olur ve NaN float olduğu için o sütunlar float64'e döner."),
      ],
    },
    {
      id: "pd2-karsilastirma", baslik: "Eksik veri, karşılaştırmalar ve boolean indirgemeler",
      adimlar: [
        O("fillna, loc ve iloc", undefined, `
          <ul><li><code>df2 = df2.fillna(0)</code>: NaN'ları 0 yapar ve <b>yeni bir DataFrame</b> döndürür (sonucu tekrar atamak gerekir).</li>
          <li><code>df2.loc[2, "X"]</code>: etiketle tek değer.</li><li><code>df2.iloc[0, 0]</code>, <code>df2.iloc[3, 2]</code>: konumla tek değer.</li>
          <li><code>df.isnull().sum()</code>: her sütundaki eksik değer sayısı (verinin nerede eksik olduğunu özetler).</li></ul>`,
          { ...PDC("fillna"), kod: DF2_KOD + "print(df2.isnull().sum())\ndf2 = df2.fillna(0)\nprint(df2.loc[2, 'X'])\nprint(df2.iloc[0, 0], df2.iloc[3, 2])" }),
        O("Aritmetik ve ikili karşılaştırma metotları", undefined, `
          <p>Aritmetik işlemler eleman eleman yapılır ve etiketlere göre hizalanır: <code>df3 * df2</code>; NaN içeren hücre sonuçta da NaN olur.</p>
          <p>Series ve DataFrame'in karşılaştırma metotları: <code>eq</code> (==), <code>ne</code> (!=), <code>lt</code> (&lt;), <code>gt</code> (&gt;), <code>le</code> (≤), <code>ge</code> (≥). Hepsi boolean bir DataFrame döndürür.</p>
          <p><code>(df3 + df3).eq(df3 * 2)</code> bir tabloyu kendisiyle toplamanın 2 ile çarpmakla aynı olduğunu kontrol eder. NaN varsa o hücreler False çıkar; bu yüzden defterde önce <code>fillna(0)</code> yapılır.</p>`,
          { ...PDC("binary comparisons"), kod: "df3 = pd.DataFrame({'X': [6, 5, 5, np.nan], 'Y': [4, 9, 5, 2]})\nprint((df3 + df3).eq(df3 * 2))\nprint((df3.fillna(0) + df3.fillna(0)).eq(df3.fillna(0) * 2).all().all())\nprint(df3.gt(4))" }),
        O("Boolean indirgemeler ve equals", undefined, `
          <ul><li><code>(df &gt; 0).all()</code>: her sütun için <b>tüm</b> değerler 0'dan büyük mü?</li>
          <li><code>(df &gt; 0).any()</code>: her sütun için <b>en az bir</b> değer 0'dan büyük mü?</li>
          <li>İki kez uygulamak tek bir sonuç verir: <code>(df &gt; 0).all().all()</code>.</li>
          <li><code>.equals()</code>: iki nesneyi bütün olarak karşılaştırır ve <b>NaN'ları eşit sayar</b> (<code>==</code>'nin aksine). Index'lerin <b>aynı sırada</b> olması gerekir.</li></ul>`,
          { ...PDC("boolean reductions"), kod: "df = pd.DataFrame({'W': [1, -2, 3], 'X': [4, 5, 6]})\nprint((df > 0).all())\nprint((df > 0).any().all())\na = pd.Series([1, np.nan])\nprint((a == a).all(), a.equals(a))\nb = pd.Series([1, 2], index=['x', 'y'])\nprint(b.equals(b.sort_index(ascending=False)))" }),
        O("Skalerle ve diziyle karşılaştırma", undefined, `
          <p>Bir DataFrame skalerle karşılaştırılınca her hücre ayrı ayrı karşılaştırılır: <code>df2 &gt; 5</code>.</p>
          <p>Bir <b>diziyle</b> karşılaştırmada broadcasting olur: <code>df2 == np.array([5, 4, 3])</code> dizideki 1. eleman (5) <b>1. sütunun</b> tüm değerleriyle, 2. eleman <b>2. sütunla</b>, 3. eleman <b>3. sütunla</b> karşılaştırılır. Dizinin uzunluğu sütun sayısına eşit olmalıdır.</p>`,
          { ...PDC("comparison with a scalar"), kod: DF2_KOD + "df2 = df2.fillna(0)\nprint(df2 > 5)\nprint(df2 == np.array([5, 3, 6]))" }),
        C("df = pd.DataFrame({'a': [1, 2], 'b': [0, 3]})\nprint((df > 0).all().tolist())", ["[True, False]", "[False, True]", "[True, True]", "False"], "a sütununda hepsi > 0 (True), b'de 0 var (False)."),
        C("s = pd.Series([1.0, np.nan])\nprint((s == s).all(), s.equals(s))", ["False True", "True True", "False False", "True False"], "== NaN hücresinde False verir; equals NaN'ları eşit sayar."),
        Y("df = pd.DataFrame({'a': [-1, 2], 'b': [-3, -4]})\nprint((df > 0).any().tolist())", "[True, False]", "a'da 2 > 0 var; b'de pozitif değer yok."),
        C("df = pd.DataFrame({'x': [5, 1], 'y': [4, 4]})\nprint((df == np.array([5, 4])).values.tolist())", ["[[True, True], [False, True]]", "[[True, False], [True, True]]", "[[True, True], [True, True]]", "Hata verir"], "5 x sütunuyla, 4 y sütunuyla karşılaştırılır: x → [5==5, 1==5], y → [4==4, 4==4]."),
        E(["eq", "=="], ["ne", "!="], ["ge", ">="], ["lt", "<"]),
        S("df.fillna(0) çağrısından sonra df hâlâ NaN içeriyor. Neden?", ["fillna yeni bir DataFrame döndürür; sonuç df'ye atanmadı", "fillna sadece Series'te çalışır", "0 NaN'ın yerine geçemez", "fillna yalnızca ilk sütunu doldurur"], "df = df.fillna(0) şeklinde tekrar atamak gerekir."),
        DY("(df > 0).all() tüm tablo için tek bir True/False döndürür.", false, "Sütun başına bir değer (Series) döndürür; tek değer için .all().all() gerekir."),
      ],
    },
    {
      id: "pd2-istatistik", baslik: "Tanımlayıcı istatistik ve standardizasyon",
      adimlar: [
        O("Toplama metotları ve axis", undefined, `
          <p>Series ve DataFrame'de çok sayıda tanımlayıcı istatistik metodu vardır. Çoğu bir <b>toplama (aggregation)</b> yapar ve daha düşük boyutlu sonuç verir: <code>sum()</code>, <code>mean()</code>, <code>quantile()</code>. Bazıları ise <b>aynı boyutta</b> sonuç verir: <code>cumsum()</code>, <code>cumprod()</code>.</p>
          <ul><li><code>axis=0</code> (varsayılan): <b>her sütun</b> için (satırlar boyunca toplar).</li>
          <li><code>axis=1</code>: <b>her satır</b> için. Eksen adla da verilebilir: <code>axis="columns"</code>.</li>
          <li><code>skipna=True</code> (varsayılan): eksik değerler atlanır. <code>skipna=False</code> ile NaN içeren sütunun sonucu NaN olur.</li></ul>`,
          { ...PDC("descriptive statistics"), kod: "df = pd.DataFrame({'a': [1, 2, np.nan], 'b': [4, 5, 6]})\nprint(df.sum())\nprint(df.sum(axis=1))\nprint(df.sum(skipna=False))\nprint(df.cumsum())" }),
        O("Broadcasting ile standardizasyon", undefined, `
          <p><b>Standardizasyon</b> veriyi <b>ortalaması 0, standart sapması 1</b> olacak şekilde dönüştürür (z-skoru). Veri biliminde yaygın bir ön işleme adımıdır:</p>
          <pre>(df2 - df2.mean()) / df2.std()</pre>
          <ol><li><code>df2 - df2.mean()</code>: her değerden kendi <b>sütununun</b> ortalaması çıkar (sütun ortalamaları Series'i sütun adlarıyla hizalanır → veri 0 etrafında merkezlenir).</li>
          <li><code>/ df2.std()</code>: merkezlenmiş veri sütunun standart sapmasına bölünür (std 1 olur).</li></ol>
          <p>Pandas'ın <code>std()</code>'u varsayılan olarak <b>örneklem</b> standart sapmasıdır (<code>ddof=1</code>); NumPy'ın <code>np.std</code>'u ise <code>ddof=0</code>'dır.</p>`,
          { ...PDC("standardization"), kod: "df2 = pd.DataFrame({'X': [5.0, 7, 9, 3], 'Y': [8.0, 3, 6, 9]})\nz = (df2 - df2.mean()) / df2.std()\nprint(z.round(3))\nprint(z.mean().round(10).tolist(), z.std().tolist())" }),
        C("df = pd.DataFrame({'a': [1, 2], 'b': [3, 4]})\nprint(df.sum(axis=1).tolist())", ["[4, 6]", "[3, 7]", "[10]", "[1, 2, 3, 4]"], "axis=1 her satırı toplar: 1+3 = 4, 2+4 = 6."),
        C("s = pd.Series([1, 2, 3])\nprint(s.cumsum().tolist())", ["[1, 3, 6]", "[6]", "[1, 2, 3]", "[6, 5, 3]"], "cumsum kümülatif toplamdır ve aynı boyutta sonuç verir."),
        Y("df = pd.DataFrame({'a': [1, np.nan, 3]})\nprint(df['a'].mean())", "2.0", "skipna=True varsayılan: NaN atlanır, (1 + 3) / 2 = 2.0."),
        Y("s = pd.Series([2.0, 4.0, 6.0])\nprint(((s - s.mean()) / s.std()).tolist())", "[-1.0, 0.0, 1.0]", "Ortalama 4, örneklem std 2 (ddof=1) → [(2−4)/2, 0, (6−4)/2]."),
        S("Standardizasyondan sonra her sütunun ortalaması ve standart sapması ne olur?", ["Ortalama 0, std 1", "Ortalama 1, std 0", "Ortalama 0, std 0", "Değerler 0–1 arasına sıkışır"], "z-skoru: (x − ortalama) / std → ortalama 0, std 1. 0–1 aralığı min-max normalizasyonudur."),
        DY("df.std() ile np.std(df.to_numpy(), axis=0) varsayılan olarak aynı sonucu verir.", false, "pandas std ddof=1 (örneklem), NumPy std ddof=0 (popülasyon) kullanır."),
        K("pd2-standart"),
      ],
    },
    {
      id: "pd2-birlestir", baslik: "merge türleri ve frekans tabloları",
      adimlar: [
        O("Dört join türü", undefined, `
          <p><code>pd.merge(table1, table2, how=..., on="Student_ID")</code> iki tabloyu ortak bir sütun (anahtar) üzerinden birleştirir.</p>
          <table><tr><th>how</th><th>Hangi anahtarlar kalır?</th><th>Örnekte satır</th></tr>
          <tr><td><code>"inner"</code> (varsayılan)</td><td>Yalnızca <b>iki tabloda da</b> olanlar</td><td>4 (103, 105, 106, 107)</td></tr>
          <tr><td><code>"left"</code></td><td><b>Sol</b> (ilk) tablonun hepsi; sağda olmayanların sütunları NaN</td><td>7</td></tr>
          <tr><td><code>"right"</code></td><td><b>Sağ</b> (ikinci) tablonun hepsi</td><td>7</td></tr>
          <tr><td><code>"outer"</code></td><td><b>Her iki</b> tablodaki tüm anahtarlar</td><td>10</td></tr></table>
          <p>NaN gelen sayısal sütun (ör. Grade) float64'e döner: left join'de Grade 90.0 gibi görünür.</p>`,
          { ...PDC("merge"), kod: TABLO_KOD + "for how in ['inner', 'left', 'right', 'outer']:\n    print(how, len(pd.merge(table1, table2, how=how, on='Student_ID')))\nprint(pd.merge(table1, table2, how='left', on='Student_ID').head(3))" }),
        O("Frekans tabloları: crosstab ve value_counts", undefined, `
          <p>Frekans tabloları bir sütundaki değerlerin <b>kaç kez</b> geçtiğini özetler; kategorik ya da kesikli sayısal veride dağılımı hızlıca gösterir.</p>
          <ul><li><code>pd.crosstab(index=df["survived"], columns="count")</code>: tek değişken için sayım tablosu (sütun adı "count").</li>
          <li><code>pd.crosstab(df["sex"], df["survived"])</code>: iki değişkenin çapraz tablosu.</li>
          <li><code>df["sex"].value_counts()</code>: aynı bilgiyi Series olarak, çoktan aza sıralı verir; <code>normalize=True</code> ile oran.</li></ul>
          <p>Tam Titanic verisinde: hayatta kalmayan 549, kalan 342; erkek 577, kadın 314.</p>`,
          { ...PDC("frequency tables"), kod: TITANIC_KOD + "print(pd.crosstab(index=df['Survived'], columns='count'))\nprint(df['Sex'].value_counts())\nprint(pd.crosstab(df['Sex'], df['Survived']))" }),
        Y(TABLO_KOD + "print(len(pd.merge(table1, table2, how='outer', on='Student_ID')))", "10", "Anahtarlar: 101–107 (7) ∪ 103,105–110 → 101–110 = 10 farklı öğrenci."),
        C(TABLO_KOD + "r = pd.merge(table1, table2, how='right', on='Student_ID')\nprint(r['Course'].isna().sum())", ["3", "0", "4", "7"], "Sağ tablodaki 108, 109, 110 sol tabloda yok → Course'ları NaN."),
        C(TABLO_KOD + "print(pd.merge(table1, table2, on='Student_ID')['Student_ID'].tolist())", ["[103, 105, 106, 107]", "[101, 102, 103, 104, 105, 106, 107]", "[103, 105, 106, 107, 108, 109, 110]", "[]"], "how verilmezse inner: yalnızca iki tabloda da olanlar."),
        E(["inner", "Ortak anahtarlar"], ["left", "Sol tablonun tamamı"], ["right", "Sağ tablonun tamamı"], ["outer", "Tüm anahtarlar"]),
        Y("s = pd.Series(['a', 'b', 'a', 'a'])\nprint(s.value_counts().iloc[0])", "3", "value_counts çoktan aza sıralar; en sık 'a' (3 kez)."),
        S("Left join sonrası table2'den gelen Grade sütunu neden float64 olur?", ["Eşleşmeyen satırlara NaN konur ve NaN float'tır", "merge her zaman float'a çevirir", "Student_ID float'a döner", "Grade metin olduğu için"], "Eksik değer (NaN) içeren int sütunu float64'e yükseltilir."),
      ],
    },
  ],
});
