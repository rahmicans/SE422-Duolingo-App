// Bölüm 23 — Classification.ipynb ve Clustering.ipynb
// (Moodle: "Predictive Modeling, Classification, Clustering, Scipy and scikit learn", 14–20 Aralık).
// Defterdeki karışıklık matrisi ([[64, 19], [15, 102]]) metrik örneklerinde aynen kullanılır.

const ML = (defter, bolum) => ({ etiket: `${defter}.ipynb · ${bolum}` });
const KM_KOD = "from sklearn.cluster import KMeans\nX = np.array([[1, 1], [1.5, 2], [1, 1.5], [8, 8], [8.5, 9], [9, 8]])\n";

UNITELER.push({
  id: "u-ml", renk: "kirmizi", baslik: "Sınıflandırma ve Kümeleme", kaynak: "Classification / Clustering", slaytSayisi: 0,
  altBaslik: "Lojistik regresyon, sigmoid, scikit-learn iş akışı, karışıklık matrisi, precision/recall/F1, ROC-AUC, K-means, elbow, silhouette",
  dersler: [
    {
      id: "sn-lojistik", baslik: "Sınıflandırma ve lojistik regresyon",
      adimlar: [
        O("Sınıflandırma nedir?", undefined, `
          <p><b>Sınıflandırma</b>, geçmiş gözlemlere bakarak yeni örneklerin <b>kategorik sınıf etiketini</b> tahmin eden <b>gözetimli (supervised)</b> bir makine öğrenmesi tekniğidir.</p>
          <table><tr><th>Tür</th><th>Açıklama</th><th>Örnek</th></tr>
          <tr><td><b>Binary</b></td><td>İki sınıf</td><td>spam / değil, evet / hayır</td></tr>
          <tr><td><b>Multiclass</b></td><td>İkiden çok sınıf, örnek yalnız birine ait</td><td>hayvan türleri, el yazısı rakamlar</td></tr>
          <tr><td><b>Multilabel</b></td><td>Bir örnek <b>aynı anda birden çok</b> sınıfa ait olabilir</td><td>bir haberin konuları: siyaset + ekonomi</td></tr></table>`,
          ML("Classification", "Introduction")),
        O("Lojistik regresyon ve sigmoid", undefined, `
          <p><b>Lojistik regresyon</b> adına rağmen <b>sınıflandırma</b> için kullanılır: bir örneğin bir sınıfa ait olma <b>olasılığını</b> modeller.</p>
          <ol><li><b>Doğrusal birleşim:</b> <code>z = w₀ + w₁x₁ + ... + wₙxₙ</code></li>
          <li><b>Sigmoid:</b> <code>P(y=1|x) = σ(z) = 1 / (1 + e⁻ᶻ)</code>: her sayıyı 0–1 arasına eşleyen S biçimli fonksiyon. σ(0) = 0.5.</li>
          <li><b>Karar sınırı (decision boundary):</b> eşik (genelde 0.5): P ≥ 0.5 → sınıf 1, değilse sınıf 0.</li></ol>
          <p><b>Log-odds (logit):</b> odds = p / (1 − p); lojistik regresyon log-odds'u girdilerin <b>doğrusal</b> fonksiyonu olarak modeller: <code>log(p / (1 − p)) = z</code>.</p>`,
          { ...ML("Classification", "Sigmoid"), kod: "def sigmoid(z):\n    return 1 / (1 + np.exp(-z))\n\nz = np.array([-5, -1, 0, 1, 5])\np = sigmoid(z)\nprint(p.round(3))\nprint((p >= 0.5).astype(int))\nprint(np.log(p / (1 - p)).round(3))   # logit, z'yi geri verir" }),
        O("Eğitim: log loss ve gradient descent", undefined, `
          <ul><li><b>Maliyet fonksiyonu (log loss / cross-entropy):</b> tahmin edilen olasılıklar ile gerçek etiketler arasındaki farkı ölçer; eğitimin amacı bunu <b>en aza indirmek</b>tir. Yanlış sınıfa yüksek güvenle verilen tahmin çok büyük ceza alır.</li>
          <li><b>Gradient descent:</b> maliyeti en aza indiren ağırlıkları bulmak için ağırlıkları maliyetin en dik iniş yönünde adım adım günceller: <code>wⱼ = wⱼ − α · ∂J(w)/∂wⱼ</code>. <b>α (öğrenme oranı)</b> adım büyüklüğüdür.</li></ul>
          <p><b>Avantajlar:</b> basit, hızlı, olasılık verir, doğrusal ayrılabilir veride iyi; ağırlıkların büyüklüğü ve işareti özellik önemini gösterir.</p>
          <p><b>Dezavantajlar:</b> log-odds ile doğrusal ilişki varsayar; aykırı değerlere ve multicollinearity'ye duyarlı; çok karmaşık ilişkiler için yetersiz.</p>
          <p><b>Uzantılar:</b> multinomial (softmax) çok sınıflı; ordered sıralı kategoriler; L1/L2 düzenlileştirmeli (regularized) lojistik regresyon.</p>`,
          { ...ML("Classification", "Training"), kod: "y = np.array([1, 0, 1])\np_iyi = np.array([0.9, 0.1, 0.8])\np_kotu = np.array([0.2, 0.9, 0.3])\nlogloss = lambda y, p: -np.mean(y * np.log(p) + (1 - y) * np.log(1 - p))\nprint(round(logloss(y, p_iyi), 3), round(logloss(y, p_kotu), 3))" }),
        Y("print(1 / (1 + np.exp(-0)))", "0.5", "σ(0) = 1 / (1 + 1) = 0.5: tam karar sınırı."),
        C("z = np.array([-2.0, 0.3, 4.0])\np = 1 / (1 + np.exp(-z))\nprint((p >= 0.5).astype(int))", ["[0 1 1]", "[0 0 1]", "[1 1 1]", "[0 1 0]"], "z ≥ 0 ↔ σ(z) ≥ 0.5: −2 → 0, 0.3 → 1, 4 → 1."),
        S("Bir haber makalesi aynı anda 'ekonomi' ve 'siyaset' etiketleri alabiliyorsa bu hangi sınıflandırma türüdür?", ["Multilabel", "Binary", "Multiclass", "Clustering"], "Bir örnek birden çok sınıfa aynı anda ait olabiliyorsa multilabel."),
        E(["Sigmoid", "Değeri 0–1 arasına eşler"], ["Log loss", "Maliyet fonksiyonu"], ["Gradient descent", "Ağırlıkları günceller"], ["α", "Öğrenme oranı"]),
        DY("Lojistik regresyon adı nedeniyle sürekli değerleri (ör. fiyat) tahmin etmek için kullanılır.", false, "Adına rağmen bir sınıflandırma modelidir; sınıf olasılığını tahmin eder."),
        B("Lojistik regresyon formülü", "z = w0 + w1*x1 ile ___(z) = 1 / (1 + e^-z) hesaplanır; sonuç ___'dan büyükse sınıf 1 seçilir.", ["sigmoid", "0.5"], ["sigmoid", "0.5", "softmax", "1"], "Sigmoid olasılık verir; varsayılan eşik 0.5.", true),
      ],
    },
    {
      id: "sn-surec", baslik: "scikit-learn ile sınıflandırma iş akışı",
      adimlar: [
        O("Senaryo: müşteri kaybı (churn)", undefined, `
          <p>Defterde bir telekom şirketi, demografi ve kullanım verisine bakarak hangi müşterilerin <b>ayrılacağını (churn)</b> tahmin eder. 1000 satırlık sentetik veri <code>np.random.seed(42)</code> ile üretilir.</p>
          <p>Özellikler: Age, Gender, MonthlyIncome, CreditScore, NumDependents, ContractType, InternetService, MonthlyCharges, TotalCharges; hedef <b>Churn</b> (0/1).</p>
          <p><b>Adımlar:</b></p>
          <ol><li><b>Ön işleme:</b> eksik değerler; kategorik sütunlara <b>one-hot encoding</b>; sayısal sütunlara <b>ölçekleme</b>.</li>
          <li><b>Bölme:</b> %80 eğitim, %20 test.</li><li><b>Eğitim</b>: <code>model.fit(X_train, y_train)</code></li>
          <li><b>Tahmin ve değerlendirme</b>: <code>model.predict(X_test)</code> + metrikler.</li></ol>`,
          ML("Classification", "Customer Churn")),
        O("Ön işleme: OneHotEncoder ve StandardScaler", undefined, `
          <ul><li><code>OneHotEncoder(handle_unknown='ignore', sparse_output=False)</code>: her kategori için bir 0/1 sütun; <code>fit_transform</code> öğrenip dönüştürür, <code>get_feature_names_out()</code> yeni sütun adlarını verir (ör. <code>Gender_Female</code>).</li>
          <li><code>StandardScaler()</code>: her sayısal sütunu <b>ortalama 0, std 1</b> olacak şekilde ölçekler (z-skoru; burada ddof=0).</li></ul>
          <p>Defterde: kategorik sütunlar <code>drop</code> edilip kodlanmış sütunlar <code>pd.concat(..., axis=1)</code> ile eklenir; sayısal sütunlar <code>scaler.fit_transform</code> ile yerinde değiştirilir.</p>`,
          { ...ML("Classification", "Preprocessing"), kod: "from sklearn.preprocessing import OneHotEncoder, StandardScaler\ndata = pd.DataFrame({'Gender': ['Male', 'Female', 'Female'], 'Age': [20, 30, 40]})\nenc = OneHotEncoder(handle_unknown='ignore', sparse_output=False)\nkod = enc.fit_transform(data[['Gender']])\nprint(enc.get_feature_names_out(['Gender']))\nprint(kod)\nprint(StandardScaler().fit_transform(data[['Age']]).ravel().round(3))" }),
        O("Bölme, eğitim ve tahmin", undefined, `
          <pre>X = data.drop('Churn', axis=1)
y = data['Churn']
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=42, stratify=y)
model = LogisticRegression()
model.fit(X_train, y_train)
y_pred = model.predict(X_test)</pre>
          <ul><li><code>test_size=0.2</code>: 1000 satırın 200'ü test.</li><li><code>random_state=42</code>: tekrarlanabilir bölme.</li>
          <li><code>stratify=y</code>: sınıf oranları eğitim ve testte <b>aynı</b> kalır.</li>
          <li><code>predict</code> sınıf (0/1), <code>predict_proba</code> sınıf olasılıklarını döndürür.</li></ul>`,
          { ...ML("Classification", "Model Training"), kod: "from sklearn.model_selection import train_test_split\nfrom sklearn.linear_model import LogisticRegression\nX = np.array([[1], [2], [3], [4], [6], [7], [8], [9]])\ny = np.array([0, 0, 0, 0, 1, 1, 1, 1])\nX_tr, X_te, y_tr, y_te = train_test_split(X, y, test_size=0.25, random_state=0, stratify=y)\nmodel = LogisticRegression().fit(X_tr, y_tr)\nprint(len(X_te), sorted(y_te))\nprint(model.predict([[2], [8]]))\nprint(model.predict_proba([[5]]).round(2))" }),
        SR("scikit-learn iş akışını sırala", ["Kategorikleri one-hot kodla", "Sayısalları ölçekle", "train_test_split ile böl", "model.fit(X_train, y_train)", "model.predict(X_test)", "Metriklerle değerlendir"], [], " → ", "Ön işleme → bölme → eğitim → tahmin → değerlendirme."),
        C("from sklearn.model_selection import train_test_split\ny = np.array([0] * 8 + [1] * 2)\n_, _, y_tr, y_te = train_test_split(np.zeros((10, 1)), y, test_size=0.5, stratify=y, random_state=1)\nprint(y_tr.sum(), y_te.sum())", ["1 1", "2 0", "0 2", "5 5"], "stratify=y sınıf oranını korur: 2 adet '1' iki parçaya birer birer dağılır."),
        Y("from sklearn.preprocessing import StandardScaler\nprint(StandardScaler().fit_transform([[1], [3]]).ravel())", "[-1.  1.]", "Ortalama 2, std (ddof=0) 1 → (1−2)/1 = −1, (3−2)/1 = 1."),
        E(["OneHotEncoder", "Kategori → 0/1 sütunlar"], ["StandardScaler", "Ortalama 0, std 1"], ["stratify=y", "Sınıf oranını korur"], ["predict_proba", "Sınıf olasılıkları"]),
        S("model.fit ile model.predict arasındaki fark nedir?", ["fit eğitim verisinden ağırlıkları öğrenir; predict yeni veri için sınıf tahmin eder", "fit tahmin eder, predict eğitir", "İkisi de aynı işi yapar", "fit yalnızca veriyi ölçekler"], "fit(X_train, y_train) öğrenme, predict(X_test) tahmin adımıdır."),
      ],
    },
    {
      id: "sn-metrik", baslik: "Sınıflandırma metrikleri",
      adimlar: [
        O("Karışıklık matrisi", undefined, `
          <p><b>Confusion matrix</b>, bir sınıflandırıcının tahminlerini dört sayıyla özetler. scikit-learn'de satırlar <b>gerçek</b>, sütunlar <b>tahmin</b> sınıfıdır:</p>
          <table><tr><th></th><th>Tahmin 0</th><th>Tahmin 1</th></tr>
          <tr><td><b>Gerçek 0</b></td><td><b>TN</b> (doğru negatif)</td><td><b>FP</b> (yanlış pozitif, Tip I hata)</td></tr>
          <tr><td><b>Gerçek 1</b></td><td><b>FN</b> (yanlış negatif, Tip II hata)</td><td><b>TP</b> (doğru pozitif)</td></tr></table>
          <p>Defterdeki churn modeli (200 test örneği): <code>[[64, 19], [15, 102]]</code> → TN = 64, FP = 19, FN = 15, TP = 102. Doğruluk 0.83.</p>`,
          { ...ML("Classification", "Confusion Matrix"), kod: "from sklearn.metrics import confusion_matrix\ny_true = [0, 0, 1, 1, 1, 0]\ny_pred = [0, 1, 1, 1, 0, 0]\nprint(confusion_matrix(y_true, y_pred))\ntn, fp, fn, tp = confusion_matrix(y_true, y_pred).ravel()\nprint(tn, fp, fn, tp)" }),
        O("Accuracy, precision, recall, specificity, F1", undefined, `
          <table><tr><th>Metrik</th><th>Formül</th><th>Soru</th></tr>
          <tr><td><b>Accuracy</b></td><td>(TP + TN) / toplam</td><td>Genel olarak ne kadar doğru?</td></tr>
          <tr><td><b>Precision</b></td><td>TP / (TP + FP)</td><td>Pozitif dediklerimin kaçı gerçekten pozitif? (yanlış pozitiften kaçınma)</td></tr>
          <tr><td><b>Recall</b> (sensitivity, TPR)</td><td>TP / (TP + FN)</td><td>Gerçek pozitiflerin kaçını yakaladım?</td></tr>
          <tr><td><b>Specificity</b> (TNR)</td><td>TN / (TN + FP)</td><td>Gerçek negatiflerin kaçını doğru bildim?</td></tr>
          <tr><td><b>F1</b></td><td>2·P·R / (P + R)</td><td>Precision ve recall'un harmonik ortalaması</td></tr></table>
          <p>Churn örneği: precision = 102/121 ≈ <b>0.84</b>, recall = 102/117 ≈ <b>0.87</b> (sınıf 1 için; <code>classification_report</code> çıktısıyla aynı).</p>`,
          { ...ML("Classification", "Evaluation Metrics"), kod: "tn, fp, fn, tp = 64, 19, 15, 102\naccuracy = (tp + tn) / (tp + tn + fp + fn)\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nspecificity = tn / (tn + fp)\nf1 = 2 * precision * recall / (precision + recall)\nprint(round(accuracy, 2), round(precision, 2), round(recall, 2), round(specificity, 2), round(f1, 2))" }),
        O("ROC eğrisi ve AUC", undefined, `
          <ul><li><b>ROC eğrisi:</b> karar eşiği değiştikçe <b>TPR</b>'yi (recall) <b>FPR</b>'ye (FP / (FP + TN) = 1 − specificity) karşı çizer. Olasılıklar <code>model.predict_proba(X_test)[:, 1]</code> ile alınır, <code>roc_curve(y_test, y_prob)</code> ile hesaplanır.</li>
          <li><b>AUC:</b> ROC eğrisinin altındaki alan; tek sayıyla performans özeti. <b>1'e yakın</b> → sınıfları çok iyi ayırıyor; <b>0.5</b> → rastgele tahmin.</li>
          <li><b>Precision-recall eğrisi:</b> farklı eşiklerde precision'a karşı recall; <b>dengesiz veri setlerinde</b> kullanışlıdır.</li></ul>`,
          { ...ML("Classification", "ROC / AUC"), kod: MPL + "from sklearn.metrics import roc_curve, roc_auc_score\ny_test = np.array([0, 0, 1, 1, 0, 1])\ny_prob = np.array([0.1, 0.4, 0.35, 0.8, 0.2, 0.9])\nfpr, tpr, esikler = roc_curve(y_test, y_prob)\nprint(round(roc_auc_score(y_test, y_prob), 3))\nplt.plot(fpr, tpr, marker='o'); plt.plot([0, 1], [0, 1], '--')\nplt.xlabel('FPR'); plt.ylabel('TPR'); plt.title('ROC')" }),
        Y("tn, fp, fn, tp = 50, 10, 5, 35\nprint((tp + tn) / (tn + fp + fn + tp))", "0.85", "(35 + 50) / 100 = 0.85."),
        C("tp, fp, fn = 40, 10, 20\nprint(tp / (tp + fp), round(tp / (tp + fn), 3))", ["0.8 0.667", "0.667 0.8", "0.8 0.8", "0.5 0.667"], "Precision = 40/50 = 0.8; recall = 40/60 ≈ 0.667."),
        C("from sklearn.metrics import confusion_matrix\nprint(confusion_matrix([1, 1, 0, 0], [1, 0, 0, 1]).ravel())", ["[1 1 1 1]", "[2 0 0 2]", "[0 2 2 0]", "[1 0 1 2]"], "Gerçek 0'lar: biri 0 (TN), biri 1 (FP); gerçek 1'ler: biri 0 (FN), biri 1 (TP)."),
        S("Kanser taramasında hasta birini kaçırmak (FN) çok pahalı. Hangi metrik en önemlidir?", ["Recall", "Precision", "Specificity", "Accuracy"], "Recall = TP / (TP + FN): gerçek pozitiflerin ne kadarının yakalandığını ölçer."),
        S("Spam filtresinde önemli bir e-postayı spam saymak (FP) çok pahalı. Hangi metrik öne çıkar?", ["Precision", "Recall", "FNR", "Accuracy"], "Precision = TP / (TP + FP): pozitif (spam) dediklerinin ne kadarının gerçekten spam olduğunu ölçer."),
        E(["FP", "Tip I hata"], ["FN", "Tip II hata"], ["AUC = 0.5", "Rastgele tahmin"], ["F1", "P ve R'nin harmonik ortalaması"]),
        DY("Veri %95 negatif sınıftan oluşuyorsa, her şeye 'negatif' diyen bir model %95 doğruluk alır ama işe yaramaz.", true, "Dengesiz veride accuracy yanıltıcıdır; recall, precision, F1 ya da PR eğrisine bakılmalı."),
        K("sn-metrikler"),
      ],
    },
    {
      id: "km-kmeans", baslik: "Gözetimsiz öğrenme ve K-means",
      adimlar: [
        O("Gözetimsiz öğrenme ve kümeleme", undefined, `
          <p><b>Gözetimsiz (unsupervised) öğrenme</b>, <b>etiketsiz</b> veriden örüntü ve yapı öğrenir; yönlendiren bir hedef değişken yoktur. Amaçları:</p>
          <ul><li><b>Boyut azaltma</b> (ör. PCA)</li><li><b>Kümeleme</b>: benzer noktaları gruplamak</li><li><b>Anomali tespiti</b>: olağandışı noktaları bulmak</li><li><b>Birliktelik kuralları</b> (ör. market sepeti analizi)</li></ul>
          <p><b>Kümeleme</b>, veriyi aynı kümedekiler birbirine diğer kümelerdekilerden daha benzer olacak şekilde gruplara ayırır.</p>
          <table><tr><th>Uzaklık/benzerlik</th><th>Tanım</th></tr>
          <tr><td>Euclidean</td><td>Düz çizgi uzaklığı √Σ(aᵢ − bᵢ)²</td></tr><tr><td>Manhattan</td><td>Koordinat farklarının mutlak toplamı Σ|aᵢ − bᵢ|</td></tr>
          <tr><td>Cosine similarity</td><td>İki vektör arasındaki açı (metin verisi için)</td></tr><tr><td>Jaccard index</td><td>İki kümenin benzerliği |A∩B| / |A∪B|</td></tr></table>
          <p><b>Centroid:</b> bir kümenin merkez/temsilci noktası (K-means'te ortalama).</p>`,
          { ...ML("Clustering", "Unsupervised Learning"), kod: "a = np.array([1, 2])\nb = np.array([4, 6])\nprint(np.linalg.norm(a - b))        # Euclidean\nprint(np.abs(a - b).sum())          # Manhattan\ncos = a @ b / (np.linalg.norm(a) * np.linalg.norm(b))\nprint(round(cos, 4))\nA, B = {1, 2, 3}, {2, 3, 4}\nprint(len(A & B) / len(A | B))    # Jaccard" }),
        O("K-means algoritması", undefined, `
          <ol><li><b>Başlatma:</b> küme sayısı K'yı seç, K merkezi rastgele başlat (<code>init='k-means++'</code> merkezleri akıllıca yayar).</li>
          <li><b>Atama:</b> her noktayı en yakın merkezin kümesine ata (genelde Euclidean).</li>
          <li><b>Güncelleme:</b> her merkezi kümesindeki noktaların <b>ortalaması</b> yap.</li>
          <li><b>Tekrar:</b> atamalar değişmeyene ya da en fazla iterasyona kadar 2–3.</li></ol>
          <p><b>Amaç fonksiyonu:</b> küme içi kareler toplamını (<b>WCSS / inertia</b>) en aza indirmek: <code>WCSS = Σⱼ Σ_{x ∈ Cⱼ} ||x − μⱼ||²</code></p>
          <p>scikit-learn: <code>KMeans(n_clusters=4, init='k-means++', random_state=42, n_init='auto').fit(X)</code> → <code>labels_</code>, <code>cluster_centers_</code>, <code>inertia_</code>. Defterde veri <code>make_blobs(n_samples=500, centers=4)</code> ile üretilir.</p>`,
          { ...ML("Clustering", "K-Means"), kod: KM_KOD + "km = KMeans(n_clusters=2, init='k-means++', random_state=42, n_init='auto').fit(X)\nprint(km.labels_[:3].tolist() == [km.labels_[0]] * 3, km.labels_[0] != km.labels_[3])\nprint(np.sort(km.cluster_centers_[:, 0]).round(2))\nprint(round(km.inertia_, 2))" }),
        O("K'yı seçmek: elbow ve silhouette", undefined, `
          <ul><li><b>Elbow (dirsek) yöntemi:</b> farklı K değerleri için WCSS'i çiz. WCSS K arttıkça hep azalır; azalmanın <b>yavaşladığı "dirsek"</b> noktası iyi bir K'dır.</li>
          <li><b>Silhouette yöntemi:</b> her noktanın kendi kümesine diğer kümelerden ne kadar benzer olduğunu ölçer (−1 ile 1 arası, yüksek iyi). <b>En yüksek ortalama silhouette</b> veren K seçilir. En az 2 küme gerekir.</li>
          <li><b>Alan bilgisi</b> de K'yı belirlemede yardımcıdır.</li></ul>
          <p><b>K-means artıları:</b> basit, hızlı, ölçeklenebilir. <b>Eksileri:</b> başlangıç merkezlerine duyarlı (birden çok başlatma ile azaltılır), <b>küresel</b> kümeler varsayar, <b>K önceden verilmeli</b>, aykırı değerlere duyarlı.</p>`,
          { ...ML("Clustering", "Elbow / Silhouette"), kod: MPL + "from sklearn.datasets import make_blobs\nfrom sklearn.cluster import KMeans\nfrom sklearn.metrics import silhouette_score\nX, _ = make_blobs(n_samples=300, centers=4, cluster_std=0.8, random_state=42)\nwcss, sil = [], {}\nfor k in range(1, 8):\n    km = KMeans(n_clusters=k, random_state=42, n_init='auto').fit(X)\n    wcss.append(km.inertia_)\n    if k >= 2:\n        sil[k] = silhouette_score(X, km.labels_)\nplt.plot(range(1, 8), wcss, marker='o'); plt.title('Elbow Method')\nprint('en iyi silhouette K:', max(sil, key=sil.get))" }),
        Y("a = np.array([0, 0])\nb = np.array([3, 4])\nprint(np.linalg.norm(a - b))", "5.0", "√(3² + 4²) = √25 = 5.0 (Euclidean)."),
        C("a = np.array([1, 5])\nb = np.array([4, 1])\nprint(np.abs(a - b).sum())", ["7", "5.0", "25", "3"], "Manhattan: |1−4| + |5−1| = 3 + 4 = 7."),
        C(KM_KOD + "km = KMeans(n_clusters=2, random_state=0, n_init='auto').fit(X)\nprint(len(set(km.labels_)), km.cluster_centers_.shape)", ["2 (2, 2)", "6 (6, 2)", "2 (6, 2)", "1 (2, 2)"], "2 küme etiketi; 2 merkez × 2 özellik."),
        SR("K-means adımlarını sırala", ["K'yı seç", "Merkezleri başlat", "Noktaları en yakın merkeze ata", "Merkezleri küme ortalaması yap", "Atamalar değişmeyene kadar tekrarla"], [], " → ", "Başlatma → atama → güncelleme → yakınsamaya kadar tekrar."),
        S("Elbow grafiğinde K seçimi nasıl yapılır?", ["WCSS düşüşünün belirgin şekilde yavaşladığı noktadan", "WCSS'in en düşük olduğu K'dan", "WCSS'in en yüksek olduğu K'dan", "Silhouette negatif olan K'dan"], "WCSS K arttıkça hep azalır (K = n'de 0 olur); dirsek, ek kümenin az kazandırdığı noktadır."),
        E(["Inertia (WCSS)", "Küme içi kareler toplamı"], ["k-means++", "Akıllı başlatma"], ["Silhouette", "−1 ile 1, yüksek iyi"], ["Centroid", "Küme ortalaması"]),
        DY("K-means küme sayısını kendisi otomatik bulur.", false, "K önceden verilmelidir; elbow/silhouette yöntemleri ya da alan bilgisi kullanılır."),
      ],
    },
    {
      id: "km-degerlendirme", baslik: "Kümeleme değerlendirme ve uygulamalar",
      adimlar: [
        O("İç ve dış değerlendirme metrikleri", undefined, `
          <p><b>İç (internal) metrikler</b>: dış etiket olmadan veri ve kümelere bakar.</p>
          <table><tr><th>Metrik</th><th>Ölçtüğü</th><th>İyi</th></tr>
          <tr><td>WCSS / Inertia</td><td>Kümelerin sıkılığı</td><td>Düşük</td></tr>
          <tr><td>Silhouette Coefficient</td><td>Kendi kümesine benzerlik vs diğer kümeler (−1…1)</td><td>Yüksek</td></tr>
          <tr><td>Davies-Bouldin Index</td><td>Her kümenin en benzer kümesiyle ortalama benzerliği</td><td>Düşük</td></tr>
          <tr><td>Calinski-Harabasz Index</td><td>Kümeler arası / küme içi varyans oranı</td><td>Yüksek</td></tr></table>
          <p><b>Dış (external) metrikler</b>: gerçek etiketler varsa kümelerle karşılaştırır.</p>
          <ul><li><b>Adjusted Rand Index (ARI):</b> şansa göre düzeltilmiş benzerlik (−1…1, yüksek iyi).</li>
          <li><b>Normalized Mutual Information (NMI):</b> 0…1, yüksek iyi.</li>
          <li><b>Homogeneity, Completeness, V-measure.</b></li></ul>
          <p>Dış metrikler küme <b>numaralarının</b> adını umursamaz: [0, 0, 1, 1] ile [1, 1, 0, 0] aynı kümelemedir.</p>`,
          { ...ML("Clustering", "Evaluating Clustering Results"), kod: "from sklearn.metrics import adjusted_rand_score, silhouette_score, davies_bouldin_score\nprint(adjusted_rand_score([0, 0, 1, 1], [1, 1, 0, 0]))\nX = np.array([[1, 1], [1.2, 1], [8, 8], [8.2, 8]])\nlabels = [0, 0, 1, 1]\nprint(round(silhouette_score(X, labels), 3), round(davies_bouldin_score(X, labels), 3))" }),
        O("Kümelemenin uygulamaları", undefined, `
          <ul><li><b>Müşteri segmentasyonu:</b> satın alma davranışı ve demografiye göre gruplayıp hedefli pazarlama.</li>
          <li><b>Görüntü segmentasyonu:</b> piksel benzerliğine göre bölgeler (nesneyi arka plandan ayırmak).</li>
          <li><b>Doküman kümeleme:</b> bilgi erişimi, konu modelleme, özetleme.</li>
          <li><b>Anomali tespiti:</b> hiçbir kümeye iyi uymayan noktalar.</li>
          <li><b>Öneri sistemleri:</b> benzer kullanıcı/ürünleri kümeleyip kişisel öneri.</li>
          <li><b>Genetik:</b> benzer ifade örüntüsüne sahip genleri gruplamak.</li></ul>`,
          ML("Clustering", "Applications")),
        C("from sklearn.metrics import adjusted_rand_score\nprint(adjusted_rand_score([0, 0, 1, 1], [5, 5, 9, 9]))", ["1.0", "0.0", "-1.0", "0.5"], "Etiket adları önemsiz; gruplama tamamen aynı → ARI = 1."),
        E(["Silhouette", "−1…1, yüksek iyi"], ["Davies-Bouldin", "Küme benzerliği, düşük iyi"], ["Calinski-Harabasz", "Varyans oranı, yüksek iyi"], ["Inertia", "Küme içi kareler, düşük iyi"]),
        S("Gerçek sınıf etiketleri elinizdeyse kümelemeyi değerlendirmek için hangisi kullanılır?", ["Adjusted Rand Index", "Inertia", "Davies-Bouldin", "Elbow"], "ARI, NMI, V-measure gerçek etiketlerle karşılaştıran dış metriklerdir."),
        S("Bir bankanın olağandışı kart işlemlerini bulması hangi kümeleme uygulamasıdır?", ["Anomali tespiti", "Müşteri segmentasyonu", "Doküman kümeleme", "Görüntü segmentasyonu"], "Hiçbir kümeye uymayan noktalar anomali adayıdır."),
        DY("Sınıflandırma gözetimli, kümeleme gözetimsiz öğrenmedir.", true, "Sınıflandırma etiketli veriden öğrenir; kümeleme etiketsiz veride yapı arar."),
      ],
    },
  ],
});
