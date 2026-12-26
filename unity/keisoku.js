// ページの、読みこみ中の文字と、重さの確かめの数字。
// アドレスのうしろ：?n=40（式神をいつも40体にして、1秒のコマ数を出す）
function keisoku() {
  const n = +(new URLSearchParams(location.search).get('n') || 0), hyo = document.createElement('div'); hyo.id = 'keisoku'; document.body.appendChild(hyo);
  let F = null, hajime = 0, joutai = '読みこみ中…', kazu = 0, t0 = 0, ima = 0, osoi = 0, kieru = 0;
  const kaku = () => { hyo.style.display = hajime && !n ? 'none' : ''; hyo.innerText = hajime ? `始まるまで ${hajime.toFixed(1)}秒\n${n}体：1秒に ${ima || '…'}コマ\nいちばん遅いとき ${osoi || '…'}コマ` : joutai; };
  // 1秒ごとのコマ数。始まってすぐの2秒と、画面を隠していた間は数えない
  const koma = now => { if (document.hidden) { t0 = 0; } else if (now >= kieru) { if (!t0) { t0 = now; kazu = 0; } else { kazu++; if (now - t0 >= 1000) { ima = Math.round(kazu * 1000 / (now - t0)); osoi = osoi ? Math.min(osoi, ima) : ima; t0 = now; kazu = 0; kaku(); } } } requestAnimationFrame(koma); };
  // 画面の細かさと、iPhone の下の線の所（使えない所）を知らせる
  const hakaru = document.createElement('div'); hakaru.style.cssText = 'position:fixed;visibility:hidden;height:env(safe-area-inset-bottom)'; document.body.appendChild(hakaru);
  const ookisa = () => F && F('Ookisa', `${Math.min(2, window.devicePixelRatio || 1)},${hakaru.offsetHeight}`);
  addEventListener('resize', ookisa); document.addEventListener('visibilitychange', () => { t0 = 0; kieru = performance.now() + 1000; }); kaku();
  return window.__K = {
    yomikomi: p => { if (!hajime) { joutai = `読みこみ中… ${Math.round(p * 100)}%`; kaku(); } },
    shippai: e => { joutai = '始められませんでした：' + e; kaku(); },
    // 最初の絵が出たところを「始まった」とする
    hajimaru: u => { F = (na, v) => u.SendMessage('Ba', na, v); ookisa(); if (n) F('Omosa', n); requestAnimationFrame(() => requestAnimationFrame(() => { hajime = performance.now() / 1000; kieru = performance.now() + 2000; kaku(); requestAnimationFrame(koma); })); },
    tanomu: (na, v) => F(na, v),
    joutai: () => ({ hajime, n, ima, osoi, joutai, game: window.__game || null }),
  };
}
