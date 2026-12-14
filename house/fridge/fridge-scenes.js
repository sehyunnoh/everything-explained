/* 냉장고 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, spin, lerpColor, clamp } = Explainer;
  const F = window.FRIDGE;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const NS = Explainer.NS;
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const op = (id, v, root) => { const e = $('#' + id, root); if (e) e.style.opacity = (+v).toFixed(2); };
  const flow = (id, on, t, spd, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-t * (spd || 40)).toFixed(1); };
  const mkDots = (g, n, r) => { const a = []; for (let i = 0; i < n; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', r); c.style.opacity = 0; c.style.pointerEvents = 'none'; g.appendChild(c); a.push(c); } return a; };

  /* 공통: 냉각/제상 상태 (냉장고 장면 · 사이클 장면 둘 다 사용) */
  function state(t, mode) {
    const cool = mode === 'cool';
    const s = { mode, call: false, led: false, comp: 0, cfan: 0, efan: 0, coil: 0, damper: 0, heater: 0, frost: .35, drip: 0, panw: .15, term: false, thF: 3, thZ: -18, coilT: 5 };
    if (cool) {
      s.call = t >= 1 && t < 13.5;
      s.led = t >= 1 && t < 14.2;
      s.comp = kf([[2.0, 0, 'lin'], [2.6, 1, 'lin'], [13.5, 1, 'lin'], [14.2, 0, 'lin']], t); s.cfan = s.comp;
      s.coil = kf([[3.4, 0], [7, 1], [13.5, 1], [17, .55]], t);
      s.efan = kf([[6.2, 0, 'lin'], [6.8, 1, 'lin'], [13.5, 1, 'lin'], [14.2, 0, 'lin']], t);
      s.damper = kf([[6.5, 0, 'lin'], [7, 1, 'lin'], [11, 1, 'lin'], [11.6, 0, 'lin']], t);
      s.thF = kf([[0, 4.8], [6.5, 4.8], [11, 3.0], [17, 3.2]], t);
      s.thZ = kf([[0, -16.5], [6.5, -16.5], [13.5, -19], [17, -18.6]], t);
      s.coilT = 5 - 30 * s.coil;
    } else {
      s.call = t >= 2 && t < 12.6;
      s.led = t >= 1.5 && t < 14;
      s.comp = kf([[0, 1], [2, 1, 'lin'], [2.6, 0, 'lin'], [12, 0, 'lin'], [12.6, 1, 'lin']], t); s.cfan = s.comp;
      s.efan = kf([[0, 1], [2, 1, 'lin'], [2.6, 0, 'lin'], [13.6, 0, 'lin'], [14.2, 1, 'lin']], t);
      s.damper = kf([[0, 1], [2, 1, 'lin'], [2.6, 0, 'lin']], t);
      s.coil = kf([[0, 1], [3.6, 1], [7.5, 0]], t);
      s.coilT = kf([[0, -24], [3.6, -24], [6, 0], [9.5, 13], [12.6, 13], [14.5, -8]], t);
      s.heater = kf([[3.6, 0, 'lin'], [4.0, 1, 'lin'], [9.5, 1, 'lin'], [10.0, 0, 'lin']], t);
      s.frost = kf([[0, .85], [4, .85], [9.2, 0]], t);
      s.drip = kf([[5.2, 0, 'lin'], [5.6, 1, 'lin'], [9.6, 1, 'lin'], [10.4, 0, 'lin']], t);
      s.panw = kf([[5.5, .1], [10.5, .8], [14.5, .45]], t);
      s.term = t >= 9.5 && t < 12.6;
      s.thF = kf([[0, 3.0], [2.6, 3.0], [12, 3.8], [14.5, 3.5]], t);
      s.thZ = kf([[0, -19], [2.6, -19], [12, -13.5], [14.5, -14.5]], t);
    }
    return s;
  }

  /* ================= 장면 1: 냉장고 내부 ================= */
  const fridgeScene = {
    id: 'fridge', name: F.names.fridge, parts: F.fridge, steps: F.steps.fridge,
    T: { cool: 17, heat: 14.5 },
    playLabel: { cool: ['▶ 냉각 사이클 재생', '▶ Play cooling cycle'], heat: ['▶ 제상 재생', '▶ Play defrost'] },
    setup(svg) {
      const g = $('#airDots', svg);
      this.F = { p: $('#airFpath', svg), dots: mkDots(g, 14, 3.2) }; this.F.L = this.F.p.getTotalLength();
      this.G = { p: $('#airGpath', svg), dots: mkDots(g, 20, 3.2) }; this.G.L = this.G.p.getTotalLength();
      this.C = { p: $('#airCpath', svg), dots: mkDots(g, 8, 3) }; this.C.L = this.C.p.getTotalLength();
    },
    sim: state,
    render(s, t, mode) {
      const svg = this.svg, cool = mode === 'cool', ko = lang() === 'ko';
      $('#tFreezer', svg).textContent = (ko ? '냉동실 ' : 'Freezer ') + d1(s.thZ) + '°C';
      $('#tFridge', svg).textContent = (ko ? '냉장실 ' : 'Fridge ') + d1(s.thF) + '°C';
      $('#tCoil', svg).textContent = Math.round(s.coilT) + '°C';
      set('boardLed', 'fill', s.led ? '#3cff7a' : '#555', svg);
      set('relayDot', 'fill', s.comp > .5 ? '#3cff7a' : '#c9ced3', svg);
      // 24V 아닌 저전압 신호선
      flow('wSense', s.call, t, 30, svg);
      flow('wFan', s.efan > .05, t, 30, svg);
      flow('wHeat', s.heater > .05, t, 30, svg);
      flow('wComp', s.comp > .05, t, 30, svg);
      // 회전체
      const rot = (id, a, cx, cy) => set(id, 'transform', `translate(${cx} ${cy}) rotate(${a.toFixed(1)})`, svg);
      rot('evFan', cool ? spin(t, 6.2, 13.5, 1100) : spin(t, -1, 2, 1100) + spin(t, 13.6, 99, 1100), 274, 74);
      rot('condFan', cool ? spin(t, 2, 13.5, 900) : spin(t, -1, 2, 900) + spin(t, 12, 99, 900), 450, 576);
      const sh = s.comp > .5 ? Math.sin(t * 70) * .7 : 0;
      set('compGroup', 'transform', `translate(${sh.toFixed(2)} 0)`, svg);
      // 코일 · 성에 · 히터
      const cold = lerpColor('#9aa7b3', '#4aa3ff', s.coil);
      set('evapTubes', 'stroke', lerpColor(cold, '#ff8a4a', clamp(s.heater * .8, 0, 1)), svg);
      op('frost', clamp(s.frost * 1.0, 0, 1) * .92, svg);
      set('heaterWire', 'stroke', lerpColor('#555555', '#ff5a1a', s.heater), svg); op('heatGlow', s.heater * .65, svg);
      set('defThermo', 'fill', s.term ? '#b9bec4' : '#e0a84a', svg);
      $$('#drips circle', svg).forEach((c, i) => {
        const u = frac(t * 1.1 + i * .33);
        c.setAttribute('cy', (180 + u * 18).toFixed(1)); c.style.opacity = s.drip > .1 ? (1 - u * .4).toFixed(2) : 0;
      });
      const tw = 7 * clamp(s.drip * .9 + (t > 9.6 && !cool ? .5 * kf([[9.6, 1], [12, 0]], t) : 0), 0, 1);
      set('troughW', 'y', (205 - tw).toFixed(1), svg); set('troughW', 'height', tw.toFixed(1), svg);
      flow('drainFlow', s.drip > .1 || (!cool && t > 9.6 && t < 12.5), t, 25, svg);
      const pw = 9 * s.panw; set('panW', 'y', (609 - pw).toFixed(1), svg); set('panW', 'height', pw.toFixed(1), svg);
      const st = $('#steam', svg); st.style.opacity = s.panw > .1 ? (clamp(s.panw, 0, .8) * (s.comp > .3 ? 1 : .35) * (.7 + .3 * Math.sin(t * 3))).toFixed(2) : 0;
      // 냉매 흐름
      const on = s.comp > .1;
      flow('hotFlow', on, t, 60, svg); flow('condFlow', on, t, 50, svg); flow('liqFlow', on, t, 50, svg); flow('evapFlow', on, t, 50, svg); flow('sucFlow', on, t, 50, svg);
      set('condTubes', 'stroke', lerpColor('#8c97a3', '#ff8a5a', s.comp), svg);
      // 공기 입자
      const cyc = cool ? spin(t, 6.2, 13.5, .22, 1) : spin(t, -1, 2, .22, 1) + spin(t, 13.6, 99, .22, 1);
      const ccyc = cool ? spin(t, 2, 13.5, .5, 1) : spin(t, -1, 2, .5, 1) + spin(t, 12, 99, .5, 1);
      [[this.F, 1], [this.G, s.damper]].forEach(([lp, vis]) => {
        lp.dots.forEach((c, i) => {
          const u = frac(cyc + i / lp.dots.length), p = lp.p.getPointAtLength(u * lp.L);
          c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
          const k = u < .07 ? u / .07 : 1 - clamp((u - .07) / .93, 0, 1) * .7;
          c.setAttribute('fill', lerpColor('#8fa3b5', '#2f95ff', clamp(k * Math.max(s.coil, .2), 0, 1)));
          c.style.opacity = (s.efan > .03 ? Math.min(1, s.efan * vis * 1.2) : 0).toFixed(2);
        });
      });
      this.C.dots.forEach((c, i) => {
        const u = frac(ccyc + i / 8), p = this.C.p.getPointAtLength(u * this.C.L);
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
        c.setAttribute('fill', lerpColor('#c9d3dc', '#ff8a5a', clamp(u * 1.6, 0, 1) * s.comp));
        c.style.opacity = s.cfan > .03 ? Math.min(1, s.cfan * 1.1).toFixed(2) : 0;
      });
    },
  };
  function d1(v) { return v.toFixed(1); }

  /* ================= 장면 2: 냉동 사이클 ================= */
  const cycleScene = {
    id: 'cycle', name: F.names.cycle, parts: F.cycle, steps: F.steps.cycle,
    T: { cool: 13.5, heat: 8 },
    playLabel: { cool: ['▶ 냉매 순환 재생', '▶ Play the loop'], heat: ['▶ 제상 재생', '▶ Play defrost'] },
    setup(svg) {
      let d = 'M490 490H760V450';
      this.Lhot = this.len(d);
      const rows = [450, 422, 394, 366, 338, 310, 282, 254, 226, 198, 170, 142];
      let condD = 'M760 450';
      rows.forEach((y, i) => { if (i > 0) condD += `V${y}`; condD += `H${i === 0 ? 820 : (i % 2 ? 700 : 820)}`; });
      condD += `H760`;
      d += condD.slice('M760 450'.length) + 'V110';
      this.Lcond = this.len(d);
      d += 'H500'; this.Lcap0 = this.len(d);
      d += 'H400'; this.Lcap1 = this.len(d);
      d += 'H140'; this.Lev0 = this.len(d);
      const erows = [130, 158, 186, 214, 242, 270, 298, 326, 354, 382, 410, 438];
      let evD = 'M140 110V130';
      let ed = 'V130';
      erows.forEach((y, i) => { if (i > 0) { evD += `V${y}`; ed += `V${y}`; } const x = i === 0 ? 80 : (i % 2 ? 200 : 80); evD += `H${x}`; ed += `H${x}`; });
      evD += 'H140'; ed += 'H140';
      d += ed; this.Lev1 = this.len(d);
      d += 'V490H410';
      this.pathD = d;
      ['loopPipe', 'loopPipeIn', 'loopPath'].forEach(id => set(id, 'd', d, svg));
      set('condOv', 'd', 'M760 450' + condD.slice('M760 450'.length) + 'V110', svg);
      set('evapOv', 'd', evD, svg);
      const p = $('#loopPath', svg); this.p = p; this.L = p.getTotalLength();
      this.dots = mkDots($('#cDots', svg), 34, 3.6);
    },
    len(d) { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); return p.getTotalLength(); },
    sim(t, mode) {
      const cool = mode === 'cool';
      if (cool) return { mode, comp: kf([[1, 0, 'lin'], [2, 1, 'lin']], t), cold: kf([[2.5, 0], [6, 1]], t), heater: 0, frost: .3, coilT: 5 - 30 * kf([[2.5, 0], [6, 1]], t) };
      const cold = kf([[0, 1], [2.5, 1], [4, 0], [6.5, 0], [8, .6]], t);
      return { mode, comp: kf([[0, 1], [1.5, 1, 'lin'], [2.1, 0, 'lin'], [6.5, 0, 'lin'], [7.2, 1, 'lin']], t), cold, heater: kf([[2.5, 0, 'lin'], [3.2, 1, 'lin'], [6, 1, 'lin'], [6.8, 0, 'lin']], t), frost: kf([[0, .85], [3.2, .85], [6, 0]], t), coilT: kf([[0, -24], [2.5, -24], [4.5, 0], [6, 13], [8, -4]], t) };
    },
    render(s, t, mode) {
      const svg = this.svg, cool = mode === 'cool';
      set('evapOv', 'stroke', lerpColor(lerpColor('#9aa7b3', '#4aa3ff', s.cold), '#ff8a4a', clamp(s.heater * .85, 0, 1)), svg);
      set('condOv', 'stroke', lerpColor('#9aa7b3', '#ff8a5a', s.comp), svg);
      op('cFrost', s.frost * .55, svg);
      set('cHeater', 'stroke', lerpColor('#555555', '#ff5a1a', s.heater), svg); op('cHeatGlow', s.heater * .6, svg);
      op('qIn', s.comp * s.cold, svg); op('qOut', s.comp, svg);
      const rot = cool ? spin(t, 1, 13.5, 700, .8) : spin(t, -1, 2.1, 700, .8) + spin(t, 6.5, 99, 700, .8);
      set('compCrank', 'transform', `rotate(${rot.toFixed(1)})`, svg);
      const cyc = cool ? spin(t, 1, 13.5, .11, 1) : spin(t, -1, 2.1, .11, 1) + spin(t, 6.5, 99, .11, 1);
      const A = this.Lhot, B = this.Lcond, C0 = this.Lcap0, C1 = this.Lcap1, E0 = this.Lev0, E1 = this.Lev1, L = this.L;
      const RED = '#e5484d', ORG = '#ff9f43', BLU = '#4aa3ff', PAL = '#9fd8ff';
      this.dots.forEach((c, i) => {
        const u = frac(cyc + i / this.dots.length), l = u * L, p = this.p.getPointAtLength(l);
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
        let col;
        if (l < A) col = RED;
        else if (l < B) col = lerpColor(RED, ORG, (l - A) / (B - A));
        else if (l < C0) col = ORG;
        else if (l < C1) col = lerpColor(ORG, BLU, (l - C0) / (C1 - C0));
        else if (l < E0) col = BLU;
        else if (l < E1) col = lerpColor(BLU, PAL, (l - E0) / (E1 - E0));
        else col = PAL;
        c.setAttribute('fill', col);
        c.style.opacity = s.comp > .03 ? Math.min(1, s.comp * 1.2).toFixed(2) : 0;
      });
    },
  };

  Explainer.init({ modes: F.modes, scenes: [fridgeScene, cycleScene], ui: F.ui });
})();
