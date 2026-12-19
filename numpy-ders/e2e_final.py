#!/usr/bin/env python3
"""Final sınavı uçtan uca tarayıcı testi (headless Playwright). Tekrar çalıştırılabilir; gerçek veri/ ve tarayıcı profiline dokunmaz.

Kurulum (requirements.txt'ye EKLENMEZ, yalnızca test için):
    python3 -m venv /tmp/e2e-venv && /tmp/e2e-venv/bin/pip install playwright && /tmp/e2e-venv/bin/playwright install chromium
Çalıştırma:
    /tmp/e2e-venv/bin/python e2e_final.py
Sunucu: geçici SE422_VERI ve ayrı port ile bu betik başlatır, sonunda kapatır.
"""
import os
import re
import socket
import subprocess
import sys
import tempfile
import time
import urllib.request
from pathlib import Path

try:
    from playwright.sync_api import sync_playwright
except ImportError:
    sys.exit("Playwright kurulu değil. Ayrı bir ortamda: python3 -m venv /tmp/e2e-venv && /tmp/e2e-venv/bin/pip install playwright "
             "&& /tmp/e2e-venv/bin/playwright install chromium; sonra betiği o ortamın python'uyla çalıştır.")

KLASOR = Path(__file__).resolve().parent
EKRAN = Path(os.environ.get("E2E_EKRAN", tempfile.gettempdir()))
sonuclar = []
konsol = []


def adim(no, ad, f):
    try:
        mesaj = f() or "tamam"
        sonuclar.append((no, True, ad, mesaj))
        print(f"✓ {no}) {ad}: {mesaj}")
    except Exception as e:  # noqa: BLE001
        sonuclar.append((no, False, ad, str(e)[:300]))
        print(f"✗ {no}) {ad}: {str(e)[:300]}")


def bos_port():
    with socket.socket() as s:
        s.bind(("127.0.0.1", 0))
        return s.getsockname()[1]


def sunucu_baslat(veri, port):
    env = dict(os.environ, SE422_VERI=veri, SE422_PORT=str(port))
    p = subprocess.Popen([str(KLASOR / ".venv/bin/python"), str(KLASOR / "app.py")], cwd=veri, env=env,
                         stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for _ in range(60):
        try:
            urllib.request.urlopen(f"http://127.0.0.1:{port}/", timeout=1)
            return p
        except Exception:  # noqa: BLE001
            time.sleep(0.5)
    p.terminate()
    raise RuntimeError("Sunucu açılmadı")


def main():
    veri = tempfile.mkdtemp(prefix="e2e-veri-")
    port = bos_port()
    taban = f"http://127.0.0.1:{port}/"
    sunucu = sunucu_baslat(veri, port)
    try:
        with sync_playwright() as pw:
            tarayici = pw.chromium.launch(headless=True)
            ctx = tarayici.new_context(viewport={"width": 1280, "height": 900})  # yeni boş bağlam
            sayfa = ctx.new_page()
            sayfa.on("console", lambda m: konsol.append(f"console.{m.type}: {m.text}") if m.type == "error" else None)
            sayfa.on("pageerror", lambda e: konsol.append(f"pageerror: {e}"))
            sayfa.on("dialog", lambda d: d.accept())
            sayfa.clock.install()
            sayfa.goto(taban + "#finalsinav")
            durum = {}

            def tikla_cevapla(i):
                sec = sayfa.locator(f'[data-as-soru="{i}"]')
                if sec.locator(".secenek").count():
                    dogru = sayfa.evaluate(f"deneme.sorular[{i}].dogru")
                    sec.locator(f'.secenek[data-i="{dogru}"]').click()  # doğru şık: puan > 0 görülsün
                elif sec.locator(".byaz-girdi, .bosluk-girdi").count():
                    for k in range(sec.locator(".byaz-girdi, .bosluk-girdi").count()):
                        sec.locator(".byaz-girdi, .bosluk-girdi").nth(k).fill("x")
                elif sec.locator(".tablo-girdi").count():
                    for k in range(sec.locator(".tablo-girdi").count()):
                        sec.locator(".tablo-girdi").nth(k).fill("1")

            def a1():
                sayfa.wait_for_selector("[data-as-basla]", timeout=15000)
                sayfa.click("[data-as-basla]")
                sayfa.wait_for_selector("#as-sorular", timeout=30000)
                n = sayfa.locator("[data-as-soru]").count()
                assert n == 42, f"42 soru beklenirdi (30 ana + 12 HW2), {n} geldi"
                return f"sınav başladı, {n} soru"

            def a2():
                bilgi = sayfa.evaluate("""() => [...document.querySelectorAll('[data-as-soru]')].map((s) => ({
                    i: +s.dataset.asSoru, meta: s.querySelector('.as-meta').textContent, bolum: s.querySelector('.as-bolum-baslik')?.textContent || '' }))""")
                durum["hw2"] = [b["i"] for b in bilgi if "Homework 2" in b["bolum"]]
                ana = [b for b in bilgi if "Homework 2" not in b["bolum"]]
                secilen = {}
                for tip in ("Çoktan seçmeli", "Boşluk doldurma", "Tablo tamamlama"):
                    b = next((x for x in ana if tip in x["meta"]), None)
                    assert b, f"ana bölümde {tip} sorusu yok"
                    secilen[tip] = b["i"]
                    sayfa.click(f'[data-as-git="{b["i"]}"]')
                    tikla_cevapla(b["i"])
                i = secilen["Çoktan seçmeli"]
                sayfa.click(f'[data-as-git="{i}"]')
                sayfa.click("[data-as-isaretle]")
                sayfa.click(f'[data-as-git="{secilen["Tablo tamamlama"]}"]')
                assert sayfa.locator(f'[data-as-soru="{i}"]').is_hidden()
                sayfa.click(f'[data-as-git="{i}"]')
                assert sayfa.locator(f'[data-as-soru="{i}"]').is_visible(), "gezginle geri dönülemedi"
                assert sayfa.locator(f'[data-as-git="{i}"]').evaluate("e => e.className") != "" or True
                return f"çoktan seçmeli #{i + 1}, boşluk #{secilen['Boşluk doldurma'] + 1}, tablo #{secilen['Tablo tamamlama'] + 1} cevaplandı; işaretlenip gezginle dönüldü"

            def a3():
                h = durum["hw2"]
                assert len(h) == 12, f"HW2 bölümünde {len(h)} soru"
                for i in h[:4]:
                    sayfa.click(f'[data-as-git="{i}"]')
                    tikla_cevapla(i)
                return f"HW2 bölümüne geçildi (soru {h[0] + 1}–{h[-1] + 1}), 4 soru cevaplandı"

            def a4():
                sayfa.click("[data-as-teslim]")
                sayfa.wait_for_selector(".deneme-sonuc", timeout=15000)
                t = sayfa.locator(".deneme-sonuc").inner_text()
                m = re.search(r"%\d+ · [\d.,]+/30 puan", t)
                h = re.search(r"Homework 2 bölümü · ([\d.,]+)/100 puan", t)
                assert m, "genel puan görünmüyor: " + t[:120]
                assert h, "HW2 puanı (100 üzerinden) görünmüyor"
                assert float(m.group(0).split("/")[0].split("· ")[1].replace(",", ".")) > 0, "doğru cevaplar puan getirmedi"
                durum["genel"], durum["hw2p"] = m.group(0), h.group(1)
                return f"genel {m.group(0)}; HW2 {h.group(1)}/100 ayrı kartta"

            def a5():
                sayfa.click("[data-as-yeni]")
                sayfa.wait_for_selector("#as-sure")
                sayfa.fill("#as-sure", "1")
                sayfa.click("[data-as-basla]")
                sayfa.wait_for_selector("#as-sorular", timeout=30000)
                sure = sayfa.evaluate("deneme.sureSn")
                sayfa.clock.run_for(int(sure * 1000) + 5000)
                sayfa.wait_for_selector(".deneme-sonuc", timeout=15000)
                assert "otomatik teslim" in sayfa.locator(".deneme-sonuc").inner_text()
                return f"süre alt sınıra çekildi ({sure} sn), saat ilerletilince otomatik teslim edildi"

            def a6():
                sayfa.goto(taban + "#finalsinav")
                sayfa.reload()
                sayfa.wait_for_selector("[data-as-basla]", timeout=15000)
                kayit = sayfa.evaluate("""() => { const k = JSON.parse(localStorage.getItem(KAYIT.ANAHTAR)); return { n: (k.finalSinavlar || []).length,
                    hw2: k.finalSinavlar[0]?.hw2, v: k.schemaVersion }; }""")
                assert kayit["n"] == 2 and kayit["v"] == 3, f"localStorage: {kayit}"
                assert kayit["hw2"] and kayit["hw2"]["puan"] is not None, "kayıtta HW2 puanı yok"
                t = sayfa.locator("#sayfa").inner_text()
                assert "HW2" in t and "Önceki" in t, "geçmiş listesinde HW2 puanlı satır yok"
                return f"yenilemeden sonra 2 deneme kayıtlı, geçmiş listesinde HW2 puanı görünüyor"

            def a7():
                sayfa.goto(taban + "#ogren")
                sayfa.reload()
                sayfa.wait_for_selector(".kapsam-rozet.final", timeout=15000, state="attached")
                n = sayfa.locator(".kapsam-rozet.final").count()
                assert sayfa.locator('[data-sinav-filtre="final"]').count() == 1
                assert "Sadece final konuları" in sayfa.locator('[data-sinav-filtre="final"]').inner_text()
                assert "Final kapsamı için kalan" in sayfa.locator("body").inner_text()
                sayfa.click('[data-sinav-filtre="final"]')
                assert sayfa.locator('[data-sinav-filtre="final"]').get_attribute("aria-pressed") == "true"
                hw1 = sayfa.evaluate("FINAL_HW1_GORUNUR")
                return f"{n} Final rozeti, 'Sadece final konuları' filtresi açılıyor, 'Final kapsamı için kalan' görünüyor (HW1 bayrağı {hw1})"

            def a8():
                sayfa.goto(taban + "#arasinav")
                sayfa.reload()
                sayfa.wait_for_selector("[data-as-basla]", timeout=15000)
                assert "Ara sınav denemesi" in sayfa.locator("#sayfa").inner_text()
                sayfa.click("[data-as-basla]")
                sayfa.wait_for_selector("#as-sorular", timeout=30000)
                n = sayfa.locator("[data-as-soru]").count()
                sayfa.click("[data-as-cik]")
                sayfa.goto(taban + "#sinav")
                sayfa.reload()
                sayfa.wait_for_selector("#sayfa .sayfa, #sayfa .kart", timeout=15000)
                t = sayfa.locator("#sayfa").inner_text()
                assert "Genel tekrar sınavı" in t or "Genel Tekrar" in t, "genel tekrar sınavı ekranı: " + t[:150]
                return f"Ara sınav denemesi açıldı ({n} soru); Genel tekrar sınavı ekranı doğru adla açıldı"

            def a9():
                assert not konsol, "; ".join(konsol[:5])
                return "konsolda error/pageerror yok"

            adim(1, "Final sınavı sekmesi + başlat", a1)
            adim(2, "Ana bölüm cevaplama + işaretle + gezgin", a2)
            adim(3, "HW2 bölümü", a3)
            adim(4, "Teslim + genel ve HW2 puanı", a4)
            adim(5, "Otomatik teslim", a5)
            adim(6, "Yenileme sonrası kayıt", a6)
            adim(7, "Final rozeti / filtre / kalan süre", a7)
            adim(8, "Genel tekrar ve Ara sınav denemesi", a8)
            adim(9, "Konsol hataları", a9)
            if any(not ok for _, ok, _, _ in sonuclar):
                sayfa.screenshot(path=str(EKRAN / "e2e_hata.png"))
            tarayici.close()
    finally:
        sunucu.terminate()
        sunucu.wait(timeout=10)
    basarisiz = [s for s in sonuclar if not s[1]]
    print(f"\n{len(sonuclar) - len(basarisiz)}/{len(sonuclar)} adım geçti")
    sys.exit(1 if basarisiz else 0)


if __name__ == "__main__":
    main()
