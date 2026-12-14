/* Furnace 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, spin, lerpColor, clamp } = Explainer;
  const F = window.FURN;
  const $ = (s, r) => (r || document).querySelector(s);
  const $$ = (s, r) => [...(r || document).querySelectorAll(s)];
  const NS = Explainer.NS;
  const frac = x => x - Math.floor(x);
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const op = (id, v, root) => { const e = $('#' + id, root); if (e) e.style.opacity = (+v).toFixed(2); };
  const flow = (id, on, t, spd, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-t * (spd || 40)).toFixed(1); };

  /* ================= 장면 1: Furnace 단면 ================= */
  const AIR_N = 24;
  const furnaceScene = {
    id: 'furnace', name: F.names.furnace, parts: F.furnace, steps: F.steps.furnace,
    T: { heat: 20, cool: 14.5 },
    playLabel: { heat: ['▶ 난방 사이클 재생', '▶ Play heating cycle'], cool: ['▶ 냉방 사이클 재생', '▶ Play cooling cycle'] },
    setup(svg) {
      const g = $('#airDots', svg);
      for (let i = 0; i < AIR_N; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 3.6); c.style.opacity = 0; c.style.pointerEvents = 'none'; g.appendChild(c); }
      this.path = $('#airPath', svg); this.len = this.path.getTotalLength();
      this.dots = $$('#airDots circle', svg);
    },
    sim(t, mode) {
      const heat = mode === 'heat';
      const s = { mode, call: false, thT: 0, led: false, ind: 0, ps: false, ig: 0, gv: false, flame: 0, sens: false, hx: 0, blow: 0, coil: 0, comp: 0, cond: false };
      if (heat) {
        s.call = t >= 1.5 && t < 15.5;
        s.thT = kf([[0, 19.0], [1.5, 19.0], [12, 19.7], [15.5, 21.0], [20, 21.0]], t);
        s.led = t >= 1.5 && t < 17.8;
        s.ind = kf([[2.5, 0, 'lin'], [3.3, 1, 'lin'], [17, 1, 'lin'], [17.8, 0, 'lin']], t);
        s.ps = s.ind > .8;
        s.ig = kf([[4.5, 0], [8, 1], [10, 1], [10.6, 0]], t);
        s.gv = t >= 8.0 && t < 15.5;
        s.flame = kf([[8.0, 0, 'lin'], [8.3, 1, 'out'], [15.5, 1, 'lin'], [15.9, 0, 'lin']], t);
        s.sens = s.flame > .5 && t > 8.4;
        s.hx = kf([[8.3, 0], [13, 1, 'out'], [15.5, 1, 'lin'], [19.5, .15]], t);
        s.blow = kf([[12, 0, 'lin'], [12.8, 1, 'lin'], [19, 1, 'lin'], [19.8, 0, 'lin']], t);
        s.cond = s.ind > .3 && s.hx > .3;
      } else {
        s.call = t >= 1.0 && t < 12.2;
        s.thT = kf([[0, 25.5], [1, 25.5], [12.2, 24.0], [14.5, 23.5]], t);
        s.led = t >= 1.0 && t < 13.2;
        s.comp = kf([[1.8, 0, 'lin'], [2.6, 1, 'lin'], [12.2, 1, 'lin'], [13, 0, 'lin']], t);
        s.blow = kf([[2.0, 0, 'lin'], [2.8, 1, 'lin'], [13.2, 1, 'lin'], [14, 0, 'lin']], t);
        s.coil = kf([[2.2, 0], [5, 1], [12.2, 1], [14.5, .4]], t);
        s.cond = s.coil > .4;
      }
      return s;
    },
    render(s, t, mode) {
      const svg = this.svg, heat = mode === 'heat';
      // 온도조절기
      set('thMode', 'fill', s.call ? (heat ? '#ff9a5c' : '#7cc4ff') : '#7a8794', svg);
      $('#thMode', svg).textContent = s.call ? (heat ? 'HEAT' : 'COOL') : 'IDLE';
      $('#thTemp', svg).textContent = s.thT.toFixed(1) + '°';
      set('thLed', 'fill', s.call ? '#ffc400' : '#c9ced3', svg);
      set('boardLed', 'fill', s.led ? '#3cff7a' : '#555', svg);
      // 24V 신호선
      flow('wireT', s.call, t, 30, svg);
      flow('wGas', s.gv, t, 30, svg);
      flow('wIgn', s.ig > .05, t, 30, svg);
      flow('wSens', s.sens, t, 30, svg);
      flow('wInd', s.ind > .05, t, 30, svg);
      flow('wBlow', s.blow > .05, t, 30, svg);
      flow('wOut', s.comp > .05, t, 30, svg);
      // 회전체
      const rot = (id, a, cx, cy) => set(id, 'transform', `translate(${cx} ${cy}) rotate(${a.toFixed(1)})`, svg);
      rot('blowerWheel', heat ? spin(t, 12, 19, 720) : spin(t, 2, 13.2, 900), 345, 508);
      rot('inducerWheel', heat ? spin(t, 2.5, 17, 1500) : 0, 425, 290);
      rot('fanBlades', heat ? 0 : spin(t, 1.8, 12.2, 1000), 730, 428);
      // 점화기 · 밸브 · 불꽃
      set('igRod', 'fill', lerpColor('#6a6a6a', '#ff4a10', s.ig), svg); op('igGlow', s.ig * .75, svg);
      set('gvLamp', 'fill', s.gv ? '#3cff7a' : '#556', svg);
      set('sensOk', 'fill', s.sens ? '#3cff7a' : '#c9ced3', svg);
      set('psDot', 'fill', s.ps ? '#3cff7a' : '#c9ced3', svg);
      flow('gasFlow', s.gv, t, 50, svg);
      [315, 360, 405].forEach((x, i) => {
        const f = s.flame * (0.9 + .14 * Math.sin(t * 21 + i * 2) + .06 * Math.sin(t * 37 + i));
        set('flame' + i, 'transform', `translate(${x} 426) scale(${(1 + .05 * Math.sin(t * 17 + i)).toFixed(3)} ${Math.max(0.001, f).toFixed(3)})`, svg);
        op('flame' + i, s.flame > .02 ? 1 : 0, svg);
      });
      // 열교환기 열 · 배기
      [0, 1, 2].forEach(i => set('cell' + i, 'fill', lerpColor('#59636e', '#e0561f', s.hx), svg));
      flow('gasHot', s.flame > .3, t, 70, svg);
      flow('gasCool', s.ind > .3 && s.hx > .3 && heat, t, 60, svg);
      flow('intakeFlow', s.ind > .3, t, 60, svg);
      flow('condFlow', heat && s.cond, t, 25, svg);
      op('trapWater', heat && s.cond ? 1 : 0, svg);
      $$('#plume circle', svg).forEach((c, i) => {
        const u = frac(t * .5 + i / 4), on = heat && s.ind > .3 && s.hx > .3;
        c.setAttribute('cx', (630 + u * 70).toFixed(1)); c.setAttribute('cy', (288 - u * 26).toFixed(1)); c.setAttribute('r', (5 + u * 12).toFixed(1));
        c.style.opacity = on ? ((1 - u) * .8).toFixed(2) : 0;
      });
      // 에어컨 코일 · 응축수
      const coolOn = !heat;
      set('coilL', 'fill', lerpColor('#b8c4cf', '#6fc3ff', s.coil), svg); set('coilR', 'fill', lerpColor('#b8c4cf', '#6fc3ff', s.coil), svg);
      const h = 5 * clamp((s.coil - .3) / .7, 0, 1);
      set('panWater', 'y', (242 - h).toFixed(1), svg); set('panWater', 'height', h.toFixed(1), svg);
      $$('#drips circle', svg).forEach((c, i) => {
        const u = frac(t * .9 + i * .27);
        c.setAttribute('cy', (178 + u * 60).toFixed(1)); c.style.opacity = coolOn && s.coil > .5 ? (u < .9 ? 1 : 0) : 0;
      });
      flow('acDrainFlow', coolOn && s.coil > .5, t, 25, svg);
      const dd = heat ? (s.cond ? 1 : 0) : (s.coil > .5 ? 1 : 0), du = frac(t * 1.3);
      set('floorDrip', 'cy', (574 + du * 14).toFixed(1), svg); op('floorDrip', dd ? 1 - du : 0, svg);
      // 냉매 · 실외기
      flow('refLiq', s.comp > .1, t, 50, svg); flow('refSuc', s.comp > .1, t, 50, svg);
      set('condL', 'fill', lerpColor('#b8c4cf', '#ff9a6b', s.comp), svg); set('condR', 'fill', lerpColor('#b8c4cf', '#ff9a6b', s.comp), svg);
      op('oPlume', s.comp > .1 ? .45 + .3 * Math.sin(t * 6) : 0, svg);
      // 공기 입자
      const on = s.blow > .03, cyc = heat ? spin(t, 12, 19, .3, 1) : spin(t, 2, 13.2, .3, 1);
      const L = this.len;
      this.dots.forEach((c, i) => {
        const u = frac(cyc + i / AIR_N), p = this.path.getPointAtLength(u * L);
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
        const k = clamp((u * L - 377) / 150, 0, 1) * (u * L > 377 ? 1 : 0);
        const col = heat ? lerpColor('#8fa3b5', '#ff7a3d', k * Math.max(s.hx, .25)) : lerpColor('#8fa3b5', '#2f95ff', k * Math.max(s.coil, .25));
        c.setAttribute('fill', col); c.style.opacity = on ? s.blow.toFixed(2) : 0;
      });
      set('filterVis', 'opacity', 1, svg);
    },
  };

  /* ================= 장면 2: 집 전체 ================= */
  const RY = [null, 449, 339, 229], MY = [null, 392, 282, 172], GY = [null, 436, 326, 216];
  const S0 = [1.2, 1.6, 2.0, 2.4];
  const houseScene = {
    id: 'house', name: F.names.house, parts: F.house, steps: F.steps.house,
    T: { heat: 14, cool: 14 },
    playLabel: { heat: ['▶ 난방 공기 흐름 재생', '▶ Play heating airflow'], cool: ['▶ 냉방 공기 흐름 재생', '▶ Play cooling airflow'] },
    setup(svg) {
      const g = $('#hDots', svg); this.loops = [];
      const mk = (d, sup, room, n) => {
        const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); const L = p.getTotalLength();
        const q = document.createElementNS(NS, 'path'); q.setAttribute('d', sup); const Ls = q.getTotalLength();
        const r = document.createElementNS(NS, 'path'); r.setAttribute('d', room); const Lr = r.getTotalLength();
        const dots = []; for (let i = 0; i < n; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', 3.2); c.style.opacity = 0; c.style.pointerEvents = 'none'; g.appendChild(c); dots.push(c); }
        return { p, L, sf: Ls / L, gf: Lr / L, dots, n };
      };
      this.loops[0] = mk('M205 486 V474 H420 V493 C420 515 380 548 300 548', 'M205 486 V474 H420 V493', 'M205 486 V474 H420 V493 C420 515 380 548 300 548', 8);
      for (let k = 1; k <= 3; k++) {
        const sup = `M205 486 V474 H604 V${RY[k]} H548`;
        const room = `${sup} C520 ${RY[k]} 480 ${MY[k]} 420 ${MY[k]} H140 C128 ${MY[k]} 124 ${GY[k]} 114 ${GY[k]}`;
        this.loops[k] = mk(`${room} V548 H152`, sup, room, 14);
      }
    },
    sim(t, mode) {
      const heat = mode === 'heat';
      const fan = kf([[1.0, 0, 'lin'], [1.8, 1, 'lin'], [12, 1, 'lin'], [13, 0, 'lin']], t);
      const lvl = S0.map(s => kf([[s, 0, 'lin'], [s + .8, 1, 'lin']], t) * fan);
      const a = heat ? [[18.0, 19.5, 20.0, 20.4], [20.0, 21.0, 21.5, 22.0]] : [[24.0, 25.5, 26.5, 28.0], [22.0, 23.0, 24.5, 26.0]];
      const temp = [0, 1, 2, 3].map(k => kf([[3.0, a[0][k], 'lin'], [12, a[1][k], 'io']], t));
      return { mode, fan, lvl, temp, call: t >= 1.0 && t < 12, outdoor: heat ? 0 : fan, flameH: heat ? kf([[1.8, 0, 'lin'], [2.2, 1, 'lin'], [12, 1, 'lin'], [12.4, 0, 'lin']], t) : 0 };
    },
    render(s, t, mode) {
      const svg = this.svg, heat = mode === 'heat';
      [0, 1, 2, 3].forEach(k => {
        const T = s.temp[k];
        set('tmp' + k, 'fill', '#1f2a37', svg); $('#tmp' + k, svg).textContent = T.toFixed(1) + '°C';
        const v = heat ? (T - 17) / 7 : (29 - T) / 7;
        set('tint' + k, 'fill', heat ? '#ff7a3d' : '#3da0ff', svg); op('tint' + k, clamp(v, 0, 1) * .34, svg);
      });
      const rise = $('#rise', svg);
      $$('text', rise).forEach(e => { e.textContent = heat ? '▲' : '▼'; });
      rise.setAttribute('fill', heat ? '#ff7a3d' : '#2f95ff'); rise.style.opacity = kf([[5, 0, 'lin'], [6, .9, 'lin'], [12, .9, 'lin'], [13, 0, 'lin']], t).toFixed(2);
      set('hThLed', 'fill', s.call ? '#ffc400' : '#c9ced3', svg);
      set('hBlower', 'transform', `rotate(${spin(t, 1, 13, 900, .8).toFixed(1)})`, svg);
      set('hFan', 'transform', `translate(41 424) rotate(${(heat ? 0 : spin(t, 1, 12, 800, .8)).toFixed(1)})`, svg);
      op('hOPl', !heat && s.outdoor > .1 ? .5 + .3 * Math.sin(t * 6) : 0, svg);
      const ic = $('#hIcon', svg); ic.textContent = heat ? '🔥' : '❄️'; ic.style.opacity = s.fan > .1 ? 1 : 0;
      $$('#regs rect', svg).forEach((r, i) => { const k = i < 3 ? 3 - i : 0; r.setAttribute('fill', s.lvl[k] > .1 ? (heat ? '#ff9a5c' : '#7cc4ff') : '#c3ccd6'); });
      $$('#hPlume circle', svg).forEach((c, i) => {
        const u = frac(t * .5 + i / 3);
        c.setAttribute('cx', (56 - u * 40).toFixed(1)); c.setAttribute('cy', (520 - u * 16).toFixed(1)); c.setAttribute('r', (4 + u * 9).toFixed(1));
        c.style.opacity = s.flameH > .3 ? ((1 - u) * .8).toFixed(2) : 0;
      });
      // 공기 입자 (루프별 도달 범위가 시간에 따라 커짐)
      const cyc = spin(t, 1, 13, .1, 1);
      this.loops.forEach((lp, k) => {
        const f = k === 0
          ? kf([[S0[0], 0, 'lin'], [S0[0] + 1.2, 1, 'lin']], t)
          : kf([[S0[k], 0, 'lin'], [S0[k] + 1.2, lp.sf, 'lin'], [3.6, lp.sf, 'lin'], [6.0, lp.gf, 'lin'], [7.5, lp.gf, 'lin'], [9.5, 1, 'lin']], t);
        lp.dots.forEach((c, i) => {
          const u = frac(cyc + i / lp.n), p = lp.p.getPointAtLength(u * lp.L);
          c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
          const room = clamp((u - lp.sf) / (lp.gf - lp.sf), 0, 1), back = clamp((u - lp.gf) / (1 - lp.gf), 0, 1);
          const hot = heat ? '#ff7a3d' : '#2f95ff';
          const col = u <= lp.sf ? hot : (u <= lp.gf ? lerpColor(hot, '#8fa3b5', room) : '#8fa3b5');
          c.setAttribute('fill', col);
          c.style.opacity = (u <= f && s.fan > .03) ? Math.min(1, s.fan * 1.2).toFixed(2) : 0;
        });
      });
    },
  };

  const ui = F.ui;
  Explainer.init({ modes: F.modes, scenes: [furnaceScene, houseScene], ui });
})();
