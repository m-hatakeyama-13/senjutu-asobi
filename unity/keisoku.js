// ページの、読みこみ中の文字と、重さの確かめの数字。
// アドレスのうしろ：?n=40（式神をいつも40体にして、1秒のコマ数を出す）
function keisoku() {
  const n = +(new URLSearchParams(location.search).get('n') || 0), hyo = document.createElement('div'); hyo.id = 'keisoku'; document.body.appendChild(hyo);
  let F = null, hajime = 0, joutai = '読みこみ中…', kazu = 0, t0 = 0, ima = 0, osoi = 0, kieru = 0;
  const kaku = () => { hyo.style.display = hajime && !n ? 'none' : ''; hyo.innerText = hajime ? `始まるまで ${hajime.toFixed(1)}秒\n${n}体：1秒に ${ima || '…'}コマ\nいちばん遅いとき ${osoi || '…'}コマ` : joutai; };
  // 1秒ごとのコマ数。始まってすぐの2秒と、画面を隠していた間は数えない
  const koma = now => { if (document.hidden) { t0 = 0; } else if (now >= kieru) { if (!t0) { t0 = now; kazu = 0; } else { kazu++; if (now - t0 >= 1000) { ima = Math.round(kazu * 1000 / (now - t0)); osoi = osoi ? Math.min(osoi, ima) : ima; t0 = now; kazu = 0; kaku(); } } } requestAnimationFrame(koma); };
  // ?hakaru：描くものを1つずつ止めて、1秒のコマ数と、1コマの計算の時間を比べる（番号は Hakari.cs と同じ）
  const shiraberu = /[?&]hakaru/.test(location.search), TOMERU = ['そのまま', '文字と枠なし', '体力の棒なし', '景色と式神なし', '細かさ6割', 'ふちの直しなし', 'すきまの陰なし', '光のにじみなし', '影なし', '全部軽く', 'もう一度そのまま'];
  const hakaruZenbu = async () => {
    const R = requestAnimationFrame.bind(window), matsu = ms => new Promise(r => setTimeout(r, ms)), kekka = []; let keisan = 0, koma = 0;
    window.requestAnimationFrame = f => R(t => { const a = performance.now(); f(t); keisan += performance.now() - a; }); (function kazoeru() { koma++; R(kazoeru); })();
    hyo.style.display = ''; const kaku = shita => hyo.innerText = `重さしらべ（${innerWidth}×${innerHeight} 細かさ${devicePixelRatio}）\n${kekka.join('\n')}\n${shita}`;
    for (let i = 0; i < TOMERU.length; i++) {
      kaku(`測っています… ${i + 1}/${TOMERU.length}`); F('Tomeru', i % 10); await matsu(1200); keisan = koma = 0; const a = performance.now(); await matsu(2800); const ms = performance.now() - a;
      kekka.push(`${i + 1} ${TOMERU[i]}：${(koma * 1000 / ms).toFixed(1)}コマ（計算 ${(keisan / Math.max(1, koma)).toFixed(1)}ミリ秒）`);
    }
    kaku('終わりました。この画面の写真を送ってください'); window.__hakatta = kekka;
  };
  // 画面の細かさと、iPhone の下の線の所（使えない所）を知らせる
  const hakaru = document.createElement('div'); hakaru.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-bottom)'; document.body.appendChild(hakaru);
  const ookisa = () => F && F('Ookisa', `${Math.min(2, window.devicePixelRatio || 1)},${hakaru.offsetHeight}`);
  addEventListener('resize', ookisa); document.addEventListener('visibilitychange', () => { t0 = 0; kieru = performance.now() + 1000; }); kaku();
  return window.__K = {
    yomikomi: p => { if (!hajime) { joutai = `読みこみ中… ${Math.round(p * 100)}%`; kaku(); } },
    shippai: e => { joutai = '始められませんでした：' + e; kaku(); },
    // 最初の絵が出たところを「始まった」とする
    hajimaru: u => { F = (na, v) => u.SendMessage('Ba', na, v); ookisa(); if (n || shiraberu) F('Omosa', n || 40); requestAnimationFrame(() => requestAnimationFrame(() => { hajime = performance.now() / 1000; kieru = performance.now() + 2000; kaku(); if (shiraberu) hakaruZenbu(); else requestAnimationFrame(koma); })); },
    tanomu: (na, v) => F(na, v),
    joutai: () => ({ hajime, n, ima, osoi, joutai, game: window.__game || null }),
  };
}
