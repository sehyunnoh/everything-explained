/* 상하수도·정수장 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const W = window.WATER;
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = Explainer.NS;
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => W.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const f0 = v => Math.round(v);
  const ease = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const flow = (id, on, off, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const phase = (fn, t) => { let a = 0, k = 0; const dt = .25; for (; k + dt <= t; k += dt) a += fn(k + dt / 2) * dt; return a + fn((k + t) / 2) * (t - k); };

  /* =================== 장면 1: 정수장 =================== */
  const flP = (t, mode) => mode === 'peak' ? kf([[0, 1], [3, 1], [6.5, 1.8, 'io'], [11, 1.8], [16, 1.2]], t) : 1;
  function stP(t, mode) {
    const peak = mode === 'peak', s = { mode, t };
    s.fl = flP(t, mode); s.ph = phase(tt => flP(tt, mode), t);
    s.lvl = peak ? kf([[0, .85], [3, .85], [9, .45, 'io'], [11, .45], [16, .7]], t) : .85;
    s.bw = peak ? 0 : kf([[0, 0], [14.2, 0, 'lin'], [14.6, 1, 'lin'], [17.4, 1, 'lin'], [17.8, 0, 'lin']], t);
    s.sl = clamp(t / (peak ? 16 : 18), 0, 1);
    s.ntu = .08 + .02 * Math.sin(t * 1.7) + .03 * (s.fl - 1);
    return s;
  }
  const TP = { normal: 18, peak: 16 };
  const NP = 36, NC = 14;
  const plantScene = {
    id: 'plant', name: W.names.plant, parts: W.plant, steps: W.steps.plant, T: TP,
    playLabel: { normal: ['▶ 정수 과정 재생', '▶ Play treatment'], peak: ['▶ 피크 시간 재생', '▶ Play peak hours'] },
    setup(svg) {
      let a = '', b = '';
      for (let i = 0; i < NP; i++) a += `<circle r="2.4" fill="#6b4f2a" style="opacity:0"/>`;
      for (let i = 0; i < NC; i++) b += `<circle r="2.6" fill="#2f8f3a" style="opacity:0"/>`;
      $('#parts1', svg).innerHTML = a; $('#parts2', svg).innerHTML = b;
      this.P = [...$('#parts1', svg).children]; this.C = [...$('#parts2', svg).children];
      const mk = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); return p; };
      this.pp = mk('M60 356H300V250H610V320'); this.pl = this.pp.getTotalLength();
      this.cp = mk('M696 372H741V230H771V372H784'); this.cl = this.cp.getTotalLength();
    },
    sim(t, mode) { return stP(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, ph = s.ph;
      flow('fMain', true, ph * 34, svg);
      flow('fWash', s.bw > .02, -ph * 0 + t * 50, svg); $('#fWash', svg).style.opacity = s.bw.toFixed(2);
      flow('fSludge', s.sl > .65, t * 25, svg);
      flow('doseA', true, ph * 22, svg); flow('doseB', true, ph * 22, svg);
      set('pump0', 'transform', `translate(112 356) rotate(${(ph * 220 % 360).toFixed(1)})`, svg);
      set('pumpH', 'transform', `translate(838 372) rotate(${(ph * 260 % 360).toFixed(1)})`, svg);
      set('mixP', 'transform', `translate(190 330) scale(${Math.cos(ph * 14).toFixed(3)} 1)`, svg);
      set('fp0', 'transform', `translate(278 300) rotate(${(ph * 28 % 360).toFixed(1)})`, svg);
      set('fp1', 'transform', `translate(330 300) rotate(${(-ph * 28 % 360).toFixed(1)})`, svg);
      ['A', 'B'].forEach((k, i) => { const u = frac(ph * .55 + i * .4); set('drop' + k, 'cy', (110 + (i ? 125 : 100) * u).toFixed(1), svg); set('drop' + k, 'opacity', (1 - u * .4).toFixed(2), svg); });
      /* 침전지 슬러지 · 긁개 */
      const h = 8 + 20 * s.sl; set('sludgeR', 'y', (350 - h).toFixed(1), svg); set('sludgeR', 'height', h.toFixed(1), svg);
      set('scr', 'x', (380 + 100 * (.5 + .5 * Math.sin(ph * .7))).toFixed(1), svg);
      /* 여과지 역세척 */
      set('fAnth', 'y', (270 - 12 * s.bw).toFixed(1), svg); set('fSand', 'y', (298 - 6 * s.bw).toFixed(1), svg);
      set('fWater', 'height', (60 - 12 * s.bw).toFixed(1), svg); set('fWater', 'fill', lerpColor('#dcd7c6', '#a98a5a', s.bw), svg);
      /* 정수지 수위 */
      const lh = 170 * s.lvl; set('cwW', 'y', (384 - lh).toFixed(1), svg); set('cwW', 'height', lh.toFixed(1), svg);
      $('#ntuT', svg).textContent = s.ntu.toFixed(2);
      $('#tRaw', svg).textContent = U('capRaw'); $('#tClean', svg).textContent = U('capClean');
      /* 입자 */
      const L = this.pl;
      this.P.forEach((c, i) => {
        const sink = i % 4 !== 0;
        const so = frac(ph * .05 + i / NP) * L;
        let q = so, y2 = 0, op = 1, r = 2.2;
        if (so > 346) r = 2.2 + 3.4 * ease((so - 346) / 80);
        if (so > 430) {
          if (sink) { const k = ease((so - 430) / 120); q = 430 + (so - 430) * .55; y2 = 92 * k; op = 1 - clamp((k - .8) / .2, 0, 1); }
        }
        if (!sink && so > 600) { r = 5.6 - 3.4 * ease((so - 600) / 60); op = 1 - clamp((so - 640) / 70, 0, 1); }
        if (so > 700) op = 0;
        const pt = this.pp.getPointAtLength(Math.min(q, L - 1));
        const jit = so < 420 ? 4 * Math.sin(ph * 3 + i * 1.7) : 0;
        c.setAttribute('cx', pt.x.toFixed(1)); c.setAttribute('cy', (pt.y + y2 + jit).toFixed(1)); c.setAttribute('r', r.toFixed(2));
        c.style.opacity = (op * (so < 90 ? .6 : .9)).toFixed(2);
      });
      const CL = this.cl;
      this.C.forEach((c, i) => {
        const pt = this.cp.getPointAtLength(frac(ph * .08 + i / NC) * CL);
        c.setAttribute('cx', pt.x.toFixed(1)); c.setAttribute('cy', pt.y.toFixed(1)); c.style.opacity = .85;
      });
    },
  };

  /* =================== 장면 2: 도시의 물길 =================== */
  const drawF = (t, mode) => mode === 'peak' ? kf([[0, .4], [3, 1], [12, 1], [16, .5]], t) : .4 + .05 * Math.sin(t * .9);
  function stC(t, mode) {
    const peak = mode === 'peak', s = { mode, t };
    s.draw = drawF(t, mode); s.ph = phase(tt => drawF(tt, mode), t);
    s.lvl = peak ? kf([[0, .8], [5, .62], [10, .45], [13, .45], [16, .62]], t) : kf([[0, .55], [4.8, .85], [11.5, .68], [15, .84], [16, .84]], t);
    s.pumpOn = peak ? t > 1.5 : (t < 4.8 || (t > 11.5 && t < 15));
    s.press = .15 + .25 * s.lvl;
    return s;
  }
  const pipe = (d, w, o, i) => `<path d="${d}" fill="none" stroke="${o}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="butt"/><path d="${d}" fill="none" stroke="${i}" stroke-width="${w - 4}" stroke-linejoin="round" stroke-linecap="butt"/>`;
  const fl = (id, d, col, w) => `<path id="${id}" class="flow" d="${d}" stroke="${col}" stroke-width="${w || 2.6}"/>`;
  const WO = '#6c7a89', WI = '#dbe9f5', SO = '#7a5e3c', SI = '#c9b79a';
  const cityScene = {
    id: 'city', name: W.names.city, parts: W.city, steps: W.steps.city, T: { normal: 16, peak: 16 },
    playLabel: { normal: ['▶ 물의 여정 재생', '▶ Play the water\'s trip'], peak: ['▶ 피크 시간 재생', '▶ Play peak hours'] },
    setup(svg) {
      let s = `<rect x="0" y="90" width="1060" height="150" fill="#eaf3fb"/><rect x="0" y="240" width="1060" height="300" fill="#e3d9c8"/><rect x="0" y="236" width="1060" height="6" fill="#7bb36a"/>
        <polygon points="300,240 372,166 480,166 552,240" fill="#9bc88a"/>
        <rect x="14" y="196" width="142" height="62" rx="4" fill="#8ec1ff" stroke="#b79a6d" stroke-width="4"/>
        <polygon points="156,178 180,178 194,240 156,240" fill="#9aa3ab" stroke="#59636e"/>
        <rect x="70" y="188" width="18" height="70" fill="#b9bfc6" stroke="#59636e"/><g stroke="#59636e" stroke-width="1.4"><line x1="72" y1="206" x2="86" y2="206"/><line x1="72" y1="226" x2="86" y2="226"/><line x1="72" y1="246" x2="86" y2="246"/></g>`;
      s += pipe('M79 258V290H240V244', 9, WO, '#c6ad7e') + pipe('M290 244V300H346', 9, WO, WI) + pipe('M378 300H425V168', 9, WO, WI) + pipe('M450 168V320H806', 9, WO, WI);
      [582, 672, 762].forEach(x => { s += pipe(`M${x} 320V244`, 6, WO, WI); });
      s += pipe('M560 385L832 445', 14, SO, SI);
      [610, 700, 790].forEach((x, i) => { s += pipe(`M${x} 244V${[396, 416, 436][i]}`, 6, SO, SI); });
      /* 정수장 · 배수지 탱크 · 집 */
      s += `<polygon points="208,190 265,164 322,190" fill="#c0563b"/><rect x="215" y="190" width="100" height="50" fill="#cfd6dc" stroke="#59636e" stroke-width="2"/>
        <rect x="224" y="206" width="26" height="28" fill="#8ec1ff" stroke="#59636e"/><rect x="254" y="206" width="26" height="28" fill="#b49565" stroke="#59636e"/><rect x="284" y="206" width="24" height="28" fill="#8ec1ff" stroke="#59636e"/>
        <rect x="385" y="126" width="90" height="40" fill="#f4f2ec" stroke="#59636e" stroke-width="3"/><rect id="twW" x="388" y="140" width="84" height="24" fill="#8ec1ff"/>`;
      [560, 650, 740].forEach((x, i) => {
        s += `<polygon points="${x - 6},190 ${x + 35},162 ${x + 76},190" fill="#c0563b"/><rect x="${x}" y="190" width="70" height="50" fill="#f1d9b5" stroke="#b79a45" stroke-width="2"/>
          <rect x="${x + 8}" y="202" width="16" height="16" fill="#a8d1ff" stroke="#59636e"/><rect x="${x + 44}" y="208" width="14" height="32" fill="#8a6a1f"/>
          <circle cx="${x + 22}" cy="278" r="10" fill="#fff" stroke="#2d6fb5" stroke-width="2"/><line id="nd${i}" x1="${x + 22}" y1="278" x2="${x + 22}" y2="271" stroke="#e5484d" stroke-width="2" stroke-linecap="round"/>`;
      });
      /* 하수처리장 */
      s += `<rect x="826" y="300" width="214" height="176" fill="#9aa3ab"/><rect x="884" y="200" width="104" height="40" fill="#cfd6dc" stroke="#59636e" stroke-width="2"/><rect x="896" y="210" width="20" height="14" fill="#a8d1ff"/><rect x="926" y="210" width="20" height="14" fill="#a8d1ff"/>
        <rect x="832" y="330" width="34" height="136" fill="#f4f2ec"/><rect x="832" y="342" width="34" height="124" fill="#b8996b"/>
        <rect x="872" y="330" width="48" height="136" fill="#f4f2ec"/><rect x="872" y="342" width="48" height="124" fill="#b8996b"/><line x1="886" y1="346" x2="886" y2="430" stroke="#59636e" stroke-width="2" stroke-dasharray="3 3"/><rect x="874" y="452" width="44" height="12" fill="#8a7a5a"/>
        <rect x="926" y="330" width="66" height="136" fill="#f4f2ec"/><rect x="926" y="342" width="66" height="124" fill="#a9a273"/>
        <rect x="998" y="330" width="38" height="136" fill="#f4f2ec"/><rect x="998" y="342" width="38" height="76" fill="#cfe3c8"/><rect id="clSl" x="998" y="418" width="38" height="48" fill="#7a6445"/>
        <rect x="866" y="342" width="6" height="10" fill="#b8996b"/><rect x="920" y="342" width="6" height="10" fill="#b8996b"/><rect x="992" y="342" width="6" height="10" fill="#cfe3c8"/>
        <g fill="#59636e"><rect x="932" y="458" width="6" height="6"/><rect x="946" y="458" width="6" height="6"/><rect x="960" y="458" width="6" height="6"/><rect x="974" y="458" width="6" height="6"/></g>
        <rect x="1030" y="236" width="30" height="16" fill="#8ec1ff"/>
        <circle cx="849" cy="452" r="12" fill="#8c97a3" stroke="#59636e" stroke-width="2"/><g id="sPump" transform="translate(849 452)"><path d="M0 -8L3 0L0 8L-3 0Z M-8 0L0 -3L8 0L0 3Z" fill="#3b4a58"/></g>
        <circle cx="362" cy="300" r="16" fill="#8c97a3" stroke="#59636e" stroke-width="2"/><g id="cPumpG" transform="translate(362 300)"><path d="M0 -11L4 0L0 11L-4 0Z M-11 0L0 -4L11 0L0 4Z" fill="#3b4a58"/></g>`;
      s += pipe('M849 440V330H880V346', 6, SO, SI) + pipe('M1017 466V472H940V460', 5, SO, SI) + pipe('M1036 350H1048V252', 6, WO, WI);
      /* 흐름 */
      s += fl('cSrc', 'M79 258V290H240V244', '#2d6fb5') + fl('cWtp', 'M290 244V300H346', '#2d6fb5') + fl('cPump', 'M378 300H425V168', '#2d6fb5') + fl('cTower', 'M450 168V320H806', '#2d6fb5');
      [0, 1, 2].forEach(i => { s += fl('cBr' + i, `M${[582, 672, 762][i]} 320V244`, '#2d6fb5', 2.2); s += fl('cDr' + i, `M${[610, 700, 790][i]} 244V${[396, 416, 436][i]}`, '#6b4f2a', 2.2); });
      s += fl('cSew', 'M560 385L832 445', '#6b4f2a', 3) + fl('cRis', 'M849 440V330H880V346', '#6b4f2a', 2.4) + fl('cRet', 'M1017 466V472H940V460', '#6b4f2a', 2.2) + fl('cEff', 'M1036 350H1048V252', '#2d6fb5', 2.4);
      s += '<g id="cBub"></g><text id="tTow" x="484" y="146" font-size="14" font-weight="800" fill="#2d6fb5"></text><text id="tPr" x="690" y="146" text-anchor="middle" font-size="14" font-weight="800" fill="#2d6fb5"></text>';
      $('#cDyn', svg).innerHTML = s;
      let bb = ''; for (let i = 0; i < 12; i++) bb += `<circle r="2.4" fill="#fff" stroke="#b8c2cc" style="opacity:0"/>`;
      $('#cBub', svg).innerHTML = bb; this.bub = [...$('#cBub', svg).children];
    },
    sim(t, mode) { return stC(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, ph = s.ph, d = s.draw;
      flow('cSrc', true, t * 30, svg); flow('cWtp', true, t * 30, svg);
      flow('cPump', s.pumpOn, t * (mode === 'peak' ? 60 : 40), svg);
      flow('cTower', true, ph * (30 + 40 * d) * .6, svg);
      [0, 1, 2].forEach(i => { flow('cBr' + i, true, ph * 50, svg); flow('cDr' + i, true, ph * 40, svg); set('nd' + i, 'transform', `rotate(${(ph * 420 + i * 70).toFixed(1)} ${[582, 672, 762][i]} 278)`, svg); });
      flow('cSew', true, ph * 36, svg); flow('cRis', true, ph * 36, svg); flow('cRet', true, t * 16, svg); flow('cEff', true, ph * 30, svg);
      const th = 34 * s.lvl; set('twW', 'y', (164 - th).toFixed(1), svg); set('twW', 'height', th.toFixed(1), svg);
      set('cPumpG', 'transform', `translate(362 300) rotate(${s.pumpOn ? (t * (mode === 'peak' ? 480 : 340) % 360).toFixed(1) : 0})`, svg);
      set('sPump', 'transform', `translate(849 452) rotate(${(ph * 400 % 360).toFixed(1)})`, svg);
      set('clSl', 'height', (40 + 8 * Math.sin(t * .6)).toFixed(1), svg); set('clSl', 'y', (466 - (40 + 8 * Math.sin(t * .6))).toFixed(1), svg);
      this.bub.forEach((c, i) => { const u = frac(t * .45 + i / 12); c.setAttribute('cx', (934 + ((i * 17) % 52) + 3 * Math.sin(t * 3 + i)).toFixed(1)); c.setAttribute('cy', (456 - 100 * u).toFixed(1)); c.style.opacity = (.9 * (1 - u)).toFixed(2); });
      $('#tTow', svg).textContent = `${U('capTower')} ${f0(s.lvl * 100)}%`;
      $('#tPr', svg).textContent = `${U('capPress')} ${s.press.toFixed(2)} MPa`;
    },
  };

  Explainer.init({ modes: W.modes, scenes: [plantScene, cityScene], ui: W.ui });
})();
