---
unite: u-gorsel
baslik: Veri Görselleştirme: İlkeler ve Mimari
kaynak: python_visual
---
# Bölüm 17 · Veri Görselleştirme: İlkeler ve Mimari

> ⚠️ Yapay zekâ ile üretildi; slaytlarla karşılaştır.

## Bölümün amacı

Bu bölüm Dr. Gökçen Tonbul'un "Data Visualization in Python" sunumunu (24 slayt) özetler. Sonunda şunları açıklayabilmelisin:

- Görselleştirmenin iki amacı (exploration, explanation) ve Gestalt ilkelerinin grafik tasarımına etkisi
- Data-ink oranı, renk anlamı, palet türleri ve yanıltıcı grafik hataları
- Matplotlib'in Artist hiyerarşisi (Figure → Axes → Axis), backend katmanı ve iki arayüzü (pyplot, OO)
- Seaborn'un veri seti odaklı API'si, tidy veri, otomatik toplama ve axes-level/figure-level ayrımı

## Konu anlatımı

### Görselleştirmenin temelleri (Slayt 1–2)

Görselleştirme son adımda yapılan bir süsleme değil, bir **bilişsel yük aktarma** (cognitive offloading) aracıdır: görme sistemimizin yüksek bant genişliğiyle tablolarda görünmeyen örüntü, eğilim ve aykırı değerleri yakalarız. **Exploration** analistin kendisi içindir (keşif), **explanation** içgörüyü bir izleyiciye aktarır.

### Gestalt ilkeleri (Slayt 3–5)

Beyin öğeleri tek tek değil, bütünler halinde algılar:

| İlke | Grafikteki karşılığı |
|---|---|
| Proximity (yakınlık) | İlgili grafikleri yan yana koy, ilgisizleri boşlukla ayır |
| Similarity (benzerlik) | Seaborn `hue`: aynı renk = aynı grup |
| Enclosure (çevreleme) | Zaman serisinde bir dönemi gölgelemek |
| Continuity (süreklilik) | Zamansal eğilim için çizgi grafik |
| Closure, Connection, Figure/Ground | Tamamlama, çizgiyle bağlama, ön plan/arka plan |

### Data-ink ve renk (Slayt 6–8)

**Data-Ink Ratio = Data-Ink / Total Ink**; veri dışı mürekkep silinerek oran 1.0'a yaklaştırılır. Ama minimalizm her zaman en iyisi değildir: açık ızgara çizgileri değer okumayı kolaylaştırır. Renk anlam taşır (finansta kırmızı = kayıp). Paletler:

- **Qualitative**: sırasız kategoriler (`tab10`)
- **Sequential**: düşükten yükseğe sayısal, algısal olarak düzgün (`viridis`)
- **Diverging**: anlamlı orta noktası olan veri, ör. korelasyon (`coolwarm`)

### Kaçınılacak hatalar (Slayt 9)

Kesilmiş y ekseni farkı abartır; aşırı yüklenmiş grafik yerine **small multiples** kullanılır; yan yana grafikler aynı ölçeği paylaşmalı; çift eksenli grafikler sahte korelasyon izlenimi verebilir.

```python
import matplotlib.pyplot as plt
fig, (a, b) = plt.subplots(1, 2, sharey=True)   # tutarlı ölçek
a.bar(['x'], [10]); b.bar(['y'], [1000])
print(a.get_ylim() == b.get_ylim())
```
```cikti
True
```

### Matplotlib mimarisi (Slayt 10–14)

Görünen her öğe bir **Artist**'tir. Primitifler: `Line2D`, `Rectangle`, `Text`, `Image`. Kapsayıcılar: **Figure** (tuval) → **Axes** (çizim bölgesi) → **Axis** (ölçek ve tick'ler). Bir Figure çok Axes içerebilir, bir Axes tek Figure'a aittir. Backend katmanı (FigureCanvas, Renderer, Event) çizimi hedeften soyutlar: aynı kod pencere ya da PDF üretebilir.

```python
import matplotlib.pyplot as plt
fig, ax = plt.subplots()
line, = ax.plot([1, 2, 3])
bars = ax.bar([1, 2], [3, 4])
print(type(line).__name__, type(bars[0]).__name__, type(ax.xaxis).__name__)
print(ax.figure is fig)
```
```cikti
Line2D Rectangle XAxis
True
```

### pyplot ve OO arayüzü (Slayt 15–19)

**pyplot** (örtük, MATLAB benzeri) "o anki" figür/eksenleri hedefler; hızlı betikler için iyidir ama büyük kodda hangi figürün değiştiği belirsizleşir. **OO** arayüz (açık) `fig, ax = plt.subplots()` ile nesneleri oluşturur; `ax` parametre olarak verilince kod durumsuz ve belirlenimci olur.

| pyplot | OO |
|---|---|
| `plt.title()` | `ax.set_title()` |
| `plt.xlabel()` | `ax.set_xlabel()` |
| `plt.xlim()` | `ax.set_xlim()` |
| `plt.savefig()` | `fig.savefig()` |

İş akışı: veri hazırlama → `plt.subplots()` → çizim → özelleştirme → `tight_layout()` / `layout="constrained"` → kaydetme.

### Seaborn (Slayt 20–24)

Seaborn Matplotlib üzerine kurulu, DataFrame odaklı bir istatistiksel grafik API'sidir: sütun adları `x`, `y`, `hue`, `size`, `style` rollerine atanır. **Tidy (long-form)** veriyi tercih eder; wide-form `melt` ile dönüştürülür. `barplot`/`lineplot` aynı x için **ortalamayı** ve bootstrap ile **%95 güven aralığını** çizer.

```python
wide = pd.DataFrame({'Sirket': ['A', 'B'], '2020': [10, 7], '2021': [12, 9]})
print(wide.melt(id_vars='Sirket', var_name='Year', value_name='Revenue'))
```
```cikti
  Sirket  Year  Revenue
0      A  2020       10
1      B  2020        7
2      A  2021       12
3      B  2021        9
```

Axes-level fonksiyonlar (`scatterplot`, `barplot`, `heatmap`) Axes döndürür ve `ax=` alır; figure-level fonksiyonlar (`relplot`, `catplot`, `displot`, `lmplot`) kendi figürünü açar, `FacetGrid` döndürür ve `row`/`col` ile faceting yapar.

```python
import seaborn as sns
df = pd.DataFrame({'x': [1, 2, 3, 4], 'y': [2, 4, 3, 5], 'g': ['a', 'a', 'b', 'b']})
print(type(sns.scatterplot(data=df, x='x', y='y')).__name__)
print(type(sns.relplot(data=df, x='x', y='y', col='g')).__name__)
```
```cikti
Axes
FacetGrid
```

## Sık yapılan hatalar

- **Axes** (çizim bölgesi) ile **Axis** (tek sayı doğrusu) karıştırmak.
- OO arayüzde `ax.title('...')` yazmak: doğrusu `ax.set_title('...')`.
- Figure-level bir Seaborn fonksiyonuna `ax=` verip bir subplot'a yerleştirmeye çalışmak.
- Korelasyon gibi orta noktalı veride sequential palet kullanmak.
- Çubuk grafikte y eksenini 0'dan başlatmamak.

## Kısa tekrar soruları

1. Analistin kendi keşfi için yaptığı görselleştirmeye ne denir?
2. `hue` parametresi hangi Gestalt ilkesine dayanır?
3. Korelasyon matrisi için hangi palet türü uygundur?
4. `ax.bar(...)` hangi primitif Artist'leri oluşturur?
5. `plt.savefig()`'in OO karşılığı nedir?
6. `sns.catplot` ne döndürür?

## Cevaplar

1. Exploration.
2. Similarity (benzerlik).
3. Diverging.
4. `Rectangle`.
5. `fig.savefig()`.
6. Bir `FacetGrid` (figure-level fonksiyon).
