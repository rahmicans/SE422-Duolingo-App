// Final sınavı denemesi (Module 1–4 + ayrı puanlanan Homework 2 bölümü). Route/id/kayıt anahtarları "finalsinav".
// Deneme motoru ara-sinav.js'tedir (ayar kartı, süre, gezgin, işaretleme, otomatik teslim, sonuç); burada yalnızca finale özgü
// mod yapılandırması, HW2 puanlaması ve ayar sayfası var. Sorular sunucuda üretilir (final_sinav.py, /api/final-sinav);
// kapsam ve varsayılanlar static/final-kapsam.json'dan gelir. ara-sinav.js'ten SONRA yüklenir.

// HW2 görev ağırlıkları { A: 40, B: 35, C: 25 } (final-kapsam.json → hw2.gorevler)
const finalHw2Agirlik = () => Object.fromEntries(Object.values(FINAL_KAPSAM?.hw2?.gorevler || {}).map((g) => [g.gorev, g.agirlik]));

// HW2 puanı (100 üzerinden) = Σ görev ağırlığı × görevdeki başarı oranı. Sorusu olmayan görevin ağırlığı
// diğer görevlere oransal dağıtılır. sonuclar: [{ q: { gorev }, puan (0–1) }]. HW2 sorusu yoksa null.
function hw2Puan(sonuclar, agirlik) {
  const g = {};
  sonuclar.forEach((x) => { if (x.q.gorev in agirlik) (g[x.q.gorev] ||= []).push(x.puan); });
  const toplamW = Object.keys(agirlik).filter((k) => g[k]).reduce((t, k) => t + agirlik[k], 0);
  if (!toplamW) return null;
  const gorevler = Object.keys(agirlik).map((k) => {
    const l = g[k] || [];
    const oran = l.length ? l.reduce((a, b) => a + b, 0) / l.length : null;
    const etkin = l.length ? (100 * agirlik[k]) / toplamW : 0;
    return { gorev: k, n: l.length, oran, agirlik: agirlik[k], etkinAgirlik: etkin, katki: l.length ? etkin * oran : 0 };
  });
  return { puan: Math.round(gorevler.reduce((t, x) => t + x.katki, 0) * 10) / 10, gorevler };
}
const hw2Sonuclari = (sonuclar) => sonuclar.filter((x) => x.q.bolum === "hw2");

AS_MODLAR.finalsinav = {
  id: "finalsinav", ad: () => FINAL_MOD_ADI, ikon: "🎓", kapsam: () => KAPSAMLAR.final, api: "/api/final-sinav",
  ayarAnahtar: "finalSinavAyar", gorulenAnahtar: "gorulenFinal", sonucAnahtar: "finalSinavlar",
  varsayilan: () => ({ adet: FINAL_KAPSAM?.varsayilan?.adet || 30, sure: FINAL_KAPSAM?.varsayilan?.sure || 80, hw2Adet: FINAL_KAPSAM?.hw2?.adet ?? 12 }),
  // Ana bölüm ağırlıkları doğrudan kapsam haritasından (HW2 ağırlıklara girmez, ayrı bölüm)
  agirliklar: () => ({ yuzde: { ...(FINAL_KAPSAM?.agirliklar || {}) }, slayt: {} }),
  agirlikBasliklari: () => Object.keys(FINAL_KAPSAM?.agirliklar || {}),
  istekEk: (ayar) => ({ hw2Adet: ayar.hw2Adet ?? FINAL_KAPSAM?.hw2?.adet ?? 12 }),
  sorular: (y) => [...(y.sorular || []), ...(y.hw2 || [])],
  bolumAdi: (b) => (b === "hw2" ? "Homework 2 bölümü" : "Ana bölüm"),
  anaSonuclar: (sonuclar) => sonuclar.filter((x) => x.q.bolum !== "hw2"),
  kayitEk: (sonuclar) => {
    const h = hw2Puan(hw2Sonuclari(sonuclar), finalHw2Agirlik());
    if (!h) return {};
    return { hw2: { puan: h.puan, n: hw2Sonuclari(sonuclar).length,
      gorevler: Object.fromEntries(h.gorevler.filter((g) => g.n).map((g) => [g.gorev, Math.round(100 * g.oran)])) } };
  },
  gecmisEk: (s) => (s.hw2 ? ` · HW2 ${s.hw2.puan}/100` : ""),
  sonucEk: (sonuclar, satir) => {
    const hs = hw2Sonuclari(sonuclar);
    const h = hw2Puan(hs, finalHw2Agirlik());
    if (!h) return "";
    const gorevler = h.gorevler.map((g) => (g.n
      ? satir(`Task ${g.gorev} <small>ağırlık %${Math.round(g.etkinAgirlik)}${Math.round(g.etkinAgirlik) !== g.agirlik ? ` (planlanan %${g.agirlik})` : ""}</small>`, Math.round(100 * g.oran), g.n)
      : `<div class="as-oran"><span>Task ${g.gorev}<small>soru yok, ağırlığı diğer görevlere dağıtıldı</small></span><span></span><b>—</b></div>`)).join("");
    return `<div class="kart"><h3>Homework 2 bölümü · <b>${h.puan}/100</b> puan</h3>
      <p class="sure-alt">Genel puandan ayrı. HW2 puanı = Σ görev ağırlığı × görevdeki başarı oranı (${hs.length} soru).</p>${gorevler}</div>`;
  },
};

const FS_ACIKLAMA = `
  <details class="kart as-aciklama">
    <summary>Bu sınav ne işe yarar?</summary>
    <ul class="as-maddeler">
      <li><span class="ikon">📚</span><span><b>Kapsam:</b> Module 1 (1.1–1.5), Module 2 (görselleştirme), Module 3 (lineer cebir, istatistik) ve Module 4 (tahmine dayalı modelleme). Homework 1 kavramları 1.2/1.4 başlıkları altında sorulur; SQL (kapsamı belirsiz) sorulmaz.</span></li>
      <li><span class="ikon">🧩</span><span><b>İki bölüm, tek süre:</b> Ana bölümün ardından ayrı bir Homework 2 bölümü gelir (Task A/B/C). Geri sayım tüm sınav için tektir.</span></li>
      <li><span class="ikon">💯</span><span><b>İki puan:</b> Genel puan ana bölümden hesaplanır; Homework 2 bölümü görev ağırlıklarıyla (40/35/25) 100 üzerinden ayrı puanlanır.</span></li>
      <li><span class="ikon">⚖️</span><span><b>Ağırlıkları sen ayarlarsın:</b> Varsayılanlar final kapsam haritasından gelir; hocanın vurguladığı başlık varsa artır.</span></li>
    </ul>
    <p class="as-sinir">⚠️ Bu bir tahmin, gerçek sınav soruları değil. Module 3–4 ve Homework 2 için ders slaytı yok: sorular hocanın notebook'larından ve ödev metninden özetlenen içerikten üretilir (slayt dışı).</p>
  </details>`;

function finalSinavSayfasiCiz() {
  asMod = AS_MODLAR.finalsinav;
  document.title = `${FINAL_MOD_ADI} · SE 422`;
  if (!FINAL_KAPSAM) {
    $("#sayfa").innerHTML = `<div class="sayfa"><h1 class="sayfa-baslik">🎓 ${FINAL_MOD_ADI}</h1><div class="kart"><p>Final kapsam haritası yükleniyor…</p></div></div>`;
    return;
  }
  const ayar = asAyar();
  const v = FINAL_KAPSAM.agirliklar || {};
  const gorevler = Object.values(FINAL_KAPSAM.hw2?.gorevler || {});
  $("#sayfa").innerHTML = `<div class="sayfa">
    <div class="kahraman">${maskot("normal", 110)}
      <div><h1 class="sayfa-baslik">🎓 ${FINAL_MOD_ADI}</h1>
      <p class="sayfa-aciklama">Finalin provası: Module 1–4 konularından süreli bir deneme ve ardından ayrı puanlanan Homework 2 bölümü.</p></div></div>
    ${FS_ACIKLAMA}
    ${asAyarKartiHtml(ayar, {
      adetYazi: "Ana bölüm soru sayısı",
      alan: `<label>Homework 2 soru sayısı <input type="number" id="as-hw2" min="0" max="40" value="${ayar.hw2Adet}"></label>`,
      agirlikAlt: (b) => `varsayılan %${v[b] ?? 0}`,
      not: `Varsayılan ağırlıklar final kapsam haritasından (final-kapsam.json) gelir. Homework 2 bölümü bu ağırlıklara girmez: sorular görevlere
        ${gorevler.map((g) => `Task ${g.gorev} ${g.adet}`).join(" / ")} oranında dağıtılır ve ${gorevler.map((g) => g.agirlik).join("/")} ağırlıkla 100 üzerinden ayrı puanlanır.`,
    })}
    ${asGecmisHtml()}
  </div>`;
  asAyarBagla();
}

if (sayfa === "finalsinav") yenile();
