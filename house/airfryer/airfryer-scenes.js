/* 에어프라이어 주제 — 장면(sim/render)과 엔진 초기화 */
(function () {
  const { kf, lerpColor, clamp } = Explainer;
  const A = window.AIRFRYER;
  const $ = (s, r) => (r || document).querySelector(s);
  const frac = x => x - Math.floor(x);
  const lang = () => (window.SK && window.SK.lang) || 'ko';
  const U = k => A.ui[lang()][k];
  const set = (id, k, v, root) => { const e = $('#' + id, root); if (e) e.setAttribute(k, v); };
  const f0 = v => Math.round(v);
  const flow = (id, on, off, root, op) => { const e = $('#' + id, root); if (!e) return; e.style.opacity = on ? (op == null ? 1 : op) : 0; e.style.strokeDashoffset = (-off).toFixed(1); };

  /* ---------- 공통 상태 ---------- */
  function state(t, mode) {
    const g = mode === 'gentle', st = g ? 160 : 200, s = { mode, t, set: st };
    s.open = t >= 9 && t < 10.2;
    s.fanOn = (t > .5 && t < 9) || (t >= 10.2 && t < 19);
    const cook = t > .5 && t < 17 && !s.open;
    s.heatOn = cook && (t < 3.8 || frac(t * .8) < (g ? .45 : .62));
    s.air = kf([[0, 25], [.5, 25], [3.8, st], [9, st], [10.2, st - 40], [11.8, st], [17, st], [19, st - 70], [20, st - 85]], t);
    s.surf = g ? kf([[0, 25], [3.8, 50], [6, 95], [9, 118], [10.2, 112], [14, 138], [17, 145], [20, 140]], t)
               : kf([[0, 25], [3.8, 62], [6, 100], [7.5, 112], [9, 132], [10.2, 128], [12, 150], [17, 170], [20, 150]], t);
    s.core = g ? kf([[0, 22], [3.8, 26], [9, 58], [14, 82], [17, 90], [20, 92]], t) : kf([[0, 22], [3.8, 30], [9, 62], [17, 92], [20, 95]], t);
    s.b = g ? kf([[0, 0], [8, 0], [14, .35], [17, .5], [20, .5]], t) : kf([[0, 0], [6, 0], [9, .25], [12, .5], [17, .95], [20, .95]], t);
    s.dry = g ? kf([[0, 0], [5, 0], [17, 1]], t) : kf([[0, 0], [3.8, 0], [9, 1.2], [17, 2.2], [20, 2.2]], t);
    s.fanPh = Math.max(0, Math.min(t, 9) - .5) + Math.max(0, Math.min(t, 19) - 10.2);
    const ph = t < .5 ? ['대기', 'standing by'] : s.open ? ['서랍 열림', 'drawer open'] : t < 3.8 ? ['예열 중', 'preheating'] : t < 17 ? ['조리 중', 'cooking'] : ['식히는 중', 'cooling down'];
    s.phaseKo = ph[0]; s.phaseEn = ph[1];
    return s;
  }
  const T = { crisp: 20, gentle: 20 };
  const playLabel = { crisp: ['▶ 바삭 조리 재생', '▶ Play crisp cook'], gentle: ['▶ 속까지 조리 재생', '▶ Play cook-through'] };
  const pad2 = n => (n < 10 ? '0' : '') + n;

  /* =================== 장면 1: 내부 =================== */
  const insideScene = {
    id: 'inside', name: A.names.inside, parts: A.inside, steps: A.steps.inside, T, playLabel,
    setup(svg) {
      let f = '';
      for (let i = 0; i < 18; i++) {
        const cx = 340 + (i % 9) * 34 + (i < 9 ? 0 : 17), cy = 384 - Math.floor(i / 9) * 22 - (i % 3) * 4, rot = ((i * 47) % 60) - 30;
        f += `<g transform="translate(${cx} ${cy}) rotate(${rot})"><rect x="-28" y="-7" width="56" height="14" rx="5" fill="#f1db8a" stroke="#c9a85a" stroke-width="1"/></g>`;
      }
      $('#foodG', svg).innerHTML = f; this.sticks = [...$('#foodG', svg).querySelectorAll('rect')];
      let s = ''; for (let i = 0; i < 8; i++) s += `<circle r="4" fill="#fff" stroke="#b8c2cc" style="opacity:0"/>`;
      $('#steamG', svg).innerHTML = s; this.steam = [...$('#steamG', svg).children];
    },
    sim(t, mode) { return state(t, mode); },
    render(s, t, mode) {
      const svg = this.svg, on = s.fanOn, tint = .4 + .6 * clamp((s.air - 25) / (s.set - 25), 0, 1);
      const ph = s.fanPh;
      ['aA', 'aB', 'aC'].forEach((id, i) => { flow(id, on, ph * 70 + i * 11, svg, tint.toFixed(2)); $('#' + id, svg).style.stroke = lerpColor('#ffd24a', '#ff5a2e', clamp((s.air - 25) / (s.set - 25), 0, 1)); });
      flow('cIn', on, ph * 55, svg); flow('cOut', on, ph * 55, svg);
      const heat = s.heatOn ? 1 : (s.air > 60 && !s.open ? .15 : 0);
      set('coil', 'stroke', lerpColor('#8c97a3', '#ff4a1c', heat), svg);
      $('#coil', svg).style.filter = heat > .5 ? 'drop-shadow(0 0 4px #ff5a2e)' : 'none';
      set('fb0', 'transform', `scale(${Math.cos(ph * 38).toFixed(3)} 1)`, svg);
      set('fb1', 'transform', `scale(${Math.cos(ph * 38 + 1.57).toFixed(3)} 1)`, svg);
      set('bead', 'fill', lerpColor('#8c97a3', '#ff9a3c', clamp((s.air - 25) / 175, 0, 1)), svg);
      set('sw', 'fill', s.open ? '#d9822b' : '#46c36b', svg);
      const pull = kf([[8.6, 0], [9.2, 1], [10, 1], [10.6, 0]], t);
      set('plate', 'x', (664 + 28 * pull).toFixed(1), svg); set('handle', 'x', (680 + 28 * pull).toFixed(1), svg);
      const shake = (t > 9.3 && t < 9.9) ? 3 * Math.sin(t * 60) : 0;
      const col = lerpColor('#f1db8a', '#b5742e', s.b);
      this.sticks.forEach((r, i) => { r.setAttribute('fill', col); r.style.transform = `translateY(${(shake * ((i % 3) - 1)).toFixed(1)}px)`; });
      const oh = 2 + 12 * clamp((t - 4) / 13, 0, 1); set('oilP', 'height', oh.toFixed(1), svg); set('oilP', 'y', (432 - oh).toFixed(1), svg);
      this.steam.forEach((c, i) => {
        const u = frac(t * .5 + i / 8), vis = on ? clamp((s.surf - 85) / 35, 0, 1) * (1 - u) : 0;
        c.setAttribute('cx', (344 + i * 38 + 5 * Math.sin(t * 2 + i)).toFixed(1)); c.setAttribute('cy', (300 - u * 80).toFixed(1)); c.style.opacity = (vis * .75).toFixed(2);
      });
      const min = Math.max(0, Math.ceil((17 - t) * .75 - 1e-6));
      $('#disp', svg).textContent = t < .5 ? `${s.set}°C` : t < 3.8 ? `PRE ${f0(s.air)}°` : t < 17 ? `${s.set}° ${min}:00` : 'END';
    },
  };

  /* =================== 장면 2: 바삭함의 과학 =================== */
  const FX = 136, FY = 216, FW = 248, FH = 158;
  const crispScene = {
    id: 'crisp', name: A.names.crisp, parts: A.crisp, steps: A.steps.crisp, T, playLabel,
    setup(svg) {
      let s = `<rect x="30" y="54" width="490" height="436" rx="14" fill="#fff" stroke="#d8dee4"/>
        <text id="tSec" x="50" y="82" class="cap"></text>
        <path id="sf0" class="flow" d="M44 150H506" stroke="#ff8a3a" stroke-width="3"/><path id="sf1" class="flow" d="M44 168H506" stroke="#ff8a3a" stroke-width="3"/>
        <path id="sf2" class="flow" d="M44 440H506" stroke="#ff8a3a" stroke-width="3"/><path id="sf3" class="flow" d="M44 458H506" stroke="#ff8a3a" stroke-width="3"/>
        <rect id="fOut" x="110" y="190" width="300" height="210" rx="26" fill="#f2d98a" stroke="#b5873a" stroke-width="1.5"/>
        <rect id="dryL" x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="14" fill="#efd48a"/>
        <rect id="wetR" x="${FX}" y="${FY}" width="${FW}" height="${FH}" rx="14" fill="#f7ecc0"/><g id="dots"></g><g id="vap"></g>
        <g id="oil">`;
      for (let i = 0; i < 7; i++) s += `<circle cx="${150 + i * 36}" cy="188" r="3.4" fill="#f0c24a" opacity=".85"/>`;
      s += `</g>
        <rect x="446" y="200" width="16" height="200" rx="8" fill="#e7ebef" stroke="#b8c2cc"/><rect id="thS" x="449" y="400" width="10" height="0" fill="#a8611f"/>
        <rect x="480" y="200" width="16" height="200" rx="8" fill="#e7ebef" stroke="#b8c2cc"/><rect id="thC" x="483" y="400" width="10" height="0" fill="#5aa9e6"/>
        <text id="tSV" x="454" y="192" text-anchor="middle" font-size="11" font-weight="800" fill="#1f2a37"></text><text id="tCV" x="488" y="192" text-anchor="middle" font-size="11" font-weight="800" fill="#1f2a37"></text>
        <text id="tSL" x="454" y="416" text-anchor="middle" font-size="10.5" fill="#5a6572"></text><text id="tCL" x="488" y="416" text-anchor="middle" font-size="10.5" fill="#5a6572"></text>
        <!-- 마이야르 카드 -->
        <rect x="550" y="54" width="320" height="116" rx="12" fill="#fff" stroke="#d8dee4"/>
        <rect x="566" y="90" width="288" height="20" rx="4" fill="url(#mg)"/>
        <g id="mkr" transform="translate(566 112)"><polygon points="-6,12 6,12 0,0" fill="#1f2a37"/></g>
        <text id="tMA" x="566" y="140" font-size="10.5" fill="#5a6572"></text><text id="tMB" x="681" y="140" text-anchor="middle" font-size="10.5" fill="#5a6572"></text><text id="tMC" x="854" y="140" text-anchor="end" font-size="10.5" fill="#5a6572"></text>
        <text id="tMS" x="854" y="162" text-anchor="end" font-size="12" font-weight="800" fill="#1f2a37"></text>
        <!-- 비교 카드 -->
        <rect x="550" y="180" width="320" height="138" rx="12" fill="#fff" stroke="#d8dee4"/>
        <text id="tCmp" x="566" y="222" font-size="10.5" fill="#5a6572"></text>`;
      const rows = [['tO', 'capOil', 130, '#e5a93c', 'capFatA'], ['tA', 'capAir', 48, '#ff7a3c', 'capFatB'], ['tV', 'capOven', 14, '#8c97a3', 'capFatC']];
      rows.forEach((r, i) => {
        const y = 232 + i * 28;
        s += `<text id="${r[0]}n" x="566" y="${y + 10}" font-size="12" font-weight="700" fill="#1f2a37"></text><rect id="${r[0]}b" x="662" y="${y}" width="${r[2]}" height="14" rx="4" fill="${r[3]}"/><text id="${r[0]}f" x="${662 + r[2] + 6}" y="${y + 11}" font-size="9.5" fill="#5a6572"></text>`;
      });
      s += `<rect id="airHi" x="660" y="258" width="54" height="18" rx="5" fill="none" stroke="#ff7a3c" stroke-width="2"/>
        <!-- 그래프 카드 -->
        <rect x="550" y="328" width="320" height="162" rx="12" fill="#fff" stroke="#d8dee4"/>
        <line x1="580" y1="372" x2="580" y2="468" stroke="#b8c2cc"/><line x1="580" y1="468" x2="850" y2="468" stroke="#b8c2cc"/>
        <line x1="580" y1="424.4" x2="850" y2="424.4" stroke="#d8dee4" stroke-dasharray="3 4"/><text x="576" y="427" text-anchor="end" font-size="9" fill="#7b8794">100°</text>
        <path id="cvA" fill="none" stroke="#ff7a3c" stroke-width="2.4"/><path id="cvS" fill="none" stroke="#a8611f" stroke-width="2.4"/><path id="cvC" fill="none" stroke="#5aa9e6" stroke-width="2.4"/>
        <circle id="dA" r="3.6" fill="#ff7a3c"/><circle id="dS" r="3.6" fill="#a8611f"/><circle id="dC" r="3.6" fill="#5aa9e6"/>
        <text id="tTm" x="850" y="484" text-anchor="end" font-size="10" fill="#7b8794"></text>
        <text x="598" y="484" font-size="10" font-weight="700" fill="#ff7a3c" id="lgA"></text><text x="650" y="484" font-size="10" font-weight="700" fill="#a8611f" id="lgS"></text><text x="700" y="484" font-size="10" font-weight="700" fill="#5aa9e6" id="lgC"></text>`;
      $('#sDyn', svg).innerHTML = s;
      this.dotC = []; let d = '';
      for (let j = 0; j < 5; j++) for (let i = 0; i < 8; i++) {
        const cx = FX + 22 + i * 29.5, cy = FY + 20 + j * 29.5; d += `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="4.4" fill="#5aa9e6"/>`;
        this.dotC.push(Math.min(cx - FX, FX + FW - cx, cy - FY, FY + FH - cy));
      }
      $('#dots', svg).innerHTML = d; this.dots = [...$('#dots', svg).children];
      let v = ''; for (let i = 0; i < 8; i++) v += `<circle r="5" fill="#cfe9fb" stroke="#9bc3e3" style="opacity:0"/>`;
      $('#vap', svg).innerHTML = v; this.vap = [...$('#vap', svg).children];
      this.cache = {};
    },
    sim(t, mode) { return state(t, mode); },
    series(mode) {
      if (this.cache[mode]) return this.cache[mode];
      const a = [];
      for (let i = 0; i <= 80; i++) { const t = i * .25, s = state(t, mode); a.push([t, s.air, s.surf, s.core]); }
      return (this.cache[mode] = a);
    },
    render(s, t, mode) {
      const svg = this.svg, on = s.fanOn, ph = s.fanPh;
      ['sf0', 'sf1', 'sf2', 'sf3'].forEach((id, i) => { flow(id, on, ph * 60 + i * 9, svg, (.35 + .65 * clamp((s.air - 25) / (s.set - 25), 0, 1)).toFixed(2)); });
      set('fOut', 'fill', lerpColor('#f2d98a', '#a8611f', s.b), svg);
      set('dryL', 'fill', lerpColor('#efd48a', '#c48a3a', s.b * .8), svg);
      const D = clamp(s.dry * 18, 0, 70);
      set('wetR', 'x', FX + D); set('wetR', 'y', FY + D); set('wetR', 'width', Math.max(2, FW - 2 * D)); set('wetR', 'height', Math.max(2, FH - 2 * D), svg);
      this.dots.forEach((c, i) => c.setAttribute('opacity', clamp((this.dotC[i] - D) / 6, 0, 1).toFixed(2)));
      this.vap.forEach((c, i) => {
        const u = frac(t * .8 + i / 8), vis = on ? clamp((s.surf - 88) / 30, 0, 1) * (1 - u) : 0;
        c.setAttribute('cx', (150 + i * 31 + 4 * Math.sin(t * 3 + i)).toFixed(1)); c.setAttribute('cy', (186 - 44 * u).toFixed(1)); c.setAttribute('r', (4 + 3 * u).toFixed(1)); c.style.opacity = (vis * .8).toFixed(2);
      });
      const hs = 200 * clamp((s.surf - 20) / 200, 0, 1), hc = 200 * clamp((s.core - 20) / 200, 0, 1);
      set('thS', 'height', hs.toFixed(1), svg); set('thS', 'y', (400 - hs).toFixed(1), svg); set('thC', 'height', hc.toFixed(1), svg); set('thC', 'y', (400 - hc).toFixed(1), svg);
      $('#tSV', svg).textContent = `${f0(s.surf)}°`; $('#tCV', svg).textContent = `${f0(s.core)}°`;
      $('#tSL', svg).textContent = U('capSurf'); $('#tCL', svg).textContent = U('capCore'); $('#tSec', svg).textContent = U('capSec');
      set('mkr', 'transform', `translate(${(566 + 288 * clamp((s.surf - 100) / 100, 0, 1)).toFixed(1)} 112)`, svg);
      $('#tMA', svg).textContent = '100° ' + U('capMailA'); $('#tMB', svg).textContent = '140° ' + U('capMailB'); $('#tMC', svg).textContent = '200° ' + U('capMailC');
      $('#tMS', svg).textContent = `${U('capSurf')} ${f0(s.surf)}°C`;
      $('#tCmp', svg).textContent = U('capCmp');
      [['tO', 'capOil', 'capFatA'], ['tA', 'capAir', 'capFatB'], ['tV', 'capOven', 'capFatC']].forEach(r => { $('#' + r[0] + 'n', svg).textContent = U(r[1]); $('#' + r[0] + 'f', svg).textContent = U(r[2]); });
      $('#airHi', svg).style.opacity = (.6 + .4 * Math.sin(t * 4)).toFixed(2);
      /* 그래프 */
      const ser = this.series(mode), X = tt => 580 + 270 * tt / 20, Y = v => 468 - 96 * clamp(v / 220, 0, 1);
      const upto = ser.filter(p => p[0] <= t);
      const mk = k => upto.map((p, i) => (i ? 'L' : 'M') + X(p[0]).toFixed(1) + ' ' + Y(p[k]).toFixed(1)).join('') + `L${X(t).toFixed(1)} ${Y(k === 1 ? s.air : k === 2 ? s.surf : s.core).toFixed(1)}`;
      set('cvA', 'd', mk(1), svg); set('cvS', 'd', mk(2), svg); set('cvC', 'd', mk(3), svg);
      [['dA', s.air], ['dS', s.surf], ['dC', s.core]].forEach(r => { set(r[0], 'cx', X(t).toFixed(1), svg); set(r[0], 'cy', Y(r[1]).toFixed(1), svg); });
      $('#tTm', svg).textContent = U('capTime') + ' →'; $('#lgA', svg).textContent = U('capAirT'); $('#lgS', svg).textContent = U('capSurf'); $('#lgC', svg).textContent = U('capCore');
      const ft = $('#sDyn', svg); void ft;
    },
  };

  Explainer.init({ modes: A.modes, scenes: [insideScene, crispScene], ui: A.ui });
})();
