// Extrait les sept projets de portfolio-marketing.html pour la page marketing.html :
//   univers/expos.js (français) et univers/expos.en.js (anglais), même structure dans les deux langues.
// Usage : serveur local à la racine du site, puis  node tools/build-expos.js [http://127.0.0.1:8765] [fr|en]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const BASE = process.argv[2] || 'http://127.0.0.1:8765', SEULE = process.argv[3], SORTIE = process.env.SORTIE || path.join(__dirname, '../univers');
(async () => {
  const b = await chromium.launch();
  for (const lang of ['fr', 'en'].filter(l => !SEULE || l == SEULE)) {
    const p = await b.newPage();
    await p.addInitScript(l => localStorage.setItem('pf-lang', l), lang);
    await p.goto(BASE + '/portfolio-marketing.html', { waitUntil: 'domcontentloaded' });
    await p.waitForTimeout(900);
    const data = await p.evaluate(lang => {
      document.querySelectorAll('[data-lang-show]').forEach(e => { if (e.dataset.langShow != lang) e.remove(); });
      const txt = e => { if (!e) return ''; const c = e.cloneNode(true); c.querySelectorAll('br').forEach(x => x.replaceWith(' ')); return c.textContent.replace(/[ \t\r\n]+/g, ' ').trim(); };
      const lignes = e => [...e.querySelectorAll('p,li')].filter(x => !x.closest('svg,.pf-refs,.ex-salle-n') && !x.matches('.ex-salle-n') && !x.querySelector('p,li')).map(txt).filter(Boolean);
      const images = e => [...new Set([...e.querySelectorAll('img')].map(i => i.getAttribute('src').replace(/\?.*$/, '')))];
      return [...document.querySelectorAll('article.pf-case')].map(a => {
        const pre = a.querySelector('.ex-preface');
        const blocs = [...a.querySelectorAll('.ex-mur,.ex-salle,.ex-epilogue')].map(s => {
          const type = s.className.match(/ex-(mur|salle|epilogue)/)[1];
          const parts = type == 'salle'
            ? [{ t: txt(s.querySelector('.ex-salle-titre')), p: lignes(s.querySelector('.ex-cartel') || s) }]
            : [...s.children].filter(x => !x.matches('.pf-refs')).map(x => ({ t: txt(x.querySelector('.pf-star-lbl')), p: lignes(x) })).filter(x => x.t || x.p.length);
          return { type, parts, imgs: type == 'salle' ? images(s.querySelector('.ex-hand') || s) : [] };
        });
        return { id: a.id, cat: txt(pre.querySelector('.pf-case-kicker')), titre: txt(pre.querySelector('.pf-card-title')), resume: txt(pre.querySelector('.pf-case-lead')),
          stats: [...pre.querySelectorAll('.pf-case-figs > div')].map(d => [txt(d.querySelector('.pf-stat-val')), txt(d.querySelector('.pf-stat-lbl'))]),
          tags: [...pre.querySelectorAll('.pf-tag')].map(txt), source: txt(a.querySelector('.pf-case-source')), note: txt(a.querySelector('.pf-case-note')), blocs,
          refs: [...a.querySelectorAll('.pf-refs-list li')].map(l => { const k = l.querySelector('a'), c = l.cloneNode(true); c.querySelectorAll('a').forEach(x => x.remove()); return k ? [txt(c), txt(k), k.getAttribute('href')] : [txt(c)]; }) };
      });
    }, lang);
    fs.writeFileSync(path.join(SORTIE, lang == 'fr' ? 'expos.js' : 'expos.en.js'), (lang == 'fr' ? 'window.EXPOS=' : 'window.EXPOS_EN=') + JSON.stringify(data, null, 1) + ';\n');
    console.log(lang, data.length, 'projets');
    await p.close();
  }
  await b.close();
})();
