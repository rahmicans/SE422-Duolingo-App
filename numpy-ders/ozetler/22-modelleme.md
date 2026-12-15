---
unite: u-model
baslik: SciPy ve Tahmine Dayalı Modelleme
kaynak: Scipy_Short_Introduction, Predictive_Modeling
---
# Bölüm 22 · SciPy ve Tahmine Dayalı Modelleme

> ⚠️ Yapay zekâ ile üretildi; hocanın SciPy ve Predictive Modeling defterleriyle karşılaştır.

## Bölümün amacı

Predictive Modeling haftasının SciPy ve regresyon kısmını özetler (Defter: Scipy_Short_Introduction, Predictive_Modeling). Sonunda şunları bilmelisin:

- `scipy.stats` ile pdf/cdf/ppf, çarpıklık, basıklık ve t-testi
- Sınıflandırma/regresyon/kümeleme farkı; overfitting ve underfitting
- Lineer regresyonun denklemi, varsayımları ve scikit-learn ile kurulması
- R², MAE, MSE, RMSE; dummy değişkenler; Ridge ve Lasso

## Konu anlatımı

### scipy.stats (Defter: Scipy_Short_Introduction)

`cdf(x)` = P(X ≤ x), `ppf` CDF'nin tersi (kantil), `pdf` yoğunluk. `stats.skew` pozitifse sağa uzun kuyruk; `stats.kurtosis` excess basıklıktır (normal ≈ 0). `ttest_1samp` t istatistiği ve p-değeri döndürür.

```python
from scipy import stats
print(round(stats.norm.cdf(1.96), 4), round(stats.norm.ppf(0.5), 2))
print(stats.skew([1, 2, 3, 10]) > 0)
```
```cikti
0.975 0.0
True
```

### Modellemeye giriş (Defter: Predictive_Modeling)

Sınıflandırma kategorik, regresyon sürekli sonuç tahmin eder; kümeleme etiketsiz veriyi gruplar. **Overfitting**: model eğitim verisindeki gürültüyü ezberler (yüksek varyans, testte kötü). **Underfitting**: model çok basittir (yüksek bias). Model **test** verisiyle değerlendirilir.

```python
from sklearn.model_selection import train_test_split
X = np.arange(20).reshape(10, 2); y = np.arange(10)
X_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.3, random_state=0)
print(X_tr.shape, X_te.shape)
```
```cikti
(7, 2) (3, 2)
```

### Lineer regresyon (Defter: Linear Regression)

y = mx + b (çoklu: y = b₀ + b₁x₁ + …). Eğim, x'teki bir birim artışın y'deki beklenen değişimidir. En küçük kareler hata karelerinin toplamını en aza indirir. Varsayımlar: doğrusallık, bağımsız hatalar, **homoscedasticity** (sabit artık varyansı), artıkların normalliği, **multicollinearity** olmaması.

```python
from sklearn.linear_model import LinearRegression
X = np.array([[1], [2], [3], [4]]); y = np.array([3, 5, 7, 9])
m = LinearRegression().fit(X, y)
print(round(m.coef_[0], 2), round(m.intercept_, 2), m.predict([[5]]).round(2))
```
```cikti
2.0 1.0 [11.]
```

### Metrikler ve düzenlileştirme (Defter: Evaluation)

R² açıklanan varyans oranı (yüksek iyi). MAE ortalama mutlak hata (aykırılara az duyarlı), MSE kare hata, RMSE = √MSE (hedefle aynı birim). k kategori için **k − 1** dummy (`pd.get_dummies(drop_first=True)`). Ridge katsayıları küçültür, **Lasso** bazılarını tam 0 yapabilir.

```python
from sklearn.metrics import mean_absolute_error, mean_squared_error, r2_score
y, t = np.array([3, 5, 7]), np.array([2, 5, 9])
mse = mean_squared_error(y, t)
print(mean_absolute_error(y, t), round(mse, 3), round(np.sqrt(mse), 3), r2_score(y, t))
```
```cikti
1.0 1.667 1.291 0.375
```

## Sık yapılan hatalar

- Modeli eğitim verisinde değerlendirip "çok iyi" sanmak.
- `X`'i 1 boyutlu vermek: scikit-learn 2 boyutlu (n, özellik) ister.
- RMSE'yi birimin karesinde sanmak (o MSE'dir).
- k kategori için k dummy kullanıp multicollinearity yaratmak.

## Kısa tekrar soruları

1. Ev fiyatı tahmini hangi problem türüdür?
2. Eğitim skoru yüksek, test skoru düşük: ne var?
3. Homoscedasticity ne demektir?
4. Hangi düzenlileştirme özellik seçimi yapabilir?
5. `stats.norm.ppf(0.5)` nedir?

## Cevaplar

1. Regresyon.
2. Overfitting.
3. Artıkların varyansının sabit olması.
4. Lasso.
5. 0.
