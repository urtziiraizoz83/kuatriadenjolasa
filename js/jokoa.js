/* Kuatriadak · Cuatríadas — jokoa / juego */
(function () {
  'use strict';
  const { LETTERS, TYPES, CHORDS, newPlayerState, pick } = window.Akordeak;

  /* ================= Testuak / Textos ================= */
  const T = {
    eu: {
      title: 'Kuatriadak',
      srcTitle: 'Zer agertuko da txanda bakoitzean?', srcHint: 'Aukeratu gutxienez bat. Batera ere erabil daitezke.',
      srcImg: 'Akordea pentagraman', srcSnd: 'Akordearen soinua', srcKbd: 'Akordea teklatuan',
      srcWarn: 'Jokatzeko, aukeratu gutxienez bat: pentagrama, soinua edo teklatua.',
      typesTitle: 'Zein kuatriada asmatu behar dira?', typesHint: 'Aukeratu gutxienez bi.', typesWarn: 'Jokatzeko, aukeratu gutxienez bi kuatriada mota.',
      players: 'Jokalariak', addPlayer: '+ Jokalaria gehitu', playerN: n => `Jokalaria ${n}`, remove: 'Kendu',
      settings: 'Ezarpenak', gameTime: 'Jokoaren iraupena', answerTime: 'Erantzuteko denbora', maxAcc: 'Gehienezko alterazioak akordean',
      pts0: 'Puntuak, 0 alterazio', pts4: 'Puntuak, 4 alterazio', accRow: 'Alterazioak', ptsRow: 'Puntuak',
      factor: f => `Faktorea: ×${f} alterazio bakoitzeko`, flat: p => `Pentagramarik gabe, akorde guztiek ${p} puntu balio dute.`,
      help: 'Laguntza', helpHint: 'Akorde mota bakoitzaren egitura erakusten du jokoan zehar.',
      start: 'Hasi', rules: 'Jokoaren arauak',
      rulesList: [
        'Txanda bakoitzean akorde bat agertzen da, beti oinarrizko egoeran. Jokalariak ozen esaten du zein motatakoa den.',
        'Irakasleak zuzentzen du: O tekla (Ongi) edo G tekla (Gaizki). E teklak akordea berriro entzunarazten du.',
        'Denbora aurrera joan ahala, puntu posibleak jaisten dira (%25eraino).',
        'Huts egiten bada edo denbora agortzen bada, ez da punturik lortzen: erantzuna erakusten da eta hurrengo jokalariaren txanda da.',
        'Jokoaren denbora amaitzean, uneko erronda bukatzen da eta emaitzak agertzen dira.',
        'Jokalari bakoitzak aukeratutako akorde motak era orekatuan jasotzen ditu, ausazko ordenan eta akorderik errepikatu gabe.'],
      gameClock: 'Denbora', round: 'Erronda', lastRound: 'Azken erronda', pause: 'Gelditu', quit: 'Amaitu',
      fxOn: 'Efektuak: bai', fxOff: 'Efektuak: ez', scores: 'Puntuazioak', question: 'Zein akorde mota da?', listen: 'Entzun berriro',
      possible: 'Puntu posibleak', okBtn: 'Ongi', koBtn: 'Gaizki', ok: 'Ongi!', ko: 'Gaizki', timeout: 'Denbora agortu da',
      plus: p => `+${p} puntu`, altImg: 'Akordea pentagraman', altKbd: 'Akordea teklatuan',
      paused: 'Jokoa geldituta', resume: 'Jarraitu', quitConfirm: 'Jokoa orain amaitu?', yes: 'Bai, amaitu', no: 'Ez',
      wins: n => `Irabazlea: ${n}`, tie: 'Berdinketa!', results: 'Emaitzak', again: 'Berriro jokatu', home: 'Hasierara',
      det: (h, t, m) => `${h}/${t} asmatuta · ${m} puntu posible`, note: r => `${r} erronda jokatuta`
    },
    es: {
      title: 'Cuatríadas',
      srcTitle: '¿Qué aparecerá en cada turno?', srcHint: 'Elige al menos una opción. Se pueden combinar.',
      srcImg: 'Acorde en el pentagrama', srcSnd: 'Sonido del acorde', srcKbd: 'Acorde en el teclado',
      srcWarn: 'Para jugar, elige al menos una opción: pentagrama, sonido o teclado.',
      typesTitle: '¿Qué cuatríadas hay que adivinar?', typesHint: 'Elige al menos dos.', typesWarn: 'Para jugar, elige al menos dos tipos de cuatríada.',
      players: 'Jugadores', addPlayer: '+ Añadir jugador', playerN: n => `Jugador ${n}`, remove: 'Quitar',
      settings: 'Ajustes', gameTime: 'Duración del juego', answerTime: 'Tiempo de respuesta', maxAcc: 'Alteraciones máximas por acorde',
      pts0: 'Puntos con 0 alteraciones', pts4: 'Puntos con 4 alteraciones', accRow: 'Alteraciones', ptsRow: 'Puntos',
      factor: f => `Factor: ×${f} por alteración`, flat: p => `Sin pentagrama, todos los acordes valen ${p} puntos.`,
      help: 'Ayuda', helpHint: 'Muestra la estructura de cada tipo de acorde durante el juego.',
      start: 'Empezar', rules: 'Reglas del juego',
      rulesList: [
        'En cada turno aparece un acorde, siempre en estado fundamental. El jugador dice en voz alta de qué tipo es.',
        'El profesor o la profesora corrige: tecla O (Ongi, bien) o tecla G (Gaizki, mal). La tecla E vuelve a tocar el acorde.',
        'A medida que pasa el tiempo, los puntos posibles van bajando (hasta el 25 %).',
        'Si se falla o se agota el tiempo, no hay puntos: se muestra la respuesta y pasa el turno al siguiente jugador.',
        'Cuando se acaba el tiempo de juego, se termina la ronda en curso y aparecen los resultados.',
        'Cada jugador recibe los tipos de acorde elegidos de forma equilibrada, en orden aleatorio y sin que se le repita ningún acorde.'],
      gameClock: 'Tiempo', round: 'Ronda', lastRound: 'Última ronda', pause: 'Pausa', quit: 'Terminar',
      fxOn: 'Efectos: sí', fxOff: 'Efectos: no', scores: 'Puntuaciones', question: '¿Qué tipo de acorde es?', listen: 'Escuchar otra vez',
      possible: 'Puntos posibles', okBtn: 'Bien (Ongi)', koBtn: 'Mal (Gaizki)', ok: '¡Bien!', ko: 'Mal', timeout: 'Se acabó el tiempo',
      plus: p => `+${p} puntos`, altImg: 'Acorde en el pentagrama', altKbd: 'Acorde en el teclado',
      paused: 'Juego en pausa', resume: 'Reanudar', quitConfirm: '¿Terminar ahora la partida?', yes: 'Sí, terminar', no: 'No',
      wins: n => `Gana ${n}`, tie: '¡Empate!', results: 'Resultados', again: 'Jugar otra vez', home: 'Inicio',
      det: (h, t, m) => `${h}/${t} aciertos · ${m} puntos posibles`, note: r => `${r} ${r === 1 ? 'ronda jugada' : 'rondas jugadas'}`
    }
  };
  const load = (k, d) => { try { const v = JSON.parse(localStorage.getItem('kuatriadak-' + k)); return v === null ? d : v; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem('kuatriadak-' + k, JSON.stringify(v)); } catch (e) {} };
  let lang = load('lang', 'eu') === 'es' ? 'es' : 'eu';
  const t = k => T[lang][k];
  const $ = id => document.getElementById(id);
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  /* ================= Zifratuak eta laguntza / Cifrados y ayuda ================= */
  const TRI = '<svg viewBox="0 0 22 20" aria-hidden="true"><path d="M11 2.5 20 18H2z" fill="none" stroke="currentColor" stroke-width="2.7" stroke-linejoin="round"/></svg>';
  const HALF = '<svg viewBox="0 0 22 22" aria-hidden="true"><circle cx="11" cy="11" r="7.5" fill="none" stroke="currentColor" stroke-width="2.7"/><path d="M3 19 19 3" stroke="currentColor" stroke-width="2.7" stroke-linecap="round"/></svg>';
  const DEG = '<svg class="deg" viewBox="0 0 12 12" aria-hidden="true"><circle cx="6" cy="6" r="4.3" fill="none" stroke="currentColor" stroke-width="2.2"/></svg>';
  const SYM = { '7': '7', maj7: TRI, m7: '−7', m7b5: HALF, dim7: DEG + '7' };
  const LABEL = { '7': '7', maj7: 'Maj7', m7: 'm7', m7b5: 'm7♭5', dim7: 'dim7' };
  const sym = id => `<span class="sym" role="img" aria-label="${LABEL[id]}">${SYM[id]}</span>`;

  // Lau mailak; tarteak hirugarrenen neurrira / Cuatro niveles; la separación es proporcional a cada tercera
  function diagram(ty) {
    const U = 11, base = 134, ys = [base];
    ty.thirds.forEach(s => ys.push(ys[ys.length - 1] - s * U));
    const br = (x, a, b) => `<path d="M${x + 7} ${a}H${x}V${b}H${x + 7}" fill="none" stroke="#261e16" stroke-width="2"/>`;
    const mid = (a, b) => (a + b) / 2 + 4;
    return `<svg class="dia" viewBox="0 0 168 144" role="img" aria-label="${ty.triad} + ${ty.seventh}: ${ty.thirds.map(s => s === 4 ? '3M' : '3m').join(' - ')}">
      ${br(37, ys[0], ys[3])}<text x="33" y="${mid(ys[0], ys[3])}" text-anchor="end">${ty.seventh}</text>
      ${br(70, ys[0], ys[2])}<text x="66" y="${mid(ys[0], ys[2])}" text-anchor="end">${ty.triad}</text>
      ${ys.map(y => `<rect x="82" y="${y - 4}" width="44" height="8" rx="4" fill="#80520e"/>`).join('')}
      ${ty.thirds.map((s, i) => `<path d="M132 ${ys[i] - 5}V${ys[i + 1] + 5}" stroke="#261e16" stroke-width="2"/><text x="139" y="${mid(ys[i], ys[i + 1])}">${s === 4 ? '3M' : '3m'}</text>`).join('')}
    </svg>`;
  }
  const typeCards = (help, sel) => TYPES.filter(ty => sel.includes(ty.id)).map(ty => `<div class="type" data-type="${ty.id}">${sym(ty.id)}${help ? `<div class="name">${ty.triad}+${ty.seventh}</div>${diagram(ty)}` : ''}</div>`).join('');

  /* ================= Teklatua / Teclado (La3 – Si5) ================= */
  const LO = 57, HI = 83, isBlack = m => [1, 3, 6, 8, 10].includes(m % 12);
  function keyboard(midis) {
    const on = new Set(midis), ww = 30, h = 120; let x = 0, w = '', b = '';
    for (let m = LO; m <= HI; m++) {
      const hit = on.has(m);
      if (isBlack(m)) b += `<rect x="${x - 9.5}" y="1" width="19" height="74" rx="3" fill="${hit ? '#c48a2c' : '#261e16'}" stroke="#261e16" stroke-width="1.5"/>`;
      else { w += `<rect x="${x + 1}" y="1" width="${ww}" height="${h}" rx="4" fill="${hit ? '#c48a2c' : '#fff'}" stroke="#261e16" stroke-width="1.5"/>`; x += ww; }
    }
    return `<svg viewBox="0 0 ${x + 2} ${h + 2}" role="img" aria-label="${t('altKbd')}">${w}${b}</svg>`;
  }

  /* ================= Soinua / Sonido ================= */
  let ac = null, bus = null, wave = null, fx = load('fx', true) !== false;
  function ctx() {
    if (!ac) {
      try {
        ac = new (window.AudioContext || window.webkitAudioContext)();
        wave = ac.createPeriodicWave(new Float32Array(9), new Float32Array([0, 1, .5, .28, .16, .1, .06, .04, .02]));
        const c = ac.createDynamicsCompressor(); c.connect(ac.destination); ac.out = c;
      } catch (e) { ac = null; }
    }
    if (ac && ac.state === 'suspended') ac.resume();
    return ac;
  }
  function hush() {   // aurreko soinua itzali / apaga el sonido anterior
    if (!ctx()) return false;
    if (bus) { bus.gain.setTargetAtTime(0, ac.currentTime, 0.03); }
    bus = ac.createGain(); bus.connect(ac.out);
    return true;
  }
  function piano(midi, at, dur, vol) {
    const t0 = ac.currentTime + 0.03 + at, f = 440 * Math.pow(2, (midi - 69) / 12);
    const g = ac.createGain(), lp = ac.createBiquadFilter();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(f * 7, t0); lp.frequency.exponentialRampToValueAtTime(f * 2, t0 + dur * .7);
    g.gain.setValueAtTime(0.0001, t0); g.gain.linearRampToValueAtTime(vol, t0 + 0.008);
    g.gain.exponentialRampToValueAtTime(vol * .4, t0 + .35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    lp.connect(g); g.connect(bus);
    [-2, 2].forEach(d => { const o = ac.createOscillator(); o.setPeriodicWave(wave); o.frequency.value = f; o.detune.value = d; o.connect(lp); o.start(t0); o.stop(t0 + dur + .05); });
  }
  function buzz(freq, at, dur) {
    const t0 = ac.currentTime + .03 + at, o = ac.createOscillator(), g = ac.createGain(), lp = ac.createBiquadFilter();
    o.type = 'sawtooth'; o.frequency.value = freq; lp.type = 'lowpass'; lp.frequency.value = 2400;
    g.gain.setValueAtTime(.0001, t0); g.gain.exponentialRampToValueAtTime(.12, t0 + .015); g.gain.exponentialRampToValueAtTime(.0001, t0 + dur);
    o.connect(lp); lp.connect(g); g.connect(bus); o.start(t0); o.stop(t0 + dur + .05);
  }
  const block = (c, at) => c.notes.forEach(n => piano(n.midi, at, 3, .12));
  const playChord = c => { if (hush()) block(c, 0); };
  const playArpeggio = c => {
    if (!fx || !hush()) return;
    const m = c.notes.map(n => n.midi), s = [0, 1, 2, 3, 2, 1, 0];
    s.forEach((k, i) => piano(m[k], i * .17, i === 6 ? 1.6 : .8, .2));
  };
  const playWrong = c => {
    if (!hush()) return;
    if (fx) { buzz(130, 0, .35); buzz(123, .18, .5); }
    if (game.opt.snd) block(c, fx ? .8 : .1);
  };
  const tick = () => { if (!fx || !ctx()) return; const o = ac.createOscillator(), g = ac.createGain(); o.frequency.value = 1320; g.gain.value = .03; o.connect(g); g.connect(ac.out); o.start(); o.stop(ac.currentTime + .05); };

  /* ================= Ezarpenak / Ajustes ================= */
  const COLORS = ['#80520e', '#a23f27', '#56702c', '#35606b', '#6b4a6e', '#4a4037', '#8c6a1a', '#9a4a5c'];
  const MAXP = 8;
  let game = null, last = null;
  const boxes = { img: $('optImg'), snd: $('optSnd'), kbd: $('optKbd') };
  const clamp = (v, a, b, d) => { v = Math.round(+v); return v >= 1 ? Math.min(b, Math.max(a, v)) : d; };
  const typeInputs = () => [...document.querySelectorAll('#chords input')];
  function fillTypes(box, help, sel) { box.style.setProperty('--n', sel.length || 1); box.innerHTML = typeCards(help, sel); }
  function readCfg() {
    const p0 = clamp($('setP0').value, 1, 1000, 50);
    return {
      img: boxes.img.checked, snd: boxes.snd.checked, kbd: boxes.kbd.checked, types: typeInputs().filter(i => i.checked).map(i => i.value), help: $('optHelp').checked,
      min: clamp($('setMinutes').value, 1, 90, 5), sec: clamp($('setSeconds').value, 5, 120, 15),
      max: +$('setMaxAcc').value, p0, p4: Math.max(p0, clamp($('setP4').value, 1, 5000, 100))
    };
  }
  const pointsFn = o => n => o.img ? Math.round(o.p0 * Math.pow(o.p4 / o.p0, n / 4)) : o.p4;

  function renderSetup() {
    const o = readCfg(), pts = pointsFn(o), any = o.img || o.snd || o.kbd, ns = [];
    for (let n = 0; n <= o.max; n++) ns.push(n);
    const flat = any && !o.img;
    $('pointsTable').hidden = flat;
    $('pointsTable').innerHTML = `<tr><th>${t('accRow')}</th>${ns.map(n => `<td>${n}</td>`).join('')}</tr><tr><th>${t('ptsRow')}</th>${ns.map(n => `<td><b>${pointsFn({ ...o, img: true })(n)}</b></td>`).join('')}</tr>`;
    $('factorLine').textContent = flat ? t('flat')(pts(0)) : t('factor')(Math.pow(o.p4 / o.p0, 1 / 4).toFixed(3).replace('.', ','));
    if (o.types.length > 1) $('typeWarn').hidden = true;
    fillTypes($('helpPreview'), true, o.types);
    $('helpPreview').hidden = !o.help || !o.types.length;
    if (any) $('srcWarn').hidden = true;
  }
  const initial = n => (n.match(/[\p{L}\p{N}]/u) || ['?'])[0].toUpperCase();
  const badge = p => `<span class="badge" style="background:${COLORS[p.idx]}">${esc(initial(p.name))}</span>`;
  const inputs = () => [...document.querySelectorAll('#playerList input')];
  const nameOf = (inp, i) => inp.value.trim() || t('playerN')(i + 1);
  function refreshPlayers() {
    const all = inputs();
    all.forEach((inp, i) => {
      const li = inp.closest('li'), b = li.querySelector('.badge'), rm = li.querySelector('.rm');
      inp.placeholder = t('playerN')(i + 1); inp.setAttribute('aria-label', t('playerN')(i + 1));
      b.textContent = initial(nameOf(inp, i)); b.style.background = COLORS[i];
      rm.disabled = all.length < 2; rm.setAttribute('aria-label', t('remove'));
    });
    $('addPlayer').hidden = all.length >= MAXP;
  }
  const saveNames = () => save('names', inputs().map(i => i.value.trim()));
  function addPlayer(name) {
    const li = document.createElement('li');
    li.innerHTML = '<span class="badge"></span><input type="text" maxlength="18" autocomplete="off"><button type="button" class="rm">✕</button>';
    const inp = li.querySelector('input'); inp.value = name || '';
    inp.addEventListener('input', () => { refreshPlayers(); saveNames(); });
    li.querySelector('.rm').addEventListener('click', () => { li.remove(); refreshPlayers(); saveNames(); });
    $('playerList').appendChild(li); refreshPlayers();
    return inp;
  }

  function applyLang() {
    document.documentElement.lang = lang; document.title = t('title');
    document.querySelectorAll('[data-i18n]').forEach(n => { n.textContent = t(n.dataset.i18n); });
    document.querySelectorAll('.lang button').forEach(b => { const on = b.dataset.lang === lang; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); });
    $('rulesList').innerHTML = t('rulesList').map(r => `<li>${esc(r)}</li>`).join('');
    $('srcWarn').textContent = t('srcWarn'); $('typeWarn').textContent = t('typesWarn'); $('chordImg').alt = t('altImg');
    setFx(); renderSetup(); refreshPlayers();
    if (game && game.fb) showFeedback();
    if (last) renderResults();
  }
  function setFx() { $('soundBtn').textContent = t(fx ? 'fxOn' : 'fxOff'); $('soundBtn').setAttribute('aria-pressed', fx); }
  function show(id) { document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === id)); window.scrollTo(0, 0); }

  /* ================= Jarduera / Actividad (GoatCounter) ================= */
  function track(path, title) {
    try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path, title, event: true }); } catch (e) {}
  }

  /* ================= Jokoa / Juego ================= */
  const MIN_FRAC = .25;
  function start() {
    const o = readCfg();
    if (!o.img && !o.snd && !o.kbd) {
      show('setup'); $('srcWarn').hidden = false; $('srcBox').scrollIntoView({ block: 'center' }); boxes.img.focus({ preventScroll: true });
      return;
    }
    if (o.types.length < 2) {
      show('setup'); $('typeWarn').hidden = false; $('typeBox').scrollIntoView({ block: 'center' }); typeInputs()[0].focus({ preventScroll: true });
      return;
    }
    $('setMinutes').value = o.min; $('setSeconds').value = o.sec; $('setP0').value = o.p0; $('setP4').value = o.p4;
    save('cfg', o); ctx(); last = null;
    game = {
      opt: o, points: pointsFn(o), limit: o.sec * 1000, remaining: o.min * 60000, round: 0, idx: 0, shared: {},
      players: inputs().map((inp, i) => ({ name: nameOf(inp, i), idx: i, score: 0, hits: 0, st: newPlayerState() })),
      phase: 'question', paused: false, fb: null, q: null, tickAt: 0, ts: performance.now()
    };
    const mode = [o.img && 'pentagrama', o.snd && 'soinua', o.kbd && 'teklatua', o.help && 'laguntza'].filter(Boolean).join('+');
    track(`partida-hasi/${lang}/${game.players.length}-jokalari/${mode}`, 'Partida hasi / Partida iniciada');
    $('chordImg').hidden = !o.img; $('kbd').hidden = !o.kbd; $('listenBtn').hidden = !o.snd;
    document.querySelector('.side').hidden = !o.snd && !o.kbd;
    $('media').classList.toggle('solo', !o.img);
    fillTypes($('types'), o.help, o.types);
    $('lastRound').hidden = true;
    show('game'); nextRound(); requestAnimationFrame(loop);
  }
  function nextRound() { game.round++; game.idx = 0; $('roundNo').textContent = game.round; nextTurn(); }
  function nextTurn() {
    if (game.idx >= game.players.length) return game.remaining <= 0 ? end() : nextRound();
    const p = game.players[game.idx++], c = pick(p.st, game.shared, game.opt.max, game.points, game.opt.types);
    game.q = { p, c, elapsed: 0 }; game.fb = null; game.phase = 'question'; game.tickAt = 0;
    $('turnName').textContent = p.name; $('turnBadge').textContent = initial(p.name); $('turnBadge').style.background = COLORS[p.idx];
    if (game.opt.img) $('chordImg').src = `img/akordeak/${c.id}.webp`;
    if (game.opt.kbd) $('kbd').innerHTML = keyboard(c.notes.map(n => n.midi));
    if (game.opt.snd) playChord(c);
    document.querySelectorAll('#types .type').forEach(e => e.classList.remove('hit', 'dimmed'));
    $('feedback').hidden = true; $('judge').hidden = false;
    renderBoard(); updateTimer();
  }
  const nowPoints = () => Math.round(game.points(game.q.c.n) * (MIN_FRAC + (1 - MIN_FRAC) * Math.max(0, 1 - game.q.elapsed / game.limit)));

  function loop(now) {
    if (!game) return;
    const dt = Math.max(0, Math.min(1000, now - game.ts)); game.ts = now;
    if (!game.paused) {
      if (game.phase === 'question') {
        game.q.elapsed += dt;
        if (game.remaining > 0) { game.remaining = Math.max(0, game.remaining - dt); if (!game.remaining) $('lastRound').hidden = false; }
        updateTimer();
        if (game.q.elapsed >= game.limit) resolve('timeout');
      } else { game.fb.t += dt; if (game.fb.t >= game.fb.dur) nextTurn(); }
    }
    if (game) requestAnimationFrame(loop);
  }
  function updateTimer() {
    const s = Math.ceil(game.remaining / 1000), left = Math.max(0, game.limit - game.q.elapsed), sec = Math.ceil(left / 1000);
    $('gameClock').textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    $('timerFill').style.transform = `scaleX(${left / game.limit})`; $('timerFill').classList.toggle('low', left / game.limit < .25);
    $('timerSecs').textContent = sec; $('possiblePts').textContent = nowPoints();
    if (sec <= 3 && sec > 0 && game.tickAt !== sec) { game.tickAt = sec; tick(); }
  }
  function resolve(kind) {   // 'ok' | 'ko' | 'timeout'
    if (!game || game.phase !== 'question' || game.paused) return;
    const { p, c } = game.q, pts = kind === 'ok' ? nowPoints() : 0;
    game.phase = 'feedback';
    if (kind === 'ok') { p.score += pts; p.hits++; playArpeggio(c); } else playWrong(c);
    game.fb = { kind, pts, t: 0, dur: kind === 'ok' ? 2700 : game.opt.snd ? 3400 : 3000 };
    document.querySelectorAll('#types .type').forEach(e => { const h = e.dataset.type === c.type; e.classList.toggle('hit', h); e.classList.toggle('dimmed', !h); });
    showFeedback(); renderBoard();
  }
  function showFeedback() {
    const { kind, pts } = game.fb, c = game.q.c;
    $('feedback').classList.toggle('bad', kind !== 'ok');
    $('fbTitle').textContent = t(kind);
    $('fbChord').innerHTML = LETTERS[c.letter] + (c.acc ? `<span class="acc">${c.acc > 0 ? '♯' : '♭'}</span>` : '') + ' ' + sym(c.type);
    $('fbLine').textContent = kind === 'ok' ? t('plus')(pts) : '';
    $('judge').hidden = true; $('feedback').hidden = false;
  }
  function renderBoard() {
    $('scoreBoard').innerHTML = game.players.map(p => `<li class="${p === game.q.p ? 'active' : ''}">${badge(p)}<span class="nm">${esc(p.name)}</span><b>${p.score}</b></li>`).join('');
  }
  function pause(v) { if (!game) return; game.paused = v; $('pauseOverlay').hidden = !v; if (v) $('resumeBtn').focus(); }
  function end() {
    track(`partida-amaitu/${game.remaining > 0 ? 'eskuz' : 'denbora'}/${game.round}-erronda`, 'Partida amaitu / Partida terminada');
    last = { rounds: game.round, players: game.players.map(p => ({ name: p.name, idx: p.idx, score: p.score, hits: p.hits, turns: p.st.turns, max: p.st.maxPts })) };
    game = null; $('pauseOverlay').hidden = $('quitOverlay').hidden = true;
    renderResults(); show('results');
  }
  function renderResults() {
    const r = last.players.slice().sort((a, b) => b.score - a.score || a.idx - b.idx), top = r[0].score;
    const firsts = r.filter(p => p.score === top);
    $('winner').textContent = r.length < 2 || !top ? t('results') : firsts.length > 1 ? t('tie') : t('wins')(r[0].name);
    $('ranking').innerHTML = r.map(p => `<li class="${top && p.score === top ? 'first' : ''}"><span class="fill" style="width:${top ? 100 * p.score / top : 0}%"></span>${badge(p)}<span class="nm">${esc(p.name)}</span><span class="pt">${p.score}</span><span class="det">${t('det')(p.hits, p.turns, p.max)}</span></li>`).join('');
    $('resultsNote').textContent = t('note')(last.rounds);
  }

  /* ================= Gertaerak / Eventos ================= */
  $('startBtn').addEventListener('click', start);
  $('againBtn').addEventListener('click', start);
  $('homeBtn').addEventListener('click', () => { last = null; show('setup'); });
  $('okBtn').addEventListener('click', () => resolve('ok'));
  $('koBtn').addEventListener('click', () => resolve('ko'));
  const replay = () => { if (game && game.opt.snd && !game.paused && game.phase === 'question') playChord(game.q.c); };
  $('listenBtn').addEventListener('click', replay);
  document.addEventListener('keydown', e => {
    if (!game || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'o') resolve('ok'); else if (k === 'g') resolve('ko'); else if (k === 'e') replay();
  });
  $('soundBtn').addEventListener('click', () => { fx = !fx; save('fx', fx); setFx(); });
  $('pauseBtn').addEventListener('click', () => pause(true));
  $('resumeBtn').addEventListener('click', () => pause(false));
  $('quitBtn').addEventListener('click', () => { game.paused = true; $('quitOverlay').hidden = false; $('quitNo').focus(); });
  $('quitNo').addEventListener('click', () => { $('quitOverlay').hidden = true; game.paused = false; });
  $('quitYes').addEventListener('click', end);
  document.addEventListener('visibilitychange', () => { if (document.hidden && game && !game.paused) pause(true); });
  $('addPlayer').addEventListener('click', () => { addPlayer('').focus(); saveNames(); });
  document.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => { lang = b.dataset.lang; save('lang', lang); track(`hizkuntza/${lang}`, 'Hizkuntza aldatu / Cambio de idioma'); applyLang(); }));
  $('chords').innerHTML = TYPES.map(ty => `<label class="chord"><input type="checkbox" id="type-${ty.id}" value="${ty.id}">${sym(ty.id)}</label>`).join('');
  document.querySelectorAll('#setup input:not([type=text]),#setup select').forEach(i => i.addEventListener('input', () => { renderSetup(); save('cfg', readCfg()); }));

  /* ================= Hasiera / Inicio ================= */
  const c0 = load('cfg', null) || { img: true, snd: true, kbd: true, help: false, min: 5, sec: 15, max: 4, p0: 50, p4: 100 };
  boxes.img.checked = !!c0.img; boxes.snd.checked = !!c0.snd; boxes.kbd.checked = !!c0.kbd; $('optHelp').checked = !!c0.help;
  typeInputs().forEach(i => { i.checked = !Array.isArray(c0.types) || c0.types.includes(i.value); });
  $('setMinutes').value = c0.min; $('setSeconds').value = c0.sec; $('setMaxAcc').value = c0.max; $('setP0').value = c0.p0; $('setP4').value = c0.p4;
  const names = load('names', null);
  (Array.isArray(names) && names.length ? names.slice(0, MAXP) : ['', '']).forEach(addPlayer);
  applyLang();
  addEventListener('load', () => CHORDS.forEach(c => { new Image().src = `img/akordeak/${c.id}.webp`; }));
})();
