/* Kuatriadak · Cuatríadas — akordeen kalkulua eta hautaketa / cálculo y selección de los acordes */
(function (root) {
  'use strict';
  const LETTERS = ['Do', 'Re', 'Mi', 'Fa', 'Sol', 'La', 'Si'];
  const FILE = ['c', 'd', 'e', 'f', 'g', 'a', 'b'];
  const SEMI = [0, 2, 4, 5, 7, 9, 11];

  // Hirugarrenak behetik gora (tonuerdiak) / Terceras de abajo arriba (semitonos)
  const TYPES = [
    { id: '7', thirds: [4, 3, 3], triad: 'M', seventh: '7m' },
    { id: 'maj7', thirds: [4, 3, 4], triad: 'M', seventh: '7M' },
    { id: 'm7', thirds: [3, 4, 3], triad: 'm', seventh: '7m' },
    { id: 'm7b5', thirds: [3, 3, 4], triad: 'dim', seventh: '7m' },
    { id: 'dim7', thirds: [3, 3, 3], triad: 'dim', seventh: '7dim' }
  ];

  // step: 0 = Do4. Si3 (-1) ... Si4 (6): horrela nota altuena La5 da / así la nota más aguda es La5
  const natural = step => 60 + 12 * Math.floor(step / 7) + SEMI[((step % 7) + 7) % 7];
  const CHORDS = [];
  for (let step = -1; step <= 6; step++) {
    for (const acc of [-1, 0, 1]) {
      TYPES.forEach(type => {
        let midi = natural(step) + acc;
        const notes = [{ step, acc, midi }];
        type.thirds.forEach((semi, i) => {
          midi += semi;
          const st = step + 2 * (i + 1);
          notes.push({ step: st, acc: midi - natural(st), midi });
        });
        if (notes.some(n => Math.abs(n.acc) > 1)) return;   // bikoitzik ez / sin dobles alteraciones
        const letter = (step + 7) % 7;
        CHORDS.push({
          id: FILE[letter] + ({ '-1': 'b', 0: '', 1: 's' })[acc] + (step < 0 ? 3 : 4) + '-' + type.id,
          type: type.id, letter, acc, notes,
          n: notes.filter(x => x.acc !== 0).length,
          key: (notes[0].midi % 12) + '-' + type.id          // soinu bera = akorde bera / mismo sonido = mismo acorde
        });
      });
    }
  }

  const weighted = (items, w, rnd) => {
    let r = rnd() * w.reduce((a, b) => a + b, 0);
    for (let i = 0; i < items.length; i++) { r -= w[i]; if (r <= 0) return items[i]; }
    return items[items.length - 1];
  };

  const newPlayerState = () => ({ used: new Set(), counts: {}, lastType: null, turns: 0, maxPts: 0 });

  /* Hautaketa / Selección
     1) mota: trantsizio estokastikoa + oreka / tipo: transición estocástica + equilibrio
     2) akordea: jokalariari errepikatu gabe, puntu posibleak orekatuz / acorde: sin repetir, equilibrando puntos */
  function pick(p, shared, maxAcc, points, allowed, rnd) {
    rnd = rnd || Math.random;
    const pool = CHORDS.filter(c => c.n <= maxAcc && (!allowed || allowed.includes(c.type)));
    const types = TYPES.map(t => t.id).filter(t => pool.some(c => c.type === t));
    const min = Math.min(...types.map(t => p.counts[t] || 0));
    const type = weighted(types, types.map(t =>
      Math.pow(0.12, (p.counts[t] || 0) - min) * (t === p.lastType ? 0.35 : 1) * (t === shared.lastType ? 0.6 : 1)), rnd);

    const all = pool.filter(c => c.type === type);
    if (all.every(c => p.used.has(c.key))) all.forEach(c => p.used.delete(c.key));
    let cands = all.filter(c => !p.used.has(c.key) && c.key !== shared.lastKey);
    if (!cands.length) cands = all.filter(c => c.key !== shared.lastKey);

    const lv = [];
    for (let n = 0; n <= maxAcc; n++) lv.push(points(n));
    const mean = lv.reduce((a, b) => a + b, 0) / lv.length;
    const sigma = Math.max(4, 0.4 * (Math.max(...lv) - Math.min(...lv)));
    const ideal = mean * (p.turns + 1);
    const chord = weighted(cands, cands.map(c => {
      const d = (p.maxPts + points(c.n) - ideal) / sigma;
      return Math.exp(-d * d) / cands.filter(x => x.n === c.n).length + 1e-9;
    }), rnd);

    p.used.add(chord.key); p.counts[type] = (p.counts[type] || 0) + 1;
    p.lastType = type; p.turns++; p.maxPts += points(chord.n);
    shared.lastType = type; shared.lastKey = chord.key;
    return chord;
  }

  const api = { LETTERS, TYPES, CHORDS, newPlayerState, pick };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.Akordeak = api;
})(typeof self !== 'undefined' ? self : globalThis);
