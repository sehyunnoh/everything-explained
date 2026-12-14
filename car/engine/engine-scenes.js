/* 가솔린 엔진 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const E = window.ENGINE;
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = Explainer.NS;
  const rad = Math.PI / 180;
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const L = a => a[lang() === 'ko' ? 0 : 1];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const op = (id, v, root) => { const e = $('#' + id, root); if (e) e.style.opacity = (+v).toFixed(2); };
  const flow = (id, on, off, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const sm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const wrap720 = x => ((x % 720) + 720) % 720;
  const h = (i, k) => frac(Math.sin(i * 127.1 + k * 311.7) * 43758.5453);
  const f0 = v => Math.round(v), f1 = v => v.toFixed(1);
  const mkDots = (g, n, r, fill) => { const a = []; for (let i = 0; i < n; i++) { const c = document.createElementNS(NS, 'circle'); c.setAttribute('r', r); if (fill) c.setAttribute('fill', fill); c.style.opacity = 0; c.style.pointerEvents = 'none'; g.appendChild(c); a.push(c); } return a; };
  const mkPath = d => { const p = document.createElementNS(NS, 'path'); p.setAttribute('d', d); return p; };

  /* ---------- 기구학 · 열역학 (모두 크랭크각 th 의 순수 함수) ---------- */
  // 슬라이더-크랭크: deg=0 이 상사점(0), 180 이 하사점(1)
  function posOf(deg, R, Lr) {
    const a = deg * rad, y = R * Math.cos(a) + Math.sqrt(Lr * Lr - (R * Math.sin(a)) ** 2);
    return (R + Lr - y) / (2 * R);
  }
  const pos1 = d => posOf(d, 50, 150);
  const RC = 10, VC = 1 / (RC - 1), GAM = 1.32, KB = 4.2, PEXH = 1.1;
  const Vof = d => VC + pos1(d);
  const VIC = Vof(220);
  const xbOf = d => sm((d - 348) / 46);                 // 연소 진행률 (점화 15° 전부터 약 45° 동안)
  const bump = (x, c, hw) => { const d = ((x - c + 3600 + 360) % 720) - 360; return Math.abs(d) < hw ? .5 * (1 + Math.cos(Math.PI * d / hw)) : 0; };
  const win = (x, a, b, e) => clamp((x - a) / e, 0, 1) * clamp((b - x) / e, 0, 1);

  function chamber(th, thr) {
    const x = wrap720(th), xx = x >= 700 ? x - 720 : x;
    const Pi = .95 * (.35 + .65 * thr);
    const V = Vof(x);
    const Pcl = d => Pi * Math.pow(VIC / Vof(d), GAM) * (1 + KB * xbOf(d));
    const Tcl = d => 328 * Pcl(d) * Vof(d) / (Pi * VIC) - 273;
    let P, T;
    if (xx < -10) { P = PEXH; T = 650; }
    else if (xx <= 10) { const s = sm((xx + 10) / 20); P = PEXH + (Pi - PEXH) * s; T = 650 + (60 - 650) * s; }
    else if (xx <= 220) { P = Pi; T = 60 - 5 * (xx - 10) / 210; }
    else if (xx < 500) { P = Pcl(xx); T = Tcl(xx); }
    else if (xx < 540) { const s = sm((xx - 500) / 40); P = Pcl(500) + (PEXH - Pcl(500)) * s; T = Tcl(500) + (800 - Tcl(500)) * s; }
    else { P = PEXH; T = 800 - 150 * (xx - 540) / 160; }
    const xb = x < 348 ? 0 : xbOf(x);
    const flame = x < 348 || x > 520 ? 0 : xb * (1 - sm((x - 430) / 90));
    const burnt = x >= 360 ? sm((x - 360) / 40) : (x < 40 ? 1 - sm(x / 40) : 0);
    const spark = win(x, 345, 358, 2) * (.7 + .3 * Math.sin(x * 3));
    return {
      x, p: P, Tc: T, vol: V / (VC + 1), V, pos: pos1(x), stroke: Math.floor(x / 180),
      li: bump(x, 105, 120), le: bump(x, 615, 120), spark, flame, burnt, xb,
      inj: win(x, 5, 35 + 70 * thr, 3),
      exh: x < 40 ? 1 - x / 40 : (x < 495 ? 0 : (x < 510 ? (x - 495) / 15 : 1)),
    };
  }
  function gasColor(c) {
    let col = lerpColor('#d6ecff', '#a8ccf4', sm((c.x - 220) / 120));
    col = lerpColor(col, '#d3d5d8', c.burnt);
    return lerpColor(col, '#ffb36b', clamp(c.flame * .85, 0, 1));
  }
  function camD(thN, R0, H) {            // 달걀 모양 캠: 노즈 방향 thN(°), 반폭 60°
    let d = '';
    for (let b = 0; b < 360; b += 3) {
      const dd = ((b - thN + 540) % 360) - 180, r = R0 + (Math.abs(dd) < 60 ? H * .5 * (1 + Math.cos(Math.PI * dd / 60)) : 0), a = b * rad;
      d += (b ? 'L' : 'M') + (r * Math.cos(a)).toFixed(1) + ' ' + (r * Math.sin(a)).toFixed(1);
    }
    return d + 'Z';
  }
  function springD(x, yt, yb, w) {
    const n = 6, hh = (yb - yt) / n; let d = `M${x} ${yt}`;
    for (let k = 0; k < n; k++) d += `L${x + (k % 2 ? -w : w)} ${(yt + (k + .5) * hh).toFixed(1)}`;
    return d + `L${x} ${yb}`;
  }

  /* =================== 장면 1: 1기통 단면 =================== */
  const cylScene = {
    id: 'cyl', name: E.names.cyl, parts: E.cyl, steps: E.steps.cyl,
    T: { slow: 24, fast: 12 },
    playLabel: { slow: ['▶ 한 사이클 재생', '▶ Play one cycle'], fast: ['▶ 연속 운전 재생', '▶ Play continuous running'] },
    setup(svg) {
      this.e = {};
      ['cyMarker', 'cyInfo', 'gas', 'flameGlow', 'spark', 'ecuLed', 'throttle', 'camI', 'camE', 'ivSpring', 'evSpring', 'ivG', 'evG', 'crankG',
        'rodHit', 'rodHl', 'rodVis', 'rodVis2', 'rodBig', 'rodPin', 'p-piston', 'p-rod', 'pvGhost', 'pvTrace', 'pvDot', 'tGas', 'catBox'].forEach(id => { this.e[id] = $('#' + id, svg); });
      this.e.camI.setAttribute('d', camD(37.5, 8, 11));
      this.e.camE.setAttribute('d', camD(142.5, 8, 11));
      this.gd = mkDots($('#gasDots', svg), 24, 2.3);
      this.ad = mkDots($('#airDots', svg), 22, 2.6, '#6fb0ee');
      this.fd = mkDots($('#fuelDots', svg), 16, 2.2, '#e8512b');
      this.xd = mkDots($('#exDots', svg), 24, 3.2);
      this.od = mkDots($('#oilDots', svg), 8, 2.4, '#d98a1a');
      this.pa = mkPath('M54 212H380Q418 212 418 250V300'); this.La = this.pa.getTotalLength();
      this.px = mkPath('M482 250Q482 212 520 212H890'); this.Lx = this.px.getTotalLength();
      this.po = mkPath('M376 596V540Q376 500 418 500'); this.Lo = this.po.getTotalLength();
      this.mkRod = $('#p-rod .mk', svg);
      this.gk = null;
    },
    sim(t, mode) {
      const fast = mode === 'fast';
      const th = t * (fast ? 120 : 30);
      const thr = fast ? kf([[0, .25], [3, .25], [4.5, .9], [7.5, .9], [9, .5], [12, .5]], t) : .55;
      const c = chamber(th, thr);
      const phi = (th % 360) * rad, R = 50, Lr = 150, sx = R * Math.sin(phi);
      return Object.assign(c, {
        th, thr, air: c.li, ecu: true,
        cpx: 450 + sx, cpy: 500 - R * Math.cos(phi), rodTilt: Math.atan2(sx, Math.sqrt(Lr * Lr - sx * sx)) / rad,
      });
    },
    render(s, t, mode) {
      const svg = this.svg, e = this.e, th = s.th, x = s.x, l = lang() === 'ko' ? 0 : 1;
      /* 행정 바 */
      e.cyMarker.setAttribute('transform', `translate(${(100 + 700 * x / 720).toFixed(1)} 0)`);
      e.cyInfo.textContent = l ? `Crank angle ${f0(x)}° / 720° · ${E.stroke[s.stroke][1]} stroke` : `크랭크각 ${f0(x)}° / 720° · ${E.stroke[s.stroke][0]} 행정`;
      /* 피스톤 · 로드 · 크랭크 */
      const top = 265 + s.pos * 100, pinY = 300 + s.pos * 100;
      e['p-piston'].setAttribute('transform', `translate(0 ${(s.pos * 100).toFixed(2)})`);
      e.crankG.setAttribute('transform', `translate(450 500) rotate(${(th % 360).toFixed(2)})`);
      const dRod = `M450 ${pinY.toFixed(1)}L${s.cpx.toFixed(1)} ${s.cpy.toFixed(1)}`;
      ['rodHit', 'rodHl', 'rodVis', 'rodVis2'].forEach(k => e[k].setAttribute('d', dRod));
      e.rodBig.setAttribute('cx', s.cpx.toFixed(1)); e.rodBig.setAttribute('cy', s.cpy.toFixed(1));
      e.rodPin.setAttribute('cx', s.cpx.toFixed(1)); e.rodPin.setAttribute('cy', s.cpy.toFixed(1));
      if (this.mkRod) { const mx = 450 + (s.cpx - 450) * .4, my = pinY + (s.cpy - pinY) * .4; this.mkRod.setAttribute('transform', `translate(${(mx - 450).toFixed(1)} ${(my - 400).toFixed(1)})`); }
      /* 밸브 · 캠 */
      e.ivG.setAttribute('transform', `translate(0 ${(s.li * 11).toFixed(2)})`);
      e.evG.setAttribute('transform', `translate(0 ${(s.le * 11).toFixed(2)})`);
      e.ivSpring.setAttribute('d', springD(418, 153 + s.li * 11, 182, 10));
      e.evSpring.setAttribute('d', springD(482, 153 + s.le * 11, 182, 10));
      e.camI.setAttribute('transform', `translate(418 112) rotate(${(th / 2).toFixed(2)})`);
      e.camE.setAttribute('transform', `translate(482 112) rotate(${(th / 2).toFixed(2)})`);
      /* 스로틀 판 */
      e.throttle.setAttribute('transform', `translate(250 212) rotate(${(s.thr * 80).toFixed(1)})`);
      /* 연소실 기체 */
      e.gas.setAttribute('height', Math.max(0, top - 253).toFixed(1));
      e.gas.setAttribute('fill', gasColor(s));
      e.gas.style.opacity = (.45 + .45 * clamp(s.p / 40, 0, 1)).toFixed(2);
      e.flameGlow.setAttribute('height', Math.max(0, top - 253).toFixed(1));
      e.flameGlow.style.opacity = clamp(s.flame, 0, 1).toFixed(2);
      e.spark.style.opacity = clamp(s.spark, 0, 1).toFixed(2);
      const dop = x < 40 ? sm(x / 40) : (x > 650 ? 1 - sm((x - 650) / 70) : 1);
      const bot = top - 5;
      this.gd.forEach((c, i) => {
        const px = 408 + 84 * h(i, 1) + 3 * Math.sin(th * .12 + i * 2.1);
        const py = 258 + Math.max(0, bot - 258) * h(i, 2) + 2 * Math.cos(th * .1 + i * 1.7);
        c.setAttribute('cx', px.toFixed(1)); c.setAttribute('cy', Math.min(py, bot).toFixed(1));
        let col = lerpColor('#3d86e8', '#8d9299', s.burnt);
        col = lerpColor(col, '#ff7a2a', clamp(s.flame, 0, 1));
        c.setAttribute('fill', col); c.style.opacity = (dop * .9).toFixed(2);
      });
      /* 흡기 공기 · 연료 분무 */
      const nShow = Math.round(this.ad.length * (.25 + .75 * s.thr));
      this.ad.forEach((c, i) => {
        const u = frac(th / 110 + i / this.ad.length), p = this.pa.getPointAtLength(u * this.La);
        c.setAttribute('cx', (p.x + (h(i, 3) - .5) * 8).toFixed(1)); c.setAttribute('cy', p.y.toFixed(1));
        const vis = i < nShow && p.y < top - 8 ? clamp(s.li * 3, 0, 1) * clamp(u / .08, 0, 1) : 0;
        c.style.opacity = (vis * .95).toFixed(2);
      });
      this.fd.forEach((c, i) => {
        const u = frac(th / 25 + i / this.fd.length), a = 1 - u;
        const bx = a * a * 362 + 2 * a * u * 396 + u * u * 416, by = a * a * 203 + 2 * a * u * 224 + u * u * 246;
        c.setAttribute('cx', (bx + (h(i, 4) - .5) * 12 * u).toFixed(1)); c.setAttribute('cy', (by + (h(i, 5) - .5) * 6 * u).toFixed(1));
        c.style.opacity = s.inj > .05 && u < .97 ? (s.inj * .95).toFixed(2) : 0;
      });
      /* 배기 흐름 */
      this.xd.forEach((c, i) => {
        const u = frac(th / 140 + i / this.xd.length), p = this.px.getPointAtLength(u * this.Lx);
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', (p.y + (h(i, 6) - .5) * 8).toFixed(1));
        c.setAttribute('fill', p.x < 640 ? '#5b5f66' : (p.x < 720 ? '#8a8f96' : '#b4bec8'));
        const vis = s.le > .03 ? 1 : clamp((u - .25) / .2, 0, 1);
        c.style.opacity = (s.exh * vis * .9).toFixed(2);
      });
      e.catBox.setAttribute('fill', lerpColor('#d8cdb8', '#f0a868', .3 + .5 * s.exh));
      /* 오일 · 냉각수 */
      this.od.forEach((c, i) => {
        const u = frac(th / 260 + i / this.od.length), p = this.po.getPointAtLength(u * this.Lo);
        c.setAttribute('cx', p.x.toFixed(1)); c.setAttribute('cy', p.y.toFixed(1)); c.style.opacity = .9;
      });
      flow('coolF1', true, th * .8, svg); flow('coolF2', true, th * .8, svg);
      /* ECU · 배선 */
      e.ecuLed.setAttribute('fill', s.spark > .05 || s.inj > .05 ? '#ff9f1a' : '#46c36b');
      flow('wSpk', s.spark > .05, th * 2, svg); flow('wInj', s.inj > .05, th * 2, svg);
      /* P–V 그래프 */
      const xP = V => 640 + (V - .08) / 1.04 * 205, yP = P => 540 - 30.3 * Math.log(Math.max(P, .3) / .3);
      const key = s.thr.toFixed(2);
      if (key !== this.gk) {
        this.gk = key; let d = '';
        for (let a = 0; a <= 720; a += 6) { const c = chamber(a, s.thr); d += (a ? 'L' : 'M') + xP(c.V).toFixed(1) + ' ' + yP(c.p).toFixed(1); }
        e.pvGhost.setAttribute('d', d + 'Z');
      }
      let tr = '';
      for (let a = Math.max(0, th - 720); a <= th; a += 6) { const c = chamber(a, s.thr); tr += (tr ? 'L' : 'M') + xP(c.V).toFixed(1) + ' ' + yP(c.p).toFixed(1); }
      e.pvTrace.setAttribute('d', tr || `M${xP(s.V)} ${yP(s.p)}`);
      e.pvDot.setAttribute('cx', xP(s.V).toFixed(1)); e.pvDot.setAttribute('cy', yP(s.p).toFixed(1));
      e.tGas.textContent = l ? `Pressure ${f1(s.p)} bar · ${Math.round(s.Tc).toLocaleString('en-US')}°C · volume ${f0(s.vol * 100)}%` : `압력 ${f1(s.p)} bar · ${Math.round(s.Tc).toLocaleString('en-US')}°C · 부피 ${f0(s.vol * 100)}%`;
    },
  };

  /* =================== 장면 2: 4기통 점화 순서 =================== */
  const XS = [220, 370, 520, 670], SHIFT = [0, 180, -180, -360], CY = 480, QR = 35, QL = 120;
  const CHIP = ['#8ecbff', '#ffd27a', '#ff8a5a', '#c0c6cc'];
  const fourScene = {
    id: 'four', name: E.names.four, parts: E.four, steps: E.steps.four,
    T: { slow: 24, fast: 12 },
    playLabel: { slow: ['▶ 한 사이클 재생', '▶ Play one cycle'], fast: ['▶ 연속 운전 재생', '▶ Play continuous running'] },
    setup(svg) {
      const g = $('#qDyn', svg);
      let s = `<rect x="150" y="430" width="610" height="115" rx="6" fill="#e5e9ed" stroke="#59636e" stroke-width="2"/>
        <rect x="96" y="474" width="724" height="12" rx="3" fill="#59636e"/>`;
      XS.forEach(cx => {
        s += `<rect x="${cx - 50}" y="232" width="100" height="198" fill="#c6ced6" stroke="#59636e" stroke-width="2"/>
          <rect x="${cx - 42}" y="290" width="84" height="140" fill="#f7fafc"/>`;
      });
      s += `<rect x="96" y="252" width="644" height="8" rx="2" fill="#8c97a3"/>`;
      s += `<path id="qbelt" class="flow" stroke="#2f3b46" stroke-width="5"/>
        <g id="qsc" transform="translate(96 256)"><circle r="30" fill="#aab4be" stroke="#59636e" stroke-width="2"/><circle r="26" fill="none" stroke="#59636e" stroke-width="5" stroke-dasharray="4 3.2"/><circle cx="0" cy="-17" r="3.5" fill="#fff"/><circle r="6" fill="#3b4a58"/></g>
        <g id="qsk" transform="translate(96 480)"><circle r="15" fill="#aab4be" stroke="#59636e" stroke-width="2"/><circle r="12" fill="none" stroke="#59636e" stroke-width="3.5" stroke-dasharray="3 2.6"/><circle cx="0" cy="-8" r="2.6" fill="#fff"/><circle r="4" fill="#3b4a58"/></g>
        <g id="qfw" transform="translate(820 480)"><circle r="60" fill="#aab4be" stroke="#59636e" stroke-width="2.4"/><circle r="57" fill="none" stroke="#59636e" stroke-width="5" stroke-dasharray="3 2.6"/><circle r="44" fill="#c9d2da"/>
          <circle cx="0" cy="-28" r="7" fill="#8c97a3"/><circle cx="28" cy="0" r="7" fill="#8c97a3"/><circle cx="0" cy="28" r="7" fill="#8c97a3"/><circle cx="-28" cy="0" r="7" fill="#8c97a3"/><circle cx="0" cy="-50" r="4.5" fill="#e5484d"/><circle r="9" fill="#3b4a58"/></g>`;
      XS.forEach((cx, i) => {
        s += `<rect id="q${i}gas" x="${cx - 41}" y="291" width="82" height="14" fill="#d6ecff"/><rect id="q${i}fl" x="${cx - 41}" y="291" width="82" height="14" fill="#ffa033" opacity="0"/>
          <path id="q${i}ci" fill="#7e8995" stroke="#3a424b" stroke-width="1.2"/><path id="q${i}ce" fill="#7e8995" stroke="#3a424b" stroke-width="1.2"/>
          <g id="q${i}vi"><rect x="${cx - 22.5}" y="263" width="5" height="27" fill="#59636e"/><rect x="${cx - 31}" y="290" width="22" height="6" rx="1.5" fill="#3b4a58"/></g>
          <g id="q${i}ve"><rect x="${cx + 17.5}" y="263" width="5" height="27" fill="#59636e"/><rect x="${cx + 9}" y="290" width="22" height="6" rx="1.5" fill="#3b4a58"/></g>
          <rect x="${cx - 4}" y="216" width="8" height="74" fill="#e9eef2" stroke="#6b7785" stroke-width="1.2"/><rect x="${cx - 3}" y="206" width="6" height="10" fill="#3b4a58"/><path d="M${cx} 290V298H${cx + 4}" fill="none" stroke="#3b4a58" stroke-width="2"/>
          <g id="q${i}sp" opacity="0"><circle cx="${cx}" cy="298" r="9" fill="#bfe0ff"/><path d="M${cx - 6} 292L${cx} 297L${cx - 2} 299L${cx + 6} 306" fill="none" stroke="#2d6fb5" stroke-width="2.2" stroke-linejoin="round"/></g>
          <line id="q${i}arm" x1="${cx}" y1="${CY}" x2="${cx}" y2="${CY}" stroke="#7e8995" stroke-width="16" stroke-linecap="round"/>
          <ellipse id="q${i}cw" cx="${cx}" cy="${CY}" rx="16" ry="10" fill="#59636e"/>
          <line id="q${i}rod" x1="${cx}" y1="325" x2="${cx}" y2="445" stroke="#6b7785" stroke-width="8" stroke-linecap="round"/>
          <circle id="q${i}be" cx="${cx}" cy="445" r="13" fill="#aab4be" stroke="#59636e" stroke-width="2"/><circle id="q${i}bp" cx="${cx}" cy="445" r="5" fill="#3b4a58"/>
          <circle cx="${cx}" cy="${CY}" r="10" fill="#59636e"/>
          <g id="q${i}pg"><rect x="${cx - 40}" y="305" width="80" height="36" rx="3" fill="#c9d2da" stroke="#59636e" stroke-width="2"/><rect x="${cx - 40}" y="311" width="80" height="2.5" fill="#59636e"/><rect x="${cx - 40}" y="317" width="80" height="2.5" fill="#59636e"/><rect x="${cx - 40}" y="323" width="80" height="2.5" fill="#8c6bb1"/><circle cx="${cx}" cy="333" r="6" fill="#8c97a3" stroke="#3a424b" stroke-width="1.6"/></g>
          <rect id="q${i}chip" x="${cx - 56}" y="176" width="112" height="22" rx="11" fill="#8ecbff"/><text id="q${i}t" x="${cx}" y="191.5" text-anchor="middle" font-size="12" font-weight="800" fill="#1f2a37"></text>`;
      });
      // 점화 순서 표시줄
      const FO = [1, 3, 4, 2];
      s += `<text id="qflbl" class="cap" x="268" y="582" style="font-weight:700"></text>`;
      FO.forEach((n, k) => {
        const fx = 370 + 80 * k;
        s += `<circle id="qf${n}" cx="${fx}" cy="578" r="17" fill="#e4e8ec" stroke="#59636e" stroke-width="1.6"/><text x="${fx}" y="583.5" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2a37">${n}</text>`;
        if (k < 3) s += `<text x="${fx + 40}" y="583" text-anchor="middle" font-size="15" fill="#7b8794">→</text>`;
      });
      g.innerHTML = s;
      XS.forEach((cx, i) => {
        $(`#q${i}ci`, svg).setAttribute('d', camD(37.5, 7, 8)); $(`#q${i}ce`, svg).setAttribute('d', camD(142.5, 7, 8));
      });
      // 타이밍 벨트 (접선)
      const r1 = 30, r2 = 15, d = CY - 256, sn = (r1 - r2) / d, cs = Math.sqrt(1 - sn * sn), cx0 = 96;
      const T1R = [cx0 + r1 * cs, 256 + r1 * sn], T1L = [cx0 - r1 * cs, 256 + r1 * sn], T2R = [cx0 + r2 * cs, CY + r2 * sn], T2L = [cx0 - r2 * cs, CY + r2 * sn];
      $('#qbelt', svg).setAttribute('d', `M${T1R.join(' ')}L${T2R.join(' ')}A${r2} ${r2} 0 0 1 ${T2L.join(' ')}L${T1L.join(' ')}A${r1} ${r1} 0 1 1 ${T1R.join(' ')}Z`);
      this.q = XS.map((cx, i) => {
        const o = {}; ['gas', 'fl', 'ci', 'ce', 'vi', 've', 'sp', 'arm', 'cw', 'rod', 'be', 'bp', 'pg', 'chip', 't'].forEach(k => { o[k] = $(`#q${i}${k}`, svg); }); return o;
      });
    },
    sim(t, mode) {
      const fast = mode === 'fast';
      const th = t * (fast ? 120 : 30), thr = fast ? .7 : .6;
      const cyl = SHIFT.map(sh => { const psi = wrap720(th + sh), c = chamber(psi, thr); c.psi = psi; return c; });
      const x = wrap720(th), firing = x < 180 ? 4 : x < 360 ? 2 : x < 540 ? 1 : 3;
      return { th, thr, cyl, firing };
    },
    render(s, t, mode) {
      const svg = this.svg, th = s.th, l = lang() === 'ko' ? 0 : 1;
      this.q.forEach((q, i) => {
        const c = s.cyl[i], cx = XS[i], phi = (c.psi % 360) * rad;
        const cpy = CY - QR * Math.cos(phi), dy = cpy - 445;
        q.pg.setAttribute('transform', `translate(0 ${dy.toFixed(2)})`);
        q.rod.setAttribute('y1', (cpy - QL + 5).toFixed(1)); q.rod.setAttribute('y2', cpy.toFixed(1));
        q.be.setAttribute('cy', cpy.toFixed(1)); q.bp.setAttribute('cy', cpy.toFixed(1));
        q.arm.setAttribute('y2', cpy.toFixed(1));
        q.cw.setAttribute('cy', (CY + (CY - cpy) * .9).toFixed(1));
        const gh = Math.max(0, 14 + dy);
        q.gas.setAttribute('height', gh.toFixed(1)); q.gas.setAttribute('fill', gasColor(c)); q.gas.style.opacity = (.5 + .4 * clamp(c.p / 40, 0, 1)).toFixed(2);
        q.fl.setAttribute('height', gh.toFixed(1)); q.fl.style.opacity = clamp(c.flame * .85, 0, 1).toFixed(2);
        q.sp.style.opacity = clamp(c.spark, 0, 1).toFixed(2);
        q.vi.setAttribute('transform', `translate(0 ${(c.li * 8).toFixed(2)})`); q.ve.setAttribute('transform', `translate(0 ${(c.le * 8).toFixed(2)})`);
        q.ci.setAttribute('transform', `translate(${cx - 20} 256) rotate(${(c.psi / 2).toFixed(2)})`);
        q.ce.setAttribute('transform', `translate(${cx + 20} 256) rotate(${(c.psi / 2).toFixed(2)})`);
        q.chip.setAttribute('fill', CHIP[c.stroke]);
        q.t.textContent = l ? `#${i + 1} · ${E.stroke[c.stroke][1]}` : `${i + 1}번 · ${E.stroke[c.stroke][0]}`;
      });
      set('qsc', 'transform', `translate(96 256) rotate(${(th / 2).toFixed(2)})`, svg);
      set('qsk', 'transform', `translate(96 480) rotate(${th.toFixed(2)})`, svg);
      set('qfw', 'transform', `translate(820 480) rotate(${th.toFixed(2)})`, svg);
      flow('qbelt', true, th * .35, svg);
      [1, 2, 3, 4].forEach(n => set('qf' + n, 'fill', n === s.firing ? '#ff8a5a' : '#e4e8ec', svg));
      const fl = $('#qflbl', svg); if (fl) fl.textContent = E.ui[lang()].capFiringOrder;
    },
  };

  Explainer.init({ modes: E.modes, scenes: [cylScene, fourScene], ui: E.ui });
})();
