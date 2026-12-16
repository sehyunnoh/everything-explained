/* 전기차 구동계 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const E = window.EV;
  const $ = (s, r) => (r || document).querySelector(s);
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => E.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const f0 = v => Math.round(v);
  const flow = (id, on, off, root, op) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? (op == null ? 1 : op) : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const TT = 20, TWO = Math.PI * 2;

  const PR = {
    accel: { p: [[0, 0], [1.2, 0], [2, .8], [8, .8], [9.5, .12], [20, .12]], v: [[0, 0], [1.4, 0], [8, 62], [10, 70], [20, 74]], soc: [[0, 80], [20, 79.1]] },
    regen: { p: [[0, .12], [2, .12], [2.6, 0], [20, 0]], v: [[0, 80], [2, 80], [12, 30], [20, 10]], soc: [[0, 60], [2, 59.9], [20, 60.6]] },
  };
  /* 시각만으로 정해지는 값 */
  function core(t, mode) {
    const R = PR[mode] || PR.accel, s = { mode, t };
    s.v = kf(R.v, t); s.p = kf(R.p, t);
    s.contact = mode === 'regen' ? true : t > .4;
    const sv = clamp(s.v / 50, 0, 1);
    const regenR = mode === 'regen' ? kf([[0, 0], [2, 0], [2.6, 1], [20, 1]], t) : 0;
    const drive = s.p * 110 * (.35 + .65 * sv), reg = regenR * 45 * clamp((s.v - 6) / 40, 0, 1);
    s.kw = s.contact ? drive - reg : 0;
    return s;
  }
  /* 적분이 필요한 값(바퀴 회전 누적, 온도)은 한 번 계산해서 보관 */
  const cache = {};
  function series(mode) {
    if (cache[mode]) return cache[mode];
    const dt = .05, a = [{ ph: 0, tM: 30, tI: 30, tB: 25 }]; let ph = 0, tM = 30, tI = 30, tB = 25;
    for (let i = 1; i <= TT / dt; i++) {
      const c = core(i * dt, mode), k = Math.abs(c.kw);
      ph += c.v * dt; tM += ((30 + .6 * k) - tM) / 4 * dt; tI += ((30 + .35 * k) - tI) / 4 * dt; tB += ((25 + .15 * k) - tB) / 8 * dt;
      a.push({ ph, tM, tI, tB });
    }
    return (cache[mode] = a);
  }
  function state(t, mode) {
    const s = core(t, mode), a = series(mode), x = clamp(t / .05, 0, a.length - 1), i = Math.floor(x), j = Math.min(a.length - 1, i + 1), w = x - i;
    ['ph', 'tM', 'tI', 'tB'].forEach(k => { s[k] = a[i][k] + (a[j][k] - a[i][k]) * w; });
    s.soc = kf(PR[mode].soc, t); s.amp = s.kw * 1000 / 400; s.maxKw = 150;
    s.rpm = s.v * 75; s.freq = s.rpm * 4 / 60;
    s.delta = (s.kw >= 0 ? 1 : -1) * Math.min(Math.abs(s.kw) / 70, 1) * .9;
    s.ar = s.ph * 2 * Math.PI / 180; s.af = s.ar + s.delta;
    s.A = clamp(Math.abs(s.kw) / 60, 0, 1);
    s.iu = s.A * Math.cos(s.af); s.iv = s.A * Math.cos(s.af - TWO / 3); s.iw = s.A * Math.cos(s.af - 2 * TWO / 3);
    s.dutyU = s.A > .02 ? .5 + .5 * Math.cos(s.af) : 0;
    return s;
  }
  const T = { accel: TT, regen: TT };
  const playLabel = { accel: ['▶ 가속 재생', '▶ Play acceleration'], regen: ['▶ 회생제동 재생', '▶ Play regeneration'] };
  const svgEl = (tag, attrs) => { const e = document.createElementNS('http://www.w3.org/2000/svg', tag); Object.keys(attrs).forEach(k => e.setAttribute(k, attrs[k])); return e; };

  /* =================== 장면 1: 구동계 배치 =================== */
  const driveScene = {
    id: 'drive', name: E.names.drive, parts: E.drive, steps: E.steps.drive, T, playLabel,
    setup(svg) {
      let c = ''; this.cellPos = [];
      for (let j = 0; j < 5; j++) for (let i = 0; i < 10; i++) c += `<rect class="cell" x="${(308 + i * 24.4).toFixed(1)}" y="${183 + j * 30}" width="22" height="25" rx="3" fill="#46c36b" stroke="#ffb02e" stroke-width=".8"/>`;
      $('#cells', svg).innerHTML = c; this.cells = [...svg.querySelectorAll('#cells .cell')];
      let m = ''; for (let i = 0; i < 6; i++) m += `<line x1="0" y1="172" x2="0" y2="240" stroke="#4f5b67" stroke-width="2.4"/>`;
      $('#motStripes', svg).innerHTML = m; this.stripes = [...$('#motStripes', svg).children];
      this.inv = svg.querySelector('rect[x="604"][y="214"]'); this.treads = [...svg.querySelectorAll('.tread')];
      svg.insertAdjacentHTML('beforeend', `<g id="hud"><rect x="96" y="14" width="740" height="46" rx="10" fill="#fff" stroke="#d8dee4"/>
        <text id="hSpd" x="190" y="43" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2a37"></text><text id="hPw" x="360" y="43" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2a37"></text>
        <text id="hRpm" x="560" y="43" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2a37"></text><text id="hSoc" x="750" y="43" text-anchor="middle" font-size="15" font-weight="800" fill="#1f2a37"></text></g>`);
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, dir = s.kw >= 0 ? 1 : -1, load = Math.abs(s.kw), on = s.contact && load > .5, op = (.55 + .45 * clamp(load / 50, 0, 1)).toFixed(2);
      this.cells.forEach((c, i) => {
        c.setAttribute('fill', lerpColor('#e5484d', '#46c36b', clamp((s.soc - 20) / 70 + ((i % 7) - 3) * .01, 0, 1)));
        c.setAttribute('stroke', s.kw >= 0 ? '#ffb02e' : '#7cfc9a'); c.setAttribute('stroke-width', (.6 + load / 110 * 2.6).toFixed(2));
        c.style.opacity = (.82 + .18 * Math.sin(t * 3 + i * .7) * clamp(load / 40, 0, 1)).toFixed(2);
      });
      this.treads.forEach(l => { l.style.strokeDashoffset = (s.ph * .35).toFixed(1); });
      this.stripes.forEach((l, i) => { const x = 702 + ((i * 7 + s.ph * .12) % 38); l.setAttribute('x1', x.toFixed(1)); l.setAttribute('x2', x.toFixed(1)); });
      set('g1', 'transform', `rotate(${(s.ph * 3).toFixed(1)} 708 261)`, svg); set('g2', 'transform', `rotate(${(-s.ph * 3 / 1.2).toFixed(1)} 733 261)`, svg);
      set('pedal', 'fill', lerpColor('#2f3b46', '#ff8a1f', s.p), svg);
      set('ctLed', 'fill', s.contact ? '#46c36b' : (t < 0 ? '#e5484d' : '#e5484d'), svg);
      set('motBody', 'fill', lerpColor('#7a8794', '#ff7a3c', clamp((s.tM - 30) / 60, 0, 1)), svg);
      this.inv.setAttribute('fill', lerpColor('#5a6a7a', '#c95a3a', clamp((s.tI - 30) / 40, 0, 1)));
      $('#invT', svg).textContent = !s.contact ? '' : load < .5 ? 'DC | AC' : s.kw >= 0 ? 'DC → AC' : 'AC → DC';
      const col = s.kw >= 0 ? '#ffffff' : '#c9f7d6';
      ['eHv', 'eP0', 'eP1', 'eP2'].forEach((id, i) => { flow(id, on, dir * (t * 60 + i * 9), svg, op); $('#' + id, svg).style.stroke = col; });
      flow('eSh', on, dir * t * 60, svg, op); $('#eSh', svg).style.stroke = s.kw >= 0 ? '#ff8a1f' : '#2fa84f';
      flow('eBat', s.contact, t * 40, svg, .8);
      flow('sig', s.p > .02 || (mode === 'regen' && t > 2 && t < 6), t * 50, svg);
      const cop = s.contact ? .55 + .45 * clamp(load / 60, 0, 1) : 0;
      ['cB', 'cB2', 'cT'].forEach((id, i) => flow(id, s.contact, t * 38 + i * 7, svg, cop.toFixed(2)));
      $('#hSpd', svg).textContent = `${U('capSpeed')} ${f0(s.v)} km/h`; $('#hPw', svg).textContent = s.contact ? `${U('capPower')} ${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW` : U('capReady');
      $('#hRpm', svg).textContent = `${U('capRpm')} ${f0(s.rpm)} rpm`; $('#hSoc', svg).textContent = `${U('capSoc')} ${(Math.round(s.soc * 10) / 10).toFixed(1)}%`;
      $('#hPw', svg).setAttribute('fill', s.kw < -.5 ? '#2a9a52' : '#1f2a37');
    },
  };

  /* =================== 장면 2: 모터와 인버터의 원리 =================== */
  const CX = 275, CY = 296, ANG = [0, 60, 120, 180, 240, 300], LET = ['U', 'W′', 'V', 'U′', 'W', 'V′'];
  const motorScene = {
    id: 'motor', name: E.names.motor, parts: E.motor, steps: E.steps.motor, T, playLabel,
    setup(svg) {
      let s = `<rect x="30" y="54" width="490" height="436" rx="14" fill="#fff" stroke="#d8dee4"/>
        <text id="tSec" x="50" y="82" class="cap"></text><text id="tLeg" x="504" y="82" text-anchor="end" class="cap"></text>
        <g transform="translate(${CX} ${CY})"><circle r="168" fill="#aab4be" stroke="#7b8794" stroke-width="2"/><circle r="118" fill="#f4f6f8" stroke="#8c97a3"/>`;
      ANG.forEach((a, i) => { s += `<g transform="rotate(${a})"><rect id="th${i}" x="-26" y="-154" width="52" height="40" rx="4" fill="#d8dee4" stroke="#7b8794" stroke-width="1.6"/><g transform="translate(0 -134)"><g transform="rotate(${-a})"><text text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="800" fill="#1f2a37">${LET[i]}</text></g></g></g>`; });
      s += `<g id="rotG"><path d="M-100 0A100 100 0 0 1 100 0Z" fill="#f2b6b0" stroke="#b86a63"/><path d="M-100 0A100 100 0 0 0 100 0Z" fill="#b3c9f0" stroke="#5f82bd"/><circle r="62" fill="#cfd6dc" stroke="#8c97a3"/><text y="-80" text-anchor="middle" font-size="20" font-weight="800" fill="#9c3d36">N</text><text y="92" text-anchor="middle" font-size="20" font-weight="800" fill="#3d62a0">S</text></g>
        <g id="fG"><line x1="0" y1="0" x2="0" y2="-106" stroke="#ff7a3c" stroke-width="5" stroke-linecap="round"/><polygon points="-10,-104 10,-104 0,-124" fill="#ff7a3c"/></g><circle r="12" fill="#59636e"/></g>
        <!-- 3상 파형 카드 -->
        <rect x="550" y="54" width="320" height="140" rx="12" fill="#fff" stroke="#d8dee4"/><text id="tPh" x="566" y="96" class="cap"></text>
        <line x1="584" y1="146" x2="850" y2="146" stroke="#b8c2cc"/>`;
      const curve = ph => { let d = ''; for (let k = 0; k <= 60; k++) { const th = TWO * k / 60; d += (k ? 'L' : 'M') + (584 + 266 * k / 60).toFixed(1) + ' ' + (146 - 32 * Math.cos(th - ph)).toFixed(1); } return d; };
      [['cU', 0, '#e5484d'], ['cV', TWO / 3, '#2fa84f'], ['cW', 2 * TWO / 3, '#2f7fd6']].forEach(c => { s += `<path id="${c[0]}" d="${curve(c[1])}" fill="none" stroke="${c[2]}" stroke-width="2.4"/>`; });
      s += `<line id="cur" x1="584" y1="108" x2="584" y2="184" stroke="#1f2a37" stroke-width="1.6"/><circle id="dU" r="4" fill="#e5484d"/><circle id="dV" r="4" fill="#2fa84f"/><circle id="dW" r="4" fill="#2f7fd6"/>
        <text x="570" y="116" font-size="11" font-weight="800" fill="#e5484d">U</text><text x="570" y="130" font-size="11" font-weight="800" fill="#2fa84f">V</text><text x="570" y="144" font-size="11" font-weight="800" fill="#2f7fd6">W</text><text id="tHz" x="850" y="186" text-anchor="end" font-size="11" font-weight="800" fill="#1f2a37"></text>
        <!-- 인버터 스위치 카드 -->
        <rect x="550" y="204" width="320" height="136" rx="12" fill="#fff" stroke="#d8dee4"/><text id="tPw" x="566" y="242" class="cap"></text>
        <line x1="590" y1="256" x2="840" y2="256" stroke="#e5484d" stroke-width="3"/><line x1="590" y1="324" x2="840" y2="324" stroke="#2f7fd6" stroke-width="3"/><text x="574" y="260" font-size="13" font-weight="800" fill="#e5484d">+</text><text x="574" y="328" font-size="13" font-weight="800" fill="#2f7fd6">−</text>`;
      [650, 720, 790].forEach((x, k) => {
        s += `<line x1="${x}" y1="256" x2="${x}" y2="262" stroke="#59636e" stroke-width="2"/><rect id="swH${k}" x="${x - 16}" y="262" width="32" height="16" rx="3" fill="#d8dee4" stroke="#7b8794"/>
          <line x1="${x}" y1="278" x2="${x}" y2="298" stroke="#59636e" stroke-width="2"/><circle cx="${x}" cy="288" r="3" fill="#1f2a37"/><text x="${x + 22}" y="292" font-size="12" font-weight="800" fill="#1f2a37">${'UVW'[k]}</text>
          <rect id="swL${k}" x="${x - 16}" y="298" width="32" height="16" rx="3" fill="#d8dee4" stroke="#7b8794"/><line x1="${x}" y1="314" x2="${x}" y2="324" stroke="#59636e" stroke-width="2"/>`;
      });
      s += `<!-- 전력 그래프 카드 -->
        <rect x="550" y="350" width="320" height="140" rx="12" fill="#fff" stroke="#d8dee4"/>
        <line x1="584" y1="376" x2="584" y2="466" stroke="#b8c2cc"/><line x1="584" y1="436" x2="850" y2="436" stroke="#b8c2cc"/><text x="580" y="439" text-anchor="end" font-size="9" fill="#7b8794">0</text>
        <path id="pPos" fill="#ffd0a0" stroke="#e5801f" stroke-width="1.6"/><path id="pNeg" fill="#bfe8c9" stroke="#2fa84f" stroke-width="1.6"/><circle id="pDot" r="3.6" fill="#1f2a37"/><line id="pCur" x1="584" y1="376" x2="584" y2="466" stroke="#1f2a37" stroke-width="1.2"/>
        <text id="tKw" x="828" y="374" text-anchor="end" font-size="11" font-weight="800" fill="#1f2a37"></text><text id="tLg" x="584" y="484" font-size="10" fill="#7b8794"></text><text id="tTm" x="850" y="484" text-anchor="end" font-size="10" fill="#7b8794"></text>`;
      $('#mDyn', svg).innerHTML = s;
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg;
      $('#tSec', svg).textContent = U('capSec'); $('#tLeg', svg).textContent = `${U('capFreq')} ${f0(s.freq)} Hz`;
      for (let i = 0; i < 6; i++) { const cur = s.A * Math.cos(s.af - ANG[i] * Math.PI / 180); set('th' + i, 'fill', cur >= 0 ? lerpColor('#d8dee4', '#ff7a3c', clamp(cur, 0, 1)) : lerpColor('#d8dee4', '#3a7bd5', clamp(-cur, 0, 1)), svg); }
      set('rotG', 'transform', `rotate(${(s.ar * 180 / Math.PI).toFixed(1)})`, svg); set('fG', 'transform', `rotate(${(s.af * 180 / Math.PI).toFixed(1)})`, svg);
      /* 파형 */
      $('#tPh', svg).textContent = U('capPh'); $('#tHz', svg).textContent = `${f0(s.freq)} Hz`;
      const th = ((s.af % TWO) + TWO) % TWO, cx = 584 + 266 * th / TWO;
      set('cur', 'x1', cx.toFixed(1), svg); set('cur', 'x2', cx.toFixed(1), svg);
      [['dU', 0], ['dV', TWO / 3], ['dW', 2 * TWO / 3]].forEach(r => { set(r[0], 'cx', cx.toFixed(1), svg); set(r[0], 'cy', (146 - 32 * Math.cos(th - r[1])).toFixed(1), svg); });
      ['cU', 'cV', 'cW'].forEach(id => set(id, 'stroke-opacity', (.25 + .75 * s.A).toFixed(2), svg));
      /* 스위치 */
      $('#tPw', svg).textContent = U('capPwm');
      [0, 1, 2].forEach(k => {
        const duty = s.A > .02 ? .5 + .5 * Math.cos(s.af - k * TWO / 3) : 0, up = s.A > .02 && frac(t * 8 + k * .31) < duty;
        set('swH' + k, 'fill', up ? '#46c36b' : '#d8dee4', svg); set('swL' + k, 'fill', s.A > .02 && !up ? '#46c36b' : '#d8dee4', svg);
      });
      /* 전력 그래프 */
      const ser = this.series(mode), X = tt => 584 + 266 * tt / TT, Y = kw => 436 - .55 * kw, upto = ser.filter(p => p[0] <= t);
      const path = (clip) => { let d = `M584 436`; upto.forEach(p => { d += `L${X(p[0]).toFixed(1)} ${Y(clip(p[1])).toFixed(1)}`; }); d += `L${X(t).toFixed(1)} ${Y(clip(s.kw)).toFixed(1)}L${X(t).toFixed(1)} 436Z`; return d; };
      set('pPos', 'd', path(v => Math.max(v, 0)), svg); set('pNeg', 'd', path(v => Math.min(v, 0)), svg);
      set('pDot', 'cx', X(t).toFixed(1), svg); set('pDot', 'cy', Y(s.kw).toFixed(1), svg); set('pCur', 'x1', X(t).toFixed(1), svg); set('pCur', 'x2', X(t).toFixed(1), svg);
      $('#tKw', svg).textContent = `${U('capKw')} ${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW`; $('#tLg', svg).textContent = U('capPw'); $('#tTm', svg).textContent = U('capTm') + ' →';
    },
    series(mode) {
      this.cache = this.cache || {};
      if (this.cache[mode]) return this.cache[mode];
      const a = []; for (let i = 0; i <= 100; i++) { const t = i * .2; a.push([t, core(t, mode).kw]); }
      return (this.cache[mode] = a);
    },
  };

  Explainer.init({ modes: E.modes, scenes: [driveScene, motorScene], ui: E.ui });
})();
