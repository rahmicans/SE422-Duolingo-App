"""Final sınavı (Module 1–4 + Homework 2) deneme sınavı üreticisi.

ara_sinav.py'nin şablonlarını, yardımcılarını ve dağıtım mantığını yeniden kullanır (kopyalamaz); başlık etiketi
şablondan değil istemcinin gönderdiği {ders_id: başlık} haritasından alınır. Kapsam: static/final-kapsam.json.
Yeni final şablonları ayrı modüllerdedir (FINAL_MODULLER); yoksa sessizce atlanır. Bir modülde şablon tanımı:

    from final_sinav import sablon
    @sablon("1.5", "tablo", "pd-groupby")
    def pd_groupby_tablosu(): ...

    python final_sinav.py <<< '{"adet": 30, "agirliklar": {"1.5": 25, ...}, "konular": {"pd-groupby": "1.5", ...}, "gorulen": [], "hw2Adet": 12}'
    → {"sorular": [... bolum: "ana" ...], "hw2": [... bolum: "hw2", gorev: "A"|"B"|"C" ...]}
"""

import importlib
import json
import random
import sys

import ara_sinav as ara

# Betik olarak çalışınca da şablon modüllerinin `from final_sinav import sablon` ile aynı kaydı görmesi için
sys.modules.setdefault("final_sinav", sys.modules[__name__])

KAPSAM = json.loads((ara.KLASOR / "static" / "final-kapsam.json").read_text(encoding="utf-8"))
HW2 = "HW2"
ANA_BASLIKLAR = [b for b in KAPSAM["basliklar"] if b != HW2]  # "1.1" … "1.5", "M2", "M3", "M4"
HW2_GOREVLER = KAPSAM["hw2"]["gorevler"]  # {"hw2-a": {"gorev": "A", "adet": 5, "agirlik": 40}, ...}

# Ara sınavın HW1 şablonlarından finalde yeniden kullanılanlar (başlık konudan gelir: hw1-t1..t3 → 1.2, hw1-t4..t5 → 1.4).
# Dışarıda kalanlar (hw1_kavram_secmeli, hw1_bosluk, hw1_cpython_kavram) ödeve/CPython iç yapısına özgü ayrıntı sorar.
HW1_YENIDEN = ("hw1_broadcast_", "hw1_toplama_tablosu", "hw1_yuvarlama_", "hw1_sekil_tablosu",
               "hw1_ikili_", "hw1_ozyineleme_cikti", "hw1_vector_", "hw1_dunder_kavram", "hw1_is_")

# Final şablon kaydı (ara_sinav ile aynı dekoratör mekanizması, ayrı liste: ara sınav etkilenmez)
SABLONLAR = []
sablon = ara.kayitci(SABLONLAR)
FINAL_MODULLER = ["final_sablon_pandas", "final_sablon_gorsel", "final_sablon_m34", "final_sablon_hw2"]


# ---------------- Parametreli şablonlar için ortak yardımcılar (final_sablon_* modülleri kullanır) ----------------

def konulara(baslik, tip, konular):
    """Parametreli şablonu f(konu) her konu için ayrı kaydeder (konu filtresi ve başlık konular haritasından çalışsın)."""
    def kaydet(f):
        for k in konular:
            g = (lambda k=k: f(k))
            g.__name__ = f"{f.__name__}[{k}]"
            sablon(baslik, tip, k)(g)
        return f
    return kaydet


def goster(v):
    """Hücrede kabul edilen yazımlar; ilki kontrol betiğinin str/repr karşılaştırmasına uyar (NumPy skaleri → str)."""
    if isinstance(v, ara.np.generic):
        return [str(v)]
    return ara.gosterim(v)


def _sayisal(v):
    return isinstance(v, (int, float, ara.np.integer, ara.np.floating)) and not isinstance(v, (bool, ara.np.bool_))


def ifade_secmeli(kurulum, ifade, alternatifler, aciklama, konu, parmak, ek_yanlis=(), soru="Bu kod ne yazdırır?"):
    """Kod = kurulum + print(ifade); doğru şık gerçek çıktı, yanlışlar aynı kurulumla çalışan alternatif ifadelerin
    (hata verenler atlanır) çıktıları, gerekirse hazır metinler."""
    kod = f"{kurulum}\nprint({ifade})"
    dogru, _ = ara.calistir(kod)
    yanlislar = []
    for alt in list(alternatifler) + list(ek_yanlis):
        if isinstance(alt, tuple):  # ("metin", hazır yanlış)
            y = alt[1]
        else:
            try:
                y, _ = ara.calistir(f"{kurulum}\nprint({alt})")
            except Exception:  # noqa: BLE001 - hata veren alternatif şık olmaz
                continue
        if y and " ".join(y.split()) != " ".join(dogru.split()) and y not in yanlislar:
            yanlislar.append(y)
    if dogru.lstrip("-").isdigit():  # tam sayı cevaba yakın sayılar da şık olabilir
        yanlislar += [str(int(dogru) + d) for d in (1, -1, 2) if int(dogru) + d >= 0 and str(int(dogru) + d) not in yanlislar]
    random.shuffle(yanlislar)
    yanlislar.sort(key=lambda y: _tur(y) != _tur(dogru))  # aynı türden (sayı/liste/demet/metin) çıktılar önce
    return ara.sinav.secmeli(soru, dogru, yanlislar[:3], aciklama, konu, parmak, kod)


def _tur(metin):
    m = metin.strip()
    return "liste" if m.startswith("[") else "demet" if m.startswith("(") else "sayi" if m.replace(".", "", 1).lstrip("-").isdigit() else "metin"


def ifade_tablosu(soru, kurulum, satirlar, aciklama, konu, parmak, gizli=None, kod=None, basliklar=("Kod", "Sonuç")):
    """satirlar: [(gösterilen kod, ifade)]; sonuç hücreleri kurulumdan sonra ifade hesaplanarak doldurulur,
    `gizli` tanesi boş bırakılır (kontrol betiği ifadeyi yeniden hesaplar)."""
    _, ad = ara.calistir(kurulum)
    tablo = []
    for etiket, ifade in satirlar:
        v = eval(ifade, ad)
        tablo.append([etiket, ara.bos(goster(v), sayisal=_sayisal(v), ifade=ifade)])
    sakla = ara.tablo_gizle(tablo, [1], gizli or max(2, len(tablo) - 1))
    for r, s in enumerate(tablo):
        if (r, 1) not in sakla:
            s[1] = s[1]["cevaplar"][0]
    return ara.tablo_sorusu(soru, list(basliklar), tablo, aciklama, konu, parmak, kod=kod or kurulum, kurulum=kurulum)


def df_sonuc_tablosu(soru, kurulum, aciklama, konu, parmak, kod=None, gizli=4, girdi=None, ad="sonuc", index_bos=True):
    """Kurulumdaki `sonuc` DataFrame'ini (index dahil) tamamlatır; `gizli` değer hücresi ve (index_bos ise) index sütunu boş.
    index_bos=False: index etiketleri gösterilir (matris, karışıklık matrisi gibi etiketin soru olmadığı tablolar)."""
    _, alan = ara.calistir(kurulum)
    sonuc = alan[ad]
    if sonuc.empty or len(sonuc) > 8:
        return None
    satirlar = []
    for r, i in enumerate(sonuc.index):
        satir = [ara.bos([str(i)], sayisal=_sayisal(i), ifade=f"list({ad}.index)[{r}]")]
        for c, _ in enumerate(sonuc.columns):
            v = sonuc.iloc[r, c]
            cevap = ["NaN", "nan"] if ara.pd.isna(v) else [str(v)]
            satir.append(ara.bos(cevap, sayisal=_sayisal(v), ifade=f"{ad}.iloc[{r}, {c}]"))
        satirlar.append(satir)
    sakla = {(r, 0) for r in range(len(satirlar)) if index_bos} | ara.tablo_gizle(satirlar, list(range(1, len(sonuc.columns) + 1)), gizli)
    for r, satir in enumerate(satirlar):
        for c in range(len(satir)):
            if (r, c) not in sakla:
                satir[c] = satir[c]["cevaplar"][0]
    return ara.tablo_sorusu(soru, ["index"] + [str(c) for c in sonuc.columns], satirlar, aciklama, konu, parmak,
                            kod=kod or kurulum, kurulum=kurulum, girdi=girdi)


def kod_bosluk(kod, dogru, adaylar, aciklama, konu, parmak, soru="Boşluğu doldur: kod hedef çıktıyı yazdırsın"):
    """Tek boşluklu kod: hedef = doğru cevapla çıktı; aynı çıktıyı veren diğer adaylar da kabul edilir (soru belirsiz kalmasın)."""
    hedef, _ = ara.calistir(kod.replace("___", dogru, 1))
    kabul = [dogru]
    for a in adaylar:
        if a in kabul:
            continue
        try:
            if ara.calistir(kod.replace("___", a, 1))[0] == hedef:
                kabul.append(a)
        except Exception:  # noqa: BLE001
            pass
    if len(adaylar) >= 3 and len(kabul) > len(adaylar) // 2 + 1:  # adayların çoğu aynı çıktıyı veriyorsa soru ayırt edici değil
        return None
    return ara.bosluk_sorusu(soru, kod, [kabul], aciklama, konu, parmak, hedef=hedef)


def kavram_tablosu(soru, basliklar, satirlar, aciklama, konu, parmak, gizli=None):
    """dogrulama: kavram — satirlar [[sabit, cevap(lar)...]]; cevap hücreleri (ilk sütun hariç) rastgele gizlenir."""
    sutunlar = list(range(1, len(basliklar)))
    sakla = ara.tablo_gizle(satirlar, sutunlar, gizli or len(satirlar))
    tablo = []
    for r, s in enumerate(satirlar):
        tablo.append([ara.bos(h if isinstance(h, list) else [h]) if (r, c) in sakla else (h[0] if isinstance(h, list) else h)
                      for c, h in enumerate(s)])
    return ara.tablo_sorusu(soru, basliklar, tablo, aciklama, konu, parmak, dogrulama="kavram")


# ---------------- Havuzdan şablon kaydı (final_sablon_m34 / final_sablon_hw2 ortak kullanır) ----------------
# baslik: tek başlık ("HW2") ya da {konu: başlık} (aynı havuz M3 ve M4 konularına yayılır).

def _gruplar(baslik, konular):
    g = {}
    for k in konular:
        g.setdefault(baslik if isinstance(baslik, str) else baslik[k], []).append(k)
    return g.items()


def _kaydet(baslik, tip, konular, ad, f, sar=None):
    f = sar(f) if sar else f
    f.__name__ = ad
    for b, ks in _gruplar(baslik, konular):
        konulara(b, tip, ks)(f)


def havuz_kaydet(baslik, havuz, onek, sar=None):
    """havuz: {konu: () → (kurulum, [ifadeler], açıklama)} → çıktı seçmeli + ifade tablosu şablonları.
    sar: şablonu saran dekoratör (ör. final_sablon_gorsel.kapat: figürleri kapatır)."""
    def secmeli(konu):
        kurulum, ifadeler, aciklama = havuz[konu]()
        ifade = random.choice(ifadeler)
        return ifade_secmeli(kurulum, ifade, [x for x in ifadeler if x != ifade], aciklama, konu,
                             f"{onek}-c:{konu}:{ara.iz(kurulum, ifade)}")

    def tablo(konu):
        kurulum, ifadeler, aciklama = havuz[konu]()
        return ifade_tablosu("Kurulum kodundan sonra her satırdaki kod ne yazdırır? Boş hücreleri doldur", kurulum,
                             [(f"print({x})", x) for x in ifadeler], aciklama, konu, f"{onek}-t:{konu}:{ara.iz(kurulum, ifadeler)}",
                             gizli=random.randint(2, len(ifadeler)))
    _kaydet(baslik, "secmeli", havuz, f"{onek}_cikti_secmeli", secmeli, sar)
    _kaydet(baslik, "tablo", havuz, f"{onek}_ifade_tablosu", tablo, sar)


def sonuc_kaydet(baslik, havuz, onek):
    """havuz: {konu: () → (kurulum, soru, açıklama, index_bos[, gösterilen kod])}; kurulum `sonuc` DataFrame'ini kurar → sonuç tablosu."""
    def tablo(konu):
        kurulum, soru, aciklama, index_bos, *kod = havuz[konu]()
        return df_sonuc_tablosu(soru, kurulum, aciklama, konu, f"{onek}-s:{konu}:{ara.iz(kurulum)}", gizli=random.randint(2, 4),
                                index_bos=index_bos, kod=kod[0] if kod else None)
    _kaydet(baslik, "tablo", havuz, f"{onek}_sonuc_tablosu", tablo)


def bosluk_kaydet(baslik, havuz, onek, sar=None):
    """havuz: {konu: () → (kod, doğru, adaylar, açıklama) | None} → tek boşluklu kod şablonu."""
    def bosluk(konu):
        r = havuz[konu]()
        if not r:
            return None
        kod, dogru, adaylar, aciklama = r
        return kod_bosluk(kod, dogru, adaylar, aciklama, konu, f"{onek}-b:{konu}:{ara.iz(kod, dogru)}")
    _kaydet(baslik, "boslukyaz", havuz, f"{onek}_kod_bosluk", bosluk, sar)


def kavram_kaydet(baslik, onek, kavram=(), cumle=(), tablolar=None):
    """kavram: [(konu, soru, doğru, [yanlışlar], açıklama) | (konu, () → (soru, doğru, yanlışlar, açıklama))] · cumle: [(konu, metin, [[kabul]...])] ·
    tablolar: {konu: (soru, başlıklar, satırlar, açıklama)} → kavram seçmeli / cümle boşluğu / kavram tablosu."""
    def secmeli(konu):
        secim = random.choice([x[1:] for x in kavram if x[0] == konu])
        soru, dogru, yanlis, aciklama = secim[0]() if callable(secim[0]) else secim
        return ara.sinav.secmeli(soru, dogru, yanlis, aciklama, konu, f"{onek}-k:{ara.iz(soru)}")

    def bosluk(konu):
        metin, bosluklar = random.choice([x[1:] for x in cumle if x[0] == konu])
        return ara.bosluk_sorusu("Boşlukları doldur", metin, bosluklar, "Cevap: " + " · ".join(b[0] for b in bosluklar), konu,
                                 f"{onek}-cb:{ara.iz(metin)}", kod=False)

    def tablo(konu):
        soru, basliklar, satirlar, aciklama = tablolar[konu]
        satirlar = [list(x) for x in satirlar]
        random.shuffle(satirlar)
        return kavram_tablosu(soru, basliklar, satirlar, aciklama, konu, f"{onek}-kt:{konu}:{ara.iz(satirlar)}",
                              gizli=random.randint(2, len(satirlar)))
    if kavram:
        _kaydet(baslik, "secmeli", sorted({x[0] for x in kavram}), f"{onek}_kavram_secmeli", secmeli)
    if cumle:
        _kaydet(baslik, "boslukyaz", sorted({x[0] for x in cumle}), f"{onek}_cumle_bosluk", bosluk)
    if tablolar:
        _kaydet(baslik, "tablo", list(tablolar), f"{onek}_kavram_tablosu", tablo)


def modulleri_yukle():
    for ad in FINAL_MODULLER:
        try:
            importlib.import_module(ad)
        except ModuleNotFoundError as e:
            if e.name != ad:  # modül var ama içindeki bir import eksik → gizleme
                raise


modulleri_yukle()


def ara_sablonlari():
    """Ara sınav şablonlarından finalde kullanılanlar: HW1 dışındakilerin hepsi + seçili HW1 şablonları."""
    return [s for s in ara.SABLONLAR if s[0] != "HW1" or s[3].__name__.startswith(HW1_YENIDEN)]


def _etiketle(sorular, bolum, gorev=None):
    for q in sorular:
        q["bolum"] = bolum
        if gorev:
            q["gorev"] = gorev.get(q["konu"]) or q["baslik"]
            q["baslik"] = HW2
    return sorular


def final_olustur(adet=None, agirliklar=None, konular=None, gorulen=(), hw2_adet=None):
    """Ana bölüm (ağırlığa göre başlıklara) + HW2 bölümü (final-kapsam.json hw2.gorevler oranında görevlere)."""
    adet = KAPSAM["varsayilan"]["adet"] if adet is None else adet
    hw2_adet = KAPSAM["hw2"]["adet"] if hw2_adet is None else hw2_adet
    gorulen = list(gorulen)
    # Ana bölüm: yalnızca final başlıklarına eşlenen konular; HW1 konularında varyant bankası kullanılmaz (yalnızca seçili şablonlar)
    konular = {k: v for k, v in (konular or {}).items() if v in ANA_BASLIKLAR}
    mevcut = {k: v for k, v in konular.items() if not k.startswith("hw1-")}
    ana = ara.deneme_olustur(adet, agirliklar or KAPSAM["agirliklar"], konular, gorulen, basliklar=ANA_BASLIKLAR,
                             sablonlar=ara_sablonlari() + SABLONLAR, konu_basligi=True, mevcut_konular=mevcut)
    hw2 = []
    if hw2_adet > 0:
        gorev = {k: g["gorev"] for k, g in HW2_GOREVLER.items()}
        # Görevler başlık gibi dağıtılır (A/B/C, soru sayısı oranında). varyant bankası kullanılmaz (yalnızca final_sablon_hw2 şablonları).
        hw2 = ara.deneme_olustur(hw2_adet, {g["gorev"]: g["adet"] for g in HW2_GOREVLER.values()}, gorev,
                                 gorulen + [q["parmak"] for q in ana], basliklar=list(gorev.values()), sablonlar=SABLONLAR,
                                 konu_basligi=True, mevcut_konular={})
    return {"sorular": _etiketle(ana, "ana"), "hw2": _etiketle(hw2, "hw2", gorev if hw2_adet > 0 else None)}


if __name__ == "__main__":
    istek = json.loads(sys.stdin.read() or "{}")
    adet = max(1, min(int(istek.get("adet", KAPSAM["varsayilan"]["adet"])), 80))
    hw2_adet = max(0, min(int(istek.get("hw2Adet", KAPSAM["hw2"]["adet"])), 40))
    json.dump(final_olustur(adet, istek.get("agirliklar"), istek.get("konular"), istek.get("gorulen", []), hw2_adet),
              sys.stdout, ensure_ascii=False)
