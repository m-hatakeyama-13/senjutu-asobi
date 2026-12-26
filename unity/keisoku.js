// 数字の表示とボタン。Unity 版と Web 版で同じものを使い、同じ測り方にする。
// アドレスのうしろ：?n=40（体の数）&v=chikaku（近くで見る）&ui=0（ボタンを出さない）&suji=0（数字を出さない）
function keisoku(namae) {
  const q = new URLSearchParams(location.search), $ = (t, id) => { const e = document.createElement(t); e.id = id; document.body.appendChild(e); return e; };
  const hyo = $('div', 'keisoku'), botan = $('div', 'botan'); let F = null, n = +(q.get('n') || 1), v = q.get('v') || 'chikaku', hajime = 0, joutai = '読みこみ中…', kazu = 0, t0 = 0, ima = 0, osoi = 0, kieru = 0;
  if (q.get('ui') === '0') botan.style.display = 'none';
  const kaku = () => { hyo.innerHTML = '<b></b><span></span>'; hyo.firstChild.textContent = namae; hyo.lastChild.innerText = hajime && q.get('suji') === '0' ? '' : hajime ? `始まるまで ${hajime.toFixed(1)}秒\n${n}体：1秒に ${ima || '…'}コマ\nいちばん遅いとき ${osoi || '…'}コマ` : joutai; };
  const osu = (moji, on, f) => { const b = document.createElement('button'); b.type = 'button'; b.textContent = moji; b.className = on ? 'on' : ''; b.onclick = f; botan.appendChild(b); };
  const narabe = () => { botan.replaceChildren(); osu('1体', n === 1, () => kaeru(1, v)); osu('40体', n === 40, () => kaeru(40, v)); osu('近くで見る', v === 'chikaku', () => kaeru(n, 'chikaku')); osu('いつもの角度', v === 'tooku', () => kaeru(n, 'tooku')); const a = document.createElement('a'); a.href = '../'; a.textContent = 'もどる'; botan.appendChild(a); };
  const kaeru = (nn, vv) => { if (nn !== n || !kaeru.sumi) F.narabu(nn); F.miru(vv); kaeru.sumi = true; n = nn; v = vv; ima = osoi = 0; kieru = performance.now() + 1500; kazu = 0; t0 = 0; narabe(); kaku(); };
  // 1秒ごとのコマ数。切りかえてすぐの1.5秒は数えない。画面を隠していた間も数えない
  const koma = now => { if (document.hidden) { t0 = 0; } else if (now >= kieru) { if (!t0) { t0 = now; kazu = 0; } else { kazu++; if (now - t0 >= 1000) { ima = Math.round(kazu * 1000 / (now - t0)); osoi = osoi ? Math.min(osoi, ima) : ima; t0 = now; kazu = 0; kaku(); } } } requestAnimationFrame(koma); };
  kaku();
  const K = {
    yomikomi: p => { if (!hajime) { joutai = `読みこみ中… ${Math.round(p * 100)}%`; kaku(); } },
    shippai: e => { joutai = '始められませんでした：' + e; kaku(); },
    // 最初の絵が出たところを「始まった」とする
    hajimaru: f => { F = f; kaeru(n, v); requestAnimationFrame(() => requestAnimationFrame(() => { hajime = performance.now() / 1000; kaku(); requestAnimationFrame(koma); })); },
    joutai: () => ({ namae, hajime, n, v, ima, osoi, joutai }),
  };
  document.addEventListener('visibilitychange', () => { t0 = 0; kieru = performance.now() + 1000; });
  return window.__K = K;
}
