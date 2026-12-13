---
unite: u-pd2
baslik: Pandas: Ek İçerik
kaynak: Pandas_Content.ipynb
---
# Bölüm 19 · Pandas: Ek İçerik

> ⚠️ Yapay zekâ ile üretildi; hocanın Pandas_Content.ipynb defteriyle karşılaştır. Defterdeki rastgele sayılar yerine sabit değerler kullanıldı.

## Bölümün amacı

Bölüm 15'teki Pandas sunumunu tamamlayan "SHORT INFORMATION FOR PANDAS" defterini özetler (Defter: Pandas_Content.ipynb). Sonunda şunları bilmelisin:

- `array`, `to_numpy()`, `.values` farkı ve ortak dtype kuralları
- `sub` ile satır/sütun bazında işlem ve `axis` eşdeğerleri
- NaN karşılaştırmaları, `fillna`, `eq/gt...`, `all/any`, `equals`
- Toplama metotlarında `axis`, `skipna`, standardizasyon
- Dört join türü ve frekans tabloları

## Konu anlatımı

### Ham veri ve dtype (Defter: to_numpy)

`ser.array` bir pandas extension array, `ser.to_numpy()` / `np.asarray(ser)` bir ndarray döndürür. `to_numpy()` ortak tipi seçer: yalnız int + float → `float64`, string karışınca → `object`. `.values` farklı tipli sütunları tek tipe zorladığı için tip tespitinde yanıltıcıdır; `df.dtypes` / `df.info()` kullan. `pd.date_range('1/1/2024', periods=30)` bir `DatetimeIndex` üretir.

```python
df = pd.DataFrame({'a': [1, 2], 'b': [1.5, 2.5]})
print(df.to_numpy().dtype)
df['E'] = 'Sample'
print(df.values.dtype)
```
```cikti
float64
object
```

### sub ve axis (Defter: matching / broadcasting)

Farklı uzunlukta Series'lerden kurulan DataFrame'de eksik hücreler NaN olur ve o sütunlar float'a döner. `df.sub(satir, axis='columns')` (= `axis=1`) satırın etiketlerini sütunlarla eşleştirir; `df.sub(sutun, axis=0)` (= `'index'` = `'rows'`) sütunun etiketlerini satırlarla eşleştirir.

```python
df2 = pd.DataFrame({'X': pd.Series([5, 7, 9]), 'Y': pd.Series([8, 3, 6, 9]), 'Z': pd.Series([0, 3, 6])})
print(df2.sub(df2.iloc[1], axis='columns'))
print(df2.sub(df2['Y'], axis=0))
print(np.nan == np.nan)
```
```cikti
     X    Y    Z
0 -2.0  5.0 -3.0
1  0.0  0.0  0.0
2  2.0  3.0  3.0
3  NaN  6.0  NaN
     X  Y    Z
0 -3.0  0 -8.0
1  4.0  0  0.0
2  3.0  0  0.0
3  NaN  0  NaN
False
```

### Eksik veri ve karşılaştırmalar (Defter: fillna, binary comparisons, boolean reductions)

`fillna` yeni nesne döndürür (`df = df.fillna(0)`). `isnull().sum()` sütun başına eksik sayısı. Karşılaştırma metotları: `eq`, `ne`, `lt`, `gt`, `le`, `ge`. `(df > 0).all()` / `.any()` sütun başına sonuç verir; `.all().all()` tek değer. `equals` NaN'ları eşit sayar, `==` saymaz. `df == np.array([...])` dizinin i. elemanını i. sütunla karşılaştırır.

```python
s = pd.Series([1.0, np.nan])
print((s == s).all(), s.equals(s))
df = pd.DataFrame({'W': [1, -2, 3], 'X': [4, 5, 6]})
print((df > 0).all().tolist(), (df > 0).any().all())
```
```cikti
False True
[False, True] True
```

### İstatistik ve standardizasyon (Defter: descriptive statistics)

Toplama metotları (`sum`, `mean`, `quantile`) varsayılan olarak sütun bazında (`axis=0`) çalışır; `axis=1` satır bazında. `skipna=True` varsayılandır. `cumsum`/`cumprod` aynı boyutta sonuç verir. Standardizasyon: `(df - df.mean()) / df.std()` → her sütun ortalama 0, std 1 (pandas `std` ddof=1).

```python
df = pd.DataFrame({'a': [1, 2, np.nan], 'b': [4, 5, 6]})
print(df.sum().tolist(), df.sum(skipna=False).tolist(), df.sum(axis=1).tolist())
z = (df['b'] - df['b'].mean()) / df['b'].std()
print(z.tolist())
```
```cikti
[3.0, 15.0] [nan, 15.0] [5.0, 7.0, 6.0]
[-1.0, 0.0, 1.0]
```

### merge ve frekans tabloları (Defter: merge, frequency tables)

| how | Kalan anahtarlar |
|---|---|
| inner (varsayılan) | iki tabloda da olanlar |
| left | sol tablonun hepsi |
| right | sağ tablonun hepsi |
| outer | hepsi |

```python
t1 = pd.DataFrame({'Student_ID': [101, 102, 103, 104, 105, 106, 107]})
t2 = pd.DataFrame({'Student_ID': [103, 105, 106, 107, 108, 109, 110], 'Grade': [90, 82, 75, 93, 89, 90, 80]})
for how in ['inner', 'left', 'right', 'outer']:
    print(how, len(pd.merge(t1, t2, how=how, on='Student_ID')))
```
```cikti
inner 4
left 7
right 7
outer 10
```

Frekans tabloları: `pd.crosstab(index=df['survived'], columns='count')`, `df['sex'].value_counts()` (tam Titanic: 549/342, erkek 577/kadın 314).

## Sık yapılan hatalar

- `fillna`'nın sonucunu atamamak.
- NaN kontrolünü `== np.nan` ile yapmak; doğrusu `isna()`.
- `axis=0`'ın "satırları" topladığını sanmak: `sum(axis=0)` her **sütunun** toplamını verir.
- pandas `std` (ddof=1) ile NumPy `std`'yi (ddof=0) aynı sanmak.

## Kısa tekrar soruları

1. Sadece int ve float sütunlu bir DataFrame'in `to_numpy().dtype`'ı nedir?
2. `axis='rows'` hangi değerle eşdeğerdir?
3. `pd.Series([np.nan]).equals(pd.Series([np.nan]))` ne döndürür?
4. Standardizasyondan sonra sütun ortalaması nedir?
5. Hangi join her iki tablonun tüm anahtarlarını tutar?

## Cevaplar

1. `float64`.
2. `axis=0` (ve `'index'`).
3. `True`.
4. 0.
5. outer.
