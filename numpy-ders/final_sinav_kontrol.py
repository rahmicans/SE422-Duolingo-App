"""Final sınavı sorularının referans cevaplarını ve deneme dağılımını doğrular (ara_sinav_kontrol.py'nin doğrulayıcılarıyla).

1. Finalde kullanılan her şablon (final_sablon_* + ara sınavdan yeniden kullanılanlar, başlık final konular haritasından) her konu için
   N kez üretilir; soru_kontrol (seçmeli: doğru şık gerçek çıktı · boşluk: her kabul hedefi verir · tablo: hücreler yeniden hesaplanır)
   ve js_degerlendir (arayüz değerlendiricisi) ile denetlenir.
2. final_olustur ile denemeler: her ana başlık (1.1–1.5, M2–M4) ve her tip var; başlık dağılımı ağırlıklara uyar (en büyük kalan, ±1);
   HW2 bölümü 12 soru, A/B/C = 5/4/3, bolum/gorev alanları doğru; SQL (vt-*) konuları haritada yok ve soru üretilmez.
Konular haritası istemcideki gibi: final-kapsam.json + müfredat (kapsam "ici" dersler → ders.baslik || unite.baslik).
3. Tutarlılık: soru üreten her ders arayüzde final kapsamında görünmeli (Final rozeti + "Final kapsamı için kalan" süresi).
   Görünür dersler, static/uygulama.js'deki kapsam fonksiyonları (kDers, kapsamKonulari, FINAL_HW1_GORUNUR) node ile
   AYNEN çalıştırılarak alınır; istemcinin konular haritası da final_konular() ile karşılaştırılır.

    .venv/bin/python final_sinav_kontrol.py           # tam kontrol (≈1 dk); hata varsa çıkış kodu 1
    .venv/bin/python final_sinav_kontrol.py --hizli   # az tekrarla duman kontrolü
"""

import json
import os
import subprocess
import sys
import tempfile
import time
import warnings
from collections import Counter

import ara_sinav_kontrol as K  # sys.path ve uyarı ayarlarını da yapar
import final_sinav as F
import kapsam_raporu

warnings.filterwarnings("ignore")
HIZLI = "--hizli" in sys.argv
TEKRAR_FINAL, TEKRAR_ARA, DENEME = (4, 1, 2) if HIZLI else (30, 6, 10)
hatalar = K.hatalar  # tek hata listesi: soru_kontrol / js_degerlendir de buraya yazar


def final_konular():
    """{ders_id: final başlığı} — istemcinin final-kapsam.json + müfredattan yaptığı hesapla aynı."""
    o = {}
    for u in kapsam_raporu.mufredat():
        ku = F.KAPSAM["uniteler"].get(u["id"])
        if not ku:
            continue
        for d in u["dersler"]:
            kd = (ku.get("dersler") or {}).get(d["id"], {})
            if (kd.get("kapsam") or ku["kapsam"]) == "ici":
                o[d["id"]] = kd.get("baslik") or ku["baslik"]
    return o


ISTEMCI_BETIGI = r"""
const fs = require("fs"), vm = require("vm"), kok = process.argv[1];
const html = fs.readFileSync(kok + "/static/index.html", "utf8");
const muf = [...html.matchAll(/src="\/static\/mufredat\/([^"]+)"/g)].map((m) => fs.readFileSync(kok + "/static/mufredat/" + m[1], "utf8")).join("\n");
const app = fs.readFileSync(kok + "/static/uygulama.js", "utf8");
const blok = app.slice(app.indexOf("// Sınav kapsamları"), app.indexOf("// Not bağlamı"));
const ctx = { kacis: String, durum: { tamamlanan: {} }, hizKatsayisi: () => 1, SURE: { ders: () => 1 } };
vm.createContext(ctx);
vm.runInContext(muf + "\nconst DERSLER = UNITELER.flatMap((unite) => unite.dersler.map((ders) => ({ ders, unite })));\n" + blok + `
FINAL_KAPSAM = ${fs.readFileSync(kok + "/static/final-kapsam.json", "utf8")};
const FK = KAPSAMLAR.final;
globalThis.SONUC = { konular: kapsamKonulari(FK),
  gorunur: DERSLER.filter(({ ders, unite }) => kDers(FK, unite, ders) === "ici" && dersFinalRozet(unite, ders).includes("kapsam-rozet")).map(({ ders }) => ders.id) };`, ctx);
console.log(JSON.stringify(ctx.SONUC));
"""


def istemci_final_kapsami():
    """Arayüzün final kapsamı: {konular: /api/final-sinav'a giden harita, gorunur: Final rozeti alan ve kalan süreye giren dersler}."""
    r = subprocess.run(["node", "-e", ISTEMCI_BETIGI, str(K.KLASOR)],
                       capture_output=True, text=True, timeout=60)
    if r.returncode != 0:
        hatalar.append(f"İstemci kapsam betiği çalışmadı: {r.stderr[-300:]}")
        return None
    return json.loads(r.stdout)


def gorunurluk_kontrolu(sorular, gorunur, yer):
    """Soru üreten her ders arayüzde final kapsamında (Final rozeti, kalan süre) görünmeli."""
    if gorunur is None:
        return
    for konu in sorted({q["konu"] for q in sorular} - gorunur):
        hatalar.append(f"{yer}: {konu} dersinden soru üretiliyor ama arayüzde final kapsamında görünmüyor (rozet/kalan süre)")


def sablon_kontrolu(konular):
    tum, sayac = [], Counter()
    final_sablonlari = {id(s[3]) for s in F.SABLONLAR}
    for b, t, k, f in F.ara_sablonlari() + F.SABLONLAR:
        if k not in konular:
            if id(f) in final_sablonlari:
                hatalar.append(f"{f.__name__}: konu {k} final kapsamında değil")
            continue
        baslik = konular[k]
        for _ in range(TEKRAR_FINAL if id(f) in final_sablonlari else TEKRAR_ARA):
            try:
                q = f()
            except Exception as e:  # noqa: BLE001
                hatalar.append(f"{f.__name__}: üretim hatası {e!r}")
                continue
            if not q:
                continue
            if q["tip"] != t or (id(f) in final_sablonlari and q["konu"] != k):
                hatalar.append(f"{f.__name__}: tip/konu kayıtla uyuşmuyor ({q['tip']}/{q['konu']})")
            q["baslik"] = baslik
            K.soru_kontrol(q, f"{baslik}/{t}/{q['parmak'][:40]}", konular)
            tum.append(q)
            sayac[(baslik, t)] += 1
    K.js_degerlendir(tum)
    return tum, sayac


def deneme_kontrolu(konular, gorunur=None):
    adet, hw2_adet = F.KAPSAM["varsayilan"]["adet"], F.KAPSAM["hw2"]["adet"]
    ag = F.KAPSAM["agirliklar"]
    toplam = sum(ag[b] for b in F.ANA_BASLIKLAR)
    beklenen_gorev = {g["gorev"]: g["adet"] for g in F.HW2_GOREVLER.values()}
    gorev_konu = {k: g["gorev"] for k, g in F.HW2_GOREVLER.items()}
    sureler, tipler = [], Counter()
    for i in range(DENEME):
        t0 = time.time()
        s = F.final_olustur(adet, ag, konular, [], hw2_adet)
        sureler.append(time.time() - t0)
        ana, hw2 = s["sorular"], s["hw2"]
        yer = f"Deneme {i + 1}"
        if len(ana) != adet or len(hw2) != hw2_adet:
            hatalar.append(f"{yer}: {adet}+{hw2_adet} soru istendi, {len(ana)}+{len(hw2)} üretildi")
        if len({q["parmak"] for q in ana + hw2}) != len(ana) + len(hw2):
            hatalar.append(f"{yer}: tekrarlanan soru var")
        sayi = Counter(q["baslik"] for q in ana)
        for b in F.ANA_BASLIKLAR:
            hedef = adet * ag[b] / toplam
            if b not in sayi:
                hatalar.append(f"{yer}: {b} başlığından soru yok")
            elif abs(sayi[b] - hedef) > 1:
                hatalar.append(f"{yer}: {b} {sayi[b]} soru, ağırlığa göre ≈{hedef:.1f} beklenirdi")
            tip_b = {q["tip"] for q in ana if q["baslik"] == b}
            if sayi[b] >= 3 and tip_b != set(F.ara.TIPLER):
                hatalar.append(f"{yer}: {b} ({sayi[b]} soru) üç tipi içermiyor: {sorted(tip_b)}")
        for q in ana:
            tipler[q["tip"]] += 1
            if q.get("bolum") != "ana" or q["baslik"] not in F.ANA_BASLIKLAR or "gorev" in q:
                hatalar.append(f"{yer}: ana bölüm sorusu hatalı etiketli {q['parmak']} ({q.get('bolum')}, {q['baslik']})")
        gorev = Counter(q.get("gorev") for q in hw2)
        if dict(gorev) != beklenen_gorev:
            hatalar.append(f"{yer}: HW2 görev dağılımı {dict(gorev)}, beklenen {beklenen_gorev}")
        for q in hw2:
            tipler["hw2-" + q["tip"]] += 1
            if q.get("bolum") != "hw2" or q["baslik"] != F.HW2 or q.get("gorev") != gorev_konu.get(q["konu"]):
                hatalar.append(f"{yer}: HW2 sorusu hatalı etiketli {q['parmak']} ({q.get('bolum')}, {q['baslik']}, {q.get('gorev')})")
        for q in ana + hw2:
            if q["konu"].startswith("vt-"):
                hatalar.append(f"{yer}: SQL konusundan soru üretildi {q['konu']}")
            K.soru_kontrol(q, f"{yer}/{q['parmak'][:40]}", konular)
        K.js_degerlendir(ana + hw2)
        gorunurluk_kontrolu(ana + hw2, gorunur, yer)
    eksik = set(F.ara.TIPLER) - set(tipler)
    if eksik:
        hatalar.append(f"Denemelerde hiç {sorted(eksik)} tipi soru yok")
    return sureler, tipler


def main():
    t0 = time.time()
    # Şablon kodları dosya yazabilir (ör. sinav.txt, v.csv): proje kökünü kirletmesin diye geçici klasörde çalış.
    # Proje yolları KLASOR üzerinden mutlak.
    gecici = tempfile.TemporaryDirectory(prefix="final-kontrol-")
    os.chdir(gecici.name)
    konular = final_konular()
    if any(k.startswith("vt-") for k in konular):
        hatalar.append("SQL (vt-*) konuları final konular haritasında: final-kapsam.json'da 'belirsiz' kalmalı")
    eksik = set(F.KAPSAM["basliklar"]) - set(konular.values())
    if eksik:
        hatalar.append(f"Konu haritasında karşılığı olmayan başlık: {sorted(eksik)}")
    istemci = istemci_final_kapsami()
    gorunur = set(istemci["gorunur"]) if istemci else None
    if istemci and istemci["konular"] != konular:
        fark = set(istemci["konular"].items()) ^ set(konular.items())
        hatalar.append(f"İstemcinin konular haritası final_konular() ile aynı değil: {sorted(fark)[:10]}")
    tum, sayac = sablon_kontrolu(konular)
    gorunurluk_kontrolu(tum, gorunur, "Şablonlar")
    sureler, tipler = deneme_kontrolu(konular, gorunur)
    print(f"Final kontrolü{' (hızlı)' if HIZLI else ''}: {len(tum)} şablon sorusu ({len({q['parmak'] for q in tum})} benzersiz), "
          f"{DENEME} deneme; {time.time() - t0:.0f} sn")
    for b in F.KAPSAM["basliklar"]:
        print(f"  {b:4} " + "  ".join(f"{t} {sayac[(b, t)]}" for t in F.ara.TIPLER))
    if gorunur is not None:
        print(f"  arayüzde final kapsamında görünen ders: {len(gorunur)} · soru üreten ders: {len({q['konu'] for q in tum})}")
    print(f"  deneme süresi: en uzun {max(sureler):.1f} sn · tipler {dict(tipler)}")
    if max(sureler) > 3:
        print(f"  UYARI: bir deneme {max(sureler):.1f} sn sürdü (hedef ≤ 3 sn)")
    if hatalar:
        print(f"\n{len(hatalar)} HATA:")
        for h in hatalar[:60]:
            print(" -", h[:300])
        sys.exit(1)
    print("Tüm final soruları geçti ✓")


if __name__ == "__main__":
    main()
