// 🎄 Christmas-Deal 2026 (SeriousZocking, 20.12.2026) – nur die Jahresabos günstiger, nur im ersten Jahr.
//    23.12.            → Banner „Ab morgen …“ (Ankündigung)
//    24.12. – 26.12.   → Banner „Jetzt …“, Jahresabo-Knöpfe zeigen den Aktionspreis und tragen den Code automatisch ein
//                        (Polar: ?discount_code=…, PayPal-Kaufseite: &code=…)
//    ab 27.12. 0 Uhr   → alles wieder normal (die Codes sind in Polar und im Worker ebenfalls abgelaufen)
//    Zeiten in deutscher Zeit. Vorschau zum Prüfen: ?xmas=ankuendigung bzw. ?xmas=deal an die Adresse hängen.
(() => {
  const ANK = Date.parse('2026-12-22T23:00:00Z'), START = Date.parse('2026-12-23T23:00:00Z'), ENDE = Date.parse('2026-12-26T23:00:00Z');
  const Y = {   // Polar-Jahresabo-Link → Abo, Code, Aktionspreis, Normalpreis
    polar_cl_gyofM1SbZ32DaP9GlF5ucqw8JYCKXMzSuC4L42WLhT4: { abo: 'pro', code: 'XMAS50', neu: 99.99, alt: 149.99 },
    polar_cl_7ysJV1cHtMXO3KO1k4haH2BdIv9iH3Y2QNZZ70bVy7v: { abo: 'twitch', code: 'XMAS50', neu: 99.99, alt: 149.99 },
    polar_cl_e4dkgJ2Ms81fz2KYfVT6O51FPcarc5qU5UvAX4M15Y2: { abo: 'bundle', code: 'XMAS80', neu: 169.99, alt: 249.99 },
    polar_cl_N7siWIjnahGFWtV35D4c75RaM8HxTddjGoYh419xALq: { abo: 'player', code: 'XMAS20', neu: 49.99, alt: 69.99 }
  };
  const vorschau = new URLSearchParams(location.search).get('xmas'), now = Date.now();
  const phase = vorschau === 'deal' ? 'deal' : vorschau === 'ankuendigung' ? 'ank' : now >= START && now < ENDE ? 'deal' : now >= ANK && now < START ? 'ank' : '';
  if (!phase) return;
  const en = /^en/i.test(document.documentElement.lang || '');
  const eur = p => en ? '€' + p.toFixed(2) : p.toFixed(2).replace('.', ',') + ' €';
  const T = en ? {
    ank: '<b>🎄 Christmas Deal starts tomorrow:</b> from 24 to 26 December every <b>yearly subscription</b> is cheaper – TikTok or Twitch Bundle <b>€99.99</b> instead of €149.99 for the first year.',
    deal: '<b>🎄 Christmas Deal – only until 26 December:</b> every <b>yearly subscription</b> is cheaper for the first year – TikTok or Twitch Bundle <b>€99.99</b> instead of €149.99, TikTok + Twitch <b>€169.99</b>, Gamer <b>€49.99</b>.',
    knopf: 'See prices', jahr: 'Yearly', paypal: 'PayPal · Yearly 🎄',
    spar: (n, a) => `🎄 Christmas Deal: ${eur(n)} for the first year, then ${eur(a)} / year – only until 26 December. The code is applied automatically.`
  } : {
    ank: '<b>🎄 Ab morgen Christmas-Deal:</b> Vom 24. bis 26. Dezember gibt es alle <b>Jahresabos</b> günstiger – TikTok oder Twitch Bundle im ersten Jahr für <b>99,99 €</b> statt 149,99 €.',
    deal: '<b>🎄 Christmas-Deal – nur bis 26.12.:</b> Alle <b>Jahresabos</b> im ersten Jahr günstiger – TikTok oder Twitch Bundle <b>99,99 €</b> statt 149,99 €, TikTok + Twitch <b>169,99 €</b>, Gamer <b>49,99 €</b>.',
    knopf: 'Zu den Preisen', jahr: 'Jahresabo', paypal: 'PayPal · Jahr 🎄',
    spar: (n, a) => `🎄 Christmas-Deal: ${eur(n)} im ersten Jahr, danach ${eur(a)} / Jahr – nur bis 26.12. Der Code wird automatisch eingetragen.`
  };
  const css = document.createElement('style');
  css.textContent = `.xmas-bar{position:relative;z-index:11;background:linear-gradient(90deg,#5a0610,#9b1020 50%,#5a0610);color:#fff;border-bottom:1px solid rgba(255,215,120,.45);opacity:0;transition:opacity .8s ease}
.xmas-bar.an{opacity:1}.xmas-bar .wrap{display:flex;gap:14px;align-items:center;justify-content:center;flex-wrap:wrap;padding:10px 16px;text-align:center;font-size:15px;line-height:1.45}
.xmas-bar b{color:#ffd778}.xmas-bar a{flex:none;background:#ffd778;color:#3a0308;font-weight:800;border-radius:99px;padding:6px 14px;text-decoration:none;font-size:14px}
.xmas-btn{border-color:#ffd778!important;box-shadow:0 0 0 1px rgba(255,215,120,.35),0 0 18px rgba(255,215,120,.25)}.xmas-btn s{opacity:.65;font-weight:600;margin-left:4px}
.savetxt.xmas{color:#ffd778!important}`;
  document.head.appendChild(css);
  const bar = document.createElement('div'); bar.className = 'xmas-bar';
  bar.innerHTML = `<div class="wrap"><span>${phase === 'deal' ? T.deal : T.ank}</span><a href="#${document.getElementById('plans') ? 'plans' : 'plaene'}">${T.knopf}</a></div>`;
  document.body.insertBefore(bar, document.body.firstChild);
  requestAnimationFrame(() => requestAnimationFrame(() => bar.classList.add('an')));
  if (phase !== 'deal') return;
  // Jahresabo-Knöpfe (Polar) auf den Aktionspreis umstellen und den Code mitgeben
  const polar = () => document.querySelectorAll('a[href*="buy.polar.sh/"]').forEach(a => {
    if (a.dataset.xmas) return; const u = new URL(a.href), d = Y[u.pathname.split('/').pop()]; if (!d) return;
    a.dataset.xmas = '1'; u.searchParams.set('discount_code', d.code); a.href = u.href; a.classList.add('xmas-btn');
    a.innerHTML = `🎄 ${T.jahr} ${eur(d.neu)} <s>${eur(d.alt)}</s>`;
    const st = a.parentNode && a.parentNode.querySelector('.savetxt'); if (st) { st.textContent = T.spar(d.neu, d.alt); st.classList.add('xmas'); }
  });
  // PayPal-Jahresknöpfe (werden erst nach /pay/config eingefügt) bekommen den Code für die PayPal-Kaufseite
  const CODE = { pro: 'XMAS50', twitch: 'XMAS50', bundle: 'XMAS80', player: 'XMAS20' };
  const pp = () => document.querySelectorAll('a[href*="paypal.html?"]').forEach(a => {
    if (a.dataset.xmas) return; const u = new URL(a.href, location.href); if (u.searchParams.get('z') !== 'y') return;
    const c = CODE[u.searchParams.get('abo')]; if (!c) return;
    a.dataset.xmas = '1'; u.searchParams.set('code', c); a.href = u.pathname + u.search; a.textContent = T.paypal; a.classList.add('xmas-btn');
  });
  const alles = () => { try { polar(); pp(); } catch (e) {} };
  alles(); new MutationObserver(alles).observe(document.body, { childList: true, subtree: true });
})();
