import { render } from 'preact';
import { useState, useEffect, useLayoutEffect, useRef, useMemo } from 'preact/hooks';
import D from './daten.json';
import './schriften.css';
import './stil.css';

/* ---------- Daten ---------- */
const BUECHER = { Gen: 'Genesis', Ex: 'Exodus', Lev: 'Levitikus', Dtn: 'Deuteronomium', '1 Kön': '1 Könige', Hiob: 'Hiob', Ps: 'Psalm', Spr: 'Sprüche', Jes: 'Jesaja', Hos: 'Hosea', Joel: 'Joel', Hab: 'Habakuk', Mal: 'Maleachi' };
const KURZ = { Präs: 'Präsens', Impf: 'Imperfekt', Fut: 'Futur', Aor: 'Aorist', Perf: 'Perfekt', Plpf: 'Plusquamperfekt', Akt: 'Aktiv', Med: 'Medium', Pass: 'Passiv', Ind: 'Indikativ', Imp: 'Imperativ', Konj: 'Konjunktiv', Opt: 'Optativ', Inf: 'Infinitiv', Ptz: 'Partizip', Nom: 'Nominativ', Gen: 'Genitiv', Dat: 'Dativ', Akk: 'Akkusativ', Vok: 'Vokativ', Sg: 'Singular', Pl: 'Plural', m: 'Maskulinum', f: 'Femininum', n: 'Neutrum', Komp: 'Komparativ', Sup: 'Superlativ', '1Sg': '1. Person Singular', '2Sg': '2. Person Singular', '3Sg': '3. Person Singular', '1Pl': '1. Person Plural', '2Pl': '2. Person Plural', '3Pl': '3. Person Plural' };
const lang = (f) => f.split(' ').map((x) => KURZ[x] || x).join(' ');
const buch = (s) => s.split('; ').map((x, i, a) => { const m = x.match(/^((?:\d )?[A-Z][a-zä-ö]+) (.*)$/); return m ? (BUECHER[m[1]] || m[1]) + ' ' + m[2] : x; }).join('; ');

const W = []; // alle Wörter mit Kapitel, Vers, Lemma
D.verse.forEach(([c, v, von], i) => {
  const bis = i + 1 < D.verse.length ? D.verse[i + 1][2] : D.woerter.length;
  for (let k = von; k < bis; k++) { const [t, l, f, g, fl] = D.woerter[k]; W.push({ i: k, t, l, form: D.formen[f], g: g ? D.bedeutungen[g - 1] : D.lemmata[l][1], rare: !!g, zitat: !!(fl & 1), absatz: !!(fl & 2), c, v, erst: k === von }); }
});
const blank = (t) => t.replace(/[,.·;()\[\]—]/g, '');
const LEM = D.lemmata.map(([kopf, de], i) => ({ i, kopf, de, id: kopf.split(/[, ]/)[0], stellen: [] }));
W.forEach((w) => LEM[w.l].stellen.push(w.i));
const LEMID = new Map(LEM.map((l) => [l.id, l]));
const ZIT = D.zitate.map(([ref, at, a, b, text], i) => ({ i, ref, at, a, b, text, c: W[a].c }));
const ZITENDE = new Map(ZIT.map((z) => [z.b, z]));
const SEC = D.abschnitte.map(([von, titel], i) => {
  const ende = i + 1 < D.abschnitte.length ? D.abschnitte[i + 1][0] : W.length;
  const seen = new Set(); const rare = [];
  for (let k = von; k < ende; k++) if (W[k].rare && !seen.has(W[k].l)) { seen.add(W[k].l); rare.push(k); }
  const a = W[von], z = W[ende - 1];
  return { i, von, ende, titel, c: a.c, v: a.v, ref: a.c + ',' + a.v, bereich: a.c + ',' + a.v + '–' + (z.c === a.c ? '' : z.c + ',') + z.v, rare };
});
const KAP = Array.from({ length: 16 }, (_, k) => ({ c: k + 1, sec: SEC.filter((s) => s.c === k + 1), vmax: Math.max(...D.verse.filter((x) => x[0] === k + 1).map((x) => x[1])) }));
const secOf = (i) => SEC.find((s) => i >= s.von && i < s.ende);
const erstes = (c, v) => (D.verse.find((x) => x[0] === c && x[1] === v) || D.verse.find((x) => x[0] === c) || D.verse[0])[2];
const umfeld = (i, d1, d2) => { const s = []; for (let k = Math.max(0, i + d1); k < Math.min(W.length, i + d2); k++) s.push(W[k].t); return s.join(' '); };
const nurAlpha = (s) => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase().replace(/ς/g, 'σ').replace(/[’']/g, '');
const INDEX = LEM.map((l) => ({ l, gr: [nurAlpha(l.id), ...new Set(l.stellen.map((i) => nurAlpha(blank(W[i].t))))], de: nurAlpha([l.de, ...new Set(l.stellen.map((i) => W[i].g))].join(' ')).split(/[^a-z0-9ß]+/) }));
function suche(q) {
  const s = nurAlpha(q.trim()); if (!s) return [];
  const r = [];
  INDEX.forEach((x) => { const p = x.gr[0] === s || x.de.includes(s) ? 0 : x.gr.some((g) => g.startsWith(s)) || x.de.some((g) => g.startsWith(s)) ? 1 : s.length > 2 && (x.gr.some((g) => g.includes(s)) || x.de.some((g) => g.includes(s))) ? 2 : 9; if (p < 9) r.push([p, -x.l.stellen.length, x.l]); });
  return r.sort((a, b) => a[0] - b[0] || a[1] - b[1]).slice(0, 40).map((x) => x[2]);
}
const stelle = (q) => { const m = q.trim().match(/^(?:r[öo]m(?:er)?\.? ?)?(\d{1,2})(?:[,.: ]+(\d{1,2}))?$/i); if (!m) return null; const c = +m[1], v = +(m[2] || 1); return KAP[c - 1] && v >= 1 && v <= KAP[c - 1].vmax ? { c, v } : null; };

/* ---------- Speicher ---------- */
const KEY = 'roemerbrief';
const START = { farbe: 'auto', px: 0, breit: 'liste', schmal: 'tipp', gemerkt: [], gekonnt: [], ort: [1, 1] };
const lies = () => { try { return { ...START, ...JSON.parse(localStorage.getItem(KEY)) }; } catch { return START; } };
let S = lies(); const hoerer = new Set();
function setS(o) { S = { ...S, ...o }; try { localStorage.setItem(KEY, JSON.stringify(S)); } catch { /* privat */ } hoerer.forEach((f) => f()); }
function useS() { const [, f] = useState(0); useEffect(() => { const g = () => f((n) => n + 1); hoerer.add(g); return () => hoerer.delete(g); }, []); return S; }
addEventListener('storage', (e) => { if (e.key === KEY) { S = lies(); hoerer.forEach((f) => f()); } });
const umschalten = (feld, id) => setS({ [feld]: S[feld].includes(id) ? S[feld].filter((x) => x !== id) : [...S[feld], id] });

/* ---------- Adressen: #/5/12, #/5/12/w1234, #/3/4/z2, #/inhalt, #/zitate, #/wort/…, #/ueben/3 ---------- */
function route() {
  const p = decodeURIComponent(location.hash.replace(/^#\/?/, '')).split('/');
  if (['inhalt', 'zitate', 'wort', 'ueben'].includes(p[0])) return { seite: p[0], arg: p[1] || '' };
  const c = +p[0]; if (KAP[c - 1]) return { seite: 'lesen', c, v: +p[1] || 1, x: p[2] || '' };
  return { seite: 'lesen', c: S.ort[0], v: S.ort[1], x: '' };
}
const useMedia = (q) => { const m = useMemo(() => matchMedia(q), [q]); const [v, set] = useState(m.matches); useEffect(() => { const f = () => set(m.matches); m.addEventListener('change', f); return () => m.removeEventListener('change', f); }, [m]); return v; };
const geh = (h) => { if (location.hash === h) dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = h; };
const zuWort = (i) => `#/${W[i].c}/${W[i].v}/w${i}`;
const zuLemma = (l) => '#/wort/' + encodeURIComponent(l.id);

/* ---------- Bausteine ---------- */
const Gr = ({ s = 18, children, ...p }) => <span lang="grc" class="gr" style={{ fontSize: s }} {...p}>{children}</span>;
const Zu = ({ onClick }) => <button type="button" class="ico" aria-label="Schliessen" onClick={onClick}><svg width="18" height="18" viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 3l12 12M15 3L3 15" /></svg></button>;
const Wahl = ({ name, werte, wert, set }) => <div class="wahl" role="group" aria-label={name}>{werte.map(([k, l]) => <button type="button" class={'seg' + (k === wert ? ' sel' : '')} aria-pressed={k === wert} onClick={() => set(k)}>{l}</button>)}</div>;
const anzahl = (n) => n + (n === 1 ? ' Stelle' : ' Stellen');
const Merken = ({ l }) => { const s = useS(); const an = s.gemerkt.includes(l.id); return <button type="button" class={'haupt' + (an ? ' hell' : '')} aria-pressed={an} onClick={() => umschalten('gemerkt', l.id)}>{an ? 'Gemerkt' : 'Merken'}</button>; };

function Stellen({ l, max, hier }) {
  const [n, setN] = useState(max); useEffect(() => setN(max), [l, max]);
  return <div>{l.stellen.slice(0, n).map((i) => <a class={'stelle' + (i === hier ? ' cur' : '')} href={zuWort(i)}><span class="ref">{W[i].c},{W[i].v}</span><Gr>{umfeld(i, -3, 0)} <mark>{W[i].t}</mark> {umfeld(i, 1, 4)}</Gr></a>)}
    {l.stellen.length > n && <button type="button" class="mehr" onClick={() => setN(n + 60)}>Weitere anzeigen ({l.stellen.length - n})</button>}</div>;
}

function Anzeige({ breit, zu }) {
  const s = useS(); const feld = breit ? 'breit' : 'schmal'; const px = groesse(s, breit);
  return <div class="anzeige">
    <div class="kopf"><b>Anzeige</b><Zu onClick={zu} /></div>
    <div><div class="lab">Worterklärungen</div><Wahl name="Worterklärungen" wert={s[feld]} set={(k) => setS({ [feld]: k })} werte={breit ? [['liste', 'Am Rand'], ['tipp', 'Bei Klick'], ['aus', 'Aus']] : [['tipp', 'Antippen'], ['liste', 'Unter Text'], ['aus', 'Aus']]} /></div>
    <div class="zeile"><div class="lab">Schriftgrösse</div><div style={{ display: 'flex', gap: 8 }}>
      <button type="button" class="aa" aria-label="Kleiner" disabled={px <= 19} onClick={() => setS({ px: px - 2 })}>A</button><button type="button" class="aa" style={{ fontSize: 24 }} aria-label="Grösser" disabled={px >= 41} onClick={() => setS({ px: px + 2 })}>A</button></div></div>
    <div><div class="lab">Farben</div><Wahl name="Farben" wert={s.farbe} set={(k) => setS({ farbe: k })} werte={[['auto', 'Wie Gerät'], ['hell', 'Hell'], ['nacht', 'Nacht']]} /></div>
  </div>;
}
const groesse = (s, breit) => s.px || (breit ? 27 : 23);

/* ---------- Lesen ---------- */
function Text({ r, breit, wahl, setWahl, setZitat, setSec }) {
  const s = useS(); const box = useRef(); const px = groesse(s, breit); const modus = s[breit ? 'breit' : 'schmal'];
  const kap = KAP[r.c - 1];
  useLayoutEffect(() => {
    const b = box.current; let el;
    if (r.x) { el = b.querySelector(`[data-i="${r.x[0] === 'z' ? ZIT[+r.x.slice(1)]?.a : r.x.slice(1)}"]`); }
    el = el || (r.v > 1 && b.querySelector(`[data-i="${erstes(r.c, r.v)}"]`));
    const sprung = () => { if (!el) { b.scrollTop = 0; return; } const kopf = el.closest('[data-kopf]'); const ziel = kopf && !r.x && +el.dataset.i === +kopf.dataset.kopf ? kopf : el; b.scrollTop += ziel.getBoundingClientRect().top - b.getBoundingClientRect().top - (r.x ? 90 : 14); };
    sprung(); let da = true; document.fonts?.ready.then(() => da && sprung()); return () => { da = false; };
  }, [r]);
  useEffect(() => { // Leseort merken
    const b = box.current; let t;
    const f = () => { clearTimeout(t); t = setTimeout(() => {
      const oben = b.getBoundingClientRect().top; let i = null;
      for (const e of b.querySelectorAll('[data-erst]')) { if (e.getBoundingClientRect().bottom > oben + 4) { i = +e.dataset.i; break; } }
      if (i === null) return; if (b.scrollTop < 5) i = erstes(r.c, 1);
      setS({ ort: [W[i].c, W[i].v] });
      const linie = oben + b.clientHeight * 0.35; let m = i; for (const e of b.querySelectorAll('[data-erst]')) { if (e.getBoundingClientRect().top > linie) break; m = +e.dataset.i; }
      setSec(secOf(b.scrollTop < 5 ? i : m).i);
    }, 200); };
    f(); b.addEventListener('scroll', f, { passive: true }); return () => { clearTimeout(t); b.removeEventListener('scroll', f); };
  }, [r]);
  const tasten = (e) => {
    const i = e.target.dataset?.i; if (i === undefined || !/^Arrow(Left|Right)$/.test(e.key)) return;
    const el = box.current.querySelector(`[data-i="${+i + (e.key === 'ArrowRight' ? 1 : -1)}"]`); if (!el) return;
    e.preventDefault(); setWahl(+el.dataset.i); el.focus(); el.scrollIntoView({ block: 'nearest' });
  };
  const nimm = (e) => { const el = e.target.closest('[data-i]'); if (!el) return; setWahl(+el.dataset.i); setTimeout(() => el.scrollIntoView({ block: 'nearest' }), 60); };
  const inhalt = useMemo(() => kap.sec.map((a) => {
    const abs = [[]]; for (let k = a.von; k < a.ende; k++) { if (W[k].absatz && abs[abs.length - 1].length) abs.push([]); abs[abs.length - 1].push(W[k]); }
    return { a, abs };
  }), [r.c]);
  return <main class="text sc" ref={box} onKeyDown={tasten} onClick={nimm}><div class="spalte">
    {inhalt.map(({ a, abs }) => <section key={a.i} data-kopf={a.von}>
      <h2>{a.titel}</h2>
      {abs.map((ws) => <p lang="grc" class="gr vers" style={{ fontSize: px }}>{ws.map((w) => {
        const z = ZITENDE.get(w.i);
        return <span class="nb" key={w.i}>{w.erst && <span class="vn">{w.v}</span>}<button type="button" data-i={w.i} data-erst={w.erst ? '' : undefined} title={breit && modus !== 'aus' ? w.g : undefined} class={'w' + (w.rare && modus !== 'aus' ? ' rare' : '') + (w.zitat ? ' q' : '') + (wahl === w.i ? ' on' : '')}>{w.t}</button>{z && <button type="button" class="chip" onClick={(e) => { e.stopPropagation(); setZitat(z.i); }}>{z.at.split('; ')[0]}{z.at.includes(';') ? ' …' : ''}</button>}</span>;
      })}</p>)}
      {!breit && modus === 'liste' && <div class="unten">{a.rare.map((i) => <div><Gr s={17}>{LEM[W[i].l].kopf}</Gr> <span class="mut">{istVerb(W[i]) ? W[i].form : ''}</span> {W[i].g}</div>)}</div>}
    </section>)}
    <div class="blaettern">{r.c > 1 ? <a class="hell" href={`#/${r.c - 1}/1`}>Kapitel {r.c - 1}</a> : <span />}{r.c < 16 ? <a class="hell" href={`#/${r.c + 1}/1`}>Kapitel {r.c + 1}</a> : <span />}</div>
  </div></main>;
}
const istVerb = (w) => /^(Präs|Impf|Fut|Aor|Perf|Plpf)/.test(w.form);

const WortInfo = ({ i, breit, zu }) => { const w = W[i], l = LEM[w.l]; return <div class="info">
  <div class="kopf"><Gr s={breit ? 34 : 27} style={{ fontSize: breit ? 34 : 27, lineHeight: 1.2 }}>{l.kopf}</Gr>{!breit && <Zu onClick={zu} />}</div>
  <div class="bed">{w.g}</div>
  <div class="mut" style={{ marginTop: 6 }}>Im Text: <Gr s={19} style={{ fontSize: 19, color: 'var(--ink)' }}>{blank(w.t)}</Gr>{w.form && <> {lang(w.form)}</>}</div>
  <div class="knoepfe"><Merken l={l} />{(!breit || l.stellen.length > 8) && <a class="haupt hell" href={zuLemma(l)}>{breit ? 'Alle ' : ''}{anzahl(l.stellen.length)}</a>}</div>
  {breit && <><h3>{anzahl(l.stellen.length)} im Römerbrief</h3><Stellen l={{ ...l, stellen: l.stellen.slice(0, 8) }} max={8} hier={i} /></>}
</div>; };
const ZitatInfo = ({ z, zu }) => <div class="info">
  <div class="kopf"><b style={{ fontSize: 22, lineHeight: 1.25 }}>{buch(z.at)}</b><Zu onClick={zu} /></div>
  <div class="mut">zitiert in Römer {z.ref}</div>
  <p lang="grc" class="gr" style={{ fontWeight: 700, fontSize: 21, lineHeight: 1.45, margin: '12px 0' }}>{z.text}</p>
  <div class="mut" style={{ fontSize: 15 }}>Paulus zitiert meist nach der Septuaginta, oft frei oder mit Abweichungen. Zählung nach dem hebräischen Text.</div>
</div>;

/* ---------- Inhalt, Suche, Wort, Üben ---------- */
function Treffer({ q, fertig }) {
  const st = stelle(q); const t = useMemo(() => suche(q), [q]);
  return <div>{st && <a class="row" onClick={fertig} href={`#/${st.c}/${st.v}`}><b>Römer {st.c},{st.v}</b><span class="mut">öffnen</span></a>}
    {t.map((l) => <a class="row" onClick={fertig} href={zuLemma(l)}><Gr s={19}>{l.kopf}</Gr><span class="mut" style={{ flex: 1 }}>{l.de}</span><b style={{ fontSize: 14 }}>{l.stellen.length}×</b></a>)}
    {!st && !t.length && <div class="row mut">Nichts gefunden.</div>}</div>;
}
const Suchfeld = ({ q, setQ }) => <input type="search" id="suche" aria-label="Wort oder Stelle suchen" placeholder="Wort oder Stelle, z. B. Glaube, 8,28" autocomplete="off" autocapitalize="off" spellcheck={false} value={q} onInput={(e) => setQ(e.target.value)} />;

function Inhalt({ tab }) {
  const [q, setQ] = useState(''); const [c, setC] = useState(S.ort[0]);
  const zit = ZIT.filter((z) => z.c === c);
  return <div class="seite sc"><h1>Der Römerbrief</h1><Suchfeld q={q} setQ={setQ} />
    {q.trim() ? <Treffer q={q} /> : <>
      <Wahl name="Verzeichnis" wert={tab} set={(k) => { location.replace('#/' + k); }} werte={[['inhalt', 'Abschnitte'], ['zitate', 'AT-Zitate']]} />
      <div class="kapitel">{KAP.map((k) => <button type="button" class={k.c === c ? 'sel' : ''} aria-label={'Kapitel ' + k.c} aria-pressed={k.c === c} onClick={() => setC(k.c)}>{k.c}</button>)}</div>
      <h2>Kapitel {c}</h2>
      {tab === 'inhalt' ? KAP[c - 1].sec.map((a) => <a class="eintrag" href={`#/${a.c}/${a.v}`}><span class="ref">{a.ref}</span><span>{a.titel}</span></a>)
        : zit.length ? zit.map((z) => <a class="eintrag" href={`#/${z.c}/${W[z.a].v}/z${z.i}`}><span class="ref">{z.ref}</span><span>{z.at}</span></a>) : <p class="mut">In diesem Kapitel steht kein wörtliches Zitat.</p>}
      <p class="fuss"><a href="lizenzen.html">Über diese Ausgabe, Abkürzungen, Lizenzen</a></p></>}
  </div>;
}
function WortSeite({ id, breit }) {
  const l = LEMID.get(id); if (!l) return <div class="seite"><h1>Wort nicht gefunden</h1><a href="#/inhalt">Zum Inhalt</a></div>;
  const andere = [...new Set(l.stellen.map((i) => W[i].g))].filter((g) => g !== l.de);
  return <div class="wort sc"><div class="band"><div class="spalte"><button type="button" class="zurueck" onClick={() => (history.length > 1 ? history.back() : geh('#/'))}><svg width="10" height="16" viewBox="0 0 10 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 2L2 8l6 6" /></svg>Zurück</button>
    <h1 lang="grc" class="gr">{l.kopf}</h1><div class="bed">{l.de}</div>{andere.length > 0 && <div style={{ marginTop: 6 }}>Im Zusammenhang auch: {andere.join(' / ')}</div>}</div></div>
    <div class="spalte" style={{ padding: '20px 24px 40px' }}><Merken l={l} /><h2 style={{ marginTop: 24 }}>{anzahl(l.stellen.length)} im Römerbrief</h2><Stellen l={l} max={60} /></div></div>;
}
const stapel = (k, s) => k === 'gemerkt' ? s.gemerkt.map((id) => LEMID.get(id)).filter(Boolean).map((l) => l.stellen.find((i) => W[i].rare) ?? l.stellen[0]) : SEC[+k]?.rare || [];
const gekonntIn = (ks, s) => ks.filter((i) => s.gekonnt.includes(LEM[W[i].l].id)).length;
function StapelListe({ cur }) {
  const s = useS(); const zeile = (k, titel, unter) => { const ks = stapel(k, s); return <a class={'row' + (String(cur) === String(k) ? ' cur' : '')} href={'#/ueben/' + k}>{unter && <span class="ref2">{unter}</span>}<span style={{ flex: 1 }}>{titel}</span><b class="zahl">{gekonntIn(ks, s)}/{ks.length}</b></a>; };
  return <>{zeile('gemerkt', 'Gemerkte Wörter', '')}{SEC.map((a) => zeile(a.i, a.titel, a.ref))}</>;
}
function Karten({ k, breit }) {
  const s = useS(); const alle = stapel(k, s); const id = (i) => LEM[W[i].l].id;
  const offenVon = () => stapel(k, S).filter((i) => !S.gekonnt.includes(id(i)));
  const [reihe, setReihe] = useState(offenVon); const [auf, setAuf] = useState(false);
  const w = reihe.length ? W[reihe[0]] : null; const fertig = gekonntIn(alle, s);
  const titel = k === 'gemerkt' ? 'Gemerkte Wörter' : 'Wörter zu ' + SEC[+k].bereich;
  const weiter = (kann) => { const [a, ...rest] = reihe; if (kann) { if (!S.gekonnt.includes(id(a))) setS({ gekonnt: [...S.gekonnt, id(a)] }); setReihe(rest); } else setReihe([...rest, a]); setAuf(false); };
  return <div class="ueben"><div class="karten">
    {!breit && <a class="zurueck" href="#/ueben">Alle Stapel</a>}
    <div class="zeile"><h1>{titel}</h1><span class="mut">{fertig} von {alle.length} gekonnt</span></div>
    <div class="balken" aria-hidden="true"><i style={{ width: (alle.length ? (100 * fertig) / alle.length : 0) + '%' }} /></div>
    {w ? <><button type="button" class="karte" onClick={() => setAuf(!auf)}>
      <Gr class="gr gross">{blank(w.t)}</Gr><Gr class="gr ctx">{w.c},{w.v}: {umfeld(w.i, -2, 4)}</Gr>
      {auf ? <span class="loes"><b>{w.g}</b><Gr s={22}>{LEM[w.l].kopf}</Gr>{w.form && <span class="ctx">{lang(w.form)}</span>}</span> : <span>{breit ? 'Klicken' : 'Antippen'} zum Aufdecken</span>}</button>
      <div class="knoepfe" style={{ margin: 0 }}><button type="button" class="haupt hell" onClick={() => weiter(false)}>Nochmals</button><button type="button" class="haupt" onClick={() => weiter(true)}>Kann ich</button></div></>
      : <div class="ende"><b>{alle.length ? 'Alle Wörter sitzen.' : 'Noch keine Wörter gemerkt.'}</b><p>{alle.length ? 'Jetzt liest sich der Text ohne Nachschlagen.' : 'Wähle im Text ein Wort und dann «Merken».'}</p><a class="haupt" href={k === 'gemerkt' ? '#/' : `#/${SEC[+k].c}/${SEC[+k].v}`}>Zum Text</a>{alle.length > 0 && <button type="button" class="haupt hell" onClick={() => { const ids = alle.map(id); setS({ gekonnt: S.gekonnt.filter((x) => !ids.includes(x)) }); setReihe(alle); }}>Von vorn</button>}</div>}
  </div>{breit && <aside class="rand sc"><h3>Wortliste</h3>{alle.map((i) => { const kann = s.gekonnt.includes(id(i)); return <div class="listw"><div class="zeile"><Gr s={20}>{LEM[W[i].l].kopf}</Gr>{kann && <b class="zahl">Gekonnt</b>}</div>{kann && <div class="mut">{W[i].g}</div>}</div>; })}</aside>}</div>;
}

/* ---------- Rahmen ---------- */
function App() {
  const s = useS(); const breit = useMedia('(min-width: 1000px)'); const dunkel = useMedia('(prefers-color-scheme: dark)');
  const [r, setR] = useState(route); const [wahl, setWahl0] = useState(null); const [zitat, setZitat0] = useState(null); const [aa, setAa] = useState(false); const [sec, setSec] = useState(0); const [q, setQ] = useState(''); const [tab, setTab] = useState('a');
  const setWahl = (i) => { setWahl0(i); setZitat0(null); if (i !== null) { setAa(false); setSec(secOf(i).i); } };
  const setZitat = (i) => { setZitat0(i); setWahl0(null); setAa(false); };
  const lade = () => { const n = route(); setR(n); setAa(false); if (n.seite === 'lesen') { if (n.x[0] === 'w' && W[+n.x.slice(1)]) setWahl(+n.x.slice(1)); else if (n.x[0] === 'z' && ZIT[+n.x.slice(1)]) setZitat(+n.x.slice(1)); else { setWahl0(null); setZitat0(null); } setSec(secOf(erstes(n.c, n.v)).i); } };
  useEffect(() => { lade(); addEventListener('hashchange', lade); return () => removeEventListener('hashchange', lade); }, []);
  const nacht = s.farbe === 'nacht' || (s.farbe === 'auto' && dunkel);
  useEffect(() => { document.documentElement.className = nacht ? 'nacht' : ''; document.querySelector('meta[name=theme-color]').content = nacht ? '#17131a' : breit ? '#6a1b4d' : '#ffffff'; }, [nacht, breit]);
  useEffect(() => { document.title = (r.seite === 'lesen' ? `Römer ${r.c}` : r.seite === 'wort' ? r.arg : r.seite === 'ueben' ? 'Wörter üben' : 'Inhalt') + ', griechische Leseausgabe'; }, [r]);
  useEffect(() => { const f = (e) => { if (e.key === 'Escape') { setAa(false); setQ(''); } }; addEventListener('keydown', f); return () => removeEventListener('keydown', f); }, []);
  const lesen = r.seite === 'lesen'; const zu = () => { setWahl0(null); setZitat0(null); };
  const text = lesen && <Text key={r.c} {...{ r, breit, wahl, setWahl, setZitat, setSec }} />;
  if (!breit) return <div class="app schmal">
    {lesen && <header><a href="#/inhalt">Römer {r.c}<svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true"><path d="M3 5l4 4 4-4" /></svg></a><button type="button" class="ico" style={{ fontSize: 20, fontWeight: 600 }} aria-label="Anzeige einstellen" aria-expanded={aa} onClick={() => { zu(); setAa(!aa); }}>Aa</button></header>}
    {text}
    {(r.seite === 'inhalt' || r.seite === 'zitate') && <Inhalt tab={r.seite} />}
    {r.seite === 'wort' && <WortSeite key={r.arg} id={r.arg} />}
    {r.seite === 'ueben' && (r.arg && (r.arg === 'gemerkt' || SEC[+r.arg]) ? <Karten key={r.arg} k={r.arg} /> : <div class="seite sc"><h1>Wörter üben</h1><p class="mut" style={{ margin: 0 }}>Übe die seltenen Wörter eines Abschnitts, bevor du ihn liest.</p><div><StapelListe /></div></div>)}
    {lesen && wahl !== null && <div class="blatt sc"><WortInfo i={wahl} zu={zu} /></div>}
    {lesen && zitat !== null && <div class="blatt sc"><ZitatInfo z={ZIT[zitat]} zu={zu} /></div>}
    {lesen && aa && <div class="blatt"><Anzeige zu={() => setAa(false)} /></div>}
    <nav>{[['#/', 'Lesen', lesen], ['#/inhalt', 'Inhalt', r.seite === 'inhalt' || r.seite === 'zitate'], ['#/ueben', 'Wörter', r.seite === 'ueben' || r.seite === 'wort']].map(([h, l, an]) => <a href={h} aria-current={an ? 'page' : undefined}>{l}</a>)}</nav>
  </div>;

  const ueben = r.seite === 'ueben'; const k = ueben && (r.arg === 'gemerkt' || (r.arg && SEC[+r.arg])) ? r.arg : String(sec);
  return <div class="app breit">
    <aside class="links"><h1><a href="#/">Der Römerbrief</a></h1>
      {ueben ? <div class="sc roll"><StapelListe cur={k} /></div> : <><div class="tabs">{[['a', 'Abschnitte'], ['z', 'AT-Zitate']].map(([x, l]) => <button type="button" class={'seg' + (tab === x ? ' cur' : '')} aria-pressed={tab === x} onClick={() => setTab(x)}>{l}</button>)}</div>
        <div class="sc roll">{tab === 'a' ? SEC.map((a) => <a class={'row' + (lesen && a.i === sec ? ' cur' : '')} href={`#/${a.c}/${a.v}`} onClick={() => geh(`#/${a.c}/${a.v}`)}><span class="ref" style={{ width: 42 }}>{a.ref}</span><span>{a.titel}</span></a>) : ZIT.map((z) => <a class={'row' + (zitat === z.i ? ' cur' : '')} href={`#/${z.c}/${W[z.a].v}/z${z.i}`}><span class="ref" style={{ width: 66 }}>{z.ref}</span><span>{z.at}</span></a>)}</div></>}
      <a class="fuss" href="lizenzen.html">Über diese Ausgabe</a></aside>
    <div class="rechts"><header><div class="tabs"><a class={'seg' + (lesen ? ' sel' : '')} href="#/">Lesen</a><a class={'seg' + (ueben ? ' sel' : '')} href="#/ueben">Wörter üben</a></div>
      <div class="suchbox"><Suchfeld q={q} setQ={setQ} />{q.trim() && <div class="treffer sc"><Treffer q={q} fertig={() => setQ('')} /></div>}</div>
      <button type="button" class="ico" style={{ fontSize: 20, fontWeight: 600 }} aria-label="Anzeige einstellen" aria-expanded={aa} onClick={() => setAa(!aa)}>Aa</button>{aa && <div class="popup"><Anzeige breit zu={() => setAa(false)} /></div>}</header>
      {ueben ? <Karten key={k} k={k} breit /> : r.seite === 'wort' ? <WortSeite key={r.arg} id={r.arg} breit /> : lesen ? <div class="lesen">{text}{(wahl !== null || zitat !== null || s.breit === 'liste') && <aside class="rand sc" aria-label="Worterklärung">
        {wahl !== null && <WortInfo i={wahl} breit />}{zitat !== null && <ZitatInfo z={ZIT[zitat]} zu={zu} />}
        {s.breit === 'liste' && <><h3>Worterklärungen zu {SEC[sec].bereich}</h3>{SEC[sec].rare.map((i) => <a class={'erkl' + (wahl !== null && W[wahl].l === W[i].l ? ' cur' : '')} href={zuWort(i)}><Gr>{LEM[W[i].l].kopf}</Gr> <span class="mut">{istVerb(W[i]) ? W[i].form : ''}</span> {W[i].g}</a>)}</>}</aside>}</div>
        : <Inhalt tab={r.seite} />}
    </div></div>;
}
render(<App />, document.getElementById('app'));
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
