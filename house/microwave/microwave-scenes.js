/* 전자레인지 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const M = window.MICROWAVE;
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = Explainer.NS;
  const rad = Math.PI / 180;
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => M.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const f0 = v => Math.round(v);
  const pad2 = n => (n < 10 ? '0' : '') + n;
  const flow = (id, on, off, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const pal = v => v < .5 ? lerpColor('#3b6fd4', '#ffd24a', clamp(v * 2, 0, 1)) : lerpColor('#ffd24a', '#ff3b2e', clamp((v - .5) * 2, 0, 1));
  const sq = x => x * x;

  /* ---------- 공통 상태 ---------- */
  const WINS = [[1.6, 3.0], [5.2, 6.6], [8.8, 10.2], [12.4, 13.8], [16.0, 17.4]];
  function state(t, mode) {
    const cool = mode === 'cool', s = { mode, cool };
    if (!cool) {
      s.power = kf([[0, 0], [1.8, 0, 'lin'], [2.2, 1, 'lin'], [14, 1, 'lin'], [14.4, 0, 'lin']], t);
      s.temp = kf([[0, 20], [2.2, 20], [14, 85], [16, 83]], t);
      s.mag = kf([[0, 0], [2, 0], [8, .7], [14, 1], [16, .5]], t);
      s.fanOn = t > 1.8 && t < 15.4; s.fan = s.fanOn ? 1500 * (t - 1.8) : 1500 * 13.6;
      s.rotating = t > 2 && t < 14.4; s.ang = 30 * clamp(t - 2, 0, 12.4);
      s.tw = s.temp; s.prog = kf([[0, 0], [2.2, 0], [14, 1]], t);
      s.edgeT = kf([[0, 20], [2.2, 20], [14, 98], [16, 92]], t); s.coreT = kf([[0, 20], [2.2, 20], [8, 24], [14, 50], [16, 62]], t);
      s.rem = t < 2.2 ? 12 : Math.max(0, 14 - t); s.liq = 1;
    } else {
      s.power = WINS.reduce((a, [x, y]) => Math.max(a, clamp((t - x) / .12, 0, 1) * clamp((y - t) / .12, 0, 1)), 0);
      s.temp = kf([[0, -18], [1.6, -18], [17.4, -2], [20, -2]], t);
      s.mag = kf([[0, 0], [3, .3], [17, .5], [20, .3]], t);
      s.fanOn = t > 1.6 && t < 18.2; s.fan = s.fanOn ? 1500 * (t - 1.6) : 1500 * 16.6;
      s.rotating = t > 1.6 && t < 17.8; s.ang = 30 * clamp(t - 1.6, 0, 16.2);
      s.tw = kf([[0, -18], [1.6, -18], [7, -4], [12, 0], [20, .5]], t);
      s.prog = kf([[0, 0], [1.6, 0], [3, .07], [5.2, .07], [6.6, .14], [8.8, .14], [10.2, .21], [12.4, .21], [13.8, .28], [16, .28], [17.4, .35]], t);
      s.edgeT = kf([[0, -18], [1.6, -18], [8, 4], [17.4, 8], [20, 7]], t); s.coreT = kf([[0, -18], [1.6, -18], [8, -16], [14, -9], [17.4, -4], [20, -2]], t);
      s.rem = t < 1.6 ? 20 : Math.max(0, 18 - t); s.liq = kf([[0, 0], [4, 0], [20, .5]], t);
    }
    s.rate = 30; s.t = t;
    return s;
  }
  const T = { heat: 16, cool: 20 };

  /* =================== 장면 1: 내부 =================== */
  const ovenScene = {
    id: 'oven', name: M.names.oven, parts: M.oven, steps: M.steps.oven, T,
    playLabel: { heat: ['▶ 가열 재생', '▶ Play cooking'], cool: ['▶ 해동 재생', '▶ Play defrost'] },
    setup(svg) {
      let st = ''; for (let i = 0; i < 6; i++) st += `<circle r="4" fill="#fff" stroke="#b8c2cc" style="opacity:0"/>`;
      $('#steam', svg).innerHTML = st; this.steam = [...$('#steam', svg).children];
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, on = s.power > .05, l = lang() === 'ko' ? 0 : 1;
      ['rayA', 'rayB', 'rayC'].forEach((id, i) => { flow(id, on, t * 55 + i * 9, svg); $('#' + id, svg).style.opacity = on ? Math.min(1, s.power).toFixed(2) : 0; });
      flow('wHV', on, t * 40, svg); flow('wCtl', on || s.rotating, t * 25, svg); flow('cool1', s.fanOn, t * 60, svg);
      set('magB', 'fill', lerpColor('#8c97a3', '#ff9a5a', s.mag * .6), svg);
      set('trB', 'fill', lerpColor('#b9bfc6', '#e8a080', s.mag * .35), svg);
      set('fanG', 'transform', `translate(700 404) rotate(${(s.fan % 360).toFixed(1)})`, svg);
      const a = s.ang * rad;
      set('plDot', 'cx', (330 + 170 * Math.cos(a)).toFixed(1), svg);
      set('handle', 'x', (330 + 80 * Math.cos(a) - 9).toFixed(1), svg);
      ['roll0', 'roll1'].forEach((id, i) => set(id, 'transform', `translate(${i ? 430 : 230} 399) rotate(${(-s.ang * 3 % 360).toFixed(1)})`, svg));
      const wc = s.cool ? lerpColor('#dbefff', '#8ec1ff', clamp((s.temp + 18) / 18, 0, 1)) : lerpColor('#8ec1ff', '#ff9a5a', clamp((s.temp - 20) / 70, 0, 1));
      set('water', 'fill', wc, svg);
      const gl = $('#glow', svg); gl.style.opacity = (s.power * .22).toFixed(2);
      this.steam.forEach((c, i) => {
        const u = frac(t * .5 + i / 6), vis = !s.cool && s.temp > 55 ? clamp((s.temp - 55) / 20, 0, 1) * (1 - u) : 0;
        c.setAttribute('cx', (285 + i * 22 + 5 * Math.sin(t * 2 + i)).toFixed(1)); c.setAttribute('cy', (306 - u * 46).toFixed(1)); c.style.opacity = (vis * .8).toFixed(2);
      });
      const run = on || s.rotating;
      set('sw0', 'fill', run ? '#46c36b' : '#d9822b', svg); set('sw1', 'fill', run ? '#46c36b' : '#d9822b', svg);
      const rem = Math.ceil(s.rem - 1e-6);
      $('#disp', svg).textContent = (s.cool ? 'DEF ' : '') + `0:${pad2(rem)}`;
    },
  };

  /* =================== 장면 2: 마이크로파와 물 분자 =================== */
  const MX = 26, MY = 15, MCX = 130, MCY = 75;
  const inten = (u, v) => .06 + .94 * sq(Math.cos(4 * Math.PI * u + .7)) * sq(Math.cos(2 * Math.PI * v + .4));
  const waveScene = {
    id: 'wave', name: M.names.wave, parts: M.wave, steps: M.steps.wave, T,
    playLabel: ovenScene.playLabel,
    setup(svg) {
      let s = `<rect x="40" y="60" width="520" height="120" rx="12" fill="#fff" stroke="#d8dee4"/><rect x="40" y="196" width="520" height="304" rx="12" fill="#fff" stroke="#d8dee4"/>
        <line x1="60" y1="118" x2="540" y2="118" stroke="#d8dee4" stroke-dasharray="4 4"/><path id="wv" fill="none" stroke="#e5484d" stroke-width="2.4" opacity=".55"/><g id="arrows" fill="none" stroke="#c0392b" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"></g>
        <text id="tField" x="50" y="170" class="cap"></text>`;
      this.cols = 6; this.rows = 3; this.mx = i => 80 + 72 * i; this.my = r => 266 + 88 * r;
      let bonds = ''; for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) { if (c < 5) bonds += `M${this.mx(c)} ${this.my(r)}H${this.mx(c + 1)}`; if (r < 2) bonds += `M${this.mx(c)} ${this.my(r)}V${this.my(r + 1)}`; }
      s += `<path id="bonds" d="${bonds}" fill="none" stroke="#5aa9e6" stroke-width="2" stroke-dasharray="3 4"/>`;
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
        s += `<g id="mo${r}${c}"><circle id="mg${r}${c}" r="24" fill="#ffcf5a" opacity="0"/><circle cx="0" cy="7" r="12" fill="#e5484d"/><circle cx="-13" cy="-9" r="7" fill="#fff" stroke="#9aa7b3"/><circle cx="13" cy="-9" r="7" fill="#fff" stroke="#9aa7b3"/></g>`;
      }
      s += `<text id="tLiq" x="84" y="216" font-size="12" font-weight="800" fill="#2d6fb5"></text><text id="tIce" x="478" y="216" text-anchor="end" font-size="12" font-weight="800" fill="#5a6572"></text>`;
      /* 온도계 */
      s += `<rect x="516" y="222" width="16" height="250" rx="8" fill="#e7ebef" stroke="#b8c2cc"/><rect id="thF" x="519" y="470" width="10" height="0" fill="#e5484d"/><circle cx="524" cy="482" r="13" fill="#e5484d" stroke="#b8c2cc"/>
        <text id="tTh" x="524" y="212" text-anchor="middle" class="cap"></text><text id="tThV" x="524" y="516" text-anchor="middle" font-size="12" font-weight="800" fill="#1f2a37"></text>`;
      [[-20, '−20'], [0, '0'], [50, '50'], [100, '100']].forEach(([v, lb]) => { const y = 472 - 250 * (v + 20) / 120; s += `<line x1="512" y1="${y}" x2="516" y2="${y}" stroke="#7b8794"/><text x="509" y="${y + 3}" text-anchor="end" font-size="9" fill="#7b8794">${lb}</text>`; });
      /* 정재파 지도 */
      s += `<rect x="598" y="68" width="264" height="154" rx="4" fill="#fff" stroke="#d8dee4"/><g id="cells"></g><text id="tMap" x="730" y="238" text-anchor="middle" class="cap"></text>`;
      /* 접시 */
      s += `<circle cx="665" cy="330" r="61" fill="#f0f3f6" stroke="#8c97a3" stroke-width="2"/><circle cx="795" cy="330" r="61" fill="#f0f3f6" stroke="#8c97a3" stroke-width="2"/><g id="dotsA"></g><g id="dotsB"></g><circle id="plMark" r="3.4" fill="#fff" stroke="#1f2a37"/>
        <text id="tNo" x="665" y="410" text-anchor="middle" font-size="12" font-weight="700" fill="#1f2a37"></text><text id="tYes" x="795" y="410" text-anchor="middle" font-size="12" font-weight="700" fill="#1f2a37"></text>`;
      /* 단면 */
      s += `<text id="tDepth" x="730" y="446" text-anchor="middle" class="cap"></text><rect x="598" y="456" width="264" height="44" rx="4" fill="#fff" stroke="#d8dee4"/><g id="slices"></g><text id="tSurf" x="600" y="516" font-size="11" fill="#5a6572"></text><text id="tInner" x="860" y="516" text-anchor="end" font-size="11" fill="#5a6572"></text>`;
      $('#wDyn', svg).innerHTML = s;
      /* 셀 */
      let cells = ''; for (let j = 0; j < MY; j++) for (let i = 0; i < MX; i++) cells += `<rect x="${600 + i * 10}" y="${70 + j * 10}" width="10" height="10" fill="#3b6fd4"/>`;
      $('#cells', svg).innerHTML = cells; this.cells = [...$('#cells', svg).children];
      /* 접시 점 */
      const mk = (gid, avg) => {
        const g = $(gid, svg), out = [], cx = gid === '#dotsA' ? 665 : 795, cy = 330;
        for (let k = 0; k < 6; k++) {
          const r = k ? 5 + k * 10.4 : 0, n = k ? Math.round(2 * Math.PI * r / 10) : 1;
          let av = 0; if (avg) { for (let a = 0; a < 48; a++) av += inten((MCX + r * Math.cos(a / 48 * 2 * Math.PI)) / 260, (MCY + r * Math.sin(a / 48 * 2 * Math.PI)) / 150); av /= 48; }
          for (let i = 0; i < n; i++) {
            const a = (i / n) * 2 * Math.PI + k * .7, dx = r * Math.cos(a), dy = r * Math.sin(a);
            const c = document.createElementNS(NS, 'circle'); c.setAttribute('cx', (cx + dx).toFixed(1)); c.setAttribute('cy', (cy + dy).toFixed(1)); c.setAttribute('r', 3.8);
            g.appendChild(c); out.push({ c, v: avg ? av : inten((MCX + dx) / 260, (MCY + dy) / 150) });
          }
        }
        return out;
      };
      this.dA = mk('#dotsA', false); this.dB = mk('#dotsB', true);
      /* 단면 조각 */
      let sl = ''; for (let i = 0; i < 26; i++) sl += `<rect x="${600 + i * 10}" y="458" width="10" height="40" fill="#3b6fd4"/>`;
      $('#slices', svg).innerHTML = sl; this.slices = [...$('#slices', svg).children];
      this.arrows = []; let ar = ''; for (let i = 0; i < 13; i++) ar += `<path/>`;
      $('#arrows', svg).innerHTML = ar; this.arrows = [...$('#arrows', svg).children];
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, amp = s.power, K = 2 * Math.PI / 230, W = 2 * Math.PI * .55;
      /* 전기장 */
      let d = ''; for (let i = 0; i <= 60; i++) { const x = 60 + 8 * i; d += (i ? 'L' : 'M') + x + ' ' + (118 - 34 * amp * Math.sin(K * x - W * t)).toFixed(1); }
      set('wv', 'd', d, svg);
      this.arrows.forEach((p, i) => {
        const x = 70 + 38.3 * i, e = Math.sin(K * x - W * t) * amp, y1 = 118 - 34 * e;
        if (Math.abs(34 * e) < 5) { p.setAttribute('d', ''); return; }
        const dir = y1 < 118 ? 1 : -1;
        p.setAttribute('d', `M${x.toFixed(1)} 118L${x.toFixed(1)} ${y1.toFixed(1)}M${(x - 4.5).toFixed(1)} ${(y1 + dir * 8).toFixed(1)}L${x.toFixed(1)} ${y1.toFixed(1)}L${(x + 4.5).toFixed(1)} ${(y1 + dir * 8).toFixed(1)}`);
      });
      $('#tField', svg).textContent = U('capField');
      /* 분자 */
      const aj = (1 + 5 * clamp((s.tw + 20) / 110, 0, 1)) * (.35 + .65 * Math.min(1, amp + .2));
      $('#bonds', svg).style.opacity = (1 - s.liq).toFixed(2);
      for (let r = 0; r < 3; r++) for (let c = 0; c < 6; c++) {
        const x = this.mx(c), y = this.my(r), E = Math.sin(K * x - W * t) * amp;
        const lq = clamp(s.liq * 6 - c + .5, 0, 1);
        const th = (lq * 70 + (1 - lq) * 8) * E;
        const j = aj * (.4 + .6 * lq), k = r * 6 + c;
        const jx = j * Math.sin(t * 9 + 3.1 * k), jy = j * Math.cos(t * 8.3 + 2.3 * k);
        set(`mo${r}${c}`, 'transform', `translate(${(x + jx).toFixed(1)} ${(y + jy).toFixed(1)}) rotate(${th.toFixed(1)})`, svg);
        set(`mg${r}${c}`, 'opacity', (lq * Math.abs(E) * .55).toFixed(2), svg);
      }
      const tl = $('#tLiq', svg), ti = $('#tIce', svg);
      tl.textContent = U('capLiquid'); ti.textContent = s.cool ? U('capIce') : ''; ti.setAttribute('opacity', s.cool ? 1 : 0);
      $('#tTh', svg).textContent = U('capThermo'); $('#tThV', svg).textContent = `${f0(s.tw)}°C`;
      set('thF', 'height', (250 * clamp((s.tw + 20) / 120, 0, 1)).toFixed(1), svg); set('thF', 'y', (472 - 250 * clamp((s.tw + 20) / 120, 0, 1)).toFixed(1), svg);
      /* 정재파 지도 + 접시 */
      const pw = .25 + .75 * Math.min(1, s.power + (s.cool ? 0 : 0)), lv = clamp(s.prog * 2.2, 0, 1);
      this.cells.forEach((c, n) => { const i = n % MX, j = Math.floor(n / MX); c.setAttribute('fill', pal(inten((i + .5) / MX, (j + .5) / MY) * pw)); });
      this.dA.forEach(o => o.c.setAttribute('fill', pal(clamp(o.v * lv * 1.15, 0, 1))));
      this.dB.forEach(o => o.c.setAttribute('fill', pal(clamp(o.v * lv * 1.15, 0, 1))));
      const am = s.ang * rad; set('plMark', 'cx', (795 + 56 * Math.cos(am)).toFixed(1), svg); set('plMark', 'cy', (330 + 56 * Math.sin(am)).toFixed(1), svg);
      $('#tMap', svg).textContent = U('capMap'); $('#tNo', svg).textContent = U('capNo'); $('#tYes', svg).textContent = U('capYes');
      /* 단면 */
      this.slices.forEach((c, i) => { const tt = s.coreT + (s.edgeT - s.coreT) * Math.exp(-i / 6); c.setAttribute('fill', pal(clamp((tt + 20) / 120, 0, 1))); });
      $('#tDepth', svg).textContent = U('capDepth'); $('#tSurf', svg).textContent = U('capSurf'); $('#tInner', svg).textContent = U('capInner');
    },
  };

  Explainer.init({ modes: M.modes, scenes: [ovenScene, waveScene], ui: M.ui });
})();
