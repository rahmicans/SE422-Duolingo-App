---
unite: u-hw2
baslik: Ödev 2 – Kavrayış özeti
kaynak: Homework 2
---
# Bölüm 24 · Ödev 2 – Kavrayış özeti

> ⚠️ Yapay zekâ ile üretildi; ödev metniyle (content/odev2.md) karşılaştır.
>
> Bu özet ödevin **çözümü değildir**; her görevde gereken kavramları başka verilerle gösterir.

## Bölümün amacı

Homework 2 üç görevden oluşur. Bu özetten sonra şunları yapabilmelisin:

- Task A: tekrar eden satırları silmek, metin yazımlarını düzeltmek, gruplayıp sıralamak
- Task B: fiyat ve satışları matris çarpımıyla gelire çevirmek, transpoz ve hizalama, `A·x = B`'yi çözmek
- Task C: döngü ile vektörleştirilmiş toplamın süresini ölçüp hızlanmayı (speedup) hesaplamak

## Konu anlatımı

### Temizlik ve gruplama (Task A)

`drop_duplicates()` birebir aynı satırların ilkini tutar; ortalamayı tekrarları sildikten **sonra** hesapla. `str.strip().str.title()` yazımları birleştirir; aksi halde `groupby` "ankara" ile "Ankara"yı ayrı grup sayar.

```python
df = pd.DataFrame({'sehir': ['ankara', 'Ankara ', 'izmir', 'izmir'], 'tutar': [10, 20, 5, 5]})
df = df.drop_duplicates()
df['sehir'] = df['sehir'].str.strip().str.title()
print(df.groupby('sehir')['tutar'].sum().sort_values(ascending=False))
```
```cikti
sehir
Ankara    30
Izmir      5
Name: tutar, dtype: int64
```

### Matrislerle gelir (Task B)

Satış tablosu (ürün × gün) ile fiyat vektörü çarpılınca günlük gelir çıkar. Pandas `@` sütun adlarını index'le **hizalar**; boyutlar uymuyorsa `.T` ile transpoz al. `A·x = B` → `np.linalg.inv(A) @ B` ya da `np.linalg.solve(A, B)`.

```python
fiyat = pd.Series({'kalem': 3, 'defter': 10})
satis = pd.DataFrame({'Pzt': [4, 1], 'Sal': [2, 3]}, index=['kalem', 'defter'])
print(satis.T @ fiyat)
A = np.array([[1, 2], [3, 1]]); B = np.array([8, 9])
print(np.linalg.solve(A, B))
```
```cikti
Pzt    22
Sal    36
dtype: int64
[2. 3.]
```

### Döngü ve vektörleştirme (Task C)

`time.perf_counter()` ile süre ölç; **Speedup = Time_Loop / Time_Vector**. Vektörleştirmede döngü C'de çalışır. İki toplam son basamaklarda farklı çıkabilir (NumPy ikili/pairwise toplama kullanır); `np.isclose` ile karşılaştır.

```python
import time
x = np.random.default_rng(0).random(100_000)
t0 = time.perf_counter(); s1 = 0.0
for v in x:
    s1 += v
t1 = time.perf_counter(); s2 = x.sum(); t2 = time.perf_counter()
print(np.isclose(s1, s2), (t1 - t0) / (t2 - t1) > 1)
```
```cikti
True True
```

## Sık yapılan hatalar

- Ortalamayı tekrarlar silinmeden hesaplamak.
- Speedup'ı ters bölmek (Vector / Loop).
- Pandas `@`'da etiketler uyuşmadığında NaN/hata alıp nedenini görmemek.
- Döngü ve `.sum()` sonuçlarını `==` ile karşılaştırmak.

## Kısa tekrar soruları

1. `drop_duplicates` varsayılan olarak hangi kopyayı tutar?
2. Speedup formülü nedir?
3. (2 ürün × 3 gün) satış tablosunu fiyat vektörüyle çarpmak için ne yaparsın?
4. 10 milyon float64 yaklaşık ne kadar bellek tutar?

## Cevaplar

1. İlkini (`keep='first'`).
2. Time_Loop / Time_Vector.
3. `satis.T @ fiyat` (gün × ürün @ ürün).
4. Yaklaşık 80 MB (10⁷ × 8 bayt).
