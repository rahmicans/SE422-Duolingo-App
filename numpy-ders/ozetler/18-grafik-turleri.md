---
unite: u-grafik
baslik: Grafik Türleri ve Uygulama
kaynak: Visualization.ipynb
---
# Bölüm 18 · Grafik Türleri ve Uygulama

> ⚠️ Yapay zekâ ile üretildi; hocanın Visualization.ipynb defteriyle karşılaştır. Defter `sns.load_dataset` ile internetten veri indirir; buradaki örnekler küçük, elle yazılmış verilerle çalışır.

## Bölümün amacı

Bu bölüm slayt değil, uygulama defteridir (Defter: Visualization.ipynb). Sonunda şunları yapabilmelisin:

- Matplotlib ile çizgi grafik çizip etiket, lejant, eksen sınırı, stil ayarlamak
- `subplots` ile çok panelli düzen kurmak
- Seaborn veri setlerini ve axes/figure-level fonksiyonları kullanmak
- Soruya göre (sıralama, oran, eğilim, dağılım, ilişki) doğru grafiği seçmek
- Pandas `.plot` ile çizip grafiği dosyaya kaydetmek

## Konu anlatımı

### İlk grafikler (Defter: plot ve stil)

`plt.plot(x, y, label=...)`, `plt.xlabel/ylabel/title`, `plt.legend()`, `plt.axis([xmin, xmax, ymin, ymax])`. Biçim dizgesi **renk + işaretçi + çizgi**: `'ro--'` = kırmızı, daire, kesikli. Diğer parametreler: `color`, `linestyle`, `linewidth`, `marker`, `markersize`, `alpha`. Temalar: `plt.style.available`, `plt.style.use('ggplot')`.

```python
import matplotlib.pyplot as plt
line, = plt.plot([1, 2, 3], [3, 1, 2], 'ro--', alpha=0.7)
print(line.get_color(), line.get_marker(), line.get_linestyle(), line.get_alpha())
plt.axis([0, 50, 0, 100])
print(plt.gca().get_xlim())
```
```cikti
r o -- 0.7
(np.float64(0.0), np.float64(50.0))
```

### subplots (Defter: subplots)

`plt.subplots(2, 1)` → alt alta, `plt.subplots(1, 2)` → yan yana; `ax` bir NumPy dizisidir. `figsize` inç cinsindendir, `fig.suptitle` tüm figürün başlığıdır. pyplot'ta `plt.subplot(r, c, i)` ile sıra 1'den başlar.

```python
import matplotlib.pyplot as plt
fig, ax = plt.subplots(2, 3, figsize=(8, 4))
print(ax.shape, fig.get_size_inches())
```
```cikti
(2, 3) [8. 4.]
```

### Seaborn (Defter: load_dataset, catplot)

`sns.load_dataset('tips')` bir DataFrame döndürür (internet gerekir). `sns.catplot(..., kind='box', col=...)` figure-level; `sns.boxplot(..., ax=ax[0])` axes-level ve Matplotlib metotlarıyla birleştirilebilir. `sns.set_style('darkgrid')` tema, `sns.pairplot(df)` tüm sayısal sütun çiftleri.

```python
import seaborn as sns
df = pd.DataFrame({'a': [1, 2, 3], 'b': [2, 1, 3], 'c': [5, 5, 6]})
print(sns.pairplot(df).axes.shape)
```
```cikti
(3, 3)
```

### Doğru grafiği seçmek (Defter: Choosing the Right Chart)

| Soru | Grafik |
|---|---|
| Ranking | `bar`, `barh`, `sns.barplot` (gruplu: `hue`, toplam: `estimator=sum`) |
| Proportion | `pie` (`autopct`) |
| Trend | çizgi, `fill_between`, `stackplot` |
| Distribution | `hist` (`bins`), `kdeplot`, kutu, violin, swarm |
| Correlation | `scatter` (`c`, `s`, `colorbar`), `pairplot`, `heatmap` |

```python
sayilar, sinirlar = np.histogram([1, 2, 2, 3, 3, 3, 4, 4, 9], bins=4)
print(sayilar, sinirlar)
df = pd.DataFrame({'a': [1, 2, 3], 'b': [2, 4, 6], 'ad': ['x', 'y', 'z']})
print(df.corr(numeric_only=True))
```
```cikti
[3 5 0 1] [1. 3. 5. 7. 9.]
     a    b
a  1.0  1.0
b  1.0  1.0
```

Isı haritası: `sns.heatmap(kor, annot=True, fmt='.2f', cmap='coolwarm')`. Uzun veriyi matrise çevirmek için `pivot_table`.

### Pandas ile çizim ve kaydetme (Defter: pandas plot, savefig)

`df.plot(kind='line'|'bar'|'barh'|'hist'|'box'|'scatter'|'pie')` bir Axes döndürür; `scatter` için `x=` ve `y=` gerekir. Önce Pandas ile cevap, sonra çizim: `titanic.groupby('embark_town')['survived'].sum().plot(kind='bar')` (tam veri: Cherbourg 93, Queenstown 30, Southampton 217). Kaydetme: `fig.savefig('a.png', dpi=300, bbox_inches='tight')`, `show()`'dan **önce**.

```python
s = pd.Series({'C': 2, 'Q': 0, 'S': 3})
ax = s.plot(kind='bar', title='Limana göre hayatta kalan')
print(type(ax).__name__, ax.get_title())
```
```cikti
Axes Limana göre hayatta kalan
```

## Sık yapılan hatalar

- `label=` vermeden `plt.legend()` çağırıp boş lejant beklemek.
- `plt.subplots(2, 1)`'i yan yana sanmak (ilk sayı satırdır).
- `plt.subplot(2, 2, 0)` yazmak: sıra 1'den başlar.
- `df.corr()`'u metin sütunlu tabloda `numeric_only=True` olmadan çağırmak.
- `savefig`'i `show()`'dan sonra çağırıp boş dosya kaydetmek.

## Kısa tekrar soruları

1. `'g^:'` biçim dizgesi ne çizer?
2. `plt.subplots(3, 2)` ile `ax.shape` nedir?
3. Bir değişkenin dağılımı için hangi grafik?
4. `df.plot(kind='scatter')` için hangi parametreler zorunlu?
5. Kaydedilen PNG'de etiketler kesiliyorsa hangi parametre?

## Cevaplar

1. Yeşil, üçgen işaretçili, noktalı çizgi.
2. `(3, 2)`.
3. Histogram (ya da KDE, kutu, violin).
4. `x=` ve `y=`.
5. `bbox_inches='tight'`.
