// Bölüm 18 — Visualization.ipynb (ders defteri, slayt yok): Matplotlib ile ilk grafikler, subplots,
// Seaborn veri setleri, "Choosing the Right Chart" ve Pandas ile çizim.
// Defter sns.load_dataset() ile internetten veri indirir; burada örnekler küçük, elle yazılmış verilerle çalışır.

const VIZ = (bolum) => ({ etiket: `Visualization.ipynb · ${bolum}` });
const IPS_KOD = "tips = pd.DataFrame({\n" +
  "    'total_bill': [16.99, 10.34, 21.01, 23.68, 24.59, 25.29, 8.77, 26.88],\n" +
  "    'tip': [1.01, 1.66, 3.5, 3.31, 3.61, 4.71, 2.0, 3.12],\n" +
  "    'sex': ['Female', 'Male', 'Male', 'Male', 'Female', 'Male', 'Male', 'Male'],\n" +
  "    'day': ['Sun', 'Sun', 'Sat', 'Sat', 'Sun', 'Sat', 'Sun', 'Sat'],\n" +
  "})\n";

UNITELER.push({
  id: "u-grafik", renk: "turuncu", baslik: "Grafik Türleri ve Uygulama", kaynak: "Visualization.ipynb", slaytSayisi: 0,
  altBaslik: "plot, stiller, subplots, Seaborn veri setleri, doğru grafiği seçmek, pandas .plot ve savefig",
  dersler: [
    {
      id: "gt-mpl", baslik: "Matplotlib ile ilk grafikler",
      adimlar: [
        O("plot, etiketler ve lejant", undefined, `
          <p>Bu bölüm hocanın <b>Visualization.ipynb</b> defterini işler (slayt değil, uygulama defteri). Defterdeki kodlar <code>import matplotlib.pyplot as plt</code> ve <code>import seaborn as sns</code> ile başlar.</p>
          <ul><li><code>plt.plot(x, y)</code>: çizgi grafik. Tek liste verilirse x = 0, 1, 2, ... olur.</li>
          <li><code>plt.xlabel()</code>, <code>plt.ylabel()</code>, <code>plt.title()</code>: eksen etiketleri ve başlık.</li>
          <li><code>label='...'</code> + <code>plt.legend()</code>: lejant (gösterge).</li>
          <li><code>plt.axis([xmin, xmax, ymin, ymax])</code>: eksen sınırlarını tek seferde ayarlar.</li>
          <li><code>plt.show()</code>: grafiği gösterir (defterde/terminalde zorunlu değil).</li></ul>`,
          { ...VIZ("plot"), kod: MPL + "x = [1, 2, 3, 4]\nplt.plot(x, [1, 4, 9, 16], label='kare')\nplt.plot(x, [1, 8, 27, 64], label='küp')\nplt.xlabel('x'); plt.ylabel('y'); plt.title('Kuvvetler')\nplt.legend()\nplt.axis([0, 5, 0, 70])\nprint(plt.gca().get_xlim(), plt.gca().get_ylim())" }),
        O("Çizgi stili, renk ve işaretçiler", undefined, `
          <p>Bir çizginin görünümü parametrelerle ya da kısa <b>biçim dizgesi (format string)</b> ile ayarlanır:</p>
          <table><tr><th>Parametre</th><th>Örnek</th></tr>
          <tr><td><code>color</code></td><td><code>'red'</code>, <code>'r'</code>, <code>'#1f77b4'</code></td></tr>
          <tr><td><code>linestyle</code></td><td><code>'-'</code> düz, <code>'--'</code> kesikli, <code>':'</code> noktalı, <code>'-.'</code></td></tr>
          <tr><td><code>linewidth</code></td><td>çizgi kalınlığı</td></tr>
          <tr><td><code>marker</code> / <code>markersize</code></td><td><code>'o'</code>, <code>'s'</code>, <code>'^'</code>, <code>'*'</code></td></tr>
          <tr><td><code>alpha</code></td><td>saydamlık: 0 (görünmez) – 1 (opak)</td></tr></table>
          <p>Biçim dizgesi <b>renk + işaretçi + çizgi</b> birleşimidir: <code>'ro--'</code> = kırmızı, daire işaretçi, kesikli çizgi.</p>`,
          { ...VIZ("stil"), kod: MPL + "line, = plt.plot([1, 2, 3], [3, 1, 2], 'ro--', linewidth=2, markersize=8, alpha=0.7)\nprint(line.get_color(), line.get_marker(), line.get_linestyle(), line.get_alpha())" }),
        O("Hazır stiller", undefined, `
          <p>Matplotlib'in hazır görünüm temaları vardır: <code>plt.style.available</code> listeyi verir, <code>plt.style.use('ggplot')</code> ile seçilir. Sadece bir blok için <code>with plt.style.context('...'):</code> kullanılabilir.</p>`,
          { ...VIZ("style"), kod: MPL + "print('ggplot' in plt.style.available)\nprint('seaborn-v0_8-darkgrid' in plt.style.available)\nwith plt.style.context('ggplot'):\n    plt.plot([1, 2, 3])" }),
        C(MPL + "line, = plt.plot([0, 1], [0, 1], 'g^:')\nprint(line.get_color(), line.get_marker(), line.get_linestyle())", ["g ^ :", "g : ^", "green ^ :", "^ g :"], "'g^:' = yeşil (g) + üçgen işaretçi (^) + noktalı çizgi (:)."),
        C(MPL + "plt.figure()\nplt.axis([0, 50, 0, 100])\nprint(plt.gca().get_ylim())", ["(np.float64(0.0), np.float64(100.0))", "(0.0, 50.0)", "[0, 50, 0, 100]", "(0, 100)"], "axis([xmin, xmax, ymin, ymax]): y sınırları 0–100."),
        S("Bir grafikte lejantın görünmesi için ne gerekir?", ["Çizimlere label= vermek ve plt.legend() çağırmak", "Yalnızca plt.title() çağırmak", "plt.axis('on')", "alpha=1 vermek"], "legend(), label verilmiş Artist'leri listeler."),
        E(["'--'", "Kesikli çizgi"], ["'o'", "Daire işaretçi"], ["alpha", "Saydamlık"], ["plt.style.use", "Hazır tema"]),
        DY("plt.plot([5, 7, 9]) çağrısında x değerleri 0, 1, 2 olur.", true, "Tek liste verilirse y kabul edilir; x indekslerdir."),
      ],
    },
    {
      id: "gt-subplot", baslik: "Figure, Axes ve subplots",
      adimlar: [
        O("Birden fazla grafik: subplots", undefined, `
          <p>Defterde Figure ve Axes nesneleri ile pyplot/OO farkı tekrar edilir (bkz. Bölüm 17). Çok panelli düzen için:</p>
          <ul><li><code>fig, ax = plt.subplots(2, 1)</code> → <b>2 satır, 1 sütun</b>: grafikler <b>alt alta</b> (dikey).</li>
          <li><code>fig, ax = plt.subplots(1, 2)</code> → <b>1 satır, 2 sütun</b>: grafikler <b>yan yana</b> (yatay).</li>
          <li><code>plt.subplots(2, 2)</code> → <code>ax</code> 2×2 bir dizi: <code>ax[0, 1]</code> sağ üst.</li>
          <li><code>figsize=(genişlik, yükseklik)</code> inç cinsinden; <code>fig.suptitle()</code> tüm figürün başlığı; <code>sharex/sharey</code> ortak eksen.</li></ul>`,
          { ...VIZ("subplots"), kod: MPL + "import numpy as np\nx = np.linspace(0, 2 * np.pi, 50)\nfig, ax = plt.subplots(1, 2, figsize=(8, 3))\nax[0].plot(x, np.sin(x)); ax[0].set_title('sin')\nax[1].plot(x, np.cos(x), color='orange'); ax[1].set_title('cos')\nfig.suptitle('Yan yana iki grafik')\nprint(ax.shape, fig.get_size_inches())" }),
        O("pyplot ile subplot", undefined, `
          <p>pyplot arayüzünde aynı düzen <code>plt.subplot(satır, sütun, sıra)</code> ile kurulur; sıra <b>1'den</b> başlar ve soldan sağa, yukarıdan aşağıya sayılır.</p>`,
          { ...VIZ("subplot"), kod: MPL + "plt.figure(figsize=(6, 4))\nplt.subplot(2, 1, 1); plt.plot([1, 2, 3]); plt.title('üst')\nplt.subplot(2, 1, 2); plt.plot([3, 2, 1]); plt.title('alt')\nplt.tight_layout()\nprint(len(plt.gcf().axes))" }),
        C(MPL + "fig, ax = plt.subplots(2, 3)\nprint(ax.shape)", ["(2, 3)", "(3, 2)", "(6,)", "6"], "2 satır × 3 sütun → ax 2×3 bir NumPy dizisi."),
        S("plt.subplots(2, 1) ile oluşturulan iki grafik nasıl yerleşir?", ["Alt alta (dikey)", "Yan yana (yatay)", "Üst üste aynı Axes'te", "2×2 ızgarada"], "İlk sayı satır sayısıdır: 2 satır, 1 sütun → alt alta."),
        S("3 satır 2 sütunluk düzende plt.subplot(3, 2, 4) hangi paneli seçer?", ["2. satır, 2. sütun", "4. satır, 1. sütun", "1. satır, 2. sütun", "3. satır, 1. sütun"], "Sıra 1'den başlar, satır satır ilerler: 1-2 birinci satır, 3-4 ikinci satır → 4 = 2. satır 2. sütun."),
        B("Figürün genel başlığı", "fig, ax = plt.subplots(1, 2, ___=(8, 3))\nfig.___('Genel başlık')", ["figsize", "suptitle"], ["figsize", "suptitle", "title", "size"], "figsize inç cinsinden boyut; suptitle tüm figürün başlığı."),
      ],
    },
    {
      id: "gt-seaborn", baslik: "Seaborn veri setleri ve fonksiyon aileleri",
      adimlar: [
        O("Hazır veri setleri", undefined, `
          <p>Seaborn örnek veri setleriyle gelir: <code>sns.get_dataset_names()</code> isimleri listeler, <code>sns.load_dataset('titanic')</code> bir DataFrame döndürür. Defterde <b>titanic</b>, <b>iris</b> ve <b>tips</b> kullanılır.</p>
          <p><b>Dikkat:</b> <code>load_dataset</code> veriyi <b>internetten indirir</b>. Bu uygulamadaki örnekler aynı sütun adlarına sahip küçük, elle yazılmış verilerle çalışır.</p>
          <table><tr><th>Veri seti</th><th>Ne içerir?</th></tr>
          <tr><td>titanic</td><td>Yolcular: survived, pclass, sex, age, fare, embark_town...</td></tr>
          <tr><td>iris</td><td>Çiçek ölçümleri: sepal/petal length/width, species</td></tr>
          <tr><td>tips</td><td>Restoran hesapları: total_bill, tip, sex, smoker, day, time, size</td></tr></table>`,
          { ...VIZ("load_dataset"), kod: IPS_KOD + "print(tips.head(3))\nprint(tips.shape)" }),
        O("Figure-level: catplot", undefined, `
          <p><code>sns.catplot(data=..., x=..., y=..., kind="box")</code> figure-level bir fonksiyondur: kendi figürünü açar, <code>kind</code> ile türü seçilir (<code>"strip"</code> varsayılan, <code>"swarm"</code>, <code>"box"</code>, <code>"violin"</code>, <code>"bar"</code>, <code>"count"</code>) ve <code>col=</code>/<code>row=</code> ile faceting yapar.</p>`,
          { ...VIZ("catplot"), kod: SNS + IPS_KOD + "g = sns.catplot(data=tips, x='day', y='total_bill', kind='box', col='sex')\nprint(type(g).__name__, len(g.axes.flat))" }),
        O("Axes-level fonksiyonları Matplotlib ile karıştırmak", undefined, `
          <p>Axes-level fonksiyonlar (<code>sns.boxplot</code>, <code>sns.swarmplot</code>, <code>sns.histplot</code>...) <code>ax=</code> ile bir subplot'a çizilir ve Axes döndürür. Bu yüzden Matplotlib metotlarıyla birlikte kullanılabilir: <code>ax.set_title()</code>, <code>ax.set_xlabel()</code>.</p>
          <ul><li><code>sns.set_style("darkgrid")</code>: arka plan teması (<code>whitegrid</code>, <code>dark</code>, <code>white</code>, <code>ticks</code>).</li>
          <li><code>sns.pairplot(df, hue=...)</code>: tüm sayısal sütun çiftleri için saçılım + köşegende dağılım (figure-level, PairGrid döndürür).</li></ul>`,
          { ...VIZ("axes-level"), kod: SNS + IPS_KOD + "sns.set_style('darkgrid')\nfig, ax = plt.subplots(1, 2, figsize=(8, 3))\nsns.boxplot(data=tips, x='day', y='tip', ax=ax[0]).set_title('Kutu')\nsns.swarmplot(data=tips, x='day', y='tip', ax=ax[1]).set_title('Sürü')\nprint(ax[0].get_title(), ax[1].get_title())" }),
        S("sns.load_dataset('tips') ne döndürür?", ["Bir pandas DataFrame", "Bir NumPy dizisi", "Bir FacetGrid", "Bir CSV dosya yolu"], "load_dataset veri setini indirip DataFrame olarak döndürür."),
        C(SNS + "df = pd.DataFrame({'a': [1, 2, 3], 'b': [2, 1, 3], 'c': [5, 5, 6]})\ng = sns.pairplot(df)\nprint(g.axes.shape)", ["(3, 3)", "(3,)", "(1, 3)", "(9,)"], "pairplot her sayısal sütun çifti için bir panel çizer: 3 sütun → 3×3 ızgara."),
        E(["catplot(kind='box')", "Figure-level"], ["boxplot(ax=...)", "Axes-level"], ["set_style('darkgrid')", "Arka plan teması"], ["pairplot", "Tüm sütun çiftleri"]),
        DY("sns.boxplot(..., ax=ax[0]) çağrısından dönen nesneye .set_title() uygulanabilir.", true, "Axes-level fonksiyonlar Matplotlib Axes döndürür; Axes metotları kullanılabilir."),
      ],
    },
    {
      id: "gt-secim", baslik: "Doğru grafiği seçmek",
      adimlar: [
        O("Soruya göre grafik", undefined, `
          <p>Defterin "Choosing the Right Chart" bölümü grafikleri cevapladıkları soruya göre gruplar:</p>
          <table><tr><th>Soru</th><th>Grafikler</th></tr>
          <tr><td><b>Ranking</b> (sıralama)</td><td>Çubuk (<code>bar</code>), yatay çubuk (<code>barh</code>), <code>sns.barplot</code>, gruplu çubuk (<code>hue</code>)</td></tr>
          <tr><td><b>Proportion</b> (oran / parça-bütün)</td><td>Pasta (<code>pie</code>)</td></tr>
          <tr><td><b>Trend</b> (zaman içinde değişim)</td><td>Çizgi, alan (<code>fill_between</code>), yığılmış alan (<code>stackplot</code>)</td></tr>
          <tr><td><b>Distribution</b> (dağılım)</td><td>Histogram, yoğunluk (KDE), kutu, violin, swarm</td></tr>
          <tr><td><b>Correlation</b> (ilişki)</td><td>Saçılım (<code>scatter</code>), <code>pairplot</code>, ısı haritası (<code>heatmap</code>)</td></tr></table>`,
          VIZ("Choosing the Right Chart")),
        O("Sıralama ve oran", undefined, `
          <ul><li><code>plt.bar(kategoriler, degerler)</code> / <code>plt.barh</code>: değerleri karşılaştırır. Sıralamak için önce veriyi <code>sort_values()</code> ile sırala.</li>
          <li><code>sns.barplot(..., estimator=sum)</code>: varsayılan ortalama yerine toplamı çizer; <code>hue=</code> ile gruplu çubuk olur; <code>palette=</code> renk paletini seçer.</li>
          <li><code>plt.pie(degerler, labels=..., autopct='%1.1f%%')</code>: parçaların bütüne oranı. Çok dilimde okunmaz (Bölüm 17: overloading).</li></ul>`,
          { ...VIZ("Ranking / Proportion"), kod: MPL + "satis = pd.Series({'A': 30, 'B': 50, 'C': 20}).sort_values()\nfig, (a1, a2) = plt.subplots(1, 2, figsize=(8, 3))\na1.barh(satis.index, satis.values)\nparcalar = a2.pie(satis.values, labels=satis.index, autopct='%1.0f%%')\nprint(list(satis.index))\nprint([t.get_text() for t in parcalar[2]])" }),
        O("Trend ve dağılım", undefined, `
          <ul><li><b>Çizgi / alan:</b> <code>ax.plot</code>, <code>ax.fill_between(x, y)</code>, birden çok seri için <code>ax.stackplot(x, y1, y2)</code>.</li>
          <li><b>Histogram:</b> <code>plt.hist(veri, bins=10)</code> veriyi aralıklara (bin) bölüp sayar. <code>np.histogram</code> aynı sayıları sayı olarak verir.</li>
          <li><b>Yoğunluk (KDE):</b> <code>sns.kdeplot(veri, fill=True)</code> histogramın düzgünleştirilmiş hali; <code>clip=(alt, üst)</code> eğriyi bir aralıkla sınırlar.</li>
          <li><b>Kutu (box):</b> medyan, çeyrekler (Q1–Q3) ve aykırı değerler. <b>Violin:</b> kutu + yoğunluk şekli. <b>Swarm:</b> her noktayı çakışmadan gösterir.</li></ul>`,
          { ...VIZ("Trend / Distribution"), kod: "veri = [1, 2, 2, 3, 3, 3, 4, 4, 9]\nsayilar, sinirlar = np.histogram(veri, bins=4)\nprint(sayilar)\nprint(sinirlar)\nprint(np.percentile(veri, [25, 50, 75]))" }),
        O("Korelasyon ve ısı haritası", undefined, `
          <ul><li><b>Saçılım:</b> <code>plt.scatter(x, y, c=renk_degeri, s=boyut, cmap='viridis')</code> + <code>plt.colorbar()</code>: renk ve boyutla üçüncü/dördüncü değişken eklenir.</li>
          <li><b>Korelasyon matrisi:</b> <code>df.corr(numeric_only=True)</code>, metin sütunlarını atlayıp sayısal sütunlar arası Pearson korelasyonunu (−1…+1) hesaplar.</li>
          <li><b>Isı haritası:</b> <code>sns.heatmap(matris, annot=True, fmt='.2f', cmap='coolwarm')</code>: <code>annot</code> hücreye değeri yazar, <code>fmt</code> biçimini belirler. Korelasyon için diverging palet uygundur.</li>
          <li><code>pivot_table</code> ile uzun veriyi satır×sütun matrisine çevirip ısı haritası çizilir.</li></ul>`,
          { ...VIZ("Correlation"), kod: SNS + IPS_KOD + "kor = tips.corr(numeric_only=True)\nprint(kor.round(2))\nax = sns.heatmap(kor, annot=True, fmt='.2f', cmap='coolwarm', vmin=-1, vmax=1)" }),
        S("Bir değişkenin dağılımını (hangi aralıkta kaç gözlem var) görmek için hangisi uygundur?", ["Histogram", "Pasta grafik", "Yığılmış alan", "Çizgi grafik"], "Histogram veriyi bin'lere bölüp her aralıktaki gözlem sayısını çizer."),
        S("İki sayısal değişken arasındaki ilişkiyi görmek için en uygun grafik hangisi?", ["Saçılım (scatter)", "Pasta", "Kutu", "Yatay çubuk"], "Korelasyon/ilişki sorusu → scatter (çok değişken için pairplot / heatmap)."),
        Y("sayilar, _ = np.histogram([1, 1, 2, 5, 6, 10], bins=3)\nprint(sayilar)", "[3 2 1]", "Aralık 1–10, 3 eşit bin: [1, 4) → 1, 1, 2; [4, 7) → 5, 6; [7, 10] → 10."),
        C("df = pd.DataFrame({'a': [1, 2, 3], 'b': [2, 4, 6], 'ad': ['x', 'y', 'z']})\nprint(df.corr(numeric_only=True).shape)", ["(2, 2)", "(3, 3)", "(3, 2)", "Hata verir"], "numeric_only=True metin sütununu ('ad') atlar; 2 sayısal sütun → 2×2 matris."),
        E(["Ranking", "barh"], ["Proportion", "pie"], ["Trend", "line / stackplot"], ["Correlation", "heatmap"]),
        B("Isı haritasında değerleri hücreye yazmak", "sns.heatmap(kor, ___=True, ___='.2f')", ["annot", "fmt"], ["annot", "fmt", "label", "hue"], "annot=True değerleri yazar, fmt sayı biçimini belirler."),
        DY("Bir kutu grafiğindeki kutunun alt ve üst kenarları birinci ve üçüncü çeyrektir (Q1, Q3).", true, "Kutu çeyrekler arası aralığı (IQR = Q3 − Q1), içindeki çizgi medyanı gösterir."),
      ],
    },
    {
      id: "gt-pandas", baslik: "Pandas ile çizim ve kaydetme",
      adimlar: [
        O("df.plot ve kind", undefined, `
          <p>Pandas, Matplotlib'i saran kendi çizim arayüzüne sahiptir: <code>df.plot(kind=...)</code> ya da kısayolları <code>df.plot.bar()</code>, <code>df.plot.hist()</code>... Dönen nesne bir Matplotlib <b>Axes</b>'tir.</p>
          <table><tr><th>kind</th><th>Grafik</th></tr>
          <tr><td><code>'line'</code> (varsayılan)</td><td>Çizgi; index x ekseni olur</td></tr>
          <tr><td><code>'bar'</code> / <code>'barh'</code></td><td>Çubuk</td></tr>
          <tr><td><code>'hist'</code></td><td>Histogram (<code>bins=</code>)</td></tr>
          <tr><td><code>'box'</code></td><td>Kutu</td></tr>
          <tr><td><code>'scatter'</code></td><td>Saçılım; <code>x=</code> ve <code>y=</code> sütun adları zorunlu</td></tr>
          <tr><td><code>'pie'</code></td><td>Pasta (Series için ya da <code>y=</code>)</td></tr></table>`,
          { ...VIZ("pandas plot"), kod: "df = pd.DataFrame({'gelir': [10, 12, 9, 14], 'gider': [7, 8, 8, 9]}, index=['Q1', 'Q2', 'Q3', 'Q4'])\nax = df.plot(kind='bar', title='Çeyrekler')\nprint(type(ax).__name__, ax.get_title())" }),
        O("Gruplayıp çizmek: Titanic örneği", undefined, `
          <p>Defterde Titanic verisiyle sorular önce Pandas ile cevaplanıp sonra çizilir. Ör. <b>"Hangi limandan binenlerden kaç kişi hayatta kaldı?"</b></p>
          <p><code>titanic.groupby('embark_town')['survived'].sum()</code> → Cherbourg 93, Queenstown 30, Southampton 217 (tam veri seti). Sonra <code>.plot(kind='bar')</code> ile çizilir.</p>
          <p><code>value_counts()</code> kategorilerin frekansını verir; <code>.plot(kind='pie')</code> ya da <code>'bar'</code> ile oranlar gösterilir.</p>`,
          { ...VIZ("Titanic"), kod: TITANIC_KOD + "hayatta = df.groupby('Embarked')['Survived'].sum()\nprint(hayatta)\nax = hayatta.plot(kind='bar', color='seagreen', title='Limana göre hayatta kalan')" }),
        O("Grafiği dosyaya kaydetmek", undefined, `
          <p><code>plt.savefig('grafik.png')</code> ya da OO'da <code>fig.savefig(...)</code>. Uzantı biçimi belirler (<code>.png</code>, <code>.pdf</code>, <code>.svg</code>, <code>.jpg</code>).</p>
          <ul><li><code>dpi=300</code>: çözünürlük (inç başına nokta).</li><li><code>bbox_inches='tight'</code>: kenardaki boşluğu kırpar, etiketlerin kesilmesini önler.</li>
          <li><code>savefig</code>, <code>plt.show()</code>'dan <b>önce</b> çağrılmalı; show'dan sonra figür kapanmış/boş olabilir.</li></ul>`,
          { ...VIZ("savefig"), kod: MPL + "import os\nfig, ax = plt.subplots()\nax.plot([1, 3, 2])\nfig.savefig('deneme.pdf', bbox_inches='tight')\nfig.savefig('deneme.png', dpi=150)\nprint(os.path.exists('deneme.pdf'), os.path.exists('deneme.png'))" }),
        C("s = pd.Series([3, 1, 2])\nax = s.plot(kind='bar')\nprint(type(ax).__name__)", ["Axes", "Figure", "FacetGrid", "Series"], "Pandas çizim metotları Matplotlib Axes döndürür."),
        S("df.plot(kind='scatter') için ne zorunludur?", ["x= ve y= sütun adları", "bins=", "labels=", "hue="], "Saçılım iki sütun ister: df.plot(kind='scatter', x='a', y='b')."),
        Y(TITANIC_KOD + "print(df.groupby('Embarked')['Survived'].sum()['C'])", "2", "Örnek veride C limanından binen 2 yolcunun ikisi de hayatta (Survived = 1)."),
        S("Kaydedilen PNG'de eksen etiketleri kesiliyor. Hangi parametre yardımcı olur?", ["bbox_inches='tight'", "dpi=10", "kind='bar'", "alpha=0"], "bbox_inches='tight' kenar boşluğunu içeriğe göre ayarlar."),
        DY("savefig'i plt.show()'dan sonra çağırmak her zaman aynı grafiği kaydeder.", false, "show() figürü kapatabilir; sonra kaydedilen dosya boş olabilir. Önce kaydet, sonra göster."),
      ],
    },
  ],
});
