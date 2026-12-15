// Grand Prix Ambition – Adventszeit: Adventskranz (ab 1. Advent, jede Woche eine Kerze mehr) und Adventskalender (1.–24.12., Türchen um 08:00)
(function () {
  'use strict';
  const TZ = 'Europe/Zurich';
  // ---------- Kalenderdaten (auch für Ticker und Kalender-Fenster in index.html) ----------
  const DOORS = [
    ['✨', 'Lichterkette am Start', 'Die Startlinie funkelt mit einer bunten Lichterkette.'],
    ['⛄', 'Schneemann', 'Am Wegrand steht ein Schneemann mit Rüeblinase und Besen.'],
    ['🐦', 'Vogelhäuschen', 'Meisen und ein Rotkehlchen picken am Vogelhäuschen.'],
    ['🕯️', 'Kerzen im Bauernhaus', 'In allen Fenstern des Bauernhauses brennen Kerzen.'],
    ['🥖', 'Grittibänze', 'Auf dem Brunnenrand sitzen frisch gebackene Grittibänze.'],
    ['🛷', 'Schlitten mit Geschenken', 'Ein Holzschlitten voller Geschenke wartet am Waldrand.'],
    ['⛸️', 'Eisläufer auf dem Teich', 'Auf dem zugefrorenen Teich drehen Eisläufer ihre Runden.'],
    ['🎅', 'Samichlaus', 'Der Samichlaus zieht mit Schmutzli und Esel über die Strecke.'],
    ['🦌', 'Rentiere', 'Bei den Steinböcken grasen Rentiere.'],
    ['🏠', 'Lebkuchenhaus', 'Auf einer Lichtung steht ein Lebkuchenhaus mit Zuckerguss-Dach.'],
    ['🌉', 'Lichterbogen an der Mühle', 'Ein Lichterbogen spannt sich über den Mühlebach.'],
    ['🧊', 'Iglu', 'Kinder bauen auf der Wiese einen Iglu.'],
    ['🌰', 'Marroni-Stand', 'Beim Ziel duftet es nach heissen Marroni.'],
    ['⭐', 'Sternsinger', 'Sternsinger ziehen mit ihrem leuchtenden Stern vorbei.'],
    ['🍬', 'Zuckerstangen', 'Zuckerstangen säumen ein Stück der Strecke.'],
    ['🎄', 'Weihnachtsbaum im Hof', 'Im Bauernhof steht ein geschmückter Weihnachtsbaum.'],
    ['🔥', 'Fackeln am Teich', 'Fackeln erleuchten das Teichufer.'],
    ['🌟', 'Krippe beim Stall', 'Beim Stall steht eine Krippe mit Ochs und Esel.'],
    ['🍷', 'Glühwein-Stand', 'Im Zielgelände dampft der Glühwein.'],
    ['🐴', 'Pferdeschlitten', 'Ein Pferdeschlitten mit Glöckchen dreht seine Runden.'],
    ['🏮', 'Laternen-Umzug', 'Die Fans im Zielgelände halten Laternen hoch.'],
    ['🎁', 'Geschenkberg', 'Unter einer Tanne auf der Spielwiese türmen sich Geschenke.'],
    ['🌠', 'Sternschnuppen', 'Am Abendhimmel ziehen Sternschnuppen vorbei.'],
    ['🎄', 'Christbaum im Ziel', 'Im Ziel leuchtet der grosse Christbaum – frohe Weihnachten! 🎆']
  ].map(([emoji, title, text], i) => ({ d: i + 1, emoji, title, text }));
  const parts = date => { const p = Object.fromEntries(new Intl.DateTimeFormat('en-GB', { timeZone: TZ, year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', hourCycle: 'h23' }).formatToParts(date).map(x => [x.type, x.value]));
    return { y: +p.year, m: +p.month, d: +p.day, h: +p.hour }; };
  // Zeitpunkt «Datum y-m-d, hh:00 Zürcher Zeit» als ISO (für den Ticker)
  const zurichISO = (y, m, d, h) => { const guess = Date.UTC(y, m - 1, d, h); const p = parts(new Date(guess)); const off = (Date.UTC(p.y, p.m - 1, p.d, p.h) - guess); return new Date(guess - off).toISOString(); };
  // Adventssonntage: 4. Advent = letzter Sonntag vor dem 25.12.
  const adventSundays = y => { const wd = new Date(Date.UTC(y, 11, 24)).getUTCDay(), a4 = 24 - wd; return [a4 - 21, a4 - 14, a4 - 7, a4].map(d => new Date(Date.UTC(y, 11, d))); };
  function state(date) {
    const p = parts(date), dayKey = Date.UTC(p.y, p.m - 1, p.d), suns = adventSundays(p.y), out = { doors: 0, candles: 0, chlausDay: false, christmas: false, wreath: false, year: p.y };
    if (p.m === 12) { out.doors = Math.min(24, p.d >= 25 ? 24 : (p.h >= 8 ? p.d : p.d - 1)); out.chlausDay = p.d === 8; out.christmas = p.d >= 24; }
    if (p.m === 11 || p.m === 12) { out.candles = suns.filter(s => s.getTime() <= dayKey).length; out.wreath = out.candles > 0; }
    out.sundays = suns.map(s => s.toISOString().slice(0, 10));
    return out;
  }
  // Tickermeldungen (Türchen und Kerzen), bis jetzt
  function tickerItems(date) {
    const st = state(date), out = [], y = st.year;
    for (let d = 1; d <= st.doors; d++) { const D = DOORS[d - 1]; out.push({ ts: zurichISO(y, 12, d, 8), html: `🚪 <b>Türchen ${d}</b>: ${D.emoji} ${D.text}` }); }
    const words = ['erste', 'zweite', 'dritte', 'vierte'];
    st.sundays.slice(0, st.candles).forEach((s, i) => { const [yy, mm, dd] = s.split('-').map(Number);
      out.push({ ts: zurichISO(yy, mm, dd, 8), html: `🕯️ <b>${i + 1}. Advent</b>: Am Adventskranz beim Pingpong-Tisch brennt die ${words[i]} Kerze${i === 3 ? ' – bald ist Weihnachten!' : ''}` }); });
    return out;
  }
  window.ADVENT = { DOORS, state, tickerItems };

  const Fo = window.Forest; if (!Fo) return;
  const { G, Node, merge } = window.Mini3D, PI = Math.PI, Mo = window.Models;
  const rng = seed => { let s = seed; return () => (s = (s * 16807) % 2147483647) / 2147483647; };
  const N = (geo, col, x = 0, y = 0, z = 0, opt) => new Node(geo, col, opt).at(x, y, z);
  const box = (w, h, d, c, x, y, z) => N(G.box(w, h, d), c, x, y, z);
  const cyl = (rt, rb, h, seg, c, x, y, z) => N(G.cyl(rt, rb, h, seg), c, x, y, z);
  const sph = (r, c, x, y, z) => N(G.sphere(r, 8, 6), c, x, y, z);
  const rod = (a, b, r, c) => Mo.rod(a, b, r, c);
  const LIGHTS = ['#ff4d4d', '#ffd23f', '#5cff7a', '#4dc3ff', '#ffffff', '#ff8fd8'];
  const SNOW = '#f4f7fb';

  // Gegenstand: «s» = feste Teile (werden zusammengefasst), «g» = leuchtende Teile (eigene Geometrie mit Leuchtkraft)
  const item = (x, y, z, yaw) => { const s = new Node().at(x, y, z), g = new Node().at(x, y, z); s.rot = [0, yaw || 0, 0]; g.rot = [0, yaw || 0, 0]; return { s, g, pos: [x, y, z] }; };
  // zusammengefasst in Weltkoordinaten; Sichtbarkeitsprüfung über einen Hilfsknoten am Ort des Gegenstands
  function bake(it, cull) { const wrap = (m, emis) => { m.emis = emis; const h = new Node().at(...it.s.pos); h.cull = cull || 6; m.pos = [-it.s.pos[0], -it.s.pos[1], -it.s.pos[2]]; h.add(m); return h; };
    const out = [wrap(merge(it.s), 0)]; if (it.g.children.length) out.push(wrap(merge(it.g), 1)); return out; }
  // Tannenbaum (Kegel-Etagen); Kugeln/Lichter optional
  function fir(it, x, y, z, h, o = {}) { const n = o.tiers || 4, r0 = h * .34;
    it.s.add(cyl(h * .045, h * .06, h * .16, 7, '#6b4426', x, y + h * .08, z));
    for (let i = 0; i < n; i++) { const f = i / n, r = r0 * (1 - f * .72), ty = y + h * (.14 + f * .7), th = h * .34;
      it.s.add(cyl(0, r, th, 9, i % 2 ? '#1f5f35' : '#24693b', x, ty + th / 2, z)); if (o.snow) it.s.add(cyl(0, r * .55, th * .4, 9, SNOW, x, ty + th * .82, z)); }
    const R = rng(o.seed || 7);
    if (o.balls) for (let i = 0; i < o.balls; i++) { const f = R() * .85, a = R() * PI * 2, r = r0 * (1 - f * .82) * .92, yy = y + h * (.16 + f * .8) - .02;
      it.s.add(sph(h * .028, ['#c1121f', '#ffd23f', '#3a86ff', '#e9ecef', '#8338ec'][i % 5], x + Math.cos(a) * r, yy, z + Math.sin(a) * r)); }
    if (o.lights) for (let i = 0; i < o.lights; i++) { const f = i / o.lights, a = f * PI * 2 * 5.5, r = r0 * (1 - f * .85) * .97, yy = y + h * (.18 + f * .75);
      it.g.add(sph(h * .016, o.warm ? '#ffe08a' : LIGHTS[i % LIGHTS.length], x + Math.cos(a) * r, yy, z + Math.sin(a) * r)); }
    if (o.star) { const st = new Node().at(x, y + h * 1.04, z); for (let k = 0; k < 5; k++) st.add(N(G.box(h * .02, h * .1, h * .02), '#ffd23f').rotate(0, 0, k * PI / 5 * 2)); it.g.add(st); }
  }
  // Geschenk mit Schleife
  function gift(it, x, y, z, w, col, rib, rot) { const g = new Node().at(x, y + w / 2, z); g.rot = [0, rot || 0, 0];
    g.add(box(w, w, w, col, 0, 0, 0), box(w * 1.02, w * 1.02, w * .16, rib, 0, 0, 0), box(w * .16, w * 1.02, w * 1.02, rib, 0, 0, 0), N(G.torus(w * .14, w * .04, 8, 4), rib, 0, w * .55, 0).rotate(0, 0, PI / 2), N(G.torus(w * .14, w * .04, 8, 4), rib, 0, w * .55, 0).rotate(PI / 2, 0, PI / 2)); it.s.add(g); }
  // einfacher Vierbeiner (Esel, Rentier, Pferd, Ochse) mit Augen, Maul und beweglichen Beinen
  function quad(kind) {
    const C = { donkey: ['#8d8a86', '#e8e4dc', '#4a4644'], reindeer: ['#8a6a4e', '#efe6d8', '#3a2c22'], horse: ['#7a4a2a', '#f3ede2', '#2a1a12'], ox: ['#9b6b46', '#efe4cc', '#3a2c22'] }[kind];
    const [c, l, d] = C, root = new Node(), bob = new Node(), s = new Node(), legs = [], k = kind === 'horse' ? 1.15 : kind === 'ox' ? 1.1 : kind === 'reindeer' ? .95 : .9;
    s.add(N(G.sphere(.34 * k, 10, 7), c, 0, .82 * k, 0).scale(1.55, .85, .78), N(G.sphere(.2 * k, 8, 6), l, .12 * k, .7 * k, 0).scale(1.6, .6, .8));
    const neck = [.42 * k, .98 * k, 0], hd = [.7 * k, 1.28 * k, 0];
    s.add(rod(neck, hd, .12 * k, c), N(G.sphere(.15 * k, 8, 6), c, hd[0], hd[1], 0).scale(1.2, 1, .9), N(G.sphere(.1 * k, 8, 6), kind === 'reindeer' ? '#2b2220' : l, hd[0] + .17 * k, hd[1] - .06 * k, 0).scale(1.2, .9, .9));
    Mo.eyes(s, [hd[0], hd[1], 0], [.18 * k, .15 * k, .135 * k], [.35, .4, .84], .024 * k, '#2a1a10');
    s.add(rod([hd[0] + .27 * k, hd[1] - .11 * k, .04 * k], [hd[0] + .17 * k, hd[1] - .13 * k, .05 * k], .008 * k, '#2a1a14'), rod([hd[0] + .27 * k, hd[1] - .11 * k, -.04 * k], [hd[0] + .17 * k, hd[1] - .13 * k, -.05 * k], .008 * k, '#2a1a14'));
    if (kind === 'reindeer') s.add(N(G.sphere(.045 * k, 7, 5), '#d62828', hd[0] + .28 * k, hd[1] - .05 * k, 0));
    else s.add(N(G.sphere(.02 * k, 6, 4), '#1b1b1b', hd[0] + .28 * k, hd[1] - .04 * k, .035 * k), N(G.sphere(.02 * k, 6, 4), '#1b1b1b', hd[0] + .28 * k, hd[1] - .04 * k, -.035 * k));
    for (const sd of [-1, 1]) {
      if (kind === 'donkey') s.add(N(G.cyl(.02 * k, .06 * k, .34 * k, 6), c, hd[0] - .04 * k, hd[1] + .27 * k, sd * .08 * k).rotate(sd * .35, 0, -.15), N(G.cyl(.01 * k, .035 * k, .26 * k, 6), '#3a3634', hd[0] - .035 * k, hd[1] + .27 * k, sd * .09 * k).rotate(sd * .35, 0, -.15));
      else s.add(N(G.cyl(0, .05 * k, .14 * k, 5), c, hd[0] - .06 * k, hd[1] + .16 * k, sd * .1 * k).rotate(sd * .6, 0, 0));
      if (kind === 'reindeer') { const b0 = [hd[0] - .06 * k, hd[1] + .14 * k, sd * .06 * k], b1 = [hd[0] - .12 * k, hd[1] + .45 * k, sd * .2 * k];
        s.add(rod(b0, b1, .022 * k, '#d9c9a3'), rod(b1, [hd[0] - .26 * k, hd[1] + .66 * k, sd * .28 * k], .018 * k, '#d9c9a3'), rod(b1, [hd[0] + .04 * k, hd[1] + .58 * k, sd * .2 * k], .016 * k, '#d9c9a3')); }
      if (kind === 'ox') s.add(rod([hd[0] - .04 * k, hd[1] + .12 * k, sd * .1 * k], [hd[0] + .02 * k, hd[1] + .22 * k, sd * .26 * k], .025 * k, '#efe4cc'));
    }
    if (kind === 'donkey' || kind === 'horse') s.add(N(G.box(.36 * k, .08 * k, .05 * k), d, (neck[0] + hd[0]) / 2 - .06 * k, (neck[1] + hd[1]) / 2 + .1 * k, 0).rotate(0, 0, .85));   // Mähne
    s.add(rod([-.5 * k, .9 * k, 0], [-.62 * k, .5 * k, 0], .03 * k, d));
    for (const [x, z, ph] of [[.32, .13, 0], [.32, -.13, PI], [-.32, .13, PI], [-.32, -.13, 0]]) { const lg = new Node().at(x * k, .66 * k, z * k); lg.phase = ph;
      lg.add(N(G.cyl(.045 * k, .04 * k, .62 * k, 6), c, 0, -.31 * k, 0), N(G.cyl(.05 * k, .05 * k, .07 * k, 6), d, 0, -.62 * k, 0)); legs.push(lg); }
    bob.add(merge(s), ...legs); root.add(N(G.cyl(1, 1, .01, 12), '#000000', 0, .02, 0, { alpha: .22 }).scale(.75 * k, 1, .35 * k), bob);
    root.anim = { legs, bob }; return root;
  }
  const animQuad = (n, t, walk) => { for (const l of n.anim.legs) l.rot = [0, 0, walk ? Math.sin(t * 7 + l.phase) * .45 : 0]; n.anim.bob.pos[1] = walk ? Math.abs(Math.sin(t * 7)) * .03 : 0; };
  const person = (look, kind, sc) => { const p = Mo.person({ pants: '#2d3a55', ...look }, kind || 'stand'); p.scl = [sc || 1, sc || 1, sc || 1]; p.cull = 2.5; return p; };
  // Bart am Kopf einer Figur
  const beard = (p, col) => { const h = p.anim.head; h.add(N(G.sphere(.12, 8, 6), col, .1, -.06, 0).scale(.6, 1.15, 1), N(G.sphere(.06, 6, 4), col, .13, .02, 0).scale(.5, .5, 1.6)); };

  // ---------- Muskelprotze (oben ohne) ----------
  // dynamisches Stabsegment von a nach b (gleiche Ausrichtung wie Models.rod)
  const seg = (r, col) => new Node(G.cyl(r, r * .92, 1, 8), col);
  const setSeg = (n, a, b) => { const dx = b[0] - a[0], dy = b[1] - a[1], dz = b[2] - a[2], len = Math.hypot(dx, dy, dz) || 1e-6, tz = Math.acos(Math.max(-1, Math.min(1, dy / len))), sz = Math.sin(tz);
    n.pos = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2]; n.rot = [0, sz > 1e-6 ? Math.atan2(dz / len, -dx / len) : 0, tz]; n.scl = [1, len, 1]; };
  // Oberkörper-Muskeln auf eine Figur legen (Koordinaten wie Models.person: Schulterhöhe 1.01, Blick +X)
  function muscles(p, sk, arms) {
    const dk = shadeHex(sk, .86), b = new Node(), A = p.anim;
    b.add(N(G.cyl(.28, .2, .34, 12), sk, 0, .9, 0).scale(.95, 1, 1.12));                                   // breiter Rücken (V-Form)
    for (const sd of [-1, 1]) {
      b.add(N(G.sphere(.13, 10, 7), sk, .14, .96, sd * .1).scale(.62, .72, 1), N(G.sphere(.11, 8, 6), sk, -.02, 1.04, sd * .27),   // Brust, Schultern
        N(G.sphere(.1, 8, 6), sk, -.04, 1.09, sd * .13).scale(1, .7, 1.1), N(G.box(.012, .012, .09), dk, .215, .9, sd * .085).rotate(sd * .5, 0, 0));
      for (let r = 0; r < 3; r++) b.add(N(G.box(.04, .058, .062), r % 2 ? sk : dk, .208 - r * .006, .83 - r * .07, sd * .038).scale(1, 1, 1));   // Bauchmuskeln
    }
    b.add(N(G.box(.02, .2, .006), dk, .222, .76, 0), N(G.cyl(.245, .245, .06, 12), '#1b1b1f', 0, .61, 0));   // Linea alba, Gürtel
    A.bob.add(merge(b));
    if (arms) { const m = new Node(); for (const [sd, hp] of arms) { const a = [-.01, 0, sd * .215], el = [(a[0] + hp[0]) / 2 + .05, (a[1] + hp[1]) / 2 - .04, (a[2] + hp[2]) / 2 + sd * .07];
      m.add(rod(a, el, .088, sk), N(G.sphere(.095, 8, 6), sk, (a[0] + el[0]) / 2 + .03, (a[1] + el[1]) / 2, (a[2] + el[2]) / 2).scale(1.1, 1, 1), N(G.sphere(.07, 7, 5), sk, ...el), rod(el, hp, .07, sk)); }
      A.upper.add(merge(m)); }
  }
  function shadeHex(h, f) { const n = parseInt(h.slice(1), 16), c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map(v => Math.round(v * f)); return '#' + c.map(v => v.toString(16).padStart(2, '0')).join(''); }

  // ---------- Polizeiauto (Blick +X), Blaulichter separat zum Blinken ----------
  function policeCar() {
    const s = new Node(), W = '#f4f5f7', BL = '#1d4ed8', YE = '#d4ff3a', D = '#1b1f2a';
    s.add(box(4.4, .62, 1.8, W, 0, .55, 0), box(1.3, .2, 1.78, W, 1.55, .92, 0), box(2.5, .62, 1.62, W, -.25, 1.17, 0));
    s.add(N(G.box(.06, .5, 1.5), D, .98, 1.16, 0).rotate(0, 0, -.55), N(G.box(.06, .45, 1.45), D, -1.5, 1.16, 0).rotate(0, 0, .4));          // Front-, Heckscheibe
    for (const sd of [-1, 1]) { s.add(box(1.05, .42, .02, D, .3, 1.2, sd * .815), box(1.0, .42, .02, D, -.85, 1.2, sd * .815));             // Seitenscheiben
      for (let i = 0; i < 12; i++) for (let j = 0; j < 2; j++) s.add(box(.36, .14, .02, (i + j) % 2 ? BL : YE, -1.98 + i * .36, .44 + j * .14, sd * .905));   // Leuchtstreifen
      const pl = Mo.plate('POLIZEI', .028, BL, 4); pl.pos = [-.1, .8, sd * .912]; pl.rot = [0, sd > 0 ? 0 : PI, 0]; s.add(pl);
      for (const wx of [1.35, -1.35]) s.add(N(G.cyl(.34, .34, .24, 12), '#1b1b1b', wx, .34, sd * .82).rotate(PI / 2, 0, 0), N(G.cyl(.18, .18, .25, 8), '#c0c7cf', wx, .34, sd * .82).rotate(PI / 2, 0, 0));
      s.add(box(.05, .14, .32, '#fff3c4', 2.2, .72, sd * .6), box(.05, .14, .3, '#c1121f', -2.2, .74, sd * .62)); }
    s.add(box(.12, .14, 1.82, '#2b2b2b', 2.22, .36, 0), box(.12, .14, 1.82, '#2b2b2b', -2.22, .36, 0), box(.36, .1, 1.3, '#2b2b2b', -.25, 1.53, 0));
    { const pl = Mo.plate('POLIZEI', .022, BL, 3); pl.pos = [-.25, 1.49, 0]; pl.rot = [-PI / 2, 0, 0]; s.add(pl); }
    const root = new Node(); root.add(merge(s), N(G.cyl(1, 1, .01, 12), '#000000', 0, .02, 0, { alpha: .25 }).scale(2.4, 1, 1.1));
    const lights = [-1, 1].map(sd => { const g = new Node(); g.add(N(G.box(.3, .13, .55), '#2f6bff', -.25, 1.64, sd * .33, { emis: 1 }), N(G.sphere(.55, 8, 6), '#3d7bff', -.25, 1.7, sd * .33, { emis: 1, alpha: .28 })); root.add(g); return g; });
    const dark = [-1, 1].map(sd => { const n = N(G.box(.3, .12, .55), '#16245a', -.25, 1.63, sd * .33); root.add(n); return n; });
    root.anim = { lights, dark }; return root;
  }
  const blinkCar = (car, t, off) => { const k = Math.floor((t + off) * 6) % 4; car.anim.lights[0].visible = k === 0 || k === 2 ? true : false; car.anim.lights[1].visible = k === 1 || k === 3; };
  // Sprechblase über einer Figur (im Kamera-Umkreis), Text-Wechsel optional
  function bubbleFor(fo, getPos, texts, per, dur, off) { const el = document.createElement('div'); el.className = 'say'; el.style.opacity = '0'; fo.layer.appendChild(el); fo.advEls.push(el);
    return t => { const p = getPos(); if (!p) { el.style.opacity = '0'; return; } const cyc = (t + (off || 0)) % per, on = cyc < dur, kk = Math.floor((t + (off || 0)) / per), tx = typeof texts === 'function' ? texts() : texts[kk % texts.length];
      if (el.textContent !== tx) el.textContent = tx;
      let s = null; try { s = fo.r.project(p); } catch (e) { s = null; } const Wd = fo.canvas.clientWidth, Hd = fo.canvas.clientHeight;
      if (!s || s[0] < -40 || s[0] > Wd + 40 || s[1] < -20 || s[1] > Hd + 20 || Math.hypot(fo.cam.target[0] - p[0], fo.cam.target[2] - p[2]) > 45) { el.style.opacity = '0'; return; }
      el.style.transform = `translate(${s[0]}px,${s[1]}px) translate(-50%,-100%)`; el.style.opacity = on ? String(Math.min(1, cyc * 3, (dur - cyc) * 3)) : '0'; }; }

  // ---------- Bauplatz-Suche ----------
  Fo.prototype.advFree = function (x, z, r, o = {}) {
    const P = this.path, MS = this.massif, PP = this.podPlan, S = this.stream, gm = this.games;
    if (Math.abs(x) > 60 || z < -80 || z > 48) return false;
    if (P.dist(x, z) < (o.track || 7.8) + r) return false;
    if (this.obsBlocked(x, z, r + .25)) return false;
    if (this.inPond(x, z, r + 1.2)) return false;
    if (!o.farm && this.inFarm && this.inFarm(x, z, r + .8)) return false;
    if (!o.games && gm && Math.hypot(x - gm.x, z - gm.z) < 8.5 + r) return false;
    if (MS && Math.hypot(x - MS.x, z - MS.z) < MS.R + r + (o.rocks ? .2 : 1)) return false;
    if (PP && Math.hypot(x - PP.x, z - PP.z) < 6 + r) return false;
    if (S && S.pts.some(p => Math.hypot(p[0] - x, p[2] - z) < 2.6 + r)) return false;
    if (S && S.mill && Math.hypot(S.mill[0] - x, S.mill[1] - z) < 4 + r) return false;
    if (this.arenaReserved && this.arenaReserved(x, z, r - 1.6)) return false;
    return true;
  };
  Fo.prototype.advSpot = function (cx, cz, r, o = {}) {
    for (let k = 0; k < 400; k++) { const a = k * 2.399, dd = Math.sqrt(k) * (o.step || .8), x = cx + Math.cos(a) * dd, z = cz + Math.sin(a) * dd;
      if (this.advFree(x, z, r, o)) return [x, z]; }
    return null;
  };
  const sideAt = (P, t, sd, off) => { const q = P.at(t); return [q.p[0] + q.side[0] * sd * off, q.p[2] + q.side[2] * sd * off, Math.atan2(-q.side[2] * -sd, q.side[0] * -sd)]; };   // Blick zur Strecke

  // ---------- Aufbau (bei jedem neuen Türchen bzw. jeder neuen Kerze) ----------
  Fo.prototype.buildAdvent = function () {
    const st = state(this.now()), key = st.doors + '|' + st.candles + '|' + st.chlausDay + '|' + st.christmas;
    if (this.adventKey === key) return; this.adventKey = key;
    // Samichlaus-Wanderer und alte Teile entfernen
    if (this.hikers) this.hikers = this.hikers.filter(h => !h.chlaus);
    if (this.advObsList && this.advObsList.length) { const rm = new Set(this.advObsList); for (const [k, l] of this.obs) this.obs.set(k, l.filter(o => !rm.has(o))); }
    if (this.farm && this.farm.blocks) this.farm.blocks = this.farm.blocks.filter(b => !b.advent);
    (this.advEls || []).forEach(e => e.remove()); this.advEls = [];
    this.advStatic = []; this.advDyn = []; this.advUpd = []; this.advFocus = {}; this.advObsList = []; this.advPick = []; this.advNeedFree = true;
    const P = this.path, H = (x, z) => this.height(x, z), self = this, R = rng(1225);
    const obs = (id, x, z, r) => { this.addObs(x, z, r); for (const l of this.obs.values()) { const o = l[l.length - 1]; if (o && o[0] === x && o[1] === z && o[2] === r && !this.advObsList.includes(o)) this.advObsList.push(o); } };
    const CAM = { cheer: [9, 2.2], padel: [13, 1], suff: [6, 1], brau: [6, 1.2], wut: [4.5, 1], bank: [4.5, .6], gabel: [6, 1.5], kranz: [3.2, .8], 1: [16, 3], 2: [6, 1.2], 3: [4, 1.5], 4: [16, 3], 5: [4.5, .6], 6: [5, .6], 7: [14, 1], 8: [9, 1], 9: [9, 1], 10: [8, 1.2], 11: [8, 1.5], 12: [8, .8], 13: [8, 1.3], 14: [7, 1], 15: [9, .6], 16: [9, 2], 17: [20, 1], 18: [8, 1.3], 19: [8, 1.3], 20: [16, 1], 21: [18, 1.5], 22: [9, 1.5], 23: [60, 0], 24: [26, 5] };
    // Kamera blickt von der Strecke her auf den Gegenstand (dort ist es frei)
    const camFor = (d, n) => { const c = CAM[d]; if (c && !n.anim) { n.camDist = c[0]; n.camH = c[1]; } else if (c) n.camDist = c[0];
      if (!n.anim && d !== 23) { let bd = 1e9, bp = null; for (let i = 0; i <= 200; i++) { const q = P.at(i / 200), dd = Math.hypot(q.p[0] - n.pos[0], q.p[2] - n.pos[2]); if (dd < bd) { bd = dd; bp = q.p; } }
        if (bp && bd > .5) n.camYaw = Math.atan2(bp[0] - n.pos[0], bp[2] - n.pos[2]); } return n; };
    const place = (d, it, name, cull) => { this.advStatic.push(...bake(it, cull)); const f = camFor(d, new Node().at(...it.pos)); this.advFocus[d] = { node: f, name }; };
    const focus = (d, node, name) => { this.advFocus[d] = { node: camFor(d, node), name }; };
    const dyn = (n, upd) => { this.advDyn.push(n); if (upd) this.advUpd.push(upd); return n; };
    const flame = (x, y, z, s) => new Node(G.sphere(.03 * s, 6, 4), '#ffb02e', { emis: 1 }).at(x, y, z);
    const flick = f => t => { const k = .85 + Math.sin(t * 13 + f.ph) * .12 + Math.sin(t * 29 + f.ph * 2) * .06; f.scl = [k, 1.1 + (k - .85) * 2.2, k]; };

    // ===== Herzensdame mit Locken zwischen den Pilzen am Streckenrand (ganzjährig) =====
    { const pref = sideAt(P, .35, 1, 8.8), sp = this.advSpot(pref[0], pref[1], .5, { track: 7.9 });
      if (sp) { const [x, z] = sp, q = P.at(.35), yaw = Math.atan2(-(q.p[2] - z), q.p[0] - x);
        const w = dyn(person({ suit: '#ff8fab', suit2: '#ff8fab', pattern: 'solid', hat: 'none', hair: 'curly', hairColor: '#8a3b1f', skin: '#f2c9a8', pants: '#5a4a7a' }, 'wave', 1.05));
        w.pos = [x, H(x, z), z]; w.rot = [0, yaw, 0]; obs('wut', x, z, .45);
        // Gesicht: sanft geschwungene Brauen, breites Lächeln, rosige Wangen, Blume im Haar
        const hd = w.anim.head, br = '#6b3a1f';
        for (const sd of [-1, 1]) hd.add(N(G.box(.02, .02, .1), br, .176, .305, sd * .08).rotate(sd * .18, 0, 0), sph(.042, '#ffadc0', .15, .15, sd * .13));
        hd.add(N(G.box(.03, .035, .12), '#f2c9a8', .197, .1, 0),
          N(G.box(.02, .02, .065), '#b23a48', .205, .095, .035).rotate(-.45, 0, 0), N(G.box(.02, .02, .065), '#b23a48', .205, .095, -.035).rotate(.45, 0, 0), N(G.box(.012, .012, .03), '#ffffff', .207, .1, 0));
        for (let i = 0; i < 5; i++) { const a2 = i / 5 * PI * 2; hd.add(sph(.03, '#ffffff', .02 + Math.cos(a2) * .035, .4, -.17 + Math.sin(a2) * .035)); } hd.add(sph(.025, '#ffd23f', .03, .41, -.17));
        // Herzchen steigen auf
        const heart = () => { const n = new Node(); n.add(N(G.sphere(.05, 7, 5), '#ff4d6d', 0, .03, .035), N(G.sphere(.05, 7, 5), '#ff4d6d', 0, .03, -.035), N(G.cyl(0, .07, .1, 4), '#ff4d6d', 0, -.03, 0).rotate(PI, 0, 0).scale(.7, 1, 1));
          const m = merge(n); m.emis = .35; return m; };
        const hearts = []; for (let i = 0; i < 5; i++) { const h2 = dyn(heart()); h2.ph = i / 5; h2.sd = i % 2 ? 1 : -1; hearts.push(h2); }
        // Sprechblase ab und zu
        if (!this.angryEl) { this.angryEl = document.createElement('div'); this.angryEl.className = 'say'; this.angryEl.style.opacity = '0'; this.layer.appendChild(this.angryEl); }
        const el = this.angryEl, SAY = ['Ihr schafft das! 💖', 'Ich glaub an euch! 🥰', 'Jeder Termin zählt! 💕', 'Super gemacht! 🌸', 'Ihr seid ein tolles Team! 😊'];
        this.advUpd.push(t => { const A = w.anim, c = Math.cos(yaw), s = Math.sin(yaw);
          A.legs.forEach(l => { l.rot[2] = 0; });
          A.bob.pos[1] = Math.abs(Math.sin(t * 1.4)) * .02; A.upper.rot = [Math.sin(t * 1.4) * .04, 0, 0];               // sanftes Wiegen
          if (A.wave) A.wave.rot = [Math.sin(t * 3.2) * .35 - .1, 0, 0];                                              // freundliches Winken
          A.head.rot = [.12 + Math.sin(t * .9) * .05, Math.sin(t * .5) * .25, 0];                                    // Kopf leicht geneigt
          const hy = w.pos[1] + 1.75;
          hearts.forEach(h2 => { const f = (t * .3 + h2.ph) % 1, sw = Math.sin(f * 9 + h2.ph * 6) * .15; h2.pos = [w.pos[0] + s * (h2.sd * .2 + sw), hy + f * 1.4, w.pos[2] + c * (h2.sd * .2 + sw)];
            h2.rot = [0, yaw + PI / 2 + Math.sin(t * 2 + h2.ph * 6) * .4, 0]; const k = .7 + Math.sin(f * PI) * .5; h2.scl = [k, k, k]; h2.alpha = Math.min(1, (1 - f) * 2.5); });
          const cyc = t % 16, on = cyc < 4, sp2 = (() => { try { return this.r.project([w.pos[0], hy + .4, w.pos[2]]); } catch (e) { return null; } })(), Wd = this.canvas.clientWidth, Hd = this.canvas.clientHeight;
          const kk = Math.floor(t / 16); if (el.k !== kk) { el.k = kk; el.textContent = SAY[kk % SAY.length]; }
          if (!sp2 || sp2[0] < -40 || sp2[0] > Wd + 40 || sp2[1] < -20 || sp2[1] > Hd + 20 || Math.hypot(this.cam.target[0] - x, this.cam.target[2] - z) > 40) { el.style.opacity = '0'; return; }
          el.style.transform = `translate(${sp2[0]}px,${sp2[1]}px) translate(-50%,-100%)`; el.style.opacity = on ? String(Math.min(1, cyc * 3, (4 - cyc) * 3)) : '0'; });
        focus('wut', w, 'Herzensdame'); this.angry = w; this.advPick.push([w, 'Herzensdame', 1.6]); } }

    // ===== Polizeieinsatz beim Bauernhof: Fehlalarm (die Handwerker waren's) =====
    if (this.farm) { const F = this.farm, FY = F.level;
      const farmNode = () => { const n = new Node().at(F.x, FY, F.z); n.rot = [0, F.yaw, 0]; return n; };
      const scene = dyn(farmNode()), cars = [];
      // zwei Polizeiautos, mit Blaulicht vor die Scheune gefahren (ausserhalb des Zauns)
      [[14.4, -2.2, PI - .35], [15.4, -7.4, PI + .3]].forEach(([u, v, ry], i) => { const [wx, wz] = F.w(u, v), sp = this.advSpot(wx, wz, 2.2, { farm: true, step: .5, track: 7.6 });
        if (!sp) return; const car = dyn(policeCar()); car.pos = [sp[0], H(sp[0], sp[1]), sp[1]]; car.rot = [0, F.yaw + ry, 0]; cars.push(car); obs('polizei', sp[0], sp[1], 2.2);
        this.advPick.push([car, 'Polizeiauto', 1]); if (i === 0) this.policeCar = car; });
      // Alarm-Signalleuchte auf dem Scheunendach (blinkt orange)
      const bc = new Node().at(6.5, 7.58, -1.5); bc.add(box(.4, .12, .4, '#2b2b2b', 0, 0, 0), N(G.cyl(.15, .15, .05, 10), '#3a3a3a', 0, .08, 0));
      const lamp = N(G.dome(.16, 10, 5), '#ff7a00', 0, .1, 0, { emis: 1 }), lampOff = N(G.dome(.16, 10, 5), '#7a3a10', 0, .1, 0), refl = N(G.box(.04, .14, .26), '#ffe2b0', 0, .18, 0, { emis: 1 }), halo = N(G.sphere(.9, 8, 6), '#ff8a1a', 0, .2, 0, { emis: 1, alpha: .3 });
      bc.add(lamp, lampOff, refl, halo); scene.add(bc);
      // Bauer vor dem Hauseingang, zwei Polizistinnen hören zu
      const POL = { suit: '#1d2b4f', suit2: '#1d2b4f', pattern: 'solid', hat: 'cap', pants: '#1d2b4f' };
      const fig = (look, kind, u, v, face, sc) => { const p = person(look, kind, sc || 1); p.pos = [u, 0, v]; p.rot = [0, face, 0]; scene.add(p); const bl = [u, v, .5]; bl.advent = true; F.blocks.push(bl); return p; };
      const farmer = fig({ suit: '#3a6fb0', suit2: '#ffffff', pattern: 'checker', hat: 'none', hair: 'short', hairColor: '#7a7a7a', skin: '#e8b48f', pants: '#3b3b3b' }, 'wave', -5.5, 1.55, -PI / 2 - .15, 1.02);
      beard(farmer, '#8a8a8a');
      const p1 = fig({ ...POL, hair: 'ponytail', hairColor: '#d9b45a', skin: '#f2c9a8' }, 'stand', -6.55, 2.75, PI / 2 - .55), p2 = fig({ ...POL, hair: 'bun', hairColor: '#3b2a1e', skin: '#c98e62' }, 'stand', -5.0, 2.95, PI / 2 + .45);
      for (const p of [p1, p2]) { const hd = p.anim.head; hd.add(N(G.box(.02, .07, .07), '#ffd23f', .22, .62, 0));          // Abzeichen an der Mütze
        p.anim.bob.add(N(G.cyl(.25, .25, .07, 12), '#111111', 0, .66, 0), N(G.box(.02, .07, .05), '#ffd23f', .2, 1.0, .09), N(G.box(.04, .1, .07), '#111111', .02, .63, -.24), N(G.box(.2, .05, .02), '#e8e8e8', .2, 1.06, -.09)); }
      p2.anim.bob.add(N(G.box(.12, .16, .02), '#f4f1ea', .32, .78, .2), N(G.box(.12, .02, .021), '#1d2b4f', .32, .84, .2));   // Notizblock
      this.advUpd.push(t => { cars.forEach((c, i) => blinkCar(c, t, i * .37));
        const on = Math.floor(t * 2.4) % 2 === 0; lamp.visible = on; lampOff.visible = !on; halo.visible = on; refl.rot = [0, t * 6, 0];
        Mo.animatePerson(farmer, t, false, 0, Math.sin(t * .8) * .2); if (farmer.anim.wave) farmer.anim.wave.rot = [Math.sin(t * 2.2) * .5 - .2, 0, 0];   // erklärt mit Handbewegung
        Mo.animatePerson(p1, t + 1, false, 0, Math.sin(t * .6) * .15); Mo.animatePerson(p2, t + 2, false, 0, -.2 + Math.sin(t * .4) * .1); p1.anim.head.rot[0] = Math.sin(t * .7) > .6 ? .08 : 0; });
      const fw = F.w(-5.5, 1.55);
      this.advUpd.push(bubbleFor(this, () => [fw[0], FY + 2.25, fw[1]], ['Es war nur ein Fehlalarm, es waren die Handwerker! 😅'], 11, 7, 0));
      this.advUpd.push(bubbleFor(this, () => { const q = F.w(-5.8, 2.85); return [q[0], FY + 2.2, q[1]]; }, ['Alles klar – wir nehmen es zu Protokoll. 📝', 'Dann schalten wir den Alarm ab! 🚨'], 22, 3.5, -7.5));
      const fp = F.w(-5.6, 2.6), fn = new Node().at(fp[0], FY, fp[1]); fn.camDist = 7; fn.camH = 1.3; focus('polizei', fn, 'Polizeieinsatz beim Bauernhof');
      this.advPick.push([fn, 'Polizeieinsatz beim Bauernhof', 1.6]); }

    // ===== Fan feuert die/den Letzten an =====
    { let fan = null, fanFor = null, tx = '';
      const make = r => { const nm = r.data.name || '', ini = (r.data.look && r.data.look.initials) || nm.split(/\s+/).map(s => s[0] || '').join('').slice(0, 2).toUpperCase();
        const p = Mo.person({ suit: '#ff006e', suit2: '#ffd23f', pattern: 'racing', hat: 'party', hair: 'afro', hairColor: '#3b2a1e', skin: '#9a6440', pants: '#2d3a55' }, 'sign', `HOPP ${ini}!`, '#ff006e'); p.cull = 2.5; return p; };
      const slot = this.advDyn.length; this.advDyn.push(new Node());
      const proxy = new Node(); this.advPick.push([proxy, 'Fan der/des Letzten', 2]); this.advUpd.push(() => { if (fan) proxy.pos = fan.pos; });
      this.advUpd.push((t, dt) => { const R0 = [...this.racers.values()].filter(r => !r.done && r.data); if (!R0.length) { this.advDyn[slot] = new Node(); fan = null; return; }
        const last = R0.sort((a, b) => a.data.pct - b.data.pct || (b.data.reachedAt || 0) - (a.data.reachedAt || 0))[0];
        if (fanFor !== last.id || !fan) { const old = fan; fan = make(last); fanFor = last.id; tx = (last.data.name || '').split(/\s+/)[0];
          if (old) { fan.pos = old.pos.slice(); fan.rot = old.rot.slice(); fan.placed = true; } this.advDyn[slot] = fan; this.lastFan = fan; this.lastFanFor = last.id; }
        // Platz neben dem Fahrzeug, aussen neben dem Wanderweg
        const T = this.path.total, tc = Math.min(.99, last.cur + 1.2 / T); let want = fan.want;
        if (!want || Math.abs(fan.wantT - tc) > .004) { want = null;
          for (const off of [8.3, 8.9, 9.5, 10.1]) { for (const sd of (last.lane > 0 ? [1, -1] : [-1, 1])) { const [x, z] = sideAt(this.path, tc, sd, off); if (this.advFree(x, z, .35, { track: 7.6, farm: true, games: true, rocks: true })) { want = [x, z]; break; } } if (want) break; }
          if (!want) { const [x, z] = sideAt(this.path, tc, last.lane > 0 ? 1 : -1, 8.3); want = [x, z]; } fan.want = want; fan.wantT = tc; }
        if (!fan.placed) { fan.pos = [want[0], this.height(want[0], want[1]), want[1]]; fan.placed = true; }
        const dx = want[0] - fan.pos[0], dz = want[1] - fan.pos[2], d = Math.hypot(dx, dz), step = 2.6 * dt, walking = d > .15;
        if (walking) { const k = Math.min(1, step / d); fan.pos[0] += dx * k; fan.pos[2] += dz * k; fan.rot = [0, Math.atan2(-dz, dx), 0]; }
        else { const cp = last.node.pos; let yw = Math.atan2(-(cp[2] - fan.pos[2]), cp[0] - fan.pos[0]) - fan.rot[1]; while (yw > PI) yw -= 2 * PI; while (yw < -PI) yw += 2 * PI; fan.rot[1] += yw * Math.min(1, dt * 4); }
        fan.pos[1] = this.height(fan.pos[0], fan.pos[2]); Mo.animatePerson(fan, t, walking, walking ? 0 : .9, 0); });
      this.advUpd.push(bubbleFor(this, () => this.lastFan ? [this.lastFan.pos[0], this.lastFan.pos[1] + 2.6, this.lastFan.pos[2]] : null, () => `Hopp ${tx}, du schaffsch das! 💪`, 14, 5, 3)); }

    // ===== Padelplatz mit zwei Spielenden =====
    { const CW = 5.2, CL = 10; let best = null, bestD = 1e9;
      // freie Fläche für das Feld suchen (alle Rasterpunkte frei), möglichst nahe an der Strecke; Ergebnis merken (Suche nur einmal)
      if (this.padelSpot === undefined) { this.padelSpot = null;
        for (let gx = -54; gx <= 54; gx += 3) for (let gz = -76; gz <= 44; gz += 3) { const dP = P.dist(gx, gz); if (dP < 12 || dP > 26 || dP >= bestD) continue;
          for (const yaw0 of [0, PI / 4, PI / 2, 3 * PI / 4]) { const c = Math.cos(yaw0), s = Math.sin(yaw0); let ok = true;
            for (let u = -CL / 2 - .5; u <= CL / 2 + .5 && ok; u += 1.5) for (let v = -CW / 2 - .5; v <= CW / 2 + .5 && ok; v += 1.5) { const x = gx + u * c + v * s, z = gz - u * s + v * c; if (!this.advFree(x, z, .45, { track: 7.6 })) ok = false; }
            if (ok) { this.padelSpot = [gx, gz, yaw0]; bestD = dP; break; } } } }
      best = this.padelSpot;
      if (best) { const [cx, cz, yaw0] = best, TURF = '#2f6fd6', LN = '#ffffff', MET = '#1f3b2b';
        let y0 = -1e9; { const c = Math.cos(yaw0), s = Math.sin(yaw0); for (let u = -CL / 2 - .3; u <= CL / 2 + .3; u += .7) for (let v = -CW / 2 - .3; v <= CW / 2 + .3; v += .7) y0 = Math.max(y0, H(cx + u * c + v * s, cz - u * s + v * c)); }   // Feld als ebene Plattform über dem Gelände
        const it = item(cx, y0, cz, yaw0);
        it.s.add(box(CL + .4, 1.5, CW + .4, '#3a3f45', 0, -.72, 0), box(CL, .03, CW, TURF, 0, .075, 0));
        for (const v of [-CW / 2 + .03, CW / 2 - .03]) it.s.add(box(CL, .012, .05, LN, 0, .095, v));
        for (const u of [-CL / 2 + .03, CL / 2 - .03, -CL * .3, CL * .3]) it.s.add(box(.05, .012, CW, LN, u, .095, 0));
        for (const sd of [-1, 1]) it.s.add(box(CL * .3, .012, .05, LN, sd * CL * .15, .095, 0));
        it.s.add(box(.04, .9, CW, '#222222', 0, .5, 0).scale(1, 1, 1), box(.06, .06, CW + .1, LN, 0, .95, 0));
        for (const v of [-CW / 2 - .05, CW / 2 + .05]) it.s.add(cyl(.05, .05, 1.0, 6, MET, 0, .5, v));
        // Glaswände hinten, Gitter an den Seiten
        for (const su of [-1, 1]) { const u = su * (CL / 2 + .05);
          it.s.add(N(G.box(.06, 3, CW), '#bfe3ff', u, 1.55, 0, { alpha: .22 }));
          for (const v of [-CW / 2, -CW / 4, 0, CW / 4, CW / 2]) it.s.add(cyl(.05, .05, 4, 6, MET, u, 2, v));
          it.s.add(box(.08, .08, CW, MET, u, 4, 0), box(.08, .08, CW, MET, u, 3.05, 0)); }
        for (const sv of [-1, 1]) { const v = sv * (CW / 2 + .05);
          for (let i = 0; i <= 8; i++) { const u = -CL / 2 + i * CL / 8, h = Math.abs(u) > CL / 2 - 2.2 ? 4 : 3; it.s.add(cyl(.05, .05, h, 6, MET, u, h / 2, v)); }
          it.s.add(box(CL, .06, .06, MET, 0, 3, v), box(CL, .06, .06, MET, 0, .1, v));
          for (const su of [-1, 1]) it.s.add(N(G.box(2.1, 3, .04), '#bfe3ff', su * (CL / 2 - 1.05), 1.55, v, { alpha: .22 }));
          for (let i = 0; i < 14; i++) it.s.add(box(.012, 2.2, .012, '#2b4a3a', -CL / 2 + 2.3 + i * (CL - 4.6) / 13, 1.95, v)); }
        // Bänkli und Getränke am Rand
        { const v = -CW / 2 - 1.0; it.s.add(box(1.6, .08, .35, '#8a6a42', 0, .45, v), box(.08, .45, .3, '#6b4a2b', -.7, .22, v), box(.08, .45, .3, '#6b4a2b', .7, .22, v));
          for (let i = 0; i < 4; i++) it.s.add(cyl(.035, .035, .22, 8, i % 2 ? '#2a7a3a' : '#7a4a10', -.5 + i * .25, .6, v)); }
        place('padel', it, 'Padelplatz', 9); for (let u = -CL / 2; u <= CL / 2; u += 2) for (const v of [-CW / 2, CW / 2]) { const c = Math.cos(yaw0), s = Math.sin(yaw0); obs('padel', cx + u * c + v * s, cz - u * s + v * c, .5); }
        // zwei Spielende mit Schlägern, Ball fliegt hin und her (mit Aufsprung, ab und zu von der Glaswand)
        const c = Math.cos(yaw0), s = Math.sin(yaw0), Wp = (u, v) => [cx + u * c + v * s, cz - u * s + v * c];
        const pl = [[-CL / 2 + 1.4, { suit: '#ffd23f', suit2: '#1d3557', pattern: 'racing', hat: 'cap', hair: 'ponytail', hairColor: '#3b2a1e', skin: '#e8b48f', pants: '#ffffff' }, 0],
          [CL / 2 - 1.4, { suit: '#06d6a0', suit2: '#ffffff', pattern: 'racing', hat: 'none', hair: 'short', hairColor: '#1d1a17', skin: '#9a6440', pants: '#1d3557' }, PI]].map(([u, lk, ry]) => {
          const p = dyn(Mo.person(lk, 'paddle')); p.cull = 2.5; const [x, z] = Wp(u, 0); p.pos = [x, y0 + .09, z]; p.rot = [0, yaw0 + ry, 0]; if (p.anim.thr) p.anim.thr.scl = [1, 1, 1.25]; return { p, u, ry }; });
        const ball = dyn(N(G.sphere(.05, 8, 6), '#e5ff3a', 0, 0, 0, { emis: .4 })), rally = { t: 0, dir: 1, v: 0, n: 0 };
        this.advUpd.push((t, dt) => { rally.t += dt / 1.25; if (rally.t >= 1) { rally.t = 0; rally.dir *= -1; rally.n++; rally.v = ((rally.n * 7) % 5 - 2) * .7; }
          const A = pl[rally.dir > 0 ? 0 : 1], B = pl[rally.dir > 0 ? 1 : 0], k = rally.t, wall = rally.n % 4 === 3;
          let u, hgt; const u0 = A.u + Math.sign(B.u - A.u) * .4, u1 = B.u + Math.sign(A.u - B.u) * .3, bounceU = B.u - Math.sign(B.u - A.u) * 2.2;
          if (k < .55) { const f = k / .55; u = u0 + (bounceU - u0) * f; hgt = 1.1 + Math.sin(f * PI) * 1.1 - f * 1.0; }                     // Flug übers Netz bis zum Aufsprung
          else if (!wall) { const f = (k - .55) / .45; u = bounceU + (u1 - bounceU) * f; hgt = .1 + Math.sin(f * PI) * .9 + f * .9; }
          else { const f = (k - .55) / .45, back = Math.sign(B.u - A.u) * (CL / 2 - .1); u = f < .5 ? bounceU + (back - bounceU) * f * 2 : back + (u1 - back) * (f - .5) * 2; hgt = .1 + Math.sin(f * PI) * 1.3 + f * .8; }
          const v = rally.v * (k < .55 ? k / .55 : 1), [bx, bz] = Wp(u, v); ball.pos = [bx, y0 + .09 + Math.max(.05, hgt), bz];
          pl.forEach((P2, i) => { const hitting = (i === 0) === (rally.dir < 0) ? Math.max(0, 1 - Math.abs(k - .92) * 6) : (k < .12 ? 1 - k / .12 : 0), [px, pz] = Wp(P2.u, (i === (rally.dir > 0 ? 1 : 0) ? v * .8 : 0));
            P2.p.pos[0] += (px - P2.p.pos[0]) * Math.min(1, dt * 3); P2.p.pos[2] += (pz - P2.p.pos[2]) * Math.min(1, dt * 3);
            Mo.animatePerson(P2.p, t + i, false, 0, 0); if (P2.p.anim.thr) P2.p.anim.thr.rot = [0, -hitting * 1.6 + .2, hitting * .5]; P2.p.anim.bob.pos[1] = Math.abs(Math.sin(t * 5 + i)) * .03; }); });
        focus('padel', pl[0].p, 'Padelplatz'); this.padel = it; this.advPick.push([pl[0].p, 'Padelspielerin', 1.6], [pl[1].p, 'Padelspieler', 1.6]); } }

    // ===== Zwei Betrunkene am Strassenrand, viel Alkohol =====
    { const pref = sideAt(P, .66, -1, 8.6), sp = this.advSpot(pref[0], pref[1], 1.3, { track: 7.6, step: .6 });
      if (sp) { const [x, z] = sp, q = P.at(.66), yaw = Math.atan2(-(q.p[2] - z), q.p[0] - x), c = Math.cos(yaw), s = Math.sin(yaw), Wd = (u, v) => [x + u * c + v * s, z - u * s + v * c], y = H(x, z), it = item(x, y, z, yaw);
        // Bierharasse (gestapelt), Weinflaschen, Fass, leere Flaschen am Boden
        const crate = (u, v, h, col) => { it.s.add(box(.4, .3, .3, col, u, h + .15, v)); for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) it.s.add(cyl(.03, .03, .1, 6, '#5a3a12', u - .15 + i * .1, h + .33, v - .1 + j * .1), cyl(.012, .012, .06, 4, '#d9a520', u - .15 + i * .1, h + .41, v - .1 + j * .1)); };
        crate(-.9, -.6, 0, '#ffd23f'); crate(-.9, -.6, .3, '#c1121f'); crate(-.9, -.6, .6, '#ffd23f'); crate(-.4, -.75, 0, '#c1121f'); crate(-1.35, -.2, 0, '#2a9d8f');
        it.s.add(N(G.cyl(.28, .28, .7, 12), '#8a5a32', .9, .35, -.6), N(G.torus(.29, .02, 14, 4), '#555', .9, .15, -.6).rotate(PI / 2, 0, 0), N(G.torus(.29, .02, 14, 4), '#555', .9, .55, -.6).rotate(PI / 2, 0, 0), cyl(.04, .04, .08, 6, '#c0c7cf', .9, .74, -.6));
        for (let i = 0; i < 9; i++) { const a2 = i * 1.7, r = .6 + (i % 3) * .3; it.s.add(N(G.cyl(.035, .035, .24, 7), i % 3 ? '#2a5a1a' : '#6b1f2b', Math.cos(a2) * r + .2, .04, Math.sin(a2) * r + .3).rotate(PI / 2, a2, 0)); }
        for (let i = 0; i < 3; i++) it.s.add(cyl(.04, .04, .3, 8, '#4a1020', .45 + i * .1, .15, -.95), cyl(.015, .015, .08, 6, '#4a1020', .45 + i * .1, .33, -.95));
        const pl2 = Mo.plate('PROSCHT!', .03, '#c1121f', 4); pl2.pos = [-.9, 1.25, -.44]; pl2.rot = [0, PI / 2, 0]; it.s.add(pl2);
        place('suff', it, 'Zwei Betrunkene am Strassenrand', 3); obs('suff', ...Wd(-.9, -.6), .5); obs('suff', ...Wd(.9, -.6), .4);
        const bottle = p => { const w2 = p.anim.wave; if (w2) w2.add(cyl(.04, .04, .22, 8, '#2a5a1a', .05, .6, -.18), cyl(.016, .016, .08, 6, '#2a5a1a', .05, .74, -.18)); };
        const D2 = [[{ suit: '#e76f51', suit2: '#f4a261', pattern: 'checker', hat: 'party', hair: 'spiky', hairColor: '#d9b45a', skin: '#f2c9a8' }, -.1, .35], [{ suit: '#264653', suit2: '#e9c46a', pattern: 'rings', hat: 'viking', hair: 'long', hairColor: '#6b4423', skin: '#e8b48f' }, .5, .1]].map(([lk, u, v], i) => {
          const p = dyn(Mo.person({ pants: '#3b3b3b', ...lk }, 'wave')); p.cull = 2.5; const [px, pz] = Wd(u, v); p.pos = [px, H(px, pz), pz]; p.rot = [0, yaw + (i ? -.9 : .7), 0]; bottle(p);
          p.anim.head.add(sph(.05, '#ff6b6b', .19, .2, 0));   // rote Nase
          obs('suff', px, pz, .4); this.advPick.push([p, i ? 'Betrunkener Wikinger' : 'Betrunkener Partygast', 1.6]); return p; });
        this.advUpd.push(t => D2.forEach((p, i) => { const sw = Math.sin(t * 1.3 + i * 2), A = p.anim; p.rot[0] = sw * .12; p.rot[2] = Math.sin(t * .9 + i) * .1; A.head.rot = [Math.sin(t * 1.7 + i) * .25, Math.sin(t * .6 + i) * .4, .15];
          A.legs.forEach((l, j) => { l.rot[2] = Math.sin(t * 1.3 + i * 2 + j * PI) * .15; }); if (A.wave) A.wave.rot = [Math.sin(t * .8 + i) * .25 - .3, 0, Math.max(0, Math.sin(t * .5 + i * 3)) * .9]; }));
        this.advUpd.push(bubbleFor(this, () => [D2[0].pos[0], D2[0].pos[1] + 2.15, D2[0].pos[2]], ['Hicks! 🍺', 'Proscht mitenand! 🍻', 'Wo isch s’Ziel?! 🥴'], 13, 4.5, 0));
        this.advUpd.push(bubbleFor(this, () => [D2[1].pos[0], D2[1].pos[1] + 2.25, D2[1].pos[2]], ['Nume no eis! 🍷', 'Hopp, Gas gä! 🥳', 'Ich ha di gärn, Mann! 🤗'], 13, 4.5, -6.5));
        focus('suff', D2[0], 'Zwei Betrunkene am Strassenrand'); } }

    // ===== Glatzköpfiger Bierbrauer draussen beim Ziel =====
    { const pref = sideAt(P, .9, -1, 16.5), sp = this.advSpot(pref[0], pref[1], 1.8, { step: .7 });
      if (sp) { const [x, z] = sp, q = P.at(.9), yaw = Math.atan2(-(q.p[2] - z), q.p[0] - x), c = Math.cos(yaw), s = Math.sin(yaw), Wd = (u, v) => [x + u * c + v * s, z - u * s + v * c], y = H(x, z), it = item(x, y, z, yaw), CU = '#c87533';
        // Kupferkessel auf Feuerstelle, Fässer, Malzsäcke, Schild
        it.s.add(N(G.cyl(.55, .55, .12, 12), '#5a5a5a', 0, .06, 0), N(G.cyl(.62, .5, .9, 14), CU, 0, .75, 0), N(G.torus(.6, .04, 16, 4), '#8a4a1a', 0, 1.2, 0).rotate(PI / 2, 0, 0), N(G.dome(.62, 14, 4), CU, 0, 1.2, 0).scale(1, .35, 1));
        for (let i = 0; i < 3; i++) { const a2 = i / 3 * PI * 2; it.s.add(rod([Math.cos(a2) * .5, 0, Math.sin(a2) * .5], [Math.cos(a2) * .45, .35, Math.sin(a2) * .45], .03, '#2b2b2b')); }
        for (let i = 0; i < 5; i++) { const a2 = i / 5 * PI * 2; it.s.add(N(G.cyl(.05, .05, .7, 6), '#5a3a22', Math.cos(a2) * .25, .12, Math.sin(a2) * .25).rotate(PI / 2, a2, 0)); }
        for (const [u, v, h] of [[-1.3, -.6, 0], [-1.3, .2, 0], [-1.3, -.2, .75]]) it.s.add(N(G.cyl(.32, .32, .75, 12), '#8a5a32', u, h + .375, v).scale(1, 1, 1), N(G.torus(.33, .02, 14, 4), '#555', u, h + .15, v).rotate(PI / 2, 0, 0), N(G.torus(.33, .02, 14, 4), '#555', u, h + .6, v).rotate(PI / 2, 0, 0));
        for (const v of [.9, 1.3]) it.s.add(N(G.sphere(.3, 8, 6), '#d9c49a', .9, .25, v).scale(1, .8, .8));
        it.s.add(box(.08, 1.6, .08, '#6b4a2b', 1.5, .8, -.9)); { const pl3 = Mo.plate('BRÄUSTUBE', .03, '#c87533', 4); pl3.pos = [1.55, 1.45, -.9]; pl3.rot = [0, PI / 2, 0]; it.s.add(pl3); }
        it.s.add(box(1.2, .06, .5, '#8a6a42', .9, .85, -.2), box(.06, .85, .4, '#6b4a2b', .4, .42, -.2), box(.06, .85, .4, '#6b4a2b', 1.4, .42, -.2));
        for (let i = 0; i < 4; i++) it.s.add(cyl(.05, .045, .16, 8, '#f2c14e', .6 + i * .2, .96, -.2), cyl(.051, .051, .04, 8, '#fffbe6', .6 + i * .2, 1.05, -.2));
        place('brau', it, 'Bierbrauer beim Ziel', 3); obs('brau', x, z, .8); obs('brau', ...Wd(-1.3, -.2), .7);
        const fire = dyn(N(G.sphere(.18, 7, 5), '#ff7a00', x, y + .2, z, { emis: 1 })), fire2 = dyn(N(G.sphere(.1, 6, 4), '#ffd23f', x, y + .22, z, { emis: 1 }));
        const steam = []; for (let i = 0; i < 6; i++) { const p = dyn(new Node(G.sphere(.16, 6, 4), '#f1f3f5', { alpha: .5 })); p.ph = i / 6; steam.push(p); }
        // Brauer: Glatze, Bierbauch, Schnauz, Lederschürze, rührt mit grossem Holzpaddel
        const [bx, bz] = Wd(-.15, .95), br = dyn(Mo.person({ suit: '#f4f1ea', suit2: '#f4f1ea', pattern: 'solid', hat: 'none', hair: 'bald', skin: '#f2c9a8', pants: '#3b2a1e' }, 'wave')); br.cull = 2.5;
        br.pos = [bx, H(bx, bz), bz]; br.rot = [0, yaw - PI / 2, 0]; obs('brau', bx, bz, .4);
        br.anim.bob.add(N(G.sphere(.26, 10, 8), '#f4f1ea', .1, .78, 0).scale(1.05, 1, 1.1), N(G.box(.05, .6, .42), '#7a4a2a', .3, .72, 0), N(G.box(.03, .05, .46), '#7a4a2a', .22, 1.0, 0));
        br.anim.head.add(N(G.box(.03, .03, .14), '#8a5a3a', .205, .15, 0), sph(.07, '#ffe0d0', .02, .42, 0));   // Schnauz, Glanzpunkt auf der Glatze
        if (br.anim.wave) br.anim.wave.add(rod([.05, .58, -.18], [.5, -.6, -.4], .025, '#a8794a'), box(.06, .25, .14, '#a8794a', .52, -.7, -.42));
        this.advUpd.push(t => { const f2 = .85 + Math.sin(t * 12) * .15 + Math.sin(t * 27) * .07; fire.scl = [f2, 1.2 + (f2 - .85) * 3, f2]; fire2.scl = [f2, f2, f2];
          steam.forEach(p => { const f = (t * .3 + p.ph) % 1; p.pos = [x + Math.sin(f * 6 + p.ph * 9) * .2, y + 1.4 + f * 1.8, z + Math.cos(f * 5 + p.ph * 7) * .2]; const k = .6 + f * 2; p.scl = [k, k, k]; p.alpha = .5 * (1 - f); });
          Mo.animatePerson(br, t, false, 0, Math.sin(t * .4) * .3); if (br.anim.wave) br.anim.wave.rot = [Math.sin(t * 1.8) * .35, Math.cos(t * 1.8) * .25, 0]; });
        this.advUpd.push(bubbleFor(this, () => [br.pos[0], br.pos[1] + 2.2, br.pos[2]], ['Frisch gebraut – Prost! 🍺', 'Noch 3 Wochen gären… 🍻', 'Ein Bier für jeden Termin! 😄'], 15, 5, -4));
        focus('brau', br, 'Bierbrauer beim Ziel'); this.brewer = br; this.advPick.push([br, 'Bierbrauer', 1.7]); } }

    // ===== EEE (Esteban) und AA werden auf Sänften getragen; die Fans vom Strassenrand scharen sich um sie =====
    { const WHO = [{ key: 'EEE', test: d => (d.look && String(d.look.initials || '').toUpperCase() === 'EEE') || /esteban/i.test(d.name || '') },
                   { key: 'AA', test: d => d.look && String(d.look.initials || '').toUpperCase() === 'AA' }];
      const road = (this.crowd || []).filter(c => !c.group.arena);
      // Hindernisse der bisherigen Strassenrand-Fans freigeben (die Plätze sind jetzt leer)
      { const rm = new Set(); for (const l of this.obs.values()) for (const o of l) if (o[2] === .5 && road.some(c => Math.abs((c.x0 ?? c.x) - o[0]) < .01 && Math.abs((c.z0 ?? c.z) - o[1]) < .01)) rm.add(o);
        if (rm.size) for (const [k, l] of this.obs) this.obs.set(k, l.filter(o => !rm.has(o))); }
      road.forEach(c => { if (c.x0 === undefined) { c.x0 = c.x; c.z0 = c.z; c.yaw0 = c.yaw; } });
      const LKS = [{ suit: '#e63946', suit2: '#ffffff', pattern: 'racing', hat: 'cap', hair: 'short', hairColor: '#1d1a17', skin: '#c98e62' }, { suit: '#3a86ff', suit2: '#ffd23f', pattern: 'rings', hat: 'none', hair: 'bun', hairColor: '#6b4423', skin: '#f2c9a8' },
        { suit: '#06d6a0', suit2: '#1d3557', pattern: 'racing', hat: 'viking', hair: 'long', hairColor: '#d9b45a', skin: '#e8b48f' }, { suit: '#ffd23f', suit2: '#e63946', pattern: 'checker', hat: 'party', hair: 'afro', hairColor: '#1d1a17', skin: '#6b4126' }];
      const groups = WHO.map((w, gi) => {
        // Sänfte: zwei Tragstangen, Plattform mit Tuch und Quasten; vier Tragende mit erhobenen Armen
        const g = dyn(new Node()), deck = new Node(), DY = 1.66, cloth = gi ? '#d62828' : '#ffd23f', trim = gi ? '#ffd23f' : '#c1121f';
        for (const sd of [-1, 1]) deck.add(N(G.cyl(.045, .045, 3.4, 8), '#8a5a32', 0, DY, sd * .42).rotate(0, 0, PI / 2), sph(.07, '#ffd23f', 1.7, DY, sd * .42), sph(.07, '#ffd23f', -1.7, DY, sd * .42));
        deck.add(box(1.9, .07, .95, '#6b4a2b', 0, DY + .05, 0), box(1.94, .16, .99, cloth, 0, DY - .03, 0));
        for (let i = 0; i < 8; i++) for (const sd of [-1, 1]) deck.add(N(G.cyl(.025, .01, .14, 5), trim, -.85 + i * .243, DY - .17, sd * .5));
        g.add(merge(deck));
        const carriers = [[1.2, .42], [1.2, -.42], [-1.2, .42], [-1.2, -.42]].map(([u, v], i) => { const p = Mo.person({ pants: '#2d3a55', ...LKS[(i + gi) % 4] }, 'cheer'); p.pos = [u, 0, v]; p.cull = 2.5; g.add(p); return p; });
        const extra = [...Array(6)].map((_, i) => { const p = dyn(Mo.person({ pants: '#3b3b3b', ...LKS[(i + gi * 2) % 4], suit: ['#8338ec', '#ff006e', '#2a9d8f', '#f4a261', '#3a86ff', '#e63946'][i] }, i % 3 === 0 ? 'flag' : i % 3 === 1 ? 'sign' : 'cheer', i % 3 === 1 ? 'HOPP ' + w.key + '!' : undefined, cloth)); p.cull = 2.5; return { node: p, extra: true, x: 0, z: 0, yaw: 0 }; });
        g.hide = true; extra.forEach(e => e.node.hide = true);
        return { w, g, carriers, extra, r: null, last: 0, fans: [] };
      });
      this.carryGroups = groups;
      this.advUpd.push((t, dt) => {
        const R0 = [...this.racers.values()].filter(r => r.data);
        groups.forEach(G2 => { G2.r = R0.find(r => G2.w.test(r.data)) || null; });
        const act = groups.filter(G2 => G2.r);
        // Strassenrand-Fans auf die getragenen Fahrzeuge verteilen (ohne getragene Fahrzeuge: an ihrem Platz bleiben)
        groups.forEach(G2 => { G2.fans = []; }); road.forEach((c, i) => { if (act.length) act[i % act.length].fans.push(c); });
        const dynExtra = [];
        groups.forEach((G2, gi) => { const r = G2.r; G2.g.hide = !r; G2.extra.forEach(e => e.node.hide = !r); if (!r) return;
          const cp = r.node.pos, yaw = r.node.rot[1], c = Math.cos(yaw), s = Math.sin(yaw), moving = Math.abs(r.cur - G2.last) > .00002; G2.last = r.cur;
          G2.g.pos = [cp[0], 0, cp[2]]; G2.g.rot = [0, yaw, 0]; cp[1] = 1.76;                       // Fahrzeug liegt auf der Sänfte
          G2.carriers.forEach((p, i) => { Mo.animatePerson(p, t * (moving ? 1 : .6) + i * .7, moving, moving ? 0 : .25, 0); p.anim.bob.pos[1] = moving ? Math.abs(Math.sin(t * 7 + i)) * .03 : 0; });
          // Fan-Masse im Oval rund um die Sänfte; laufen mit, wenn das Fahrzeug weiterfährt
          const all = [...G2.fans, ...G2.extra], n = all.length, dance = this.musicFor === r.id;
          all.forEach((m, k) => { const ang = k / n * PI * 2 + gi * .3, rad = 2.7 + (k % 3) * .75, u = Math.cos(ang) * rad * 1.35, v = Math.sin(ang) * rad, tx = cp[0] + u * c + v * s, tz = cp[2] - u * s + v * c;
            const nd = m.node; if (m.extra && !m.placed) { m.x = tx; m.z = tz; m.placed = true; } if (!m.extra && m.followT === undefined) m.followT = 0;
            const dx = tx - m.x, dz = tz - m.z, d = Math.hypot(dx, dz), walk = d > .2;
            if (walk) { const st = Math.min(d, (d > 8 ? 5 : 2.6) * dt); m.x += dx / d * st; m.z += dz / d * st; m.yaw = Math.atan2(-dz, dx); }
            else m.yaw = Math.atan2(-(cp[2] - m.z), cp[0] - m.x);
            nd.pos = [m.x, this.height(m.x, m.z), m.z]; nd.rot = [0, m.yaw, 0]; m.excite = 2;
            if (walk) Mo.animatePerson(nd, t + k, true, 0, 0);
            else { Mo.animatePerson(nd, t + k * .37, false, dance ? 1 : .8 + .2 * Math.sin(t * 2 + k), 0); if (dance) { nd.rot = [0, m.yaw + Math.sin(t * 4.3 + k * .5) * .35, Math.sin(t * 4.3 + k) * .08]; nd.pos[1] += Math.abs(Math.sin(t * 4.3 + k * .9)) * .12; } }
            dynExtra.push([m.x, m.z, .42, null]); });
          G2.carriers.forEach((p, i) => { const u = i < 2 ? 1.2 : -1.2, v = i % 2 ? -.42 : .42; dynExtra.push([cp[0] + u * c + v * s, cp[2] - u * s + v * c, .4, null]); }); });
        // ohne getragene Fahrzeuge: Strassenrand-Fans zurück an ihren Platz
        if (!act.length) road.forEach(m => { if (m.x !== m.x0 || m.z !== m.z0) { m.x = m.x0; m.z = m.z0; m.yaw = m.yaw0; m.node.pos = [m.x, this.height(m.x, m.z), m.z]; m.node.rot = [0, m.yaw, 0]; } });
        for (const m of road) if (!groups.some(G2 => G2.r && G2.fans.includes(m))) dynExtra.push([m.x, m.z, .5, null]);   // stehende Fans bleiben Hindernisse
        this.extraDyn = dynExtra;
      });
      groups.forEach(G2 => G2.extra.forEach((e, i) => this.advPick.push([e.node, 'Fan von ' + G2.w.key, 1.6]))); }

    // ===== Cheerleading-Team bei Esteban: Basket Toss (Flyer wird in die Luft geworfen) und Pompon-Tänzerinnen =====
    { const EG = (this.carryGroups || [])[0]; if (EG) {
      const UNI = { suit: '#c1121f', suit2: '#ffffff', pattern: 'racing', hat: 'none', pants: '#ffffff' }, HC = ['#d9b45a', '#3b2a1e', '#8a3b1f', '#1d1a17', '#6b4423', '#d9b45a', '#3b2a1e', '#1d1a17'], SKC = ['#f2c9a8', '#c98e62', '#e8b48f', '#9a6440', '#f6d3b3', '#e8b48f', '#6b4126', '#f2c9a8'];
      const squad = dyn(new Node()); squad.hide = true; let si = 0;
      const girl = (kind, u, v, sc, pom) => { const i = si++, p = Mo.person({ ...UNI, hair: i % 2 ? 'ponytail' : 'bun', hairColor: HC[i % 8], skin: SKC[i % 8] }, kind); p.scl = [sc, sc, sc]; p.pos = [u, 0, v]; p.cull = 2.5;
        p.anim.bob.add(N(G.cyl(.2, .34, .26, 12), '#ffffff', 0, .56, 0), N(G.cyl(.205, .345, .05, 12), '#c1121f', 0, .44, 0));                               // Faltenrock
        p.anim.head.add(N(G.sphere(.06, 6, 4), '#ffffff', -.12, .52, 0).scale(.6, .8, 1.6));                                                        // Haarschleife
        if (pom) for (const sd of [-1, 1]) { const pm = new Node().at(.06, .62, sd * .38); for (let k = 0; k < 7; k++) pm.add(N(G.sphere(.075, 6, 4), k % 2 ? '#ffffff' : '#ffd23f', Math.cos(k) * .06, Math.sin(k * 1.7) * .06, Math.sin(k) * .06)); p.anim.upper.add(pm); }
        squad.add(p); return p; };
      // Stunt-Gruppe: zwei Bases (Korb), eine Back-Base, ein Flyer
      const b1 = girl('cheer', 0, .32, 1), b2 = girl('cheer', 0, -.32, 1), bk = girl('cheer', -.55, 0, 1.03), fly = girl('cheer', 0, 0, .86, true);
      b1.rot = [0, -PI / 2 + .2, 0]; b2.rot = [0, PI / 2 - .2, 0];
      // Pompon-Reihe davor
      const line = [-1.9, -1.0, 1.0, 1.9].map((v, i) => girl('cheer', 1.4, v, .96, true));
      let sx = null, sz = null;
      this.advUpd.push((t, dt) => { const r = EG.r; squad.hide = !r; if (!r) return;
        const cp = r.node.pos, yaw = r.node.rot[1], c = Math.cos(yaw), s = Math.sin(yaw), u = -7.2, v = 0, tx = cp[0] + u * c + v * s, tz = cp[2] - u * s + v * c;
        if (sx === null) { sx = tx; sz = tz; } const dx = tx - sx, dz = tz - sz, d = Math.hypot(dx, dz), walk = d > .2;
        if (walk) { const st = Math.min(d, 2.6 * dt); sx += dx / d * st; sz += dz / d * st; }
        squad.pos = [sx, this.height(sx, sz), sz]; squad.rot = [0, yaw, 0];                        // Blick zur Sänfte (+X)
        if (this.extraDyn) this.extraDyn.push([sx, sz, 1.4, null], [sx + 1.4 * c, sz - 1.4 * s, 1.9, null]);   // Wanderer und Tiere weichen dem Team aus
        if (walk) { [b1, b2, bk, fly, ...line].forEach((p, i) => { Mo.animatePerson(p, t + i, true, 0, 0); }); fly.pos = [0, 0, 0]; fly.rot = [0, 0, 0]; return; }
        // Basket Toss: Laden (Dip) – Wurf mit Toe-Touch oder Schraube – Cradle-Fang – zurück in den Stand
        const CY = 5.2, k = Math.floor(t / CY), f = (t % CY) / CY * CY, twist = k % 2 === 1, LIFT = 1.55;
        let fy = LIFT, frx = 0, fry = 0, legSplit = 0, dip = 0, armsUp = 1;
        if (f < .7) { dip = Math.sin(f / .7 * PI) * .18; fy = LIFT - dip; }                                       // Laden
        else if (f < 2.05) { const q = (f - .7) / 1.35; fy = LIFT + 4 * 2.2 * q * (1 - q); if (twist) fry = q * PI * 2; else legSplit = Math.sin(q * PI) > .6 ? 1 : 0; armsUp = 1; }   // Flug
        else if (f < 2.6) { const q = (f - 2.05) / .55; fy = LIFT - .55 * Math.sin(q * PI * .5); frx = q * PI / 2 * .9; dip = .12 * Math.sin(q * PI); }   // Cradle
        else if (f < 3.4) { const q = (f - 2.6) / .8; fy = LIFT - .55 + .55 * q; frx = (1 - q) * PI / 2 * .9; }                                      // zurück in den Stand
        fly.pos = [0, fy * (1 / 1), 0]; fly.rot = [frx, fry, 0];
        Mo.animatePerson(fly, t, false, 0, 0); fly.anim.bob.pos[1] = 0;
        fly.anim.legs.forEach(l => { l.rot = [legSplit ? (l.pos[2] > 0 ? -1.35 : 1.35) : 0, 0, legSplit ? .35 : 0]; });
        for (const p of [b1, b2, bk]) { Mo.animatePerson(p, t, false, 0, 0); p.anim.bob.pos[1] = -dip; }
        // Pompon-Reihe: synchrone Choreo (Sprünge, Kicks, Armbewegungen)
        const beat = Math.floor(t * 1.6) % 8;
        line.forEach((p, i) => { Mo.animatePerson(p, t * 1.0, false, beat < 2 ? 1 : 0, 0); const A = p.anim;
          A.upper.rot = [beat === 2 || beat === 3 ? Math.sin(t * 10) * .35 : beat === 6 ? .3 * (i % 2 ? 1 : -1) : 0, 0, 0];
          A.legs.forEach((l, j) => { l.rot[2] = beat === 4 && j === 0 ? 1.4 : beat === 5 && j === 1 ? 1.4 : 0; });
          p.rot = [0, beat === 7 ? (t * 8) % (PI * 2) : 0, 0]; }); });
      this.advUpd.push(bubbleFor(this, () => EG.r && squad.pos ? [squad.pos[0], squad.pos[1] + 2.6, squad.pos[2]] : null, ['Go Esteban, go! 📣', 'E-S-T-E-B-A-N! 🎉', 'Gimme an E! 📣', 'Hopp Esteban! ⭐'], 9, 4, 1));
      this.advPick.push([fly, 'Cheerleaderin (Flyer)', 1.6]); focus('cheer', squad, 'Cheerleading bei Esteban'); } }

    // ===== Muskelprotze beim Bauernhof (ganzjährig) =====
    if (this.farm) { const F = this.farm, SK = '#d9a07a', ts = this.path.at(.5);
      const faceTrack = (x, z) => { let bd = 1e9, bp = null; for (let i = 0; i <= 100; i++) { const q = P.at(i / 100), d = Math.hypot(q.p[0] - x, q.p[2] - z); if (d < bd) { bd = d; bp = q.p; } } return Math.atan2(-(bp[2] - z), bp[0] - x); };
      // 1) Bankdrücken neben dem Hof
      const pb = F.w(-15, 1.5), sp = this.advSpot(pb[0], pb[1], 1.4, { step: .6 });
      if (sp) { const [x, z] = sp, yaw = faceTrack(x, z) + PI / 2, y0 = H(x, z), it = item(x, y0, z, yaw);
        // Hantelbank (entlang lokaler X-Achse), Ablage, Scheiben, Kurzhanteln, Gummimatte
        it.s.add(box(2.0, .03, 1.5, '#2b2d31', 0, .015, 0), box(1.25, .1, .3, '#1b1b1f', -.05, .46, 0), box(1.15, .05, .26, '#c1121f', -.05, .52, 0));
        for (const bx of [-.55, .45]) it.s.add(box(.06, .42, .06, '#8d9399', bx, .21, 0), box(.06, .04, .4, '#8d9399', bx, .02, 0));
        for (const sd of [-1, 1]) { it.s.add(box(.06, 1.25, .06, '#8d9399', -.62, .62, sd * .5), box(.12, .04, .06, '#8d9399', -.56, 1.08, sd * .5), box(.3, .04, .06, '#8d9399', -.72, .02, sd * .5));
          for (let k = 0; k < 3; k++) it.s.add(N(G.cyl(.22 - k * .04, .22 - k * .04, .04, 14), '#1b1b1f', -.8 + k * .02, .22 - k * .04 + .02, sd * .78).rotate(PI / 2, 0, 0)); }
        for (const [dx2, dz2] of [[.75, .55], [.85, .4]]) { it.s.add(N(G.cyl(.018, .018, .32, 6), '#8d9399', dx2, .06, dz2).rotate(PI / 2, 0, 0)); for (const e of [-.13, .13]) it.s.add(N(G.cyl(.06, .06, .06, 8), '#1b1b1f', dx2, .06, dz2 + e).rotate(PI / 2, 0, 0)); }
        place('bank', it, 'Bankdrücker', 3); obs('bank', x, z, 1.1);
        // Athlet: auf dem Rücken liegend (Blick nach oben), Kopf zur Ablage
        const holder = dyn(new Node().at(x, y0, z)); holder.rot = [0, yaw, 0];
        const man = (person({ suit: SK, suit2: SK, skin: SK, pattern: 'solid', hat: 'none', hair: 'short', hairColor: '#1d1a17', pants: '#2d3a55' }, 'stand', 1.08));
        const A = man.anim; A.upper.children.length = 0; muscles(man, SK, null);
        A.head.add(N(G.box(.05, .045, .42), '#c1121f', .02, .27, 0));                                                    // Stirnband
        const c = Math.cos(yaw), s = Math.sin(yaw), W = (u, v) => [x + u * c + v * s, z - u * s + v * c], [mx, mz] = W(-.4, 0);
        man.pos = [.64, .8, 0]; man.rot = [0, 0, PI / 2]; man.children.shift(); holder.add(man);   // ohne Bodenschatten   // liegt auf dem Rücken, Kopf Richtung Ablage
        for (const l of A.legs) l.rot = [0, 0, -1.25];
        // Arme mit Gelenken (Oberarm, Unterarm), Hantelstange
        const armN = [-1, 1].map(sd => { const u = seg(.09, SK), f = seg(.07, SK), sh = N(G.sphere(.11, 8, 6), SK), el = N(G.sphere(.075, 7, 5), SK), hd2 = N(G.sphere(.065, 7, 5), SK), bi = N(G.sphere(.1, 8, 6), SK);
          A.upper.add(u, f, sh, el, hd2, bi); return { sd, u, f, sh, el, hd: hd2, bi }; });
        const bar = new Node(); bar.add(N(G.cyl(.022, .022, 1.9, 8), '#c0c7cf', 0, 0, 0).rotate(PI / 2, 0, 0));
        for (const sd of [-1, 1]) { bar.add(N(G.cyl(.04, .04, .05, 8), '#8d9399', 0, 0, sd * .6).rotate(PI / 2, 0, 0)); for (let k = 0; k < 3; k++) bar.add(N(G.cyl(.24 - k * .05, .24 - k * .05, .05, 16), k === 1 ? '#c1121f' : '#1b1b1f', 0, 0, sd * (.67 + k * .055)).rotate(PI / 2, 0, 0)); }
        A.upper.add(bar);
        this.advUpd.push(t => { const cyc = t % 30, rep = cyc < 24 ? (cyc % 3) / 3 : 1;                // 8 Wiederholungen, dann Pause
          const down = cyc < 24 ? (rep < .45 ? rep / .45 : rep < .8 ? 1 - (rep - .45) / .35 : 0) : 0, ease = .5 - .5 * Math.cos(down * PI);
          const hx = .66 - ease * .4, strain = cyc < 24 && rep >= .45 && rep < .8;
          A.upper.pos = [0, .62 + .39, 0]; A.upper.rot = [0, 0, 0]; A.bob.pos[1] = 0;
          A.head.rot = [0, 0, strain ? Math.sin(t * 30) * .02 : 0];
          for (const r of armN) { const S2 = [-.01, 0, r.sd * .215], Hh = [hx, -.02, r.sd * .42], d = Math.hypot(Hh[0] - S2[0], Hh[1] - S2[1], Hh[2] - S2[2]), L1 = .31, L2 = .3;
            const dd = Math.min(d, L1 + L2 - .001), dir = [(Hh[0] - S2[0]) / d, (Hh[1] - S2[1]) / d, (Hh[2] - S2[2]) / d], aa = (L1 * L1 - L2 * L2 + dd * dd) / (2 * dd), hh = Math.sqrt(Math.max(0, L1 * L1 - aa * aa));
            let pole = [-.7, -.25, r.sd * .9]; const pd = pole[0] * dir[0] + pole[1] * dir[1] + pole[2] * dir[2]; pole = pole.map((v, i) => v - pd * dir[i]); const pl = Math.hypot(...pole) || 1; pole = pole.map(v => v / pl);
            const E = [S2[0] + dir[0] * aa + pole[0] * hh, S2[1] + dir[1] * aa + pole[1] * hh, S2[2] + dir[2] * aa + pole[2] * hh];
            setSeg(r.u, S2, E); setSeg(r.f, E, Hh); r.sh.pos = S2; r.el.pos = E; r.hd.pos = Hh; r.bi.pos = [(S2[0] + E[0]) / 2 + .02, (S2[1] + E[1]) / 2 + .02, (S2[2] + E[2]) / 2]; r.bi.scl = strain ? [1.15, 1.15, 1.15] : [1, 1, 1]; }
          bar.pos = [hx, -.02, 0];
          for (const l of A.legs) l.rot = [0, 0, -1.25]; });
        focus('bank', holder, 'Bankdrücker'); this.bencher = holder; this.advPick.push([holder, 'Bankdrücker', 1]); }
      // 2) Grosser Muskelprotz mit Mistgabel
      const pf = F.w(14.5, 3), sp2 = this.advSpot(pf[0], pf[1], .6, { step: .6 });
      if (sp2) { const [x, z] = sp2, yaw = faceTrack(x, z), g = dyn(person({ suit: SK, suit2: SK, skin: '#c98e62', pattern: 'solid', hat: 'none', hair: 'long', hairColor: '#3b2a1e', pants: '#4a5a3a' }, 'fork', 1.32));
        muscles(g, '#c98e62', [[1, [.08, -.36, .26]], [-1, [.2, .05, -.26]]]); beard(g, '#3b2a1e');
        g.pos = [x, H(x, z), z]; g.rot = [0, yaw, 0]; g.scl = [1.32, 1.32, 1.45]; obs('gabel', x, z, .6);
        this.advUpd.push(t => { const A = g.anim, w = t % 12, lift = w > 8 && w < 10.5 ? Math.sin((w - 8) / 2.5 * PI) : 0;   // ab und zu Heu stemmen
          Mo.animatePerson(g, t, false, 0, Math.sin(t * .3) * .4); A.upper.rot = [0, 0, -lift * .35]; A.bob.pos[1] = Math.sin(t * 1.2) * .01; });
        focus('gabel', g, 'Muskelprotz mit Mistgabel'); this.forkman = g; this.advPick.push([g, 'Muskelprotz mit Mistgabel', 2.1]); } }

    // ===== Adventskranz beim Pingpong-Tisch (ab 1. Advent) =====
    if (st.wreath && this.games) { const gm = this.games, pref = gm.w(-4, 3.3);
      const sp = this.advSpot(pref[0], pref[1], .7, { games: true, track: 6.8, step: .5 });
      if (sp) { const [x, z] = sp, y = H(x, z), it = item(x, y, z, Math.atan2(gm.V[0], gm.V[1]));
        // Holztisch
        it.s.add(box(1.0, .06, 1.0, '#8a6a42', 0, .74, 0)); for (const [a, b] of [[-.42, -.42], [.42, -.42], [-.42, .42], [.42, .42]]) it.s.add(box(.07, .72, .07, '#6b4a2b', a, .36, b));
        it.s.add(N(G.cyl(.47, .47, .015, 16), '#f4f1ea', 0, .775, 0));   // Tischtuch
        // Kranz: Tannengrün, Zapfen, rote Schleifen
        it.s.add(N(G.torus(.3, .085, 20, 6), '#1f5f35', 0, .83, 0).rotate(PI / 2, 0, 0));
        for (let i = 0; i < 28; i++) { const a = i / 28 * PI * 2, r = .3 + (i % 3 - 1) * .05; it.s.add(N(G.cyl(0, .035, .12, 4), i % 2 ? '#2d7a45' : '#1a5230', Math.cos(a) * r, .86, Math.sin(a) * r).rotate(Math.sin(a) * 1.1, 0, -Math.cos(a) * 1.1)); }
        for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 4; it.s.add(N(G.sphere(.04, 7, 5), '#6b4426', Math.cos(a) * .38, .86, Math.sin(a) * .38).scale(1, 1.4, 1)); }
        for (let i = 0; i < 4; i++) { const a = i / 4 * PI * 2 + PI / 8; it.s.add(N(G.box(.1, .05, .03), '#c1121f', Math.cos(a) * .4, .87, Math.sin(a) * .4).rotate(0, -a, 0)); for (let k = 0; k < 6; k++) it.s.add(sph(.022, ['#c1121f', '#ffd23f'][k % 2], Math.cos(a + k * .4 + .2) * .3, .91, Math.sin(a + k * .4 + .2) * .3)); }
        // Kerzen (rot): Kerze 1 brennt seit dem 1. Advent und ist am kürzesten
        const lit = st.candles, ord = [0, 2, 1, 3];
        for (let i = 0; i < 4; i++) { const a = ord[i] / 4 * PI * 2, cxk = Math.cos(a) * .3, czk = Math.sin(a) * .3, burned = Math.max(0, lit - i) * .028, h = .26 - burned + (i < lit ? 0 : .01);
          it.s.add(N(G.cyl(.042, .046, h, 10), '#c1121f', cxk, .86 + h / 2, czk), N(G.cyl(.046, .046, .012, 10), '#a00e19', cxk, .86 + h - .004, czk), N(G.cyl(.003, .003, .03, 4), '#222', cxk, .86 + h + .015, czk));
          if (i < lit) { const wc = new Node().at(x, y, z); wc.rot = it.s.rot.slice(); const f = flame(cxk, .86 + h + .05, czk, 1); f.ph = Math.random() * 9; wc.add(f, new Node(G.sphere(.016, 5, 4), '#fff4c2', { emis: 1 }).at(cxk, .86 + h + .045, czk)); dyn(wc, flick(f)); } }
        obs('kranz', x, z, .75); place('kranz', it, lit === 4 ? 'Adventskranz (4. Advent)' : `Adventskranz (${lit}. Advent)`, 3);
        this.wreathFocus = this.advFocus.kranz; } }

    const D = st.doors;
    // 1 Lichterkette an der Startlinie
    if (D >= 1) { const ST = Fo.START_T - .012, q = P.at(ST), it = item(q.p[0], 0, q.p[2], Math.atan2(q.tan[0], q.tan[2])), W = 5.2 + Fo.TW;
      for (const zz of [-.18, .18]) for (let i = 0; i <= 40; i++) { const f = i / 40, xx = -W + f * 2 * W, yy = 3.95 - Math.sin(f * PI) * .55; it.g.add(sph(.07, LIGHTS[i % LIGHTS.length], xx, yy, zz)); if (i % 2) it.s.add(N(G.box(.08, .01, .01), '#2b3a2b', xx, yy + .06, zz)); }
      for (const sx of [-W, W]) for (let i = 0; i < 18; i++) { const a = i * .9, yy = .3 + i * .21; it.g.add(sph(.06, LIGHTS[(i + 2) % LIGHTS.length], sx + Math.cos(a) * .32, yy, Math.sin(a) * .32)); }
      place(1, it, 'Lichterkette am Start', 10); }
    // 2 Schneemann
    if (D >= 2) { const [px, pz] = sideAt(P, .13, 1, 10.5), sp = this.advSpot(px, pz, .8);
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, Math.atan2(-(P.at(.13).p[2] - z), P.at(.13).p[0] - x));
        it.s.add(sph(.55, SNOW, 0, .5, 0), sph(.4, SNOW, 0, 1.25, 0), sph(.28, SNOW, 0, 1.8, 0));
        for (let i = 0; i < 3; i++) it.s.add(sph(.045, '#1b1b1b', .4 - i * .015, 1.1 + i * .17, 0));
        it.s.add(sph(.035, '#1b1b1b', .24, 1.88, .1), sph(.035, '#1b1b1b', .24, 1.88, -.1), N(G.cyl(0, .055, .3, 7), '#ff7f11', .38, 1.8, 0).rotate(0, 0, -PI / 2));
        for (let i = 0; i < 5; i++) it.s.add(sph(.022, '#1b1b1b', .25, 1.7 - Math.sin(i / 4 * PI) * .05, (i - 2) * .045));
        it.s.add(N(G.torus(.27, .055, 14, 6), '#c1121f', 0, 1.55, 0).rotate(PI / 2, 0, 0), N(G.box(.08, .35, .1), '#c1121f', .14, 1.38, .22).rotate(0, 0, .15));   // Schal
        it.s.add(N(G.cyl(.2, .2, .28, 10), '#1b1b1b', 0, 2.17, 0), N(G.cyl(.3, .3, .03, 12), '#1b1b1b', 0, 2.03, 0), N(G.cyl(.205, .205, .05, 10), '#c1121f', 0, 2.08, 0));
        it.s.add(rod([0, 1.35, .32], [.15, 1.75, .85], .025, '#6b4a2b'), rod([0, 1.35, -.32], [-.1, 1.65, -.85], .025, '#6b4a2b'), rod([.15, 1.75, .85], [.25, 1.85, .95], .015, '#6b4a2b'));
        it.s.add(rod([.15, .1, -.7], [.05, 1.9, -.55], .03, '#8a6a42'), N(G.cyl(.02, .16, .4, 8), '#c9a24a', .17, .2, -.72).rotate(0, 0, -.05));   // Besen
        obs(2, x, z, .7); place(2, it, 'Schneemann', 3); } }
    // 3 Vogelhäuschen
    if (D >= 3) { const [px, pz] = sideAt(P, .27, -1, 10.5), sp = this.advSpot(px, pz, .5);
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, R() * 6);
        it.s.add(cyl(.05, .06, 1.6, 6, '#6b4a2b', 0, .8, 0), box(.7, .05, .55, '#8a6a42', 0, 1.62, 0), box(.5, .3, .35, '#a8794a', 0, 1.8, 0));
        // Satteldach: zwei geneigte Dachflächen (First in der Mitte), Giebeldreiecke, Schnee obendrauf
        for (const sd of [-1, 1]) it.s.add(N(G.box(.62, .035, .3), '#c1121f', 0, 2.03, sd * .13).rotate(sd * .6, 0, 0), N(G.box(.6, .03, .26), SNOW, 0, 2.06, sd * .125).rotate(sd * .6, 0, 0));
        it.s.add(N(G.custom(B => { for (const sx of [-.25, .25]) { const t = [[sx, 1.95, -.175], [sx, 1.95, .175], [sx, 2.1, 0]]; B.tri(...t); B.tri(t[0], t[2], t[1]); } }), '#a8794a'), sph(.04, '#3b2a1e', .251, 1.82, 0));
        for (let i = 0; i < 14; i++) it.s.add(sph(.015, '#d9b45a', (R() - .5) * .55, 1.66, (R() - .5) * .45));
        const bird = (bx, bz, ry, robin) => { const b = new Node().at(bx, 1.7, bz); b.rot = [0, ry, 0]; const c = robin ? '#7a5a3a' : '#3a86ff';
          b.add(N(G.sphere(.06, 7, 5), robin ? '#e8743b' : '#f2d14a', .015, 0, 0).scale(1.2, 1, .9), N(G.sphere(.055, 7, 5), c, -.025, .02, 0).scale(1.3, .9, .9), N(G.sphere(.04, 7, 5), robin ? '#e8743b' : '#1b1b1b', .06, .06, 0), N(G.cyl(0, .012, .03, 4), '#d9a520', .1, .06, 0).rotate(0, 0, -PI / 2), N(G.box(.07, .01, .04), c, -.09, .02, 0).rotate(0, 0, .3));
          if (!robin) b.add(N(G.sphere(.02, 5, 4), '#ffffff', .06, .06, .03), N(G.sphere(.02, 5, 4), '#ffffff', .06, .06, -.03));
          Mo.eyes(b, [.06, .06, 0], [.04, .04, .04], [.4, .3, .86], .009); it.s.add(b); };
        bird(.18, .1, .3, false); bird(-.15, -.12, 2.6, false); bird(.02, .18, -1.2, true);
        obs(3, x, z, .45); place(3, it, 'Vogelhäuschen', 2.5); } }
    // 4 Kerzen in den Fenstern des Bauernhauses
    if (D >= 4 && this.farm && this.farmWins && this.farmWins.length) { const F = this.farm, it = item(F.x, F.level, F.z, F.yaw);
      for (const [x, y, z, s] of this.farmWins) { if (z < 0) continue; const cy = y - .52 * s + .01;
        it.s.add(N(G.cyl(.035, .035, .16, 8), '#f4efe2', x, cy + .08, z + .17)); it.g.add(N(G.sphere(.03, 6, 4), '#ffb02e', x, cy + .2, z + .17).scale(1, 1.6, 1)); }
      const f = F.w(-5.5, 0); this.advStatic.push(...bake(it, 14)); focus(4, new Node().at(f[0], F.level + 2, f[1]), 'Kerzen im Bauernhaus'); }
    // 5 Grittibänze auf dem Brunnenrand
    if (D >= 5 && this.farm) { const F = this.farm, it = item(F.x, F.level, F.z, F.yaw);
      for (let i = 0; i < 3; i++) { const g = new Node().at(-5.15 + i * .7, .72, 4.02); g.rot = [0, PI / 2 - .2 + i * .2, 0]; const c = '#c98a4a', dk = '#8a5a2b';
        g.add(N(G.sphere(.1, 8, 6), c, 0, .15, 0).scale(.75, 1.2, .6), N(G.sphere(.075, 8, 6), c, 0, .33, 0).scale(.9, .95, .7), N(G.cyl(.035, .04, .16, 6), c, .07, .05, .05).rotate(.3, 0, .2), N(G.cyl(.035, .04, .16, 6), c, -.07, .05, .05).rotate(.3, 0, -.2),
          N(G.cyl(.03, .035, .15, 6), c, .11, .2, 0).rotate(0, 0, -1.1), N(G.cyl(.03, .035, .15, 6), c, -.11, .2, 0).rotate(0, 0, 1.1), sph(.012, '#3b1f0e', .025, .36, .05), sph(.012, '#3b1f0e', -.025, .36, .05), N(G.box(.05, .01, .01), '#3b1f0e', 0, .3, .052));
        for (let k = 0; k < 3; k++) g.add(sph(.013, k ? '#3b1f0e' : '#ffffff', 0, .22 - k * .06, .062)); g.add(N(G.box(.12, .02, .02), dk, 0, .1, .055)); it.s.add(g); }
      this.advStatic.push(...bake(it, 14)); const f = F.w(-4.4, 3.6); focus(5, new Node().at(f[0], F.level + .5, f[1]), 'Grittibänze am Brunnen'); }
    // 6 Schlitten mit Geschenken
    if (D >= 6) { const [px, pz] = sideAt(P, .4, 1, 10.5), sp = this.advSpot(px, pz, 1);
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, R() * 6);
        for (const sz of [-.32, .32]) { it.s.add(box(1.5, .05, .06, '#b8862a', -.05, .06, sz), N(G.torus(.18, .03, 10, 4, PI * .55), '#b8862a', .7, .22, sz).rotate(0, 0, -.6)); for (const sx of [-.5, .1, .55]) it.s.add(box(.05, .22, .05, '#7a1c1c', sx, .18, sz)); }
        it.s.add(box(1.3, .06, .74, '#a3242b', 0, .3, 0), box(1.3, .25, .05, '#a3242b', 0, .44, .36), box(1.3, .25, .05, '#a3242b', 0, .44, -.36), box(.05, .5, .74, '#a3242b', -.65, .55, 0));
        gift(it, -.3, .33, .05, .32, '#2a9d8f', '#ffd23f', .3); gift(it, .2, .33, -.12, .28, '#c1121f', '#ffffff', -.2); gift(it, .05, .6, .05, .22, '#ffd23f', '#c1121f', .5); gift(it, .45, .33, .18, .2, '#3a86ff', '#ffffff', .1);
        obs(6, x, z, .95); place(6, it, 'Schlitten mit Geschenken', 2.5); } }
    // 7 Eisläufer auf dem Teich
    if (D >= 7 && this.pond) { const PD = this.pond, ry = PD.y + .02, rr = PD.r * .55;
      const sk = [{ suit: '#c1121f', hat: 'santa', hair: 'long', hairColor: '#6b4423', skin: '#f6d3b3' }, { suit: '#3a86ff', hat: 'cap', hair: 'short', hairColor: '#1d1a17', skin: '#c98e62' }, { suit: '#2a9d8f', hat: 'none', hair: 'ponytail', hairColor: '#d9b45a', skin: '#e8b48f' }];
      sk.forEach((lk, i) => { const p = dyn(person(lk, i === 1 ? 'cheer' : 'wave', .9)), off = i * 2.1, rad = rr * (1 - i * .12);
        p.anim.legs.forEach(l => l.add(N(G.box(.22, .02, .03), '#c0c7cf', .05, -.62, 0)));   // Schlittschuhe
        this.advUpd.push(t => { const a = t * .32 + off, x = PD.x + Math.cos(a) * rad, z = PD.z + Math.sin(a) * rad; p.pos = [x, ry, z]; p.rot = [Math.sin(t * 1.6 + i) * .05, Math.atan2(-Math.cos(a), -Math.sin(a)), Math.sin(t * 1.6 + i) * .12];
          Mo.animatePerson(p, t + i, false, i === 1 ? .3 : 0, 0); for (const l of p.anim.legs) l.rot[2] = Math.sin(t * 1.6 + i + l.phase) * .25; });
        if (i === 0) focus(7, p, 'Eisläufer auf dem Teich'); }); }
    // 8 Samichlaus mit Schmutzli und Esel (nur am 8.12.); danach bleibt ein Chlaussack beim Start
    if (D >= 8) {
      if (st.chlausDay) { const sam = person({ suit: '#b5121b', suit2: '#f4f1ea', pattern: 'solid', hat: 'santa', hair: 'bald', skin: '#f2c9a8', pack: '#8a6a42', pants: '#b5121b' }, 'hiker', 1.18); beard(sam, '#f7f7f2');
        const sch = dyn(person({ suit: '#3b2a1e', suit2: '#3b2a1e', pattern: 'solid', hat: 'none', hair: 'curly', hairColor: '#1d1a17', skin: '#c98e62', pants: '#2b2018' }, 'fork', 1.12)); beard(sch, '#2b2018');
        const esel = dyn(quad('donkey')); esel.scl = [1.2, 1.2, 1.2]; esel.add(N(G.sphere(.2, 8, 6), '#8a6a42', -.1, 1.15, .28).scale(1.2, .8, .7), N(G.sphere(.2, 8, 6), '#8a6a42', -.1, 1.15, -.28).scale(1.2, .8, .7));
        const h = { node: sam, t: .06, dir: 1, side: -1, speed: .55, pause: 0, nextPause: 6, ph: 0, chlaus: true, name: 'Samichlaus', trail: [] }; this.hikers.push(h);
        this.advUpd.push((t, dt) => { const p = sam.pos.slice(); const tr = h.trail; if (!tr.length || Math.hypot(p[0] - tr[0][0], p[2] - tr[0][2]) > .08) { tr.unshift(p); if (tr.length > 80) tr.pop(); }
          const at = dist => { let acc = 0; for (let i = 1; i < tr.length; i++) { const s = Math.hypot(tr[i][0] - tr[i - 1][0], tr[i][2] - tr[i - 1][2]); if (acc + s >= dist) { const f = (dist - acc) / (s || 1); return [tr[i - 1][0] + (tr[i][0] - tr[i - 1][0]) * f, tr[i - 1][2] + (tr[i][2] - tr[i - 1][2]) * f, i]; } acc += s; } return tr.length ? [tr[tr.length - 1][0], tr[tr.length - 1][2], tr.length - 1] : [p[0], p[2], 0]; };
          const walk = h.pause <= 0;
          [[sch, 1.4], [esel, 3.0]].forEach(([n, ds]) => { const [x, z, i] = at(ds), [x2, z2] = at(ds - .4); n.pos = [x, this.height(x, z), z]; if (Math.hypot(x2 - x, z2 - z) > .01) n.rot = [0, Math.atan2(-(z2 - z), x2 - x), 0];
            if (n === esel) animQuad(n, t, walk); else Mo.animatePerson(n, t + 1.3, walk, walk ? 0 : .35, 0); }); });
        focus(8, sam, 'Samichlaus mit Schmutzli und Esel'); }
      else { const ST = Fo.START_T, [px, pz] = sideAt(P, ST + .02, 1, 9.5), sp = this.advSpot(px, pz, .6);
        if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, R() * 6);
          it.s.add(N(G.sphere(.35, 10, 7), '#a8865a', 0, .32, 0).scale(1, 1.15, 1), N(G.cyl(.12, .22, .2, 8), '#a8865a', 0, .7, 0), N(G.torus(.12, .025, 8, 4), '#c1121f', 0, .66, 0).rotate(PI / 2, 0, 0));
          for (let i = 0; i < 9; i++) { const a = i * .7, r = .45 + (i % 3) * .08; it.s.add(i % 3 === 2 ? N(G.sphere(.05, 7, 5), '#a8743a', Math.cos(a) * r, .05, Math.sin(a) * r).scale(1.2, .8, 1) : sph(.065, '#ff8c1a', Math.cos(a) * r, .065, Math.sin(a) * r)); }
          it.s.add(N(G.box(.18, .03, .12), '#8a4b20', .25, .02, -.5).rotate(0, .4, 0), N(G.box(.18, .03, .12), '#8a4b20', -.35, .02, .4).rotate(0, -.3, 0));
          obs(8, x, z, .6); place(8, it, 'Chlaussack mit Mandarinen und Nüssen', 2); } } }
    // 9 Rentiere bei den Steinböcken
    if (D >= 9 && this.massif) { const MS = this.massif;
      for (let i = 0; i < 3; i++) { const a = 1.1 + i * .5, sp = this.advSpot(MS.x + Math.cos(a) * (MS.R + 3), MS.z + Math.sin(a) * (MS.R + 3), .9, { rocks: true });
        if (!sp) continue; const [x, z] = sp, n = dyn(quad('reindeer')), yaw = R() * 6; n.pos = [x, H(x, z), z]; n.rot = [0, yaw, 0]; n.scl = [1.25, 1.25, 1.25]; obs(9, x, z, .8);
        const ph = R() * 9; this.advUpd.push(t => { const g = Math.sin(t * .25 + ph) > .3; n.anim.bob.rot = [0, 0, g ? -.25 : 0]; animQuad(n, t, false); });
        if (!this.advFocus[9]) focus(9, n, 'Rentiere'); } }
    // 10 Lebkuchenhaus
    if (D >= 10) { const [px, pz] = sideAt(P, .55, -1, 15), sp = this.advSpot(px, pz, 1.6);
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, Math.atan2(-(P.at(.55).p[2] - z), P.at(.55).p[0] - x)), gb = '#a0602a', ic = '#fbf7ef';
        it.s.add(box(2.2, 1.5, 1.8, gb, 0, .75, 0)); for (const sd of [-1, 1]) it.s.add(N(G.box(2.5, .1, 1.25), gb, 0, 1.85, sd * .48).rotate(sd * .72, 0, 0), N(G.box(2.46, .05, 1.1), '#8a4f20', 0, 1.9, sd * .46).rotate(sd * .72, 0, 0));
        for (const sd of [-1, 1]) { it.s.add(box(2.58, .09, .14, ic, 0, 1.45, sd * .96)); for (let i = 0; i < 12; i++) it.s.add(N(G.cyl(.035, .01, .1 + (i % 3) * .05, 5), ic, -1.2 + i * .22, 1.36 - (i % 3) * .025, sd * .99)); }   // Zuckerguss an der Traufe mit Tropfen
        it.s.add(N(G.box(2.6, .12, .2), ic, 0, 2.28, 0)); for (let i = 0; i < 7; i++) it.s.add(sph(.06, ['#c1121f', '#2a9d8f', '#ffd23f'][i % 3], -1.05 + i * .35, 2.36, 0));   // Firstverzierung
        for (const zz of [.92, -.92]) for (let i = 0; i < 9; i++) it.s.add(sph(.05, ic, -1.25 + i * .31, 1.5 - Math.abs(zz) * .02, zz * 1.02));
        it.s.add(N(G.custom(B => { for (const sx of [-1.1, 1.1]) { const t = [[sx, 1.5, -.9], [sx, 1.5, .9], [sx, 2.25, 0]]; B.tri(...t); B.tri(t[0], t[2], t[1]); } }), gb));
        it.s.add(box(.05, .9, .6, '#6b3a17', 1.11, .45, 0), sph(.04, '#ffd23f', 1.14, .45, .2), box(.05, .4, .4, ic, 1.11, 1.05, .6), box(.06, .3, .3, '#3a86ff', 1.12, 1.05, .6), box(.05, .4, .4, ic, 1.11, 1.05, -.6), box(.06, .3, .3, '#3a86ff', 1.12, 1.05, -.6));
        const CAND = ['#c1121f', '#2a9d8f', '#ffd23f', '#ff006e', '#3a86ff', '#ffffff'];
        for (let i = 0; i < 26; i++) { const zz = (R() - .5) * 1.6, yy = .15 + R() * 1.2, sd = R() < .5 ? -1 : 1; it.s.add(sph(.05, CAND[i % CAND.length], (R() - .5) * 2, yy, sd * .91)); }
        for (let i = 0; i < 6; i++) { const a = i * 1.05; it.s.add(N(G.cyl(.035, .035, .5, 6), i % 2 ? '#c1121f' : '#ffffff', 1.45 + Math.cos(a) * .1, .25, -.9 + i * .36)); }
        it.s.add(N(G.box(.3, .6, .3), '#d8d2c8', -.6, 2.15, .4), N(G.box(.34, .07, .34), ic, -.6, 2.48, .4));
        obs(10, x, z, 1.6); place(10, it, 'Lebkuchenhaus', 4); } }
    // 11 Lichterbogen über dem Mühlebach
    if (D >= 11 && this.stream && this.stream.pts.length > 8) { const S = this.stream, pts = S.pts, i0 = Math.min(pts.length - 2, (S.mi || 4) + 4), a = pts[i0], b = pts[i0 + 1], dx = b[0] - a[0], dz = b[2] - a[2], l = Math.hypot(dx, dz) || 1, nx = -dz / l, nz = dx / l, wy = S.wl ? S.wl[i0] : a[1];
      const it = item(a[0], wy, a[2], Math.atan2(nx, nz)), span = 2.4;
      for (let i = 0; i <= 30; i++) { const f = i / 30, ang = f * PI, xx = 0, zz = -Math.cos(ang) * span, yy = Math.sin(ang) * 2.1 + .1; it.g.add(sph(.07, i % 2 ? '#ffe08a' : '#fff8e0', xx, yy, zz)); }
      it.s.add(N(G.torus(span, .025, 24, 4, PI), '#2b2d31', 0, .1, 0).rotate(0, PI / 2, 0).scale(1, 2.1 / span, 1));
      for (const zz of [-span, span]) it.s.add(cyl(.06, .08, .5, 6, '#5a3a22', 0, .1, zz));
      place(11, it, 'Lichterbogen an der Mühle', 3.5); }
    // 12 Iglu mit Kindern
    if (D >= 12) { const [px, pz] = sideAt(P, .72, 1, 12.5), sp = this.advSpot(px, pz, 1.8);
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, R() * 6);
        it.s.add(N(G.dome(1.2, 14, 6), '#eef5fb', 0, 0, 0)); for (let r = 1; r < 5; r++) it.s.add(N(G.torus(1.2 * Math.cos(r * .3), .015, 20, 3), '#cfdde8', 0, 1.2 * Math.sin(r * .3), 0).rotate(PI / 2, 0, 0));
        it.s.add(N(G.cyl(.5, .5, .9, 10, 1), '#eef5fb', 1.2, .3, 0).rotate(0, 0, PI / 2).scale(1, 1, 1), N(G.cyl(.38, .38, .92, 10), '#2b3a4a', 1.21, .27, 0).rotate(0, 0, PI / 2));
        it.s.add(box(.35, .22, .25, '#eef5fb', -.6, .11, 1.4), box(.35, .22, .25, '#eef5fb', -.2, .11, 1.55));
        obs(12, x, z, 1.5); place(12, it, 'Iglu', 4);
        [[{ suit: '#ff006e', hat: 'party', hair: 'bob', hairColor: '#8a3b1f', skin: '#f6d3b3' }, 'cheer', -.9, 1.6], [{ suit: '#06d6a0', hat: 'cap', hair: 'short', hairColor: '#3b2a1e', skin: '#9a6440' }, 'wave', .4, 1.7]].forEach(([lk, kd, ox, oz], i) => {
          const c = Math.cos(it.s.rot[1]), s = Math.sin(it.s.rot[1]), wx = x + ox * c + oz * s, wz = z - ox * s + oz * c, k = dyn(person(lk, kd, .62)); k.pos = [wx, H(wx, wz), wz]; k.rot = [0, R() * 6, 0]; obs(12, wx, wz, .3);
          this.advUpd.push(t => Mo.animatePerson(k, t + i * 2, false, Math.sin(t * .8 + i) > .4 ? .6 : 0, 0)); }); } }
    // 13 Marroni-Stand und 19 Glühwein-Stand (Zielgelände, vor der Arena)
    const stall = (d, t, sd, title, roof, sign, steamCol) => { const [px, pz, yaw] = sideAt(P, t, sd, 13), sp = this.advSpot(px, pz, 1.5);
      if (!sp) return; const [x, z] = sp, q = P.at(t), it = item(x, H(x, z), z, Math.atan2(-(q.p[2] - z), q.p[0] - x));
      it.s.add(box(1.0, 1.0, 2.0, '#8a6a42', 0, .5, 0), box(1.1, .06, 2.1, '#6b4a2b', 0, 1.02, 0));
      for (const zz of [-.95, .95]) it.s.add(box(.08, 1.4, .08, '#6b4a2b', -.4, 1.7, zz), box(.08, 1.4, .08, '#6b4a2b', .45, 1.7, zz));
      for (let i = 0; i < 8; i++) it.s.add(N(G.box(1.25, .05, .27), i % 2 ? '#ffffff' : roof, .05, 2.42 + (i % 2) * .005, -.95 + i * .27).rotate(0, 0, -.25));
      const pl = Mo.plate ? Mo.plate(sign, .05, roof, 9) : null; if (pl) { pl.pos = [.56, .62, 0]; pl.rot = [0, PI / 2, 0]; it.s.add(pl); }
      for (let i = 0; i < 9; i++) it.g.add(sph(.05, LIGHTS[i % LIGHTS.length], .55, 2.2 - Math.sin(i / 8 * PI) * .15, -.95 + i * .24));
      const v = dyn(person({ suit: roof, hat: 'santa', hair: 'short', hairColor: '#3b2a1e', skin: '#e8b48f' }, 'stand', 1)), c = Math.cos(it.s.rot[1]), s = Math.sin(it.s.rot[1]);
      v.pos = [x - .8 * c, H(x, z), z + .8 * s]; v.rot = [0, it.s.rot[1], 0]; this.advUpd.push(t => Mo.animatePerson(v, t + d, false, 0, 0));
      // Ofen bzw. Topf mit Rauch/Dampf
      const ox = .1, oz = .55; if (d === 13) it.s.add(cyl(.28, .3, .5, 10, '#2b2b2b', ox, 1.3, oz), cyl(.06, .06, .9, 6, '#2b2b2b', ox, 1.9, oz), N(G.cyl(.25, .25, .02, 10), '#5a3a22', ox, 1.56, oz));
      else it.s.add(cyl(.26, .22, .35, 12, '#8d9399', ox, 1.22, oz), N(G.cyl(.24, .24, .02, 12), '#7a1c2b', ox, 1.38, oz)); for (let k = 0; k < 4; k++) it.s.add(N(G.cyl(.04, .035, .09, 8), '#f4f1ea', .3, 1.09, -.3 - k * .14));
      const wx = x + ox * c + oz * s, wz = z - ox * s + oz * c, top = H(x, z) + (d === 13 ? 2.35 : 1.45), puff = [];
      for (let k = 0; k < 7; k++) { const p = dyn(new Node(G.sphere(.12, 6, 4), steamCol, { alpha: .5 })); p.ph = k / 7; puff.push(p); }
      this.advUpd.push(t => puff.forEach(p => { const f = (t * .35 + p.ph) % 1; p.pos = [wx + Math.sin(f * 5 + p.ph * 9) * .15 + f * .3, top + f * 1.6, wz]; const s2 = .6 + f * 1.8; p.scl = [s2, s2, s2]; p.alpha = .45 * (1 - f); }));
      obs(d, x, z, 1.3); place(d, it, title, 3); };
    if (D >= 13) stall(13, .86, -1, 'Marroni-Stand', '#c1121f', 'MARRONI', '#b9b9b9');
    // 14 Sternsinger
    if (D >= 14) { const [px, pz] = sideAt(P, .6, 1, 10), sp = this.advSpot(px, pz, 1.2);
      if (sp) { const [x, z] = sp, q = P.at(.6), yaw = Math.atan2(-(q.p[2] - z), q.p[0] - x), c = Math.cos(yaw), s = Math.sin(yaw);
        const LK = [{ suit: '#8338ec', skin: '#f6d3b3', hair: 'long', hairColor: '#d9b45a' }, { suit: '#e63946', skin: '#6b4126', hair: 'curly', hairColor: '#1d1a17' }, { suit: '#2a9d8f', skin: '#c98e62', hair: 'short', hairColor: '#3b2a1e' }];
        LK.forEach((lk, i) => { const ox = 0, oz = (i - 1) * .7, wx = x + ox * c + oz * s, wz = z - ox * s + oz * c, k = dyn(person({ ...lk, hat: 'crown' }, i === 0 ? 'flag' : i === 1 ? 'sign' : 'cheer', .8)); k.pos = [wx, H(wx, wz), wz]; k.rot = [0, yaw, 0];
          if (i === 0) { const fl = k.anim.flag; if (fl) { fl.children.length = 0; const star = new Node(); for (let j = 0; j < 5; j++) star.add(N(G.box(.05, .34, .05), '#ffd23f', 0, .1, 0, { emis: 1 }).rotate(j * PI / 5 * 2, 0, 0)); fl.add(star); } }
          this.advUpd.push(t => Mo.animatePerson(k, t + i, false, i === 2 && Math.sin(t * .7) > .5 ? .5 : 0, 0)); obs(14, wx, wz, .35); if (i === 0) focus(14, k, 'Sternsinger'); }); } }
    // 15 Zuckerstangen entlang der Strecke
    if (D >= 15) { const it = item(0, 0, 0, 0), T = P.total; let n = 0;
      for (let t = .45; t < .58; t += 2.6 / T) for (const sd of [-1, 1]) { const [x, z] = sideAt(P, t, sd, 8.1); if (this.obsBlocked(x, z, .35) || this.arenaReserved && this.arenaReserved(x, z, -1.6)) continue; const y = H(x, z), q = P.at(t);
        for (let k = 0; k < 7; k++) it.s.add(cyl(.055, .055, .14, 8, k % 2 ? '#c1121f' : '#ffffff', x, y + .07 + k * .14, z));
        const yaw = Math.atan2(q.tan[0], q.tan[2]); it.s.add(N(G.torus(.13, .055, 10, 6, PI), '#c1121f', x + Math.sin(yaw) * .13 * sd, y + 1.0, z + Math.cos(yaw) * .13 * sd).rotate(0, yaw + PI / 2, 0)); obs(15, x, z, .15); n++; if (n === 4) focus(15, new Node().at(x, y + .6, z), 'Zuckerstangen'); }
      this.advStatic.push(...bake(it, 400)); }
    // 16 Weihnachtsbaum im Hof
    if (D >= 16 && this.farm) { const F = this.farm; let best = null;
      for (const [u, v] of [[-.8, 6.5], [1.2, 6.8], [-2.5, 7.4], [.5, 4.8], [-9.5, 6], [11, 8.5], [-11, 8]]) if (!this.farmBlocked(u, v, 1.1)) { best = [u, v]; break; }
      if (best) { const [u, v] = best, it = item(F.x, F.level, F.z, F.yaw); fir(it, u, 0, v, 3.2, { balls: 26, lights: 40, star: true, snow: true, seed: 16 }); gift(it, u + .7, 0, v + .3, .3, '#c1121f', '#ffd23f'); gift(it, u - .6, 0, v + .5, .25, '#2a9d8f', '#ffffff', .4);
        const bl = [u, v, 1.1]; bl.advent = true; F.blocks.push(bl); this.advStatic.push(...bake(it, 14)); const f = F.w(u, v); focus(16, new Node().at(f[0], F.level + 1.5, f[1]), 'Weihnachtsbaum im Hof'); } }
    // 17 Fackeln am Teichufer
    if (D >= 17 && this.pond) { const PD = this.pond, it = item(PD.x, 0, PD.z, 0), fl = [];
      for (let i = 0; i < 10; i++) { const a = i / 10 * PI * 2 + .2, x = PD.x + Math.cos(a) * (PD.r + 1.4), z = PD.z + Math.sin(a) * (PD.r + 1.4);
        if (this.obsBlocked(x, z, .4) || (PD.jetty && Math.hypot(PD.jetty[0] - x, PD.jetty[1] - z) < 3.2) || P.dist(x, z) < 7.6) continue; const y = H(x, z);
        it.s.add(N(G.cyl(.035, .045, 1.5, 6), '#5a3a22', x - PD.x, y + .75, z - PD.z), N(G.cyl(.08, .05, .2, 8), '#2b2b2b', x - PD.x, y + 1.55, z - PD.z));
        const f = dyn(new Node(G.sphere(.12, 7, 5), '#ff9a1f', { emis: 1 }).at(x, y + 1.72, z)); f.ph = R() * 9; const f2 = dyn(new Node(G.sphere(.07, 6, 4), '#fff0a8', { emis: 1 }).at(x, y + 1.68, z)); fl.push(f); obs(17, x, z, .25);
        this.advUpd.push(t => { const k = .85 + Math.sin(t * 11 + f.ph) * .15 + Math.sin(t * 23 + f.ph) * .08; f.scl = [k, 1.3 + (k - .85) * 3, k]; f2.scl = [k, k * 1.2, k]; }); }
      this.advStatic.push(...bake(it, 30)); focus(17, new Node().at(PD.x, PD.y + 1.2, PD.z), 'Fackeln am Teich'); }
    // 18 Krippe beim Stall
    if (D >= 18 && this.farm) { const F = this.farm, pref = F.w(14.5, -4.5), sp = this.advSpot(pref[0], pref[1], 1.8, { farm: true });
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, F.yaw + PI / 2);
        for (const [a, b] of [[-1.3, -.9], [1.3, -.9], [-1.3, .9], [1.3, .9]]) it.s.add(box(.12, b < 0 ? 2.1 : 1.7, .12, '#6b4a2b', a, b < 0 ? 1.05 : .85, b));
        it.s.add(N(G.box(3.0, .08, 2.2), '#7a5532', 0, 1.95, 0).rotate(.18, 0, 0), N(G.box(3.0, .06, 2.2), SNOW, 0, 2.0, 0).rotate(.18, 0, 0), box(2.8, 1.5, .08, '#8a6a42', 0, .75, -.92));
        it.s.add(N(G.cyl(1.4, 1.4, .05, 12), '#d9b45a', 0, .03, 0).scale(1, 1, .7));
        it.s.add(box(.6, .1, .32, '#8a6a42', 0, .38, .15), rod([-.28, 0, .0], [-.22, .38, .15], .025, '#6b4a2b'), rod([.28, 0, .0], [.22, .38, .15], .025, '#6b4a2b'), rod([-.28, 0, .3], [-.22, .38, .15], .025, '#6b4a2b'), rod([.28, 0, .3], [.22, .38, .15], .025, '#6b4a2b'), N(G.box(.5, .06, .26), '#e3c35a', 0, .45, .15));
        it.s.add(N(G.sphere(.1, 8, 6), '#f4f1ea', 0, .52, .15).scale(1.6, .8, .9), sph(.06, '#e8b48f', .14, .55, .15));
        const st = new Node().at(0, 2.75, 0); for (let j = 0; j < 4; j++) st.add(N(G.box(.06, .45, .06), '#ffd23f').rotate(0, 0, j * PI / 4)); it.g.add(st); it.s.add(rod([0, 2.0, -.2], [0, 2.55, 0], .02, '#6b4a2b'));
        place(18, it, 'Krippe beim Stall', 4); obs(18, x, z, 1.8);
        const c = Math.cos(it.s.rot[1]), s = Math.sin(it.s.rot[1]), W = (u, v) => [x + u * c + v * s, z - u * s + v * c];
        [[{ suit: '#3a6fb0', hat: 'none', hair: 'long', hairColor: '#3b2a1e', skin: '#e8b48f' }, -.7, .35], [{ suit: '#7a5a3a', hat: 'none', hair: 'short', hairColor: '#4a3020', skin: '#c98e62' }, .75, .3]].forEach(([lk, u, v], i) => {
          const p = dyn(person(lk, i ? 'hiker' : 'stand', .95)), [wx, wz] = W(u, v); p.pos = [wx, H(wx, wz), wz]; p.rot = [0, it.s.rot[1] + (i ? PI : 0) + PI / 2 * (i ? 1 : -1) * .5, 0]; if (i) beard(p, '#4a3020');
          this.advUpd.push(t => Mo.animatePerson(p, t + i * 3, false, 0, 0)); });
        [['ox', -.6, -.45, .2], ['donkey', .7, -.45, PI - .2]].forEach(([kd, u, v, ry]) => { const n = dyn(quad(kd)), [wx, wz] = W(u, v); n.pos = [wx, H(wx, wz), wz]; n.rot = [0, it.s.rot[1] + ry, 0]; n.scl = [.85, .85, .85]; this.advUpd.push(t => animQuad(n, t, false)); }); } }
    if (D >= 19) stall(19, .82, 1, 'Glühwein-Stand', '#7a1c2b', 'GLÜHWEIN', '#e8e8e8');
    // 20 Pferdeschlitten (fährt Runden auf einer freien Wiese)
    if (D >= 20) { let ring = null; const RAD = 6.5;
      for (let k = 0; k < 300 && !ring; k++) { const a = k * 2.399, dd = 18 + Math.sqrt(k) * 1.6, cx = Math.cos(a) * dd * .9, cz = -8 + Math.sin(a) * dd;
        let ok = true; for (let i = 0; i < 16 && ok; i++) { const b = i / 16 * PI * 2; if (!this.advFree(cx + Math.cos(b) * RAD, cz + Math.sin(b) * RAD, 1.3)) ok = false; }
        if (ok) ring = [cx, cz]; }
      if (ring) { const [cx, cz] = ring, horse = dyn(quad('horse')), sl = new Node(), drv = person({ suit: '#1d3557', hat: 'tophat', hair: 'short', hairColor: '#3b2a1e', skin: '#e8b48f' }, 'stand', .95);
        for (const sz of [-.4, .4]) sl.add(box(1.8, .05, .06, '#d9a520', 0, .06, sz), N(G.torus(.2, .035, 10, 4, PI * .6), '#d9a520', .9, .24, sz).rotate(0, 0, -.7));
        sl.add(box(1.5, .5, .9, '#a3121b', 0, .45, 0), box(.5, .8, .9, '#a3121b', -.55, .75, 0), box(1.52, .06, .92, '#ffd23f', 0, .71, 0), N(G.box(.4, .3, .7), '#2b2b2b', .3, .82, 0));
        drv.pos = [.3, .55, 0]; drv.rot = [0, 0, 0]; sl.add(drv); for (const sz of [-.35, .35]) sl.add(rod([.75, .5, sz], [1.9, .75, sz * .5], .025, '#5a3a22'));
        for (let i = 0; i < 6; i++) horse.add(N(G.sphere(.045, 6, 4), '#ffd23f', .35 - i * .05, 1.05 - i * .02, i % 2 ? .12 : -.12));
        dyn(sl); for (let i = 0; i < 16; i++) { const b = i / 16 * PI * 2; obs(20, cx + Math.cos(b) * RAD, cz + Math.sin(b) * RAD, .9); }
        this.advUpd.push(t => { const w = t * .16, hx = cx + Math.cos(w) * RAD, hz = cz + Math.sin(w) * RAD, yawH = Math.atan2(-Math.cos(w), -Math.sin(w));
          horse.pos = [hx, H(hx, hz), hz]; horse.rot = [0, yawH, 0]; animQuad(horse, t * 1.2, true);
          const w2 = w - 2.3 / RAD, sx = cx + Math.cos(w2) * RAD, sz = cz + Math.sin(w2) * RAD; sl.pos = [sx, H(sx, sz), sz]; sl.rot = [0, Math.atan2(-Math.cos(w2 + .15), -Math.sin(w2 + .15)), 0];
          Mo.animatePerson(drv, t, false, 0, 0); });
        focus(20, horse, 'Pferdeschlitten'); } }
    // 21 Laternen-Umzug: Fans im Zielgelände mit Laternen
    if (D >= 21 && this.arena) { const it = item(0, 0, 0, 0); let n = 0;
      this.arena.members.forEach((m, i) => { if (i % 3) return; const y = H(m.x, m.z) + (m.lift || 0), dx = Math.cos(m.yaw) * .1, dz = -Math.sin(m.yaw) * .1, x = m.x + dx + .28, z = m.z + dz;
        it.s.add(rod([x, y + 1.15, z], [x, y + 2.15, z], .015, '#6b4a2b'), rod([x, y + 2.15, z], [x + .18, y + 2.15, z], .012, '#6b4a2b'));
        it.g.add(N(G.sphere(.13, 8, 6), ['#ff7b29', '#ffd23f', '#ff4d6d', '#5cc8ff'][n % 4], x + .18, y + 1.95, z).scale(1, 1.2, 1)); it.s.add(cyl(.05, .05, .03, 6, '#2b2b2b', x + .18, y + 2.1, z), cyl(.05, .05, .03, 6, '#2b2b2b', x + .18, y + 1.8, z)); n++; });
      this.advStatic.push(...bake(it, 400)); const q = P.at(.94); focus(21, new Node().at(q.p[0], 1.5, q.p[2]), 'Laternen-Umzug im Zielgelände'); }
    // 22 Geschenkberg unter einer Tanne auf der Spielwiese
    if (D >= 22 && this.games) { const gm = this.games, pref = gm.w(-7.5, -2), sp = this.advSpot(pref[0], pref[1], 1.6, { games: true, step: .6 });
      if (sp) { const [x, z] = sp, it = item(x, H(x, z), z, R() * 6); fir(it, 0, 0, 0, 3.6, { balls: 18, snow: true, seed: 22 });
        const GC = [['#c1121f', '#ffd23f'], ['#2a9d8f', '#ffffff'], ['#ffd23f', '#c1121f'], ['#3a86ff', '#ffd23f'], ['#8338ec', '#ffffff'], ['#ff006e', '#ffffff'], ['#06d6a0', '#c1121f']];
        for (let i = 0; i < 12; i++) { const a = i * 1.9, r = .9 + (i % 3) * .3, w = .22 + R() * .2; gift(it, Math.cos(a) * r, i > 8 ? .3 : 0, Math.sin(a) * r, w, ...GC[i % GC.length], R() * 3); }
        obs(22, x, z, 1.5); place(22, it, 'Geschenkberg', 4); } }
    // 23 Sternschnuppen (nur bei Dunkelheit)
    if (D >= 23) { const st2 = []; for (let i = 0; i < 3; i++) { const s = dyn(new Node(G.box(2.2, .06, .06), '#fff6d0', { emis: 1, alpha: 0 })); s.ph = i * 4.1; st2.push(s); }
      this.advUpd.push(t => st2.forEach((s, i) => { const T2 = 11, f = ((t + s.ph) % T2) / 1.4, k = Math.floor((t + s.ph) / T2), dark = (this.lampOnV || 0) > .5;
        if (!dark || f > 1) { s.alpha = 0; return; } const R2 = rng(97 + k * 7 + i), a = R2() * 6.3, x0 = (R2() - .5) * 90, z0 = -20 + (R2() - .5) * 80, y0 = 38 + R2() * 14;
        s.pos = [x0 + Math.cos(a) * f * 22, y0 - f * 8, z0 + Math.sin(a) * f * 22]; s.rot = [0, -a, -.35]; s.alpha = Math.sin(f * PI) * .95; }));
      focus(23, new Node().at(0, 30, -10), 'Sternschnuppen (am Abend)'); }
    // 24 Grosser Christbaum im Ziel (hinter dem Siegerpodest) und Feuerwerk am Heiligabend
    if (D >= 24 && this.podium) { const PO = this.podium, [x, z] = PO.W(0, 11.2), it = item(x, H(x, z), z, 0);
      fir(it, 0, 0, 0, 9, { tiers: 6, balls: 60, lights: 140, star: true, snow: true, seed: 24 }); obs(24, x, z, 3); place(24, it, 'Christbaum im Ziel', 10);
      // Feuerwerk am Heiligabend (sobald es dunkel ist): zwei Raketen abwechselnd, Funkenkugeln in einer Farbe
      if (st.christmas) { const BURST = [], NS = 60;
        for (let r = 0; r < 2; r++) { const sp = []; for (let i = 0; i < NS; i++) sp.push(dyn(new Node(G.sphere(.22, 5, 4), '#ffffff', { emis: 1, alpha: 0 }))); BURST.push(sp); }
        this.advUpd.push(t => { const dark = (this.lampOnV || 0) > .4;
          BURST.forEach((sp, r) => { const per = 3.2, tt = t + r * 1.6, k = Math.floor(tt / per), f = (tt % per) / per, R2 = rng(31 + k * 2 + r), col = new Node(null, LIGHTS[(k * 3 + r * 2) % 5]).color;
            const cx2 = x + (R2() - .5) * 22, cz2 = z + (R2() - .5) * 14, cy = H(x, z) + 17 + R2() * 7;
            sp.forEach((s, i) => { if (!dark) { s.alpha = 0; return; }
              if (f < .22) { const u = f / .22; s.pos = [cx2, cy - 15 * (1 - u), cz2]; s.alpha = i < 3 ? .9 : 0; s.color = [1, .85, .5]; return; }   // aufsteigende Rakete
              const g = (f - .22) / .78, th = Math.acos(1 - 2 * (i + .5) / NS), ph = i * 2.399, rad = 6.5 * Math.sqrt(g);
              s.pos = [cx2 + Math.sin(th) * Math.cos(ph) * rad, cy + Math.cos(th) * rad - g * g * 4, cz2 + Math.sin(th) * Math.sin(ph) * rad]; s.color = col; s.alpha = Math.max(0, 1 - g * 1.05); }); }); }); } }
  };
  // Tiere, die beim Aufbau im neuen Gegenstand stehen, ein paar Schritte daneben stellen (sonst bleiben sie hängen)
  Fo.prototype.advFreeAnimals = function () {
    for (const an of [...(this.animals || []), ...(this.rockLife || [])]) { const n = an.node; if (!n || !this.advObsList.some(o => Math.hypot(o[0] - n.pos[0], o[1] - n.pos[2]) < o[2] + .5)) continue;
      for (let k = 1; k < 200; k++) { const a = k * 2.399, d = Math.sqrt(k) * .5, x = n.pos[0] + Math.cos(a) * d, z = n.pos[2] + Math.sin(a) * d;
        if (!this.obsBlocked(x, z, .7) && !this.inPond(x, z, .5)) { n.pos = [x, this.height(x, z), z]; if (an.x !== undefined) { an.x = x; an.z = z; } if (an.tx !== undefined) { an.tx = x; an.tz = z; } an.trapped = 0; break; } } } };
  Fo.prototype.updateAdvent = function (t, dt) { if (!this.advUpd) return; if (this.advNeedFree) { this.advNeedFree = false; this.advFreeAnimals(); } for (const u of this.advUpd) u(t, dt); for (const n of this.advDyn) n.visible = !n.hide && n.alpha > .01; };   // unsichtbare Funken nicht zeichnen
  // Kamera zu einem Türchen
  Fo.prototype.showAdvent = function (d) { const f = this.advFocus && (this.advFocus[d] || (d === 'kranz' && this.wreathFocus)); if (!f) return false; this.track(f.node, f.name); return true; };
})();
