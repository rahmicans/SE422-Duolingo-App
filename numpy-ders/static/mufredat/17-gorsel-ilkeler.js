// Bölüm 17 — python_visual.pptx: "Data Visualization in Python: Principles, Architecture, and Implementation
// with Matplotlib and Seaborn" (Dr. Gökçen Tonbul, 24 slayt).
// Kod örnekleri pencere açmadan (Agg) çalışır; terminal çizilen grafikleri resim olarak gösterir.
// Çıktısı test edilen örnekler grafiğin kendisini değil, nesneleri (tip, başlık, eksen sınırı) yazdırır.

const MPL = "import matplotlib.pyplot as plt\n";
const SNS = "import matplotlib.pyplot as plt\nimport seaborn as sns\n";

UNITELER.push({
  id: "u-gorsel", renk: "turuncu", baslik: "Veri Görselleştirme: İlkeler ve Mimari", kaynak: "python_visual", slaytSayisi: 24,
  altBaslik: "Gestalt, data-ink, renk paletleri, Matplotlib mimarisi, pyplot ve OO arayüzü, Seaborn",
  dersler: [
    {
      id: "gv-temel", baslik: "Görselleştirmenin temelleri ve Gestalt", slayt: [1, 5],
      adimlar: [
        O("Görselleştirme neden var?", [1, 2], `
          <p>Bu bölüm <b>Dr. Gökçen Tonbul</b>'un "Data Visualization in Python: Principles, Architecture, and Implementation with Matplotlib and Seaborn" sunumunu (24 slayt) işler.</p>
          <p>Görselleştirme çoğu zaman veri bilimi hattının sonunda yapılan bir "güzelleştirme" adımı sanılır. Oysa özünde bir <b>bilişsel yük aktarma (cognitive offloading)</b> mekanizmasıdır. İnsan görme sisteminin yüksek bant genişliğini kullanarak tabloda görünmeyen <b>örüntüleri, eğilimleri ve aykırı değerleri</b> fark etmemizi sağlar.</p>
          <p>Etkili görselleştirmenin iki ayrı amacı vardır:</p>
          <table><tr><th>Amaç</th><th>Kimin için?</th><th>Ne yapar?</th></tr>
          <tr><td><b>Exploration</b> (keşif)</td><td>Analistin kendisi</td><td>Tekrarlı deneme ile içgörü <b>keşfeder</b></td></tr>
          <tr><td><b>Explanation</b> (açıklama)</td><td>Bir izleyici kitlesi</td><td>Bulunan içgörüyü başkalarına <b>aktarır</b></td></tr></table>`),
        O("Gestalt psikolojisi ve yakınlık yasası", [3, 3], `
          <p>Beyin görsel parçaları tek tek algılamaz; onları öngörülebilir yasalara göre <b>anlamlı bütünler</b> halinde düzenler. Bu yasalar <b>Gestalt psikolojisi</b>nden gelir (slaytta "Law of Simplicity" olarak da anılır).</p>
          <p><b>Yakınlık yasası (Law of Proximity):</b> Fiziksel olarak birbirine yakın nesneler bir grup olarak algılanır.</p>
          <p>Gösterge panelinde (dashboard) bunun anlamı: <b>ilgili grafikler</b> (ör. gelir ve kâr) yan yana kümelenmeli ki izleyici onları birlikte yorumlasın; <b>ilgisiz metrikler</b> boşlukla ayrılmalı.</p>`),
        O("Yedi Gestalt ilkesi", [4, 4], `
          <table><tr><th>İlke</th><th>Algıladığımız</th></tr>
          <tr><td><b>Proximity</b> (yakınlık)</td><td>Yakın duranlar daha ilişkili görünür.</td></tr>
          <tr><td><b>Similarity</b> (benzerlik)</td><td>Aynı renk/şekildekileri gruplarız.</td></tr>
          <tr><td><b>Closure</b> (kapanma)</td><td>Açık şekilleri makul biçimde tamamlanmış, kapalı görürüz.</td></tr>
          <tr><td><b>Enclosure</b> (çevreleme)</td><td>Bir sınırın içindekiler birbirine ait görünür.</td></tr>
          <tr><td><b>Continuity</b> (süreklilik)</td><td>Göz çizgileri ve eğrileri takip ederek ilişki kurar.</td></tr>
          <tr><td><b>Connection</b> (bağlantı)</td><td>Birbirine bağlı (çizgiyle) öğeler tek grup görünür.</td></tr>
          <tr><td><b>Figure and Ground</b> (şekil-zemin)</td><td>Nesneleri ön planda ya da arka planda algılarız.</td></tr></table>`),
        O("İlkeler grafiklerde nasıl kullanılır?", [5, 5], `
          <ul><li><b>Benzerlik → <code>hue</code>:</b> Görsel özelliği (renk, şekil) ortak olan öğeler gruplanır. Seaborn'daki <code>hue</code> anlamı bunun üzerine kuruludur: kategorik bir değişkeni renge bağlamak, <b>dikkat öncesi (pre-attentive)</b> algının noktaları bilinçli çaba olmadan sınıflara ayırmasını sağlar.</li>
          <li><b>Enclosure → gölgeli dönem:</b> Zaman serisinde bir dönemi (ör. resesyon) gölgelemek, o aralığı bir grup olarak öne çıkarır.</li>
          <li><b>Continuity → çizgi grafik:</b> Göz çizginin akışını takip eder; bu yüzden <b>zamansal eğilimler için çizgi grafik</b> etkilidir. Yüksek frekanslı zaman serisini çubuk grafikle göstermek bu sürekliliği bozar ve beyni daha pahalı bir "adım adım" karşılaştırmaya zorlar.</li></ul>`,
          { kod: MPL + "import numpy as np\nx = np.arange(24)\ny = np.sin(x / 4) + x / 10\nfig, ax = plt.subplots(figsize=(6, 3))\nax.plot(x, y)                                  # continuity: çizgi\nax.axvspan(8, 12, alpha=0.2, color='gray')     # enclosure: gölgeli dönem\nax.set_title('Çizgi + gölgeli dönem')\nprint(ax.get_title())" }),
        S("Analistin veride tekrarlı deneme ile içgörü keşfetmesine ne denir?", ["Exploration", "Explanation", "Data-ink", "Rendering"], "Exploration analistin kendisi içindir; explanation içgörüyü bir izleyiciye aktarmaktır."),
        S("Bir dashboard'da gelir ve kâr grafiklerini yan yana koymak hangi Gestalt yasasına dayanır?", ["Proximity (yakınlık)", "Closure (kapanma)", "Figure and Ground", "Continuity (süreklilik)"], "Yakın duran öğeler birlikte algılanır; ilgili grafikler kümelenmeli, ilgisizler boşlukla ayrılmalı."),
        S("Seaborn'daki hue parametresi (kategoriyi renge bağlamak) en çok hangi ilkeye dayanır?", ["Similarity (benzerlik)", "Proximity (yakınlık)", "Enclosure (çevreleme)", "Connection (bağlantı)"], "Aynı renkteki noktalar benzerlik ilkesiyle dikkat öncesi algıda tek grup olarak görülür."),
        DY("Yüksek frekanslı zaman serileri için çubuk grafik, çizgi grafikten daha kolay okunur.", false, "Continuity ilkesine göre göz çizgiyi takip eder; çubuklar sürekliliği bozar ve adım adım karşılaştırma gerektirir."),
        E(["Enclosure", "Resesyon dönemini gölgelemek"], ["Continuity", "Çizgi grafikte eğilim"], ["Similarity", "hue ile renklendirme"], ["Proximity", "İlgili grafikleri yan yana koymak"]),
        B("Görselleştirmenin iki amacı", "Görselleştirme bir ___ offloading mekanizmasıdır; analist için ___, izleyici için explanation yapılır.", ["cognitive", "exploration"], ["cognitive", "exploration", "aesthetic", "rendering"], "Cognitive offloading: görme sisteminin bant genişliğini kullanmak. Exploration analist içindir.", true),
      ],
    },
    {
      id: "gv-murekkep", baslik: "Data-ink, renk ve sık yapılan hatalar", slayt: [6, 9],
      adimlar: [
        O("Data-Ink oranı", [6, 6], `
          <p><b>Data-Ink Ratio = Data-Ink / Total Ink</b></p>
          <p>Bir grafiğin verimliliğini ölçer: gerçek veriyi gösteren mürekkebin (pikselin) toplam mürekkebe oranı. Hedef, <b>veri dışı mürekkebi</b> (süsler, fazla ızgara çizgileri, kalın çerçeveler, arka plan dolguları) ve <b>gereksiz tekrar eden veri mürekkebini</b> silerek oranı <b>1.0'a yaklaştırmaktır</b>.</p>
          <p><b>Ama minimalizm her zaman en iyisi değildir:</b> Izgara çizgileri teknik olarak veri dışı mürekkeptir, yine de geniş bir saçılım grafiğinde <b>açık renkli ızgara çizgileri</b> değerleri doğru okumayı ciddi biçimde kolaylaştırır.</p>`,
          { kod: MPL + "fig, ax = plt.subplots(figsize=(5, 3))\nax.bar(['A', 'B', 'C'], [5, 7, 3], color='steelblue')\nfor kenar in ['top', 'right']:\n    ax.spines[kenar].set_visible(False)   # veri dışı mürekkebi azalt\nax.grid(axis='y', alpha=0.3)               # açık ızgara okumayı kolaylaştırır\nprint(ax.spines['top'].get_visible())" }),
        O("Renk: anlam ve erişilebilirlik", [7, 7], `
          <p>Renk görselleştirmedeki <b>en güçlü kanal</b>dır, ama en çok yanlış kullanılan da odur. Estetik, anlam (semantik) ve erişilebilirlik birlikte düşünülmelidir.</p>
          <p>Renkler nötr değildir, <b>anlam taşır</b>. Finansta <b>kırmızı = kayıp</b>, <b>yeşil = kazanç</b> çağrışımı güçlüdür. Büyümeyi kırmızıyla göstermek bu beklentiyi bozar, <b>bilişsel sürtünme</b> yaratır ve yanlış yoruma yol açabilir.</p>`),
        O("Renk paleti türleri", [8, 8], `
          <table><tr><th>Palet</th><th>Veri</th><th>Nasıl?</th><th>Örnek colormap</th></tr>
          <tr><td><b>Qualitative</b> (niteliksel)</td><td>Sırasız kategoriler (ülkeler, ürün grupları)</td><td>Ayırt edilebilir tonlar; doygunluk/açıklık sabit ki hiyerarşi ima edilmesin</td><td><code>tab10</code>, <code>Set2</code></td></tr>
          <tr><td><b>Sequential</b> (sıralı)</td><td>Düşükten yükseğe sayısal (nüfus)</td><td>Tek bir tonun açıklık/doygunluk değişimi; <b>algısal olarak düzgün (perceptually uniform)</b> olmalı</td><td><code>viridis</code>, <code>Blues</code></td></tr>
          <tr><td><b>Diverging</b> (ıraksak)</td><td>Anlamlı bir orta noktası olan sayısal (ortalamadan sapma, korelasyon)</td><td>Nötr (beyaz/gri) bir merkezden iki zıt tona (mavi-kırmızı) açılır</td><td><code>coolwarm</code>, <code>RdBu</code></td></tr></table>
          <p>Algısal düzgünlük: veri değerindeki eşit adımlar renkte de eşit algısal adımlara karşılık gelmelidir.</p>`,
          { kod: MPL + "for ad in ['tab10', 'viridis', 'coolwarm']:\n    print(ad, ad in plt.colormaps())" }),
        O("Kaçınılması gereken hatalar", [9, 9], `
          <ul><li><b>Kesilmiş eksen (truncated axis):</b> Çubuk grafikte y eksenini sıfırdan başlatmamak farkı abartır; %5'lik artış iki katına çıkmış gibi görünür.</li>
          <li><b>Aşırı yükleme (overloading):</b> 15 dilimli pasta ya da 20 serili çizgi grafik gürültüdür. Çözüm: <b>"Small Multiples" (faceting)</b> ile karmaşık bütünü karşılaştırılabilir küçük panellere bölmek.</li>
          <li><b>Tutarsız ölçek:</b> Yan yana karşılaştırılan grafikler <b>aynı eksen sınırlarını</b> paylaşmalı (biri 100'de, diğeri 1000'de biterse karşılaştırma geçersizdir).</li>
          <li><b>Yanıltıcı korelasyon:</b> <b>Çift eksenli</b> (iki y eksenli) grafikler, eksen ölçekleri oynanarak ilgisiz eğilimler arasında korelasyon varmış gibi gösterilebildiği için önerilmez.</li></ul>`,
          { kod: MPL + "fig, (ax1, ax2) = plt.subplots(1, 2, sharey=True, figsize=(6, 3))  # sharey: tutarlı ölçek\nax1.bar(['A', 'B'], [100, 105])\nax2.bar(['A', 'B'], [100, 105])\nax2.set_ylim(95, 106)   # kesilmiş eksen (sharey olduğu için ikisini de etkiler!)\nprint(ax1.get_ylim())" }),
        S("Data-ink oranı için doğru ifade hangisi?", ["Veri mürekkebi / toplam mürekkep; hedef 1.0'a yaklaştırmaktır", "Toplam mürekkep / veri mürekkebi; hedef 0'a indirmektir", "Renk sayısı / eksen sayısı", "Veri dışı mürekkep / veri mürekkebi; hedef 1'dir"], "Data-Ink Ratio = Data-Ink / Total Ink ve veri dışı mürekkep silinerek 1.0'a yaklaştırılır."),
        DY("Izgara çizgileri veri dışı mürekkep olduğu için her zaman tamamen silinmelidir.", false, "Açık renkli ızgara çizgileri geniş saçılım grafiklerinde değerleri okumayı kolaylaştırır; minimalizm her zaman en iyisi değildir."),
        S("Korelasyon katsayılarını (−1 ile +1 arası, 0 anlamlı orta nokta) gösteren bir ısı haritası için hangi palet uygundur?", ["Diverging", "Qualitative", "Sequential", "Tek renk (siyah)"], "Anlamlı bir orta noktası olan sayısal veri için iki zıt tona açılan diverging palet kullanılır."),
        S("Ülkeleri (sırasız kategoriler) renklendirmek için hangi palet uygundur?", ["Qualitative", "Sequential", "Diverging", "Algısal olarak düzgün sequential"], "Sırası olmayan kategoriler için tonları ayırt edilebilen, hiyerarşi ima etmeyen qualitative palet."),
        E(["Truncated axis", "Farkı abartır"], ["Overloading", "Small multiples ile çöz"], ["Dual-axis", "Yanıltıcı korelasyon"], ["Inconsistent scaling", "Karşılaştırmayı geçersiz kılar"]),
        S("Finansal bir grafikte büyümeyi kırmızıyla göstermek neden sorunludur?", ["Kırmızı kayıp çağrışımı taşır; bilişsel sürtünme ve yanlış yorum yaratır", "Kırmızı ekranda görünmez", "Matplotlib kırmızıyı desteklemez", "Kırmızı sequential bir palettir"], "Renkler anlam taşır; semantik beklentiyi bozmak yanlış yoruma yol açar."),
        C(MPL + "fig, (a, b) = plt.subplots(1, 2, sharey=True)\na.bar(['x'], [10])\nb.bar(['y'], [1000])\nprint(a.get_ylim() == b.get_ylim())", ["True", "False", "Hata verir", "None"], "sharey=True iki Axes'in y eksenini paylaştırır; tutarlı ölçek için kullanılır."),
      ],
    },
    {
      id: "gv-mimari", baslik: "Matplotlib mimarisi: Artist, Figure ve Axes", slayt: [10, 14],
      adimlar: [
        O("Matplotlib ve Artist kavramı", [10, 10], `
          <p><b>Matplotlib</b> Python görselleştirme ekosisteminin çekirdeğidir. Seaborn gibi üst düzey kütüphaneler kolaylık sağlar, ama ince ayar ve yüksek kaliteli çıktı için Matplotlib'in mimarisini anlamak gerekir.</p>
          <p>Kütüphane <b>hiyerarşik</b> kuruludur ve bir grafikte gördüğünüz neredeyse her öğe <b>Artist</b> adı verilen bir nesnedir.</p>`),
        O("Artist hiyerarşisi: primitives ve containers", [11, 11], `
          <p><b>Primitives</b> (temel çizim nesneleri), gördüğümüz standart öğelerdir:</p>
          <ul><li><code>Line2D</code>: grafikteki çizgi</li><li><code>Rectangle</code>: çubuk grafikteki çubuk</li><li><code>Text</code>: etiketler ve başlıklar</li><li><code>Image</code>: ısı haritaları</li></ul>
          <p><b>Containers</b> (kapsayıcılar) bu temel nesneleri tutar. Hiyerarşi şöyledir:</p>
          <p><b>Figure</b> (tüm pencere/sayfa) → <b>Axes</b> (verinin çizildiği bölge) → <b>Axis</b> (ölçek, tick ve sınırları yöneten sayı doğruları)</p>`,
          { kod: MPL + "fig, ax = plt.subplots()\nline, = ax.plot([1, 2, 3], [4, 1, 5])\nbars = ax.bar([1, 2, 3], [1, 2, 3])\nbaslik = ax.set_title('Başlık')\nprint(type(line).__name__)\nprint(type(bars[0]).__name__)\nprint(type(baslik).__name__)\nprint(type(ax.xaxis).__name__)" }),
        O("Figure ile Axes farkı", [12, 12], `
          <ul><li><b>Figure</b> tuvaldir; Axes'leri tutar.</li>
          <li><b>Axes</b> "grafiğin kendisidir": x ekseni, y ekseni ve veriyi temsil eden tüm çizgi ve noktaları içerir.</li>
          <li>Bir Figure <b>birden çok Axes</b> (subplot) içerebilir, ama bir Axes <b>yalnızca tek bir Figure'a</b> aittir.</li></ul>
          <p><b>Dikkat:</b> <i>Axes</i> (çizim bölgesi) ile <i>Axis</i> (tek bir sayı doğrusu) farklı şeylerdir; bir Axes'in iki Axis'i (xaxis, yaxis) vardır.</p>`,
          { kod: MPL + "fig, axes = plt.subplots(2, 2)\nprint(len(fig.axes))\nprint(axes[0, 1].figure is fig)" }),
        O("Arka uç: Canvas, Renderer, Event", [13, 13], `
          <p>Bu soyut sınıflar bir <b>backend (arka uç)</b> yapısı kurar ve farklı çıktı hedeflerine (ekran, PDF, SVG) çizimi soyutlar:</p>
          <table><tr><th>Sınıf</th><th>Görevi</th></tr>
          <tr><td><b>FigureCanvas</b></td><td>Figürün çizildiği alan. İşletim sisteminin pencere araç takımıyla (Qt, Tk, GTK) ya da görüntü kaydetme dosya işlemleriyle bütünleşir.</td></tr>
          <tr><td><b>Renderer</b></td><td>Çizgi, metin gibi temel öğeleri tuvale <b>nasıl çizeceğini</b> bilir; üst düzey Artist komutlarını düşük seviye talimatlara çevirir ("A pikselinden B pikseline yol çiz").</td></tr>
          <tr><td><b>Event</b></td><td>Fare tıklaması, tuş basma gibi kullanıcı girdilerini işler; etkileşimi sağlar.</td></tr></table>`),
        O("Sorumlulukların ayrılması", [14, 14], `
          <p>Bu katmanlı yapı (separation of concerns) Matplotlib'i çok esnek yapar: masaüstünde etkileşimli pencere açan <b>aynı Python kodu</b>, yalnızca <b>backend değiştirilerek</b> bir sunucuda PDF rapor üretebilir.</p>
          <p>Bu uygulamanın terminali de böyle çalışır: grafikler pencere açmayan <b>Agg</b> backend'i ile çizilir ve PNG olarak gösterilir.</p>`,
          { kod: "import matplotlib\nprint(matplotlib.get_backend())" }),
        C(MPL + "fig, ax = plt.subplots()\nline, = ax.plot([0, 1], [0, 1])\nprint(type(line).__name__)", ["Line2D", "Rectangle", "Axes", "Figure"], "ax.plot çizgi primitifi olan Line2D nesnelerinin listesini döndürür."),
        C(MPL + "fig, ax = plt.subplots()\nb = ax.bar(['a', 'b'], [3, 4])\nprint(type(b[0]).__name__)", ["Rectangle", "Line2D", "Text", "Image"], "Çubuk grafikteki her çubuk bir Rectangle primitifidir."),
        Y(MPL + "fig, axes = plt.subplots(2, 3)\nprint(len(fig.axes))", "6", "2 satır × 3 sütun = 6 Axes, hepsi aynı Figure'a aittir."),
        SR("Kapsayıcı hiyerarşisini en dıştan en içe sırala", ["Figure", "Axes", "Axis"], ["Renderer"], " → ", "Figure tuvaldir, Axes çizim bölgesidir, Axis ölçek ve tick'leri yöneten sayı doğrusudur."),
        DY("Bir Axes nesnesi aynı anda birden fazla Figure'a ait olabilir.", false, "Bir Figure birden çok Axes içerebilir, ama bir Axes yalnızca tek bir Figure'a aittir."),
        E(["FigureCanvas", "Figürün çizildiği alan"], ["Renderer", "Primitifleri piksele çevirir"], ["Event", "Fare ve klavye girdisi"], ["Text", "Başlık ve etiket primitifi"]),
        S("Aynı kodun masaüstünde pencere, sunucuda PDF üretebilmesini sağlayan nedir?", ["Backend'in değiştirilebilmesi (sorumlulukların ayrılması)", "Seaborn'un kullanılması", "plt.show() çağrısı", "Data-ink oranı"], "Artist'ler ne çizileceğini, backend (Canvas + Renderer) nereye ve nasıl çizileceğini belirler."),
      ],
    },
    {
      id: "gv-arayuz", baslik: "pyplot ve nesne yönelimli (OO) arayüz", slayt: [15, 19],
      adimlar: [
        O("İki arayüz", [15, 15], `
          <p>Matplotlib'de grafik oluşturmanın iki ayrı arayüzü vardır ve bu ikilik kafa karıştırır:</p>
          <ol><li><b>pyplot arayüzü</b> (örtük / implicit)</li><li><b>Nesne yönelimli (OO) arayüz</b> (açık / explicit)</li></ol>`),
        O("1. pyplot arayüzü (örtük)", [16, 16], `
          <p><code>matplotlib.pyplot</code> modülü <b>MATLAB</b>'in davranışını taklit eden fonksiyonlar topluluğudur. <b>Duruma dayalıdır (state-based)</b>: <code>plt.plot()</code> ya da <code>plt.title()</code> gibi komutlar <b>"o anki" (current)</b> figür ve eksenleri örtük olarak hedefler.</p>
          <p><b>Nasıl çalışır?</b> Kütüphane etkin figüre bir işaretçi tutar. <code>plt.plot()</code> çağrılınca figür var mı diye bakar; yoksa oluşturur, sonra çizimi etkin Axes'e uygular.</p>
          <p><b>Ne için iyi?</b> Hızlı, tek kullanımlık betikler ve kabukta basit keşif.</p>
          <p><b>Sınırlılık:</b> Karmaşık betiklerde örtük durum sorun olur: <code>plt.plot()</code> çağıran bir fonksiyonun <b>hangi figürü değiştireceği belirsizdir</b>; büyük uygulamalarda yan etki ve hatalara yol açar.</p>`,
          { kod: MPL + "plt.figure()\nplt.plot([1, 2, 3])\nplt.title('pyplot')\nprint(plt.gca().get_title())   # gca: get current axes" }),
        O("2. OO arayüz (açık)", [17, 17], `
          <p>OO arayüz Matplotlib'i kullanmanın <b>"Pythonic"</b> yoludur: Figure ve Axes nesneleri açıkça oluşturulur ve metotlar doğrudan onlar üzerinde çağrılır.</p>
          <p><b>Nasıl çalışır?</b> <code>fig, ax = plt.subplots()</code> nesneleri oluşturur; sonraki çağrılar bu nesnelerin metotlarıdır: <code>ax.plot()</code>, <code>ax.set_title()</code>, <code>ax.set_xlabel()</code>.</p>
          <p><b>Ne için gerekli?</b> GUI uygulamalarına gömme, çok subplot'lu karmaşık düzenler, sağlam ve yeniden kullanılabilir çizim fonksiyonları. <code>ax</code> nesnesi fonksiyonlara açıkça verildiğinde kod <b>durumsuz (stateless) ve belirlenimci (deterministic)</b> olur.</p>`,
          { kod: MPL + "def ciz(ax, veri, baslik):\n    ax.plot(veri)\n    ax.set_title(baslik)\n    return ax\n\nfig, (sol, sag) = plt.subplots(1, 2)\nciz(sol, [1, 3, 2], 'Sol')\nciz(sag, [3, 1, 2], 'Sağ')\nprint(sol.get_title(), sag.get_title())" }),
        O("Karşılaştırma tablosu", [18, 18], `
          <table><tr><th>İşlem</th><th>pyplot (örtük)</th><th>OO (açık)</th></tr>
          <tr><td>Figür oluştur</td><td><code>plt.figure()</code></td><td><code>fig = plt.figure()</code></td></tr>
          <tr><td>Subplot oluştur</td><td><code>plt.subplot(2, 1, 1)</code></td><td><code>fig, ax = plt.subplots()</code></td></tr>
          <tr><td>Veri çiz</td><td><code>plt.plot(x, y)</code></td><td><code>ax.plot(x, y)</code></td></tr>
          <tr><td>Başlık</td><td><code>plt.title("My Plot")</code></td><td><code>ax.set_title("My Plot")</code></td></tr>
          <tr><td>X etiketi</td><td><code>plt.xlabel("Time")</code></td><td><code>ax.set_xlabel("Time")</code></td></tr>
          <tr><td>Sınırlar</td><td><code>plt.xlim(0, 10)</code></td><td><code>ax.set_xlim(0, 10)</code></td></tr>
          <tr><td>Lejant</td><td><code>plt.legend()</code></td><td><code>ax.legend()</code></td></tr>
          <tr><td>Kaydet</td><td><code>plt.savefig("plot.png")</code></td><td><code>fig.savefig("plot.png")</code></td></tr></table>
          <p>Kalıp: pyplot'taki <code>plt.xxx()</code> çoğunlukla OO'da <code>ax.set_xxx()</code> olur; kaydetme ise Figure'ın işidir.</p>`),
        O("Örnek iş akışı", [19, 19], `
          <ol><li><b>Veri hazırlama:</b> Veri yüklenir ve temizlenir (ör. Pandas).</li>
          <li><b>Figür oluşturma:</b> Kapsayıcı yaratılır: <code>fig, ax = plt.subplots()</code>.</li>
          <li><b>Çizim:</b> Veri görsel primitiflere eşlenir (<code>ax.plot()</code>, <code>ax.bar()</code>); Line2D, Rectangle gibi Artist'ler oluşup Axes'e eklenir.</li>
          <li><b>Özelleştirme:</b> Artist'lerin özellikleri değiştirilir (eksen etiketleri, tick biçimleri, renkler).</li>
          <li><b>Yerleşim ayarı:</b> Axes'lerin çakışmaması için <code>fig.tight_layout()</code> ya da daha yeni <code>layout="constrained"</code> kullanılır.</li>
          <li><b>Çizim/kaydetme:</b> FigureCanvas, Artist ağacını Renderer'a verir; Renderer pikselleri ya da vektör yolları çıktıya çizer.</li></ol>`,
          { kod: MPL + "import pandas as pd\ndf = pd.DataFrame({'ay': ['Oca', 'Şub', 'Mar'], 'satis': [120, 150, 90]})   # 1. veri\nfig, ax = plt.subplots(layout='constrained')                           # 2. figür (+5. yerleşim)\nax.bar(df['ay'], df['satis'], color='teal')                             # 3. çizim\nax.set_xlabel('Ay'); ax.set_ylabel('Satış'); ax.set_title('Q1 Satış')  # 4. özelleştirme\nfig.savefig('q1.png', dpi=100)                                          # 6. kaydetme\nprint(ax.get_xlabel(), ax.get_ylabel())" }),
        E(["plt.title()", "ax.set_title()"], ["plt.xlim()", "ax.set_xlim()"], ["plt.savefig()", "fig.savefig()"], ["plt.xlabel()", "ax.set_xlabel()"]),
        S("pyplot arayüzü neden 'state-based' (duruma dayalı) olarak adlandırılır?", ["Komutlar o anki (current) figür ve eksenleri örtük olarak hedefler", "Her komut yeni bir figür açar", "Grafikleri bir veritabanında saklar", "Yalnızca Seaborn ile çalışır"], "plt.plot() etkin figür/eksen işaretçisini kullanır; yoksa oluşturur."),
        S("Yeniden kullanılabilir bir çizim fonksiyonu yazarken önerilen yol hangisi?", ["Fonksiyona ax nesnesini parametre olarak vermek (OO arayüz)", "Fonksiyonun içinde plt.plot() çağırmak", "Her çağrıda plt.show() yapmak", "Global bir figür değişkeni kullanmak"], "ax açıkça verilince kod durumsuz ve belirlenimci olur; hangi grafiğin değiştiği bellidir."),
        C(MPL + "fig, axes = plt.subplots(2, 1)\nprint(axes.shape)", ["(2,)", "(2, 1)", "(1, 2)", "2"], "subplots(2, 1) tek sütunlu olduğu için Axes'leri tek boyutlu bir NumPy dizisi olarak döndürür (squeeze)."),
        C(MPL + "fig, ax = plt.subplots()\nax.set_xlim(0, 10)\nprint(ax.get_xlim())", ["(np.float64(0.0), np.float64(10.0))", "(0, 10)", "[0, 10]", "(0.0, 10.0, 0.0, 1.0)"], "get_xlim() sınırları float'lardan oluşan bir tuple olarak döndürür (NumPy 2 bunları np.float64(...) diye gösterir)."),
        SR("Örnek iş akışını sırala", ["Veri hazırlama", "fig, ax = plt.subplots()", "ax.plot() / ax.bar()", "Etiket ve renkleri özelleştir", "fig.tight_layout()", "fig.savefig()"], [], " → ", "Slayt 19: veri → figür → çizim → özelleştirme → yerleşim → çizim/kaydetme."),
        B("OO arayüz", "fig, ax = plt.___()\nax.plot([1, 2, 3])\nax.___('Başlık')\nfig.savefig('grafik.png')", ["subplots", "set_title"], ["subplots", "set_title", "title", "subplot"], "OO arayüzde başlık ax.set_title ile verilir; plt.title pyplot arayüzüdür."),
        K("gorsel-oo", [17, 19]),
      ],
    },
    {
      id: "gv-seaborn", baslik: "Seaborn: istatistiksel görselleştirme", slayt: [20, 24],
      adimlar: [
        O("Seaborn nedir?", [20, 20], `
          <p>Matplotlib her geometriyi çizecek ham araçları verir; <b>Seaborn</b> ise <b>istatistiksel grafikler</b> için üst düzey bir API sunar.</p>
          <ul><li>Matplotlib'in <b>üzerine kuruludur</b> ve Pandas DataFrame'leriyle sıkı bütünleşiktir.</li>
          <li>Felsefesi: "nasıl"ı (çizgi ve dikdörtgen çizmek) soyutlayıp <b>"ne"</b>ye (ilişkileri ve dağılımları görselleştirmek) odaklanmak.</li></ul>`),
        O("Veri seti odaklı API", [21, 21], `
          <p>Seaborn <b>"dataset-oriented"</b>dır: x ve y için ayrı vektörler vermek yerine bir <b>DataFrame</b> verilir ve anlamsal rollere (<code>x</code>, <code>y</code>, <code>hue</code>, <code>style</code>, <code>size</code>) <b>sütun adları</b> atanır.</p>
          <p>Bu bildirimsel (declarative) sözdizimi çok boyutlu ilişkileri hızlı keşfetmeyi sağlar. Örneğin noktaları bir kategoriye göre renklendirmek Matplotlib'de döngü ve elle renk yönetimi ister; Seaborn'da tek parametredir: <code>hue="category"</code>.</p>`,
          { kod: SNS + "import pandas as pd\ndf = pd.DataFrame({'boy': [160, 172, 181, 165, 178], 'kilo': [55, 70, 82, 60, 75],\n                   'cinsiyet': ['K', 'E', 'E', 'K', 'E']})\nax = sns.scatterplot(data=df, x='boy', y='kilo', hue='cinsiyet')\nprint(ax.get_xlabel(), ax.get_ylabel())" }),
        O("Tidy (long-form) ve wide-form veri", [22, 22], `
          <p>Seaborn veri yapısı konusunda "fikir sahibidir": en iyi <b>tidy (long-form)</b> veriyle çalışır.</p>
          <ul><li><b>Wide-form:</b> Değişkenlerin sütunlara yayıldığı elektronik tablo biçimi. Ör. gelir için "2020", "2021", "2022" sütunları.</li>
          <li><b>Long-form (tidy):</b> Her sütun bir <b>değişken</b>, her satır bir <b>gözlem</b>, her hücre bir <b>değer</b>. Aynı örnek "Year" ve "Revenue" sütunlarıyla yeniden düzenlenir.</li></ul>
          <p>Wide'dan long'a geçiş için Pandas'ta <code>pd.melt</code> kullanılır.</p>`,
          { kod: "wide = pd.DataFrame({'Sirket': ['A', 'B'], '2020': [10, 7], '2021': [12, 9]})\nlong = wide.melt(id_vars='Sirket', var_name='Year', value_name='Revenue')\nprint(wide)\nprint(long)" }),
        O("Otomatik toplama ve belirsizlik", [23, 23], `
          <p>Seaborn'un özel bir yanı <b>otomatik istatistiksel toplama</b>dır. Bir x değeri için birden çok gözlem varsa (ör. aynı gün için birden çok sıcaklık ölçümü) hepsini tek tek çizmez, <b>toplar</b>:</p>
          <ul><li><b>Toplama:</b> <code>sns.lineplot</code> ve <code>sns.barplot</code> varsayılan olarak her x için değerlerin <b>ortalamasını (mean)</b> hesaplar.</li>
          <li><b>Belirsizlik tahmini:</b> Bu ortalama için <b>bootstrapping</b> ile varsayılan <b>%95 güven aralığı</b> hesaplar; çizgide yarı saydam bant, çubukta hata çubuğu olarak çizer.</li></ul>
          <p>Böylece grafik yalnızca eğilimi değil, o eğilimin <b>ne kadar güvenilir</b> olduğunu da anlatır.</p>`,
          { kod: SNS + "df = pd.DataFrame({'gun': ['Pzt'] * 3 + ['Sal'] * 3, 'sicaklik': [20, 22, 24, 15, 18, 21]})\nax = sns.barplot(data=df, x='gun', y='sicaklik')   # çubuk = ortalama, çizgi = %95 CI\nprint(df.groupby('gun')['sicaklik'].mean())" }),
        O("Axes-level ve figure-level fonksiyonlar", [24, 24], `
          <table><tr><th></th><th>Axes-level</th><th>Figure-level</th></tr>
          <tr><td>Örnekler</td><td><code>sns.scatterplot</code>, <code>sns.barplot</code>, <code>sns.heatmap</code>, <code>sns.boxplot</code></td><td><code>sns.relplot</code>, <code>sns.catplot</code>, <code>sns.displot</code>, <code>sns.lmplot</code></td></tr>
          <tr><td>Döndürdüğü</td><td><code>matplotlib.axes.Axes</code></td><td>Seaborn nesnesi (ör. <code>FacetGrid</code>)</td></tr>
          <tr><td>Nereye çizer?</td><td>"O anki" Axes'e ya da <code>ax=</code> ile verilene</td><td><b>Kendi Figure'ını</b> oluşturur</td></tr>
          <tr><td>Ne için?</td><td>Matplotlib subplot'larıyla özel düzen (bir subplot'ta heatmap, diğerinde çizgi grafik)</td><td>Faceting: bir değişkeni <code>row</code>/<code>col</code>'a eşleyip grafik ızgarası kurmak</td></tr>
          <tr><td>Dezavantaj</td><td>Çok panelli düzeni elle kurmak gerekir</td><td>Var olan bir Matplotlib figürüne gömmek zordur</td></tr></table>`,
          { kod: SNS + "df = pd.DataFrame({'x': [1, 2, 3, 4], 'y': [2, 4, 3, 5], 'grup': ['a', 'a', 'b', 'b']})\nax = sns.scatterplot(data=df, x='x', y='y')\ng = sns.relplot(data=df, x='x', y='y', col='grup')\nprint(type(ax).__name__)\nprint(type(g).__name__)\nprint(len(g.axes.flat))" }),
        S("sns.barplot birden çok gözlemi olan her kategori için varsayılan olarak ne çizer?", ["Ortalamayı ve bootstrap ile %95 güven aralığını", "Yalnızca toplamı", "Her gözlemi ayrı bir çubuk olarak", "Medyanı ve çeyrekleri"], "Seaborn ortalamayı alır ve belirsizliği bootstrap ile hesaplanan %95 CI hata çubuğu olarak gösterir."),
        C(SNS + "df = pd.DataFrame({'x': [1, 2], 'y': [3, 4]})\ng = sns.relplot(data=df, x='x', y='y')\nprint(type(g).__name__)", ["FacetGrid", "Axes", "Figure", "Line2D"], "relplot figure-level bir fonksiyondur; Axes değil FacetGrid döndürür."),
        C(SNS + "fig, ax = plt.subplots()\nsonuc = sns.boxplot(x=[1, 2, 3, 9], ax=ax)\nprint(sonuc is ax)", ["True", "False", "FacetGrid", "Hata verir"], "Axes-level fonksiyonlar ax= ile verilen Axes'e çizer ve aynı Axes'i döndürür."),
        E(["sns.heatmap", "Axes-level"], ["sns.catplot", "Figure-level"], ["hue", "Kategoriyi renge eşler"], ["pd.melt", "Wide → long"]),
        DY("Seaborn en iyi, her yılın ayrı bir sütun olduğu wide-form veriyle çalışır.", false, "Seaborn tidy (long-form) veriyi tercih eder: her sütun bir değişken, her satır bir gözlem."),
        Y("wide = pd.DataFrame({'id': [1, 2], '2020': [5, 6], '2021': [7, 8]})\nprint(wide.melt(id_vars='id').shape)", "(4, 3)", "2 satır × 2 yıl sütunu = 4 gözlem; sütunlar id, variable, value."),
        S("Bir Matplotlib subplot düzeninde sol panele Seaborn ısı haritası, sağ panele çizgi grafik koymak istiyorsunuz. Hangisini kullanırsınız?", ["Axes-level sns.heatmap(..., ax=axes[0])", "Figure-level sns.catplot", "sns.relplot(col=...)", "sns.displot"], "Axes-level fonksiyonlar ax= ile var olan bir subplot'a çizilebilir; figure-level fonksiyonlar kendi figürünü açar."),
      ],
    },
  ],
});
