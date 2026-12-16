/* 식기세척기 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const D = window.DISHWASHER;
  const $ = (s, r) => (r || document).querySelector(s);
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => D.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const f0 = v => Math.round(v);
  const flow = (id, on, off, root, op) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? (op == null ? 1 : op) : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const span = (t, a, b) => Math.max(0, Math.min(t, b) - a);

  /* ---------- 코스 시간표 (모드마다 다름) ---------- */
  const PT = {
    std: { f1a: 1, f1b: 3.2, w0: 3.5, w1: 13, d1a: 13, d1b: 14.6, f2a: 14.9, f2b: 16.2, r0: 16.4, r1: 19, d2a: 19, d2b: 20.4, washT: 55, rinseT: 65, hd: 3.5, rh: 2.2 },
    eco: { f1a: 1, f1b: 3.2, w0: 3.5, w1: 15, d1a: 15, d1b: 16.4, f2a: 16.7, f2b: 17.9, r0: 18.1, r1: 20.2, d2a: 20.2, d2b: 21.5, washT: 45, rinseT: 55, hd: 5, rh: 1.8 },
  };
  const TT = 24;

  function base(t, mode) {
    const P = PT[mode] || PT.std, g = mode === 'eco', s = { mode, t, P };
    s.level = kf([[0, 0], [P.f1a, 0], [P.f1b, 1], [P.d1a, 1], [P.d1b, 0], [P.f2a, 0], [P.f2b, .8], [P.d2a, .8], [P.d2b, 0], [TT, 0]], t);
    s.valveOn = (t > P.f1a && t < P.f1b) || (t > P.f2a && t < P.f2b);
    s.drainOn = (t > P.d1a && t < P.d1b) || (t > P.d2a && t < P.d2b);
    s.pumpOn = (t > P.w0 + .3 && t < P.w1) || (t > P.r0 && t < P.r1);
    s.sprayOn = s.pumpOn && s.level > .45;
    s.temp = kf([[0, 22], [P.w0, 22], [P.w0 + P.hd, P.washT], [P.w1, P.washT], [P.d1b, P.washT - 6], [P.f2b, P.washT - 12], [P.r0, P.washT - 12], [P.r0 + P.rh, P.rinseT], [P.r1, P.rinseT], [P.d2b, P.rinseT - 5], [TT, P.rinseT - (g ? 28 : 32)]], t);
    const hold = (a, b, d) => t >= a + d && t < b && frac(t * .9) < d / 8 + .15;
    s.heaterOn = s.level > .3 && ((t >= P.w0 && t < P.w0 + P.hd) || hold(P.w0, P.w1, P.hd) || (t >= P.r0 && t < P.r0 + P.rh) || hold(P.r0, P.r1, P.rh));
    s.target = t < P.f2a ? P.washT : P.rinseT;
    s.flapOpen = kf([[0, 0], [P.w0 - .1, 0], [P.w0 + .5, 1], [TT, 1]], t);
    s.dissolve = kf([[0, 0], [P.w0 + .5, 0], [P.w0 + 4.5, 1], [TT, 1]], t);
    s.conc = kf([[0, 0], [P.w0 + .5, 0], [P.w0 + 4, 1], [P.w1, .95], [P.d1b, .04], [TT, 0]], t);
    s.raT = P.r0 + .9;
    s.ra = kf([[0, 0], [s.raT, 0], [s.raT + .5, 1], [TT, 1]], t);
    s.dryOn = t >= P.d2b;
    s.cond = s.dryOn ? kf([[P.d2b, 0], [TT, g ? .55 : 1]], t) : 0;
    s.vapor = kf([[0, 0], [P.d2a, 0], [P.d2b, 1], [TT, g ? .25 : .4]], t);
    s.armPh = span(t, P.w0 + .3, P.w1) + span(t, P.r0, P.r1);
    s.drainPh = span(t, P.d1a, P.d1b) + span(t, P.d2a, P.d2b);
    s.armRpm = 30;
    s.rem = Math.max(0, Math.ceil((TT - t) * 5 - 1e-6));
    const ph = t < P.f1a ? ['대기', 'standing by'] : t < P.w0 ? ['급수', 'filling'] : t < P.w1 ? ['세척 중', 'main wash']
      : t < P.d1b ? ['배수', 'draining'] : t < P.r0 ? ['급수 (헹굼)', 'filling for rinse'] : t < P.r1 ? ['헹굼', 'rinsing']
      : t < P.d2b ? ['배수', 'draining'] : ['건조', 'drying'];
    s.phaseKo = ph[0]; s.phaseEn = ph[1];
    return s;
  }
  /* 오염이 줄어드는 정도: 시간에 따라 누적해서 계산하고 캐시 */
  const soilCache = {};
  function soilSeries(mode) {
    if (soilCache[mode]) return soilCache[mode];
    const g = mode === 'eco', dt = .03, a = [1]; let sv = 1;
    for (let i = 1; i <= Math.round(TT / dt); i++) {
      const b = base(i * dt, mode);
      if (b.pumpOn && b.level > .5) {
        const chemF = clamp(b.conc * (g ? 1.12 : 1) + .18, 0, 1), tempF = .25 + .75 * clamp((b.temp - 25) / 35, 0, 1.1);
        sv *= Math.exp(-.4 * chemF * tempF * dt);
      }
      a.push(sv);
    }
    return (soilCache[mode] = a);
  }
  const soilAt = (t, mode) => { const a = soilSeries(mode), x = clamp(t / .03, 0, a.length - 1), i = Math.floor(x); return a[i] + (a[Math.min(a.length - 1, i + 1)] - a[i]) * (x - i); };
  function state(t, mode) {
    const s = base(t, mode), P = s.P;
    s.soil = soilAt(t, mode);
    s.turb = t < P.f2a ? clamp((1 - s.soil) * .85, 0, .85) : clamp(.06 + (soilAt(P.f2a, mode) - s.soil) * 1.0, 0, .3);
    return s;
  }
  const T = { std: TT, eco: TT };
  const playLabel = { std: ['▶ 표준 코스 재생', '▶ Play standard cycle'], eco: ['▶ 에코 코스 재생', '▶ Play eco cycle'] };

  /* =================== 장면 1: 내부 =================== */
  const insideScene = {
    id: 'inside', name: D.names.inside, parts: D.inside, steps: D.steps.inside, T, playLabel,
    setup(svg) {
      let r = `<rect x="270" y="316" width="340" height="3" fill="#8c97a3"/><rect x="270" y="238" width="3" height="78" fill="#8c97a3"/><rect x="607" y="238" width="3" height="78" fill="#8c97a3"/>
        <rect x="270" y="152" width="340" height="3" fill="#8c97a3"/><rect x="270" y="104" width="3" height="48" fill="#8c97a3"/><rect x="607" y="104" width="3" height="48" fill="#8c97a3"/>`;
      for (let i = 0; i < 10; i++) r += `<rect x="${290 + i * 30}" y="248" width="6" height="68" rx="3" fill="#f6f6f1" stroke="#b8c2cc"/><circle class="sp" cx="${293 + i * 30}" cy="${262 + (i % 3) * 14}" r="3" fill="#7a5a2e"/><circle class="sp" cx="${293 + i * 30}" cy="${292 - (i % 2) * 10}" r="2.4" fill="#7a5a2e"/>`;
      for (let j = 0; j < 6; j++) r += `<path d="M${300 + j * 52} 152l-16 0l3-34h26l3 34z" fill="#e6f0f7" stroke="#aab4be"/><circle class="sp" cx="${300 + j * 52}" cy="138" r="3" fill="#7a5a2e"/>`;
      $('#rackG', svg).innerHTML = r; this.sp = [...svg.querySelectorAll('#rackG .sp')];
      let j = ''; for (let i = 0; i < 14; i++) j += `<circle r="2.6" fill="#5aa9e6" style="opacity:0"/>`;
      $('#jetU', svg).innerHTML = j; $('#jetL', svg).innerHTML = j; this.jU = [...$('#jetU', svg).children]; this.jL = [...$('#jetL', svg).children];
      let b = ''; for (let i = 0; i < 12; i++) b += `<circle r="${2.4 + (i % 3)}" fill="#fff" stroke="#b8d8ee" style="opacity:0"/>`;
      $('#bubG', svg).innerHTML = b; this.bub = [...$('#bubG', svg).children];
      let k = ''; for (let i = 0; i < 12; i++) k += `<circle r="2.2" fill="#8a6d46" style="opacity:0"/>`;
      $('#soilG', svg).innerHTML = k; this.spk = [...$('#soilG', svg).children];
      let v = ''; for (let i = 0; i < 8; i++) v += `<circle r="6" fill="#fff" stroke="#c9d3dc" style="opacity:0"/>`;
      $('#vapG', svg).innerHTML = v; this.vap = [...$('#vapG', svg).children];
      let d = ''; for (let i = 0; i < 12; i++) d += `<circle r="3" fill="#cfe9fb" stroke="#9bc3e3" style="opacity:0"/>`;
      $('#dropG', svg).innerHTML = d; this.drops = [...$('#dropG', svg).children];
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, P = s.P, h = 52 * s.level, surf = 450 - h;
      set('wat', 'y', surf.toFixed(1), svg); set('wat', 'height', h.toFixed(1), svg);
      set('wat', 'fill', lerpColor('#7fc8f2', '#b59a6a', s.turb), svg); set('wat', 'opacity', (.5 + .2 * s.turb).toFixed(2), svg);
      set('valveLed', 'fill', s.valveOn ? '#46c36b' : '#5a6a7a', svg);
      flow('wFill', s.valveOn, t * 60, svg);
      flow('wLo', s.sprayOn, s.armPh * 90, svg); flow('wUp', s.sprayOn, s.armPh * 90, svg); flow('wSuc', s.pumpOn, s.armPh * 90, svg);
      flow('wDr', s.drainOn, s.drainPh * 90, svg);
      const heat = s.heaterOn ? 1 : (s.temp > 40 && s.level > .3 ? .12 : 0);
      set('coil', 'stroke', lerpColor('#8c97a3', '#ff4a1c', heat), svg);
      $('#coil', svg).style.filter = heat > .5 ? 'drop-shadow(0 0 4px #ff5a2e)' : 'none';
      set('sens', 'fill', lerpColor('#8c97a3', '#ff9a3c', clamp((s.temp - 20) / 50, 0, 1)), svg);
      set('impP', 'transform', `translate(527 419) rotate(${(s.armPh * 700 % 360).toFixed(1)})`, svg);
      set('impD', 'transform', `translate(586 424) rotate(${(s.drainPh * 700 % 360).toFixed(1)})`, svg);
      const cu = Math.cos(s.armPh * 4.2), cl = Math.cos(s.armPh * 3.4 + 1);
      set('armU', 'transform', `scale(${(s.sprayOn ? cu : 1).toFixed(3)} 1)`, svg); set('armL', 'transform', `scale(${(s.sprayOn ? cl : 1).toFixed(3)} 1)`, svg);
      const jet = (arr, cx, cy, hh, cv, ph0) => arr.forEach((c, i) => {
        const u = frac(t * 1.7 + i * .173 + ph0), off = ((i % 7) / 6) * 2 - 1;
        c.setAttribute('cx', (cx + off * 92 * cv).toFixed(1)); c.setAttribute('cy', (cy - u * hh).toFixed(1)); c.style.opacity = s.sprayOn ? ((1 - u) * .9).toFixed(2) : 0;
      });
      jet(this.jU, 440, 176, 64, cu, 0); jet(this.jL, 440, 350, 96, cl, .31);
      set('flap', 'transform', `rotate(${(-68 * s.flapOpen).toFixed(1)})`, svg);
      const tw = 28 * (1 - s.dissolve); set('tab', 'width', Math.max(0, tw).toFixed(1), svg); set('tab', 'opacity', tw < .5 ? 0 : 1, svg);
      const rl = 12 - 4 * s.ra; set('raLiq', 'height', rl.toFixed(1), svg); set('raLiq', 'y', (290 - rl).toFixed(1), svg);
      const du = clamp((t - s.raT) / .9, 0, 1); set('raDrop', 'cy', (296 + du * 70).toFixed(1), svg); set('raDrop', 'opacity', (du > 0 && du < 1) ? 1 : 0, svg);
      const hd = 2 + 26 * (1 - s.soil); set('deb', 'height', hd.toFixed(1), svg); set('deb', 'y', (440 - hd).toFixed(1), svg);
      this.sp.forEach(c => { c.style.opacity = clamp(s.soil * 1.1, 0, 1).toFixed(2); });
      this.bub.forEach((c, i) => {
        c.setAttribute('cx', (270 + i * 31 + 5 * Math.sin(t * 2 + i)).toFixed(1)); c.setAttribute('cy', (surf + 3 + 3 * Math.sin(t * 3 + i)).toFixed(1));
        c.style.opacity = (s.level > .25 ? clamp(s.conc * 1.4, 0, 1) * .8 : 0).toFixed(2);
      });
      this.spk.forEach((c, i) => {
        c.setAttribute('cx', (290 + i * 26 + 10 * Math.sin(t * 1.6 + i * 2)).toFixed(1)); c.setAttribute('cy', (surf + 10 + ((i * 13) % 28) * s.level).toFixed(1));
        c.style.opacity = (s.level > .25 ? s.turb * .9 : 0).toFixed(2);
      });
      this.vap.forEach((c, i) => {
        const u = frac(t * .4 + i / 8), vis = s.dryOn ? s.vapor * (1 - u) : 0;
        c.setAttribute('cx', (290 + i * 40 + 6 * Math.sin(t * 2 + i)).toFixed(1)); c.setAttribute('cy', (232 - u * 100).toFixed(1)); c.style.opacity = (vis * .6).toFixed(2);
      });
      this.drops.forEach((c, i) => {
        const side = i % 2, y0 = 100 + Math.floor(i / 2) * 44, a = clamp(s.cond * 7 - Math.floor(i / 2) * .9, 0, 1);
        c.setAttribute('cx', side ? 622 : 258); c.setAttribute('cy', (y0 + s.cond * 16 * ((i % 3) + 1) / 3).toFixed(1)); c.style.opacity = a.toFixed(2);
      });
      set('led', 'fill', s.dryOn && t > 23.5 ? '#46c36b' : (t > P.f1a ? (Math.floor(t * 2) % 2 ? '#ffb02e' : '#46c36b') : '#46c36b'), svg);
      $('#disp', svg).textContent = t < P.f1a ? `${P.washT}°C` : t > 23.7 ? 'END' : `${s.rem} min`;
    },
  };

  /* =================== 장면 2: 세척의 과학 =================== */
  const cleanScene = {
    id: 'clean', name: D.names.clean, parts: D.clean, steps: D.steps.clean, T, playLabel,
    setup(svg) {
      let s = `<rect x="30" y="54" width="490" height="436" rx="14" fill="#fff" stroke="#d8dee4"/>
        <text id="tSec" x="50" y="82" class="cap"></text>
        <rect id="liq" x="40" y="96" width="470" height="318" rx="10" fill="#e6f3fb" opacity="0"/>
        <g id="drp"></g><g id="sfG"></g>
        <path id="soilP" fill="#8a5a2b"/><g id="chk"></g>
        <rect x="60" y="414" width="430" height="22" rx="5" fill="#f4f4ee" stroke="#b8c2cc"/><text id="tPl" x="275" y="429.5" text-anchor="middle" font-size="11" fill="#7b8794"></text>
        <g id="bd"></g>
        <!-- 시너 원 카드 -->
        <rect x="550" y="54" width="320" height="140" rx="12" fill="#fff" stroke="#d8dee4"/>
        <text id="tSin" x="566" y="96" class="cap"></text>`;
      const rows = [['tT', 'capTemp', '#e5693a'], ['tC', 'capChem', '#2f7fd6'], ['tM', 'capMech', '#3aa57a'], ['tI', 'capTime', '#8a63c9']];
      rows.forEach((r, i) => { const y = 108 + i * 20; s += `<text id="${r[0]}n" x="566" y="${y + 11}" font-size="12" font-weight="700" fill="#1f2a37"></text><rect x="632" y="${y}" width="206" height="14" rx="4" fill="#eef2f5"/><rect id="${r[0]}b" x="632" y="${y}" width="0" height="14" rx="4" fill="${r[2]}"/>`; });
      s += `<!-- 연수기 카드 -->
        <rect x="550" y="204" width="320" height="126" rx="12" fill="#fff" stroke="#d8dee4"/>
        <rect x="690" y="244" width="94" height="56" rx="10" fill="#f6ecd2" stroke="#c9a85a"/><g id="rs"></g>
        <path d="M566 272H690M784 272H854" stroke="#b8c2cc" stroke-width="3" stroke-dasharray="2 4"/><g id="ions"></g>
        <text id="tHd" x="566" y="318" font-size="10.5" fill="#e5484d" font-weight="700"></text><text id="tSf" x="854" y="318" text-anchor="end" font-size="10.5" fill="#6b7785" font-weight="700"></text>
        <text id="tIon" x="737" y="236" text-anchor="middle" font-size="10" fill="#7b8794"></text>
        <!-- 코스 카드 -->
        <rect x="550" y="340" width="320" height="150" rx="12" fill="#fff" stroke="#d8dee4"/>
        <text id="tPh" x="566" y="384" font-size="12" font-weight="800" fill="#1f2a37"></text>
        <line x1="584" y1="394" x2="584" y2="460" stroke="#b8c2cc"/><line x1="584" y1="460" x2="852" y2="460" stroke="#b8c2cc"/>
        <text x="580" y="398" text-anchor="end" font-size="9" fill="#7b8794">70°</text><text x="580" y="462" text-anchor="end" font-size="9" fill="#7b8794">20°</text>
        <path id="lvl" fill="#cfe6f7"/><path id="cvT" fill="none" stroke="#e5693a" stroke-width="2.6"/><circle id="dT" r="3.6" fill="#e5693a"/>
        <g id="band"></g>
        <text id="lgT" x="584" y="486" font-size="10" font-weight="700" fill="#e5693a"></text><text id="lgL" x="650" y="486" font-size="10" font-weight="700" fill="#4a8cc2"></text><text id="tTm" x="852" y="486" text-anchor="end" font-size="10" fill="#7b8794"></text>`;
      $('#cDyn', svg).innerHTML = s;
      let d = ''; for (let i = 0; i < 18; i++) d += `<circle r="3" fill="#5aa9e6" style="opacity:0"/>`;
      $('#drp', svg).innerHTML = d; this.dr = [...$('#drp', svg).children];
      let m = ''; for (let i = 0; i < 16; i++) m += `<g style="opacity:0"><circle r="3.4" fill="#2f7fd6"/><path d="M0 3Q4 9 0 15" fill="none" stroke="#c8873a" stroke-width="2" stroke-linecap="round"/></g>`;
      $('#sfG', svg).innerHTML = m; this.sf = [...$('#sfG', svg).children];
      let c = ''; for (let i = 0; i < 8; i++) c += `<circle r="3.2" fill="#8a5a2b" style="opacity:0"/>`;
      $('#chk', svg).innerHTML = c; this.chk = [...$('#chk', svg).children];
      let b = ''; for (let i = 0; i < 7; i++) b += `<ellipse cx="${100 + i * 58}" cy="405" rx="9" ry="9" fill="#cfe9fb" stroke="#8fbde0" style="opacity:0"/>`;
      $('#bd', svg).innerHTML = b; this.bd = [...$('#bd', svg).children];
      let rs = ''; for (let r = 0; r < 3; r++) for (let q = 0; q < 6; q++) rs += `<circle cx="${703 + q * 14.5}" cy="${256 + r * 18}" r="6" fill="#d6b25e" stroke="#a88a3c"/>`;
      $('#rs', svg).innerHTML = rs;
      let io = ''; for (let i = 0; i < 5; i++) io += `<g style="opacity:0"><circle r="6.5" fill="#e5484d"/></g>`; for (let i = 0; i < 5; i++) io += `<g style="opacity:0"><circle r="5.5" fill="#8c97a3"/></g>`;
      $('#ions', svg).innerHTML = io; this.ion = [...$('#ions', svg).children];
      this.cache = {};
    },
    sim(t, mode) { return state(t, mode); },
    series(mode) {
      if (this.cache[mode]) return this.cache[mode];
      const a = []; for (let i = 0; i <= 120; i++) { const t = i * .2, b = base(t, mode); a.push([t, b.temp, b.level]); }
      return (this.cache[mode] = a);
    },
    render(s, t, mode) {
      const svg = this.svg, P = s.P, H = 62 * s.soil, top = 414 - H;
      $('#tSec', svg).textContent = U('capSec'); $('#tPl', svg).textContent = U('capPlate');
      set('liq', 'opacity', (.55 * Math.min(1, s.level * 3)).toFixed(2), svg); set('liq', 'fill', lerpColor('#e6f3fb', '#e3d3ad', s.turb), svg);
      let d = 'M70 414'; for (let i = 0; i <= 41; i++) d += `L${70 + i * 10} ${(414 - H * (.7 + .3 * Math.sin(i * 1.7))).toFixed(1)}`; d += 'L480 414Z';
      set('soilP', 'd', d, svg); set('soilP', 'opacity', s.soil < .02 ? 0 : 1, svg);
      this.dr.forEach((c, i) => {
        const u = frac(t * 1.4 + i * .137);
        c.setAttribute('cx', (72 + ((i * 59) % 410)).toFixed(1)); c.setAttribute('cy', (98 + u * (top - 104)).toFixed(1)); c.style.opacity = s.sprayOn ? .8 : 0;
      });
      this.chk.forEach((c, i) => {
        const u = frac(t * .9 + i / 8), on = s.sprayOn && s.soil > .05 ? clamp(s.soil * 2, 0, 1) : 0;
        c.setAttribute('cx', (96 + i * 52 + 22 * u).toFixed(1)); c.setAttribute('cy', (top - u * 84).toFixed(1)); c.style.opacity = (on * (1 - u) * .8).toFixed(2);
      });
      this.sf.forEach((g, i) => {
        const x = 80 + i * 26 + 6 * Math.sin(t * 2 + i), y = top - 12 - (i % 5) * 14 + 4 * Math.cos(t * 1.7 + i);
        g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${(20 * Math.sin(t * 2.2 + i)).toFixed(1)})`);
        g.style.opacity = (s.level > .2 ? clamp(s.conc * 1.6, 0, 1) * .9 : 0).toFixed(2);
      });
      const wet = kf([[0, 0], [P.f2a, 0], [P.f2b, .9], [P.r1, .9], [P.d2b, .55], [TT, mode === 'eco' ? .22 : .06]], t), ry = 9 - 7 * s.ra, rx = 9 + 15 * s.ra;
      this.bd.forEach((c, i) => {
        c.setAttribute('rx', rx.toFixed(1)); c.setAttribute('ry', ry.toFixed(1)); c.setAttribute('cy', (414 - ry).toFixed(1)); c.style.opacity = wet.toFixed(2);
      });
      /* 시너 원 */
      $('#tSin', svg).textContent = U('capSin');
      const sprayT = s.armPh, vals = [clamp((s.temp - 20) / 50, 0, 1), s.conc, s.sprayOn ? 1 : 0, clamp(sprayT / 14, 0, 1)];
      [['tT', 'capTemp'], ['tC', 'capChem'], ['tM', 'capMech'], ['tI', 'capTime']].forEach((r, i) => { $('#' + r[0] + 'n', svg).textContent = U(r[1]); set(r[0] + 'b', 'width', (206 * vals[i]).toFixed(1), svg); });
      /* 연수기 */
      $('#tHd', svg).textContent = U('capHard'); $('#tSf', svg).textContent = U('capSoftW'); $('#tIon', svg).textContent = U('capIon');
      this.ion.forEach((g, i) => {
        const ca = i < 5, u = frac(t * .5 + (i % 5) / 5);
        const x = ca ? 570 + u * 114 : 788 + u * 62, y = 272 + 2 * Math.sin(t * 4 + i);
        g.setAttribute('transform', `translate(${x.toFixed(1)} ${y.toFixed(1)})`); g.style.opacity = s.valveOn ? .9 : 0;
      });
      /* 코스 그래프 */
      const ser = this.series(mode), X = tt => 584 + 266 * tt / TT, Y = v => 460 - 68 * clamp((v - 20) / 50, 0, 1), Yl = l => 460 - 52 * l;
      const upto = ser.filter(p => p[0] <= t);
      let lv = 'M584 460'; upto.forEach(p => { lv += `L${X(p[0]).toFixed(1)} ${Yl(p[2]).toFixed(1)}`; }); lv += `L${X(t).toFixed(1)} ${Yl(s.level).toFixed(1)}L${X(t).toFixed(1)} 460Z`;
      set('lvl', 'd', lv, svg);
      set('cvT', 'd', upto.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[1]).toFixed(1)).join('') + `L${X(t).toFixed(1)} ${Y(s.temp).toFixed(1)}`, svg);
      set('dT', 'cx', X(t).toFixed(1), svg); set('dT', 'cy', Y(s.temp).toFixed(1), svg);
      const bands = [[P.f1a, P.w0, '#bcd7ee'], [P.w0, P.w1, '#f3c27a'], [P.w1, P.d1b, '#cdbba0'], [P.d1b, P.r0, '#bcd7ee'], [P.r0, P.r1, '#8fd0e6'], [P.r1, P.d2b, '#cdbba0'], [P.d2b, TT, '#c4e5ab']];
      $('#band', svg).innerHTML = bands.map(b => `<rect x="${X(b[0]).toFixed(1)}" y="464" width="${(X(b[1]) - X(b[0])).toFixed(1)}" height="8" fill="${b[2]}"/>`).join('') + `<rect x="${X(t).toFixed(1)}" y="458" width="2" height="18" fill="#1f2a37"/>`;
      $('#tPh', svg).textContent = lang() === 'ko' ? s.phaseKo : s.phaseEn;
      $('#lgT', svg).textContent = '━ ' + U('capWT'); $('#lgL', svg).textContent = '▇ ' + U('capWL'); $('#tTm', svg).textContent = U('capTm') + ' →';
    },
  };

  Explainer.init({ modes: D.modes, scenes: [insideScene, cleanScene], ui: D.ui });
})();
