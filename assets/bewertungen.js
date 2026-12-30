/* ⭐ Bewertungen auf seriousspawns.com (2026-12-12, by SeriousZocking)
   Zeigt die von SeriousZocking freigegebenen, echten Kundenbewertungen aus dem Programm (race.seriousspawns.com/reviews/public).
   Gibt es noch keine, bleibt der Abschnitt unsichtbar. */
(function () {
  var box = document.querySelector('[data-reviews]'); if (!box) return;
  var sec = box.closest('section') || box, lang = box.getAttribute('data-reviews') || 'de', en = lang !== 'de';
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function stars(n) { n = Math.max(0, Math.min(5, Math.round(n))); return '<span class="rv-st" aria-label="' + n + ' / 5">' + '★★★★★'.slice(0, n) + '<i>' + '★★★★★'.slice(0, 5 - n) + '</i></span>'; }
  var css = '.rv-sum{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin:-6px 0 18px;color:var(--mute,#9a9ab0)}.rv-st{color:#ffc94a;letter-spacing:2px;font-size:18px;white-space:nowrap}.rv-st i{font-style:normal;color:rgba(255,255,255,.18)}'
    + '.rv-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:14px}'
    + '.rv-card{background:var(--panel,#14141c);border:1px solid var(--line,#262634);border-radius:16px;padding:18px;display:flex;flex-direction:column;gap:10px;margin:0}'
    + '.rv-card.top{border-color:rgba(255,201,74,.55);box-shadow:0 0 22px rgba(255,201,74,.1)}.rv-card blockquote{margin:0;font-size:15.5px;line-height:1.5;color:var(--text,#ececf3);white-space:pre-wrap}'
    + '.rv-card figcaption{margin-top:auto;font-size:13.5px;color:var(--mute,#9a9ab0)}.rv-card figcaption b{color:var(--text,#ececf3)}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);
  // 🎮 Spiele & Mods (2026-12-30): eigener Block darunter, ebenfalls nur Freigegebenes
  fetch('https://race.seriousspawns.com/reviews/spiele', { mode: 'cors' }).then(function (r) { return r.json(); }).then(function (d) {
    var all = [], sp = (d && d.spiele) || {};
    Object.keys(sp).forEach(function (id) { (sp[id].list || []).forEach(function (r) { all.push({ r: r, g: sp[id] }); }); });
    if (!all.length) return;
    all.sort(function (a, b) { return (b.r.top - a.r.top) || ((b.r.lang === lang) - (a.r.lang === lang)) || String(b.r.t).localeCompare(String(a.r.t)); });
    var el = document.createElement('div'); el.innerHTML = '<h3 style="margin:26px 0 12px">' + (en ? 'Reviews of games and mods' : 'Bewertungen zu Spielen und Mods') + '</h3><div class="rv-grid">' + all.slice(0, 12).map(function (x) {
      return '<figure class="rv-card' + (x.r.top ? ' top' : '') + '"><b>' + (x.g.art === 'mod' ? '🧩 ' : '🎮 ') + esc(x.g.name) + '</b>' + stars(x.r.stars) + '<blockquote>„' + esc(x.r.text) + '“</blockquote><figcaption>— <b>' + esc(x.r.name) + '</b> · ' + esc(x.r.plattform) + '</figcaption></figure>';
    }).join('') + '</div>';
    box.parentNode.insertBefore(el, box.nextSibling); sec.hidden = false;
  }).catch(function () {});
  fetch('https://race.seriousspawns.com/reviews/public', { mode: 'cors' }).then(function (r) { return r.json(); }).then(function (d) {
    var list = (d && d.list) || []; if (!list.length) return;
    list = list.slice().sort(function (a, b) { return (b.top - a.top) || ((b.lang === lang) - (a.lang === lang)); }).slice(0, 12);
    var avg = (d.schnitt || 0), n = d.anzahl || list.length;
    var sum = '<div class="rv-sum">' + stars(avg) + '<span><b>' + String(avg).replace('.', en ? '.' : ',') + '</b> / 5 · ' + n + ' ' + (en ? (n === 1 ? 'review' : 'reviews') : (n === 1 ? 'Bewertung' : 'Bewertungen')) + '</span></div>';
    box.innerHTML = sum + '<div class="rv-grid">' + list.map(function (r) {
      return '<figure class="rv-card' + (r.top ? ' top' : '') + '">' + stars(r.stars) + '<blockquote>„' + esc(r.text) + '“</blockquote><figcaption>— <b>' + esc(r.name) + '</b> · ' + esc(r.plattform) + '</figcaption></figure>';
    }).join('') + '</div>';
    sec.hidden = false;
  }).catch(function () {});
})();
