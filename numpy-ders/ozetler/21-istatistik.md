---
unite: u-ist
baslik: İstatistik ve Olasılık
kaynak: Descriptive_Statistics, Probability, Inferential_statistics
---
# Bölüm 21 · İstatistik ve Olasılık

> ⚠️ Yapay zekâ ile üretildi; hocanın istatistik ve olasılık defterleriyle karşılaştır.

## Bölümün amacı

Linear Algebra, Statistic and Probability haftasının istatistik/olasılık kısmını özetler (Defter: Descriptive_Statistics, Probability, Inferential_statistics). Sonunda şunları yapabilmelisin:

- Merkezi eğilim (ortalama, medyan, mod) ve yayılım (varyans, std, IQR) ölçülerini hesaplamak; `ddof` farkını bilmek
- Örnek uzay, olay, tümleyen, kesişim, koşullu olasılık ve bağımsızlığı kullanmak
- Bayes teoremini uygulamak
- Binom, normal, üstel dağılımları ve merkezi limit teoremini tanımak
- Hipotez testi, p-değeri, Tip I/II hata ve güven aralığını yorumlamak

## Konu anlatımı

### Merkezi eğilim (Defter: Descriptive_Statistics)

Betimsel istatistik gözlenen veriyi özetler; çıkarımsal istatistik örneklemden popülasyona genelleme yapar. Ortalama aykırı değerlere duyarlıdır, medyan değildir; mod en sık değerdir ve kategorik veride de kullanılır.

```python
import statistics
x = np.array([2, 3, 3, 5, 100])
print(np.mean(x), np.median(x), statistics.mode(x.tolist()))
```
```cikti
22.6 3.0 3
```

### Yayılım (Defter: Measures of Spread)

`np.var`/`np.std` varsayılan olarak **ddof=0** (popülasyon, n'e böler); örneklem için `ddof=1` (n − 1). pandas `std` varsayılan ddof=1'dir. IQR = Q3 − Q1.

```python
x = np.array([2, 4, 4, 4, 5, 5, 7, 9])
print(np.var(x), np.std(x), round(np.std(x, ddof=1), 4))
q1, q3 = np.percentile(x, [25, 75])
print(q1, q3, q3 - q1)
```
```cikti
4.0 2.0 2.1381
4.0 5.5 1.5
```

### Olasılığın temelleri (Defter: Probability)

Olasılık 0 ile 1 arasındadır. Örnek uzay tüm sonuçlar, olay onun bir alt kümesidir. P(A') = 1 − P(A); P(A ∪ B) = P(A) + P(B) − P(A ∩ B).

```python
zar = set(range(1, 7))
cift, buyuk = {2, 4, 6}, {4, 5, 6}
print(len(cift) / len(zar), len(cift & buyuk) / len(zar), len(cift | buyuk) / len(zar))
```
```cikti
0.5 0.3333333333333333 0.6666666666666666
```

### Koşullu olasılık ve Bayes (Defter: Conditional Probability, Bayes)

P(A|B) = P(A ∩ B) / P(B). Bağımsızsa P(A ∩ B) = P(A)·P(B). Bayes: P(A|B) = P(B|A)·P(A) / P(B); P(B) toplam olasılık yasasıyla bulunur. Nadir hastalıkta pozitif testin sonsal olasılığı düşük kalabilir.

```python
p_h, duyarlilik, yanlis_pozitif = 0.01, 0.95, 0.05
p_pozitif = duyarlilik * p_h + yanlis_pozitif * (1 - p_h)
print(round(duyarlilik * p_h / p_pozitif, 4))
```
```cikti
0.161
```

### Dağılımlar (Defter: Distributions)

Binom (n denemede başarı sayısı, kesikli, pmf), normal (sürekli, pdf, standart normalde cdf(0) = 0.5), üstel (bekleme süreleri). **Merkezi limit teoremi**: popülasyon ne olursa olsun örneklem ortalamaları normale yaklaşır.

```python
from scipy import stats
print(round(stats.binom.pmf(2, 4, 0.5), 4), stats.norm.cdf(0), round(stats.norm.ppf(0.975), 2))
```
```cikti
0.375 0.5 1.96
```

### Çıkarım (Defter: Inferential_statistics)

H₀ (fark yok) ve H₁. **p < α** → H₀ reddedilir; p ≥ α → reddedilemez (kanıtlanmış olmaz). Tip I hata: doğru H₀'ı reddetmek (olasılığı α). Tip II hata: yanlış H₀'ı reddetmemek. Güven düzeyi arttıkça aralık genişler. Popülasyon std'si bilinmiyorsa t-testi.

```python
from scipy import stats
puan = np.array([72, 75, 78, 80, 82, 85, 88])
t, p = stats.ttest_1samp(puan, 70)
print(round(t, 3), p < 0.05)
```
```cikti
4.752 True
```

## Sık yapılan hatalar

- `np.std` ile pandas `std`'yi aynı sanmak (ddof 0 / 1).
- P(A|B) ile P(B|A)'yı karıştırmak.
- p ≥ α olunca "H₀ kanıtlandı" demek.
- Bağımsız olaylarda olasılıkları toplamak (çarpılır).

## Kısa tekrar soruları

1. `[1, 2, 3, 100]` için hangisi merkezi daha iyi gösterir: ortalama mı, medyan mı?
2. Örneklem varyansı neye bölünür?
3. P(A) = 0.3 ise P(A') nedir?
4. P(A ∩ B) = 0.12, P(B) = 0.4 ise P(A|B) nedir?
5. p = 0.03, α = 0.05: karar nedir?

## Cevaplar

1. Medyan (2.5); ortalama aykırı değere çekilir.
2. n − 1.
3. 0.7.
4. 0.3.
5. H₀ reddedilir.
