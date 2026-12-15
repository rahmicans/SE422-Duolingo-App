// Bölüm 20 — matrix_vectors.ipynb (Moodle: "Linear Algebra, Statistic and Probability", 7–13 Aralık).
// Vektörler, nokta/vektörel çarpım, matrisler, matris çarpımı, özellikler, görselleştirme.
// Ters matris ve doğrusal sistem çözümü (np.linalg.inv / solve) defterdeki alıştırmaya ve Ödev 2 Task B'ye hazırlık olarak eklendi.

const LA = (bolum) => ({ etiket: `matrix_vectors.ipynb · ${bolum}` });

UNITELER.push({
  id: "u-la", renk: "mor", baslik: "Lineer Cebir: Vektörler ve Matrisler", kaynak: "matrix_vectors.ipynb", slaytSayisi: 0,
  altBaslik: "Vektör toplama, skalerle çarpma, nokta ve vektörel çarpım, matris çarpımı, özellikler, ters matris, heatmap",
  dersler: [
    {
      id: "la-vektor", baslik: "Vektörler: toplama ve skalerle çarpma",
      adimlar: [
        O("Vektör nedir?", undefined, `
          <p>Bu bölüm hocanın <b>matrix_vectors.ipynb</b> defterini işler (Moodle haftası: Linear Algebra, Statistic and Probability).</p>
          <p><b>Vektör</b>, hem <b>büyüklüğü</b> hem <b>yönü</b> olan bir niceliktir; bir sayı listesiyle gösterilir. NumPy'da tek boyutlu dizi: <code>v = np.array([1, 2, 3])</code>.</p>
          <p><b>Vektör toplama:</b> İki vektör ancak <b>aynı boyutta</b> (aynı eleman sayısında) ise toplanır; karşılıklı bileşenler toplanır.</p>
          <p>Boyutlar uyuşmazsa (ör. 2 ve 3 elemanlı) NumPy <code>ValueError: operands could not be broadcast together with shapes (2,) (3,)</code> verir.</p>`,
          { ...LA("Vector Addition"), kod: "v1 = np.array([1, 2, 3])\nv2 = np.array([4, 5, 6])\nprint(v1 + v2)\nv4 = np.array([7, 8])\ntry:\n    print(v4 + v1)\nexcept ValueError as e:\n    print('ValueError:', e)" }),
        O("Skalerle çarpma", undefined, `
          <p>Bir vektörü bir <b>skalerle</b> (tek sayı) çarpmak her bileşeni o sayıyla çarpar; vektörün <b>büyüklüğünü ölçekler</b>. Skaler negatifse yön tersine döner.</p>
          <p><b>Uygulamalar:</b> fizik simülasyonlarında kuvvet/hızı ölçeklemek, görüntü işlemede renk yoğunluğunu ayarlamak, makine öğrenmesinde veriyi ölçeklemek.</p>`,
          { ...LA("Scalar Multiplication"), kod: "v = np.array([1, 2, 3])\nscalar = 2\nresult = scalar * v\nprint(f'{scalar} * {v} = {result}')\nprint(-1 * v)" }),
        C("v1 = np.array([1, 2, 3])\nv2 = np.array([4, 5, 6])\nprint(v1 + v2)", ["[5 7 9]", "[1 2 3 4 5 6]", "32", "[4 10 18]"], "Karşılıklı bileşenler toplanır: 1+4, 2+5, 3+6."),
        Y("v = np.array([1, 2, 3])\nprint(-3 * v)", "[-3 -6 -9]", "Skalerle çarpma her bileşeni çarpar; negatif skaler yönü ters çevirir."),
        C("a = np.array([1, 2])\nb = np.array([1, 2, 3])\nprint(a + b)", ["Hata verir", "[2 4 3]", "[2 4]", "[1 2 1 2 3]"], "Boyutlar (2,) ve (3,) uyuşmaz → ValueError (broadcast edilemez)."),
        DY("Python listeleriyle [1, 2] + [3, 4] vektör toplaması yapar ve [4, 6] verir.", false, "Listelerde + birleştirme yapar: [1, 2, 3, 4]. Vektör toplaması için NumPy dizisi gerekir."),
      ],
    },
    {
      id: "la-carpim", baslik: "Nokta çarpım ve vektörel çarpım",
      adimlar: [
        O("Nokta çarpım (dot product)", undefined, `
          <p>İki vektörün nokta çarpımı bir <b>skaler</b> (tek sayı) verir: karşılıklı elemanlar çarpılır ve <b>toplanır</b>.</p>
          <p><code>[1, 2, 3] · [4, 5, 6] = 1·4 + 2·5 + 3·6 = 32</code></p>
          <p>NumPy'da: <code>np.dot(v1, v2)</code> ya da <code>v1 @ v2</code>. (<code>v1 * v2</code> ise çarpımları toplamaz, eleman eleman çarpım dizisi verir.)</p>
          <p><b>Geometrik anlam:</b></p>
          <ul><li>Benzer yönü gösteren vektörlerin nokta çarpımı <b>büyük ve pozitif</b>tir.</li>
          <li>Zıt yönlerdekilerin <b>küçük ya da negatif</b>tir.</li>
          <li><b>Dik (orthogonal)</b> vektörlerin nokta çarpımı <b>sıfırdır</b>.</li>
          <li>Vektörler uzadıkça nokta çarpımın büyüklüğü de artar.</li></ul>`,
          { ...LA("Dot Product"), kod: "v1 = np.array([1, 2, 3])\nv2 = np.array([4, 5, 6])\nprint(np.dot(v1, v2), v1 @ v2)\nprint(v1 * v2)\nprint(np.dot([1, 0], [0, 1]))   # dik vektörler" }),
        O("Vektörel çarpım (cross product)", undefined, `
          <p>İki vektörün vektörel çarpımı, <b>her ikisine de dik</b> olan <b>yeni bir vektör</b> verir. Yalnızca <b>3 boyutlu</b> vektörler için tanımlıdır.</p>
          <p><code>np.cross([1, 2, 3], [4, 5, 6])</code> → <code>[-3, 6, -3]</code></p>
          <p>Diklik kontrolü: sonucun her iki vektörle nokta çarpımı <b>0</b> olmalıdır. Defterde <code>plot_cross_product</code> fonksiyonu bunu 3B grafikte (<code>projection='3d'</code>, <code>ax.quiver</code>) gösterir: yeşil vektör mavi ve kırmızıya diktir.</p>`,
          { ...LA("Cross Product"), kod: "v1 = np.array([1, 2, 3])\nv2 = np.array([4, 5, 6])\nc = np.cross(v1, v2)\nprint(c)\nprint(np.dot(v1, c), np.dot(v2, c))" }),
        O("Vektörleri çizmek", undefined, `
          <p>Defterde 2B vektörler Matplotlib ile ok olarak çizilir: <code>ax.arrow(0, 0, x, y, head_width=..., fc=..., ec=...)</code> ya da <code>ax.quiver(0, 0, x, y, angles='xy', scale_units='xy', scale=1)</code>. Eksen sınırları <code>ax.set_xlim</code>/<code>set_ylim</code> ile ayarlanır.</p>`,
          { ...LA("Visualizing Vectors"), kod: MPL + "v1 = np.array([2, 3])\nv2 = np.array([-3, 1])\nfig, ax = plt.subplots()\nax.quiver([0, 0], [0, 0], [v1[0], v2[0]], [v1[1], v2[1]], color=['blue', 'red'], angles='xy', scale_units='xy', scale=1)\nax.set_xlim(-4, 4); ax.set_ylim(-1, 4); ax.grid()\nax.set_title('Vector Visualization')\nprint(np.dot(v1, v2))" }),
        Y("print(np.dot([1, 2, 3], [4, 5, 6]))", "32", "1·4 + 2·5 + 3·6 = 4 + 10 + 18 = 32."),
        C("a = np.array([2, 1])\nb = np.array([-1, 2])\nprint(a @ b)", ["0", "[-2 2]", "5", "-4"], "2·(−1) + 1·2 = 0 → vektörler diktir."),
        C("print(np.cross([1, 0, 0], [0, 1, 0]))", ["[0 0 1]", "0", "[1 1 0]", "[0 0 -1]"], "x ekseni × y ekseni = z ekseni (her ikisine dik)."),
        C("v = np.array([1, 2, 3])\nprint(v * v)", ["[1 4 9]", "14", "[2 4 6]", "[[1 2 3] [2 4 6] [3 6 9]]"], "* eleman eleman çarpar; toplamı (14) nokta çarpım verir."),
        E(["np.dot(v1, v2)", "Skaler"], ["np.cross(v1, v2)", "Dik vektör"], ["Nokta çarpım = 0", "Dik vektörler"], ["v1 * v2", "Eleman eleman çarpım"]),
        DY("Vektörel çarpım her boyuttaki vektörler için tanımlıdır.", false, "Defterde belirtildiği gibi yalnızca 3 boyutlu vektörler için tanımlıdır (NumPy 2B'yi de kabul eder ama skaler döndürür)."),
      ],
    },
    {
      id: "la-matris", baslik: "Matrisler ve matris çarpımı",
      adimlar: [
        O("Matris, toplama ve skalerle çarpma", undefined, `
          <p><b>Matris</b> iki boyutlu bir sayı dizisidir: <code>A = np.array([[1, 2, 3], [4, 5, 6]])</code> → 2×3.</p>
          <ul><li><b>Toplama:</b> iki matris <b>aynı boyutta</b> olmalı; karşılıklı elemanlar toplanır. (2,3) + (2,2) → <code>ValueError</code>.</li>
          <li><b>Skalerle çarpma:</b> her eleman skalerle çarpılır; matris düzgün biçimde ölçeklenir.</li></ul>`,
          { ...LA("Matrix Addition"), kod: "A = np.array([[1, 2, 3], [4, 5, 6]])\nB = np.array([[7, 8, 9], [10, 11, 12]])\nprint(A + B)\nprint(-3 * np.array([[1, 2], [3, 4]]))" }),
        O("Matris çarpımı kuralı", undefined, `
          <p>İki matrisi çarpmak için <b>ilk matrisin sütun sayısı</b> ikinci matrisin <b>satır sayısına</b> eşit olmalıdır (iç boyutlar).</p>
          <p>Sonuç matris, <b>ilk matrisin satır sayısı × ikinci matrisin sütun sayısı</b> boyutundadır (dış boyutlar).</p>
          <p>Örnek: A 3×4, B 4×2 → A×B mümkün (4 = 4), sonuç 3×2. Kural sağlanmazsa matrisler uyumsuzdur ve hata alınır.</p>
          <p>NumPy'da <code>np.matmul(A, B)</code> ya da <code>A @ B</code>. Sonucun (i, j) elemanı, A'nın i. satırıyla B'nin j. sütununun <b>nokta çarpımıdır</b>.</p>
          <p><b>Dikkat:</b> <code>A * B</code> matris çarpımı değil, <b>eleman eleman</b> çarpımdır.</p>`,
          { ...LA("Matrix Multiplication"), kod: "A = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(A @ B)\nprint(A * B)\nX = np.ones((3, 4)); Y = np.ones((4, 2))\nprint((X @ Y).shape)" }),
        O("Matris-vektör çarpımı", undefined, `
          <p>Matris-vektör çarpımı bir vektörü bir matrisle <b>dönüştürmektir</b>. Matrisin <b>sütun sayısı</b> vektörün <b>eleman sayısına</b> eşit olmalıdır.</p>
          <p>Sonuç vektörün her elemanı, matrisin ilgili <b>satırının</b> vektörle nokta çarpımıdır. Bu bir <b>doğrusal dönüşümdür</b>: matris, vektörü aynı ya da başka bir uzaydaki yeni bir vektöre eşleyen bir fonksiyon gibi davranır.</p>
          <p><b>Uygulamalar:</b> grafik ve fizikte döndürme, ölçekleme, kaydırma (shear), izdüşüm; doğrusal denklem sistemleri; makine öğrenmesinde ağırlıklı toplamlar.</p>`,
          { ...LA("Matrix-Vector Multiplication"), kod: "A = np.array([[1, 2, 3], [4, 5, 6]])   # 2x3\nv = np.array([7, 8, 9])                  # 3 eleman\nprint(A @ v)\ntheta = np.pi / 2                         # 90 derece döndürme\nR = np.array([[np.cos(theta), -np.sin(theta)], [np.sin(theta), np.cos(theta)]])\nprint(np.round(R @ np.array([1, 0]), 3))" }),
        C("A = np.array([[1, 2], [3, 4]])\nB = np.array([[5, 6], [7, 8]])\nprint(A @ B)", ["[[19 22]\n [43 50]]", "[[ 5 12]\n [21 32]]", "[[19 43]\n [22 50]]", "70"], "(0,0) = 1·5 + 2·7 = 19; (0,1) = 1·6 + 2·8 = 22; (1,0) = 3·5 + 4·7 = 43; (1,1) = 3·6 + 4·8 = 50."),
        Y("A = np.array([[1, 2, 3], [4, 5, 6]])\nv = np.array([7, 8, 9])\nprint(A @ v)", "[ 50 122]", "1·7 + 2·8 + 3·9 = 50; 4·7 + 5·8 + 6·9 = 122."),
        S("A 3×4, B 4×2 ise A @ B'nin boyutu nedir?", ["3×2", "4×4", "2×3", "Çarpılamaz"], "İç boyutlar (4 ve 4) eşit; sonuç dış boyutlar: 3×2."),
        S("Hangi çarpım tanımlı DEĞİLDİR?", ["(2×3) @ (2×3)", "(2×3) @ (3×2)", "(3×2) @ (2×3)", "(2×2) @ (2×5)"], "(2×3)@(2×3): ilk matrisin sütun sayısı 3, ikincinin satır sayısı 2 → uyumsuz."),
        C("X = np.ones((2, 3))\nY = np.ones((3, 4))\nprint((X @ Y).shape)", ["(2, 4)", "(3, 3)", "(2, 3)", "(4, 2)"], "(2×3)@(3×4) → 2×4."),
        E(["A @ B", "Matris çarpımı"], ["A * B", "Eleman eleman çarpım"], ["A + B", "Aynı boyut şart"], ["A @ v", "Doğrusal dönüşüm"]),
        B("Matris çarpımı kuralı", "İlk matrisin ___ sayısı, ikinci matrisin ___ sayısına eşit olmalıdır.", ["sütun", "satır"], ["sütun", "satır", "eleman", "köşegen"], "İç boyutlar eşleşmeli: (m×n) @ (n×p) → (m×p).", true),
      ],
    },
    {
      id: "la-ozellik", baslik: "Özellikler, ters matris ve görselleştirme",
      adimlar: [
        O("Matris-vektör işlemlerinin özellikleri", undefined, `
          <table><tr><th>Özellik</th><th>İfade</th></tr>
          <tr><td>Dağılma (vektör toplamı üzerine)</td><td>A(v + u) = Av + Au</td></tr>
          <tr><td>Dağılma (skaler toplamı üzerine)</td><td>(k₁ + k₂)v = k₁v + k₂v</td></tr>
          <tr><td>Birleşme</td><td>(AB)v = A(Bv)</td></tr>
          <tr><td><b>Değişme YOK</b></td><td>Genelde Av ≠ vA; sıra önemlidir (AB ≠ BA)</td></tr>
          <tr><td>Doğrusallık</td><td>A(kv) = k(Av)</td></tr>
          <tr><td>Birim matris</td><td>Iv = v</td></tr></table>
          <p>Bu özellikler matrislerin vektörleri ve uzayları nasıl dönüştürdüğünü anlamayı, ifadeleri sadeleştirmeyi ve doğrusal sistemleri çözmeyi sağlar.</p>`,
          { ...LA("Properties"), kod: "A = np.array([[1, 2], [3, 4]])\nB = np.array([[0, 1], [1, 0]])\nv = np.array([5, 6]); u = np.array([1, 1])\nprint(np.array_equal(A @ (v + u), A @ v + A @ u))\nprint(np.array_equal((A @ B) @ v, A @ (B @ v)))\nprint(np.array_equal(A @ B, B @ A))\nprint(np.eye(2) @ v)" }),
        O("Transpoz, ters matris ve doğrusal sistemler", undefined, `
          <ul><li><b>Transpoz</b> <code>A.T</code>: satırlar sütun olur; 2×3 → 3×2.</li>
          <li><b>Ters matris</b> <code>np.linalg.inv(A)</code>: <code>A @ A⁻¹ = I</code>. Yalnızca <b>kare</b> ve <b>determinantı sıfır olmayan</b> (tekil olmayan) matrislerin tersi vardır; tekil matriste <code>LinAlgError</code> alınır.</li>
          <li><b>Doğrusal sistem</b> <code>A · x = B</code>: çözüm <code>x = A⁻¹ · B</code>. NumPy'da <code>np.linalg.inv(A) @ B</code> ya da daha kararlı olan <code>np.linalg.solve(A, B)</code>.</li></ul>
          <p>Örnek: <code>x + y = 3</code> ve <code>x − y = 1</code> → A = [[1, 1], [1, −1]], B = [3, 1] → x = 2, y = 1.</p>`,
          { ...LA("Inverse"), kod: "A = np.array([[1, 1], [1, -1]])\nB = np.array([3, 1])\nA_inv = np.linalg.inv(A)\nprint(A_inv)\nprint(A_inv @ B)\nprint(np.linalg.solve(A, B))\nprint(np.allclose(A @ A_inv, np.eye(2)))\nprint(round(np.linalg.det(A), 6))" }),
        O("Matrisleri ısı haritası olarak görmek", undefined, `
          <p>Bir matris renk ızgarası olarak çizilebilir:</p>
          <ul><li>Matplotlib: <code>plt.imshow(A, cmap='viridis')</code> + <code>plt.colorbar()</code></li>
          <li>Seaborn: <code>sns.heatmap(A, annot=True, cmap='viridis')</code> (değerleri hücreye yazar)</li></ul>
          <p>Defterde orijinal ve transpoz matris <code>plt.subplots(1, 2)</code> ile yan yana çizilir: <code>sns.heatmap(B, ax=axes[0], cbar=False)</code>. Ortak renk çubuğu <code>fig.colorbar(axes[0].collections[0], ax=axes)</code> ile eklenir.</p>
          <p><b>Gerçek hayat:</b> fizikte kuvvet/hız vektörleri, bilgisayar grafiğinde dönüşüm matrisleri, makine öğrenmesinde veri matrisleri, PCA, sinir ağları; görüntü işlemede bulanıklaştırma filtresi (3×3 çekirdek) piksel komşuluklarına uygulanır.</p>`,
          { ...LA("Heatmaps"), kod: SNS + "B = np.array([[1, 2], [3, 4]])\nfig, axes = plt.subplots(1, 2, figsize=(7, 3))\nsns.heatmap(B, annot=True, cmap='viridis', ax=axes[0], cbar=False).set_title('Original')\nsns.heatmap(B.T, annot=True, cmap='viridis', ax=axes[1], cbar=False).set_title('Transposed')\nfig.colorbar(axes[0].collections[0], ax=axes)\nprint(B.T)" }),
        C("A = np.array([[2, 0], [0, 4]])\nprint(np.linalg.inv(A))", ["[[0.5  0.  ]\n [0.   0.25]]", "[[2 0]\n [0 4]]", "[[-2. -0.]\n [-0. -4.]]", "Hata verir"], "Köşegen matrisin tersi, köşegen elemanlarının tersleridir: 1/2 ve 1/4."),
        Y("A = np.array([[2, 1], [1, 3]])\nB = np.array([5, 10])\nprint(np.linalg.solve(A, B))", "[1. 3.]", "2x + y = 5 ve x + 3y = 10 → x = 1, y = 3."),
        C("A = np.array([[1, 2], [2, 4]])\ntry:\n    np.linalg.inv(A)\n    print('ters var')\nexcept np.linalg.LinAlgError:\n    print('tekil')", ["tekil", "ters var", "[[1 2] [2 4]]", "0"], "İkinci satır birincinin 2 katı → determinant 0 → tekil, tersi yok."),
        Y("A = np.array([[1, 2, 3], [4, 5, 6]])\nprint(A.T.shape)", "(3, 2)", "Transpoz satır ve sütunları yer değiştirir: 2×3 → 3×2."),
        DY("Matris çarpımı değişmelidir: her zaman AB = BA.", false, "Matris çarpımı genelde değişmeli değildir; sıra önemlidir."),
        E(["Iv = v", "Birim matris"], ["(AB)v = A(Bv)", "Birleşme"], ["A(v + u) = Av + Au", "Dağılma"], ["A(kv) = k(Av)", "Doğrusallık"]),
        SR("A·x = B sistemini ters matrisle çöz", ["A = np.array([[2, 1], [1, 3]])", "B = np.array([5, 10])", "A_inv = np.linalg.inv(A)", "x = A_inv @ B", "print(x)"], ["x = B @ A"], "\n", "Önce A ve B tanımlanır, sonra A⁻¹ hesaplanıp B ile çarpılır: x = A⁻¹·B."),
        K("la-sistem"),
      ],
    },
  ],
});
