---
unite: u-ml
baslik: Sınıflandırma ve Kümeleme
kaynak: Classification, Clustering
---
# Bölüm 23 · Sınıflandırma ve Kümeleme

> ⚠️ Yapay zekâ ile üretildi; hocanın Classification ve Clustering defterleriyle karşılaştır.

## Bölümün amacı

Predictive Modeling haftasının sınıflandırma ve kümeleme kısmını özetler (Defter: Classification, Clustering). Sonunda şunları yapabilmelisin:

- Lojistik regresyonu, sigmoid'i ve karar eşiğini açıklamak
- Ön işleme (OneHotEncoder, StandardScaler), `stratify`, `fit/predict/predict_proba` akışını kurmak
- Karışıklık matrisinden accuracy, precision, recall, F1 hesaplamak; ROC-AUC'yi yorumlamak
- K-means'i, inertia'yı, elbow yöntemini ve küme değerlendirme metriklerini kullanmak

## Konu anlatımı

### Lojistik regresyon (Defter: Logistic Regression)

Adına rağmen bir **sınıflandırma** modelidir: log-odds'u doğrusal modeller, sigmoid σ(z) = 1 / (1 + e⁻ᶻ) ile olasılığa (0–1) çevirir; varsayılan eşik 0.5. Multiclass'ta her örnek tek sınıfa, multilabel'da birden çok sınıfa ait olabilir.

```python
sigmoid = lambda z: 1 / (1 + np.exp(-z))
print(sigmoid(0), sigmoid(np.array([-5, 5])).round(4))
```
```cikti
0.5 [0.0067 0.9933]
```

### Süreç (Defter: Preprocessing, Pipeline)

Kategorik sütunlar **OneHotEncoder** ile 0/1 sütunlara, sayısal sütunlar **StandardScaler** ile ortalama 0, std 1'e çevrilir. `train_test_split(..., stratify=y)` sınıf oranlarını korur. `fit` öğrenir, `predict` sınıf, `predict_proba` olasılık döndürür.

```python
from sklearn.linear_model import LogisticRegression
X = np.array([[1], [2], [3], [6], [7], [8]]); y = np.array([0, 0, 0, 1, 1, 1])
m = LogisticRegression().fit(X, y)
print(m.predict([[2], [7]]), m.predict_proba([[4.5]]).round(2))
```
```cikti
[0 1] [[0.5 0.5]]
```

### Metrikler (Defter: Evaluation)

| | Tahmin 1 | Tahmin 0 |
|---|---|---|
| Gerçek 1 | TP | FN |
| Gerçek 0 | FP | TN |

Accuracy = (TP + TN) / toplam; **Precision = TP / (TP + FP)**; **Recall = TP / (TP + FN)**; F1 = harmonik ortalama. Dengesiz veride accuracy yanıltır. ROC eğrisi eşik değiştikçe TPR–FPR; AUC = 0.5 rastgele, 1 kusursuz.

```python
from sklearn.metrics import confusion_matrix, precision_score, recall_score, f1_score
y = [1, 1, 1, 0, 0, 0]; t = [1, 1, 0, 1, 0, 0]
print(confusion_matrix(y, t))
print(round(precision_score(y, t), 3), round(recall_score(y, t), 3), round(f1_score(y, t), 3))
```
```cikti
[[2 1]
 [1 2]]
0.667 0.667 0.667
```

### K-means (Defter: Clustering)

Gözetimsiz; K önceden seçilir. Adımlar: merkezleri başlat → her noktayı en yakın merkeze ata → merkezleri ortalamaya taşı → değişim bitene kadar tekrarla. Amaç **inertia**'yı (küme içi kareler toplamı, WCSS) en aza indirmek. **Elbow**: WCSS düşüşünün yavaşladığı K. Uzaklıklar: Öklid (kareler toplamının kökü), Manhattan (mutlak farklar toplamı).

```python
from sklearn.cluster import KMeans
X = np.array([[1, 1], [1, 2], [2, 1], [8, 8], [8, 9], [9, 8]])
km = KMeans(n_clusters=2, n_init=10, random_state=0).fit(X)
print(sorted(np.bincount(km.labels_).tolist()), round(km.inertia_, 3))
```
```cikti
[3, 3] 2.667
```

### Küme değerlendirme (Defter: Clustering Metrics)

İç metrikler: **Silhouette** (−1…1, yüksek iyi), **Davies-Bouldin** (düşük iyi), **Calinski-Harabasz** (yüksek iyi). Dış metrik: **ARI** (gerçek etiketlerle karşılaştırır). Uygulamalar: müşteri segmentasyonu, anomali tespiti, görüntü sıkıştırma.

```python
from sklearn.metrics import silhouette_score, adjusted_rand_score
X = np.array([[1, 1], [1, 2], [8, 8], [8, 9]]); etiket = [0, 0, 1, 1]
print(round(silhouette_score(X, etiket), 3), adjusted_rand_score([0, 0, 1, 1], [1, 1, 0, 0]))
```
```cikti
0.899 1.0
```

## Sık yapılan hatalar

- Precision ile recall paydasını karıştırmak (FP ↔ FN).
- Lojistik regresyonu sürekli değer tahmini sanmak.
- K-means'i ölçeklemeden çalıştırmak: büyük ölçekli sütun uzaklığı domine eder.
- Elbow'da en düşük WCSS'yi seçmek (K = n'de WCSS 0'dır).

## Kısa tekrar soruları

1. TP = 8, FP = 2 ise precision nedir?
2. TP = 8, FN = 8 ise recall nedir?
3. σ(0) kaçtır?
4. K-means neyi en aza indirir?
5. Davies-Bouldin indeksinde hangi yön iyidir?

## Cevaplar

1. 0.8.
2. 0.5.
3. 0.5.
4. Inertia (küme içi kareler toplamı).
5. Düşük.
