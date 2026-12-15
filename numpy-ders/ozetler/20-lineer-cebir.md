---
unite: u-la
baslik: Lineer Cebir: Vektörler ve Matrisler
kaynak: matrix_vectors.ipynb
---
# Bölüm 20 · Lineer Cebir: Vektörler ve Matrisler

> ⚠️ Yapay zekâ ile üretildi; hocanın matrix_vectors.ipynb defteriyle karşılaştır. Ters matris ve sistem çözümü defterdeki alıştırmaya ve Ödev 2 Task B'ye hazırlık olarak eklendi.

## Bölümün amacı

Bu bölüm Linear Algebra haftasının vektör-matris defterini özetler (Defter: matrix_vectors.ipynb). Sonunda şunları yapabilmelisin:

- Vektör toplama, skalerle çarpma, nokta ve vektörel çarpımı hesaplamak ve yorumlamak
- Matris çarpımının boyut kuralını uygulamak; `@` ile `*` farkını bilmek
- Matris-vektör çarpımını doğrusal dönüşüm olarak görmek
- Özellikleri, transpozu, ters matrisi ve `A·x = B` çözümünü kullanmak

## Konu anlatımı

### Vektörler (Defter: Vector Addition, Scalar Multiplication)

Vektörün büyüklüğü ve yönü vardır. Toplama yalnızca **aynı boyuttaki** vektörlerde tanımlıdır; (2,) + (3,) `ValueError` verir. Skalerle çarpma her bileşeni ölçekler; negatif skaler yönü çevirir.

```python
v1, v2 = np.array([1, 2, 3]), np.array([4, 5, 6])
print(v1 + v2, 2 * v1, -1 * v1)
```
```cikti
[5 7 9] [2 4 6] [-1 -2 -3]
```

### Nokta ve vektörel çarpım (Defter: Dot Product, Cross Product)

Nokta çarpım bir **skaler**dir: karşılıklı çarpımların toplamı. Aynı yön → büyük pozitif, zıt yön → negatif, **dik** → 0. Vektörel çarpım yalnızca 3B'de tanımlıdır ve **iki vektöre de dik** yeni bir vektör verir.

```python
v1, v2 = np.array([1, 2, 3]), np.array([4, 5, 6])
c = np.cross(v1, v2)
print(np.dot(v1, v2), v1 @ v2, v1 * v2)
print(c, np.dot(v1, c), np.dot(v2, c))
```
```cikti
32 32 [ 4 10 18]
[-3  6 -3] 0 0
```

### Matrisler ve çarpım (Defter: Matrix Multiplication)

Toplama aynı boyut ister. Çarpımda **ilk matrisin sütun sayısı = ikincinin satır sayısı**; sonuç (m×n)@(n×p) = m×p. `A @ B` / `np.matmul` matris çarpımı, `A * B` eleman eleman çarpımdır.

```python
A = np.array([[1, 2], [3, 4]])
B = np.array([[5, 6], [7, 8]])
print(A @ B)
print(A * B)
print((np.ones((3, 4)) @ np.ones((4, 2))).shape)
```
```cikti
[[19 22]
 [43 50]]
[[ 5 12]
 [21 32]]
(3, 2)
```

Matris-vektör çarpımı vektörü dönüştürür; her sonuç elemanı bir satırın vektörle nokta çarpımıdır (döndürme, ölçekleme, sistemler, sinir ağları).

```python
A = np.array([[1, 2, 3], [4, 5, 6]])
print(A @ np.array([7, 8, 9]))
```
```cikti
[ 50 122]
```

### Özellikler, ters matris, görselleştirme (Defter: Properties, Heatmaps)

A(v + u) = Av + Au; (AB)v = A(Bv); A(kv) = k(Av); Iv = v; ama genelde **AB ≠ BA**. Transpoz `A.T`; ters `np.linalg.inv(A)` yalnızca kare ve determinantı sıfır olmayan matrislerde. `A·x = B` → `x = A⁻¹·B` ya da `np.linalg.solve(A, B)`.

```python
A = np.array([[2, 1], [1, 3]])
B = np.array([5, 10])
A_inv = np.linalg.inv(A)
print(A_inv @ B, np.linalg.solve(A, B), np.allclose(A @ A_inv, np.eye(2)))
```
```cikti
[1. 3.] [1. 3.] True
```

Matrisler `plt.imshow(A, cmap='viridis')` ya da `sns.heatmap(A, annot=True)` ile renk ızgarası olarak çizilir; orijinal ve transpoz `subplots(1, 2)` ile yan yana gösterilir.

## Sık yapılan hatalar

- `v1 * v2`'yi nokta çarpım sanmak (eleman eleman çarpımdır).
- Matris çarpımında boyut kuralını dış boyutlarla kontrol etmek.
- `AB = BA` varsaymak.
- Tekil (determinantı 0) bir matrisin tersini almaya çalışmak.

## Kısa tekrar soruları

1. `[1, 2] · [3, 4]` nedir?
2. Dik iki vektörün nokta çarpımı nedir?
3. (2×3) @ (3×5) sonucunun boyutu nedir?
4. `np.linalg.inv` hangi matrislerde hata verir?
5. `A·x = B`'yi ters matrisle nasıl çözersin?

## Cevaplar

1. 1·3 + 2·4 = 11.
2. 0.
3. 2×5.
4. Kare olmayan ya da determinantı 0 (tekil) matrislerde.
5. `x = np.linalg.inv(A) @ B`.
