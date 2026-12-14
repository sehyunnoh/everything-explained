/* 브레이크 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const B = window.BRAKE;
  const $ = (s, r) => (r || document).querySelector(s);
  const NS = Explainer.NS;
  const rad = Math.PI / 180;
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => B.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const sm = x => { x = clamp(x, 0, 1); return x * x * (3 - 2 * x); };
  const win = (x, a, b, e) => clamp((x - a) / e, 0, 1) * clamp((b - x) / e, 0, 1);
  const f0 = v => Math.round(v), f1 = v => v.toFixed(1);
  const flow = (id, on, off, root) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? 1 : 0; e.style.strokeDashoffset = (-off).toFixed(1); };
  const PCOL = p => lerpColor('#8ec1ff', '#e5484d', clamp(p, 0, 1));

  /* ---------- 공통: 차량 상태 (두 장면이 같은 시간표를 공유) ---------- */
  // ABS 한 주기(u: 0~1): 압력은 서서히 오르다가 급강하 후 유지, 슬립은 반대 모양
  const absFac = u => u < .55 ? .35 + .6 * (u / .55) : (u < .75 ? .95 - .6 * sm((u - .55) / .12) : .35);
  const absSlip = u => u < .55 ? .02 + .2 * sm(u / .55) : .22 - .2 * sm((u - .55) / .2);

  function veh(t, mode) {
    const abs = mode === 'abs';
    const pedal = abs ? kf([[0, 0], [2, 0], [2.5, 1], [11, 1], [12.2, 0]], t) : kf([[0, 0], [2, 0], [3.2, .65], [10, .65], [11.5, 0]], t);
    const v = abs ? kf([[0, 60, 'lin'], [2.5, 60, 'lin'], [11, 0, 'lin']], t) : kf([[0, 60, 'lin'], [3, 60, 'lin'], [9.5, 0, 'lin']], t);
    const heat = abs ? kf([[0, .08], [2.5, .08], [11, .95], [16, .6]], t) : kf([[0, .08], [3, .08], [9.5, .9], [16, .5]], t);
    const w = abs ? win(t, 2.9, 11, .4) : 0;
    const pw = [], slip = [], r = [], u = [];
    for (let i = 0; i < 4; i++) {
      const ui = frac(t * .85 + i * .19); u.push(ui);
      pw.push(pedal * (1 - w + w * absFac(ui)));
      const sl = abs ? w * absSlip(ui) : (v > .5 ? .04 * pedal : 0);
      slip.push(sl); r.push(1 - sl);
    }
    return { t, mode, pedal, pm: pedal, v, heat, w, pw, slip, r, u, absOn: w > .5, dump: u[0] > .55 && u[0] < .75 && w > .5 };
  }
  function angles(t, mode) {                       // 바퀴 회전각 = 속도의 적분(수치)
    const a = [0, 0, 0, 0], dt = .1;
    for (let x = 0; x < t; x += dt) {
      const h = Math.min(dt, t - x), s = veh(x + h / 2, mode);
      for (let i = 0; i < 4; i++) a[i] += 4 * s.v * s.r[i] * h;
    }
    return a;
  }
  function full(t, mode) {
    const s = veh(t, mode); s.ang = angles(t, mode);
    s.bar = s.pw[0] * 100; s.clamp = s.bar * .229; s.torque = s.clamp * 96; s.temp = 60 + s.heat * 340;
    s.c = sm(s.pw[0] / .45);
    return s;
  }

  /* =================== 장면 1: 유압 계통 =================== */
  const WH = [[700, 115], [820, 115], [700, 445], [820, 445]];
  const LP = ['M540 180H600V115H650', 'M540 165H572V36H820V68', 'M540 240H600V445H656', 'M540 255H572V524H820V492'];
  const IP = ['M322 228V262H450', 'M385 228V242H450'];
  const CAL = [[-50, -20, 20, 40], [-20, -50, 40, 20], [-50, -20, 20, 40], [-20, 30, 40, 20]];

  const hydScene = {
    id: 'hyd', name: B.names.hyd, parts: B.hyd, steps: B.steps.hyd,
    T: { normal: 16, abs: 16 },
    playLabel: { normal: ['▶ 일반 제동 재생', '▶ Play normal braking'], abs: ['▶ ABS 제동 재생', '▶ Play ABS stop'] },
    setup(svg) {
      let s = '';
      WH.forEach(([cx, cy], i) => {
        let slots = ''; for (let k = 0; k < 8; k++) slots += `<rect x="-2.5" y="-36" width="5" height="14" rx="2" fill="#7e8995" transform="rotate(${k * 45})"/>`;
        s += `<circle cx="${cx}" cy="${cy}" r="52" fill="#2f343a"/><circle cx="${cx}" cy="${cy}" r="52" fill="none" stroke="#1f2328" stroke-width="3" stroke-dasharray="5 4"/>
          <g id="rot${i}" transform="translate(${cx} ${cy})"><circle r="42" fill="#aab4be" stroke="#59636e" stroke-width="2"/>${slots}<circle r="17" fill="none" stroke="#3b4a58" stroke-width="3.5" stroke-dasharray="2.6 2.6"/><circle r="12" fill="#59636e"/><circle cx="0" cy="-27" r="3" fill="#fff"/></g>
          <rect x="${cx + 26}" y="${cy + 4}" width="10" height="8" rx="1.5" fill="#2d6fb5"/>
          <text id="wt${i}" x="${cx}" y="${i < 2 ? cy + 82 : cy - 62}" text-anchor="middle" font-size="11.5" font-weight="800" fill="#1f2a37" style="paint-order:stroke;stroke:#f4f2ec;stroke-width:3px"></text>`;
      });
      LP.forEach((d, i) => { s += `<path d="${d}" fill="none" stroke="#7b8794" stroke-width="9" stroke-linejoin="round"/><path id="ln${i}" d="${d}" fill="none" stroke="#8ec1ff" stroke-width="5" stroke-linejoin="round"/><path id="lf${i}" class="flow" d="${d}" stroke="#ffffff" stroke-width="2" style="opacity:0"/>`; });
      IP.forEach((d, i) => { s += `<path d="${d}" fill="none" stroke="#7b8794" stroke-width="9" stroke-linejoin="round"/><path id="li${i}" d="${d}" fill="none" stroke="#8ec1ff" stroke-width="5" stroke-linejoin="round"/><path id="if${i}" class="flow" d="${d}" stroke="#ffffff" stroke-width="2" style="opacity:0"/>`; });
      WH.forEach(([cx, cy], i) => { const [x, y, w, h] = CAL[i]; s += `<rect id="cal${i}" x="${cx + x}" y="${cy + y}" width="${w}" height="${h}" rx="4" fill="#c8453c" stroke="#7a241f" stroke-width="2"/>`; });
      /* 페달 */
      s += `<g id="pedG" transform="translate(60 110)"><line x1="0" y1="0" x2="14" y2="230" stroke="#7e8995" stroke-width="10" stroke-linecap="round"/><rect x="-8" y="222" width="52" height="18" rx="5" fill="#2f3b46"/><circle r="7" fill="#1f2a37"/></g>
        <line id="rodIn" x1="66" y1="210" x2="150" y2="210" stroke="#59636e" stroke-width="6" stroke-linecap="round"/>`;
      /* 부스터 */
      s += `<rect x="140" y="150" width="130" height="120" rx="16" fill="#f1f4f6" stroke="#59636e" stroke-width="2.4"/>
        <rect id="chRear" x="146" y="156" width="44" height="108" fill="#e5dcf5"/><rect id="chFront" x="196" y="156" width="68" height="108" fill="#e5dcf5"/>
        <line id="dia" x1="190" y1="158" x2="190" y2="262" stroke="#3b4a58" stroke-width="5" stroke-linecap="round"/>
        <line id="rodOut" x1="193" y1="210" x2="290" y2="210" stroke="#59636e" stroke-width="6" stroke-linecap="round"/>
        <text id="tRear" x="168" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#5a4a8a"></text><text id="tFront" x="236" y="172" text-anchor="middle" font-size="10" font-weight="800" fill="#5a4a8a"></text>
        <path d="M235 150V124" stroke="#7b8794" stroke-width="6" fill="none"/><text id="tVac" x="235" y="114" text-anchor="middle" class="cap"></text>`;
      /* 마스터 실린더 + 리저버 */
      s += `<path d="M296 190L304 140H358L366 190Z" fill="#fdf3d0" stroke="#59636e" stroke-width="2"/><rect x="301" y="160" width="60" height="28" fill="#f3d98a" opacity=".85"/><rect x="308" y="132" width="46" height="8" rx="2" fill="#3b4a58"/>
        <rect x="313" y="188" width="10" height="6" fill="#cfe6ff"/><rect x="344" y="188" width="10" height="6" fill="#cfe6ff"/>
        <rect x="270" y="192" width="132" height="36" rx="6" fill="#f1f4f6" stroke="#59636e" stroke-width="2.4"/>
        <rect id="ch1" x="308" y="196" width="28" height="28" fill="#cfe6ff"/><rect id="ch2" x="362" y="196" width="36" height="28" fill="#cfe6ff"/>
        <rect id="priP" x="282" y="196" width="26" height="28" rx="3" fill="#8c97a3" stroke="#59636e"/><rect id="secP" x="336" y="196" width="26" height="28" rx="3" fill="#8c97a3" stroke="#59636e"/>
        <rect x="318" y="226" width="8" height="6" fill="#7b8794"/><rect x="381" y="226" width="8" height="6" fill="#7b8794"/>`;
      /* ABS 유닛 */
      s += `<rect x="450" y="150" width="90" height="122" rx="8" fill="#3b4a58" stroke="#1f2a37" stroke-width="2"/><text x="495" y="176" text-anchor="middle" font-size="15" font-weight="800" fill="#fff">ABS</text><circle id="hled" cx="530" cy="160" r="3.4" fill="#555555"/>
        <rect id="vv0" x="462" y="192" width="16" height="12" rx="2" fill="#46c36b"/><rect id="vv1" x="512" y="192" width="16" height="12" rx="2" fill="#46c36b"/><rect id="vv2" x="462" y="250" width="16" height="12" rx="2" fill="#46c36b"/><rect id="vv3" x="512" y="250" width="16" height="12" rx="2" fill="#46c36b"/>
        <circle cx="495" cy="228" r="15" fill="#1f2a37" stroke="#8c97a3" stroke-width="2"/><g id="pumpG" transform="translate(495 228)"><line x1="-10" y1="0" x2="10" y2="0" stroke="#fff" stroke-width="3" stroke-linecap="round"/><line x1="0" y1="-10" x2="0" y2="10" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>`;
      /* 측정 패널 */
      s += `<rect x="120" y="392" width="440" height="146" rx="10" fill="#fff" stroke="#d8dee4"/>`;
      [[420, '#2d6fb5'], [452, '#e5484d'], [484, '#d9822b']].forEach(([y, col], k) => {
        s += `<text id="gl${k}" x="136" y="${y + 4}" font-size="12" font-weight="700" fill="#5a6572"></text><rect x="290" y="${y - 6}" width="190" height="12" rx="6" fill="#e7ebef"/><rect id="gb${k}" x="290" y="${y - 6}" width="0" height="12" rx="6" fill="${col}"/><text id="gv${k}" x="490" y="${y + 4}" font-size="12" font-weight="800" fill="#1f2a37"></text>`;
      });
      s += `<text id="gstat" x="136" y="522" font-size="12.5" font-weight="800" fill="#1f2a37"></text>`;
      $('#hDyn', svg).innerHTML = s;
      this.base = {};
    },
    sim(t, mode) { return full(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, a = s.pedal * 14 + (s.absOn ? .8 * Math.sin(t * 45) : 0), ar = a * rad;
      /* 페달 · 푸시로드 */
      set('pedG', 'transform', `translate(60 110) rotate(${(-a).toFixed(2)})`, svg);
      const px = 60 + 6 * Math.cos(ar) + 100 * Math.sin(ar), py = 110 - 6 * Math.sin(ar) + 100 * Math.cos(ar);
      set('rodIn', 'x1', px.toFixed(1)); set('rodIn', 'y1', py.toFixed(1)); set('rodIn', 'y2', 210);
      const rin = $('#rodIn', svg); rin.setAttribute('x1', px.toFixed(1)); rin.setAttribute('y1', py.toFixed(1));
      /* 부스터 */
      const d = s.pedal * 14, dia = 190 + d;
      set('dia', 'x1', dia); set('dia', 'x2', dia);
      set('chRear', 'width', dia - 146); set('chFront', 'x', dia + 3); set('chFront', 'width', 264 - dia - 3);
      set('chRear', 'fill', lerpColor('#e5dcf5', '#cfe8ff', clamp(s.pedal * 1.6, 0, 1)));
      set('rodOut', 'x1', dia + 3); set('rodOut', 'x2', 282 + d);
      const l = lang() === 'ko' ? 0 : 1;
      $('#tRear', svg).textContent = s.pedal > .06 ? ['대기', 'Air'][l] : ['진공', 'Vacuum'][l];
      $('#tFront', svg).textContent = ['진공', 'Vacuum'][l];
      $('#tVac', svg).textContent = ['엔진 부압', 'Engine vacuum'][l];
      /* 마스터 실린더 */
      const d2 = d * .55, pc = PCOL(s.pm);
      set('priP', 'x', 282 + d); set('secP', 'x', 336 + d2);
      set('ch1', 'x', 308 + d); set('ch1', 'width', 28 - .45 * d);
      set('ch2', 'x', 362 + d2); set('ch2', 'width', 36 - d2);
      set('ch1', 'fill', pc); set('ch2', 'fill', pc);
      /* 라인 */
      [0, 1].forEach(i => { set('li' + i, 'stroke', pc); flow('if' + i, s.pm > .05, t * 40, svg); });
      [0, 1, 2, 3].forEach(i => { set('ln' + i, 'stroke', PCOL(s.pw[i])); flow('lf' + i, s.pw[i] > .05, t * 40, svg); });
      /* ABS 유닛 */
      [0, 1, 2, 3].forEach(i => set('vv' + i, 'fill', s.absOn && s.u[i] > .55 && s.u[i] < .75 ? '#f0b429' : '#46c36b'));
      set('pumpG', 'transform', `translate(495 228) rotate(${s.absOn ? (t * 900) % 360 : 0})`, svg);
      set('hled', 'fill', s.absOn ? '#ff9f1a' : (s.pedal > .05 ? '#46c36b' : '#555555'));
      /* 바퀴 */
      const hc = lerpColor('#aab4be', '#ff7a3c', clamp(s.heat, 0, 1));
      WH.forEach(([cx, cy], i) => {
        const g = $('#rot' + i, svg); g.setAttribute('transform', `translate(${cx} ${cy}) rotate(${(s.ang[i] % 360).toFixed(1)})`); g.firstChild.setAttribute('fill', hc);
        set('cal' + i, 'fill', lerpColor('#c8453c', '#ff8a3d', clamp(s.pw[i], 0, 1)));
        const wt = $('#wt' + i, svg);
        wt.textContent = l ? `${f0(s.v * s.r[i])} km/h · slip ${f0(s.slip[i] * 100)}%` : `${f0(s.v * s.r[i])} km/h · 슬립 ${f0(s.slip[i] * 100)}%`;
        wt.setAttribute('fill', s.slip[i] > .12 ? '#c0392b' : '#1f2a37');
      });
      /* 패널 */
      const rows = [[U('capSpeed'), s.v / 60, `${f0(s.v)} km/h`], [U('capPress'), s.pm, `${f0(s.pm * 100)} bar`], [U('capSlip'), s.slip[0] / .25, `${f0(s.slip[0] * 100)}%`]];
      rows.forEach(([lb, fr, val], k) => { $('#gl' + k, svg).textContent = lb; set('gb' + k, 'width', (190 * clamp(fr, 0, 1)).toFixed(1)); $('#gv' + k, svg).textContent = val; });
      $('#gstat', svg).textContent = s.absOn ? U('statAbs') : (s.pedal > .05 ? U('statNormal') : U('statIdle'));
    },
  };

  /* =================== 장면 2: 디스크 브레이크 단면 =================== */
  const discScene = {
    id: 'disc', name: B.names.disc, parts: B.disc, steps: B.steps.disc,
    T: { normal: 16, abs: 16 },
    playLabel: hydScene.playLabel,
    setup(svg) {
      let sl = ''; for (let k = 0; k < 12; k++) sl += `<rect x="-3" y="-72" width="6" height="30" rx="3" fill="#7e8995" transform="rotate(${k * 30})"/>`;
      $('#faceSlots', svg).innerHTML = sl;
      let g = '';
      [[130, '#e5484d'], [168, '#d9822b'], [206, '#8c6bb1'], [244, '#ff7a3c']].forEach(([y, col], k) => {
        g += `<text id="dl${k}" x="684" y="${y}" font-size="11.5" font-weight="700" fill="#5a6572"></text><text id="dv${k}" x="864" y="${y}" text-anchor="end" font-size="12" font-weight="800" fill="#1f2a37"></text><rect x="684" y="${y + 6}" width="180" height="10" rx="5" fill="#e7ebef"/><rect id="db${k}" x="684" y="${y + 6}" width="0" height="10" rx="5" fill="${col}"/>`;
      });
      $('#gaug', svg).innerHTML = g;
      this.rotShapes = ['rotA', 'rotB', 'rotH', 'faceRotor'].map(id => $('#' + id, svg)).concat([...$('#rotV', svg).children]);
    },
    sim(t, mode) { return full(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, c = s.c, l = lang() === 'ko' ? 0 : 1;
      set('cal', 'transform', `translate(${(-7 * c).toFixed(2)} 0)`, svg);
      set('pg', 'transform', `translate(${(14 * c).toFixed(2)} 0)`, svg);
      set('padI', 'transform', `translate(${(7 * c).toFixed(2)} 0)`, svg);
      set('padO', 'transform', `translate(${(-7 * c).toFixed(2)} 0)`, svg);
      const fc = lerpColor('#cfe6ff', '#e5484d', clamp(s.pw[0], 0, 1));
      set('fl1', 'width', (38 + 14 * c).toFixed(2), svg); set('fl1', 'fill', fc); set('fl2', 'fill', fc);
      const hc = lerpColor('#aab4be', '#ff7a3c', clamp(s.heat, 0, 1));
      this.rotShapes.forEach(e => e.setAttribute('fill', hc));
      const fr = lerpColor('#6b5b4b', '#c2561b', clamp(s.heat * .8, 0, 1));
      set('fricI', 'fill', fr, svg); set('fricO', 'fill', fr, svg);
      const sp = s.v * s.r[0];
      flow('ventFlow', sp > 4, s.ang[0] * .25, svg); $('#ventFlow', svg).style.opacity = sp > 4 ? clamp(sp / 50, .2, 1).toFixed(2) : 0;
      flow('hoseFlow', s.pm > .05, t * 30, svg);
      set('faceRot', 'transform', `rotate(${(s.ang[0] % 360).toFixed(1)})`, svg);
      const rows = [[U('capPressD'), s.bar / 100, `${f0(s.bar)} bar`], [U('capClamp'), s.clamp / 24, `${f1(s.clamp)} kN`], [U('capTorque'), s.torque / 2300, `${f0(s.torque).toLocaleString('en-US')} N·m`], [U('capTemp'), (s.temp - 60) / 340, `${f0(s.temp)}°C`]];
      rows.forEach(([lb, fr2, val], k) => { $('#dl' + k, svg).textContent = lb; set('db' + k, 'width', (180 * clamp(fr2, 0, 1)).toFixed(1)); $('#dv' + k, svg).textContent = val; });
    },
  };

  Explainer.init({ modes: B.modes, scenes: [hydScene, discScene], ui: B.ui });
})();
