/* ============================================================
   explainer.js — 인터랙티브 단면도 설명서 공용 엔진
   장면(scene, 탭) × 모드(mode, 예: 난방/냉방) × 타임라인 × 부품 패널 × 한/영
   주제 페이지는 Explainer.init({ modes, scenes, ui }) 만 호출합니다.
   문구는 모두 [한국어, English] 배열로 씁니다.
   ============================================================ */
(function () {
  'use strict';
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const NS = 'http://www.w3.org/2000/svg';

  /* ---------- 수학/애니메이션 도우미 (장면에서도 사용) ---------- */
  const EASE = { lin: u => u, io: u => .5 - .5 * Math.cos(Math.PI * u), out: u => 1 - (1 - u) * (1 - u), in: u => u * u };
  // 키프레임 보간: [[t, v, ease?], ...]
  function kf(a, t) {
    if (t <= a[0][0]) return a[0][1];
    for (let i = 1; i < a.length; i++) {
      if (t <= a[i][0]) {
        const [t0, v0] = a[i - 1], [t1, v1, e] = a[i];
        return v0 + (v1 - v0) * EASE[e || 'io']((t - t0) / (t1 - t0));
      }
    }
    return a[a.length - 1][1];
  }
  // 켜짐~꺼짐 구간의 누적 회전각 (가속/감속 포함, t 만으로 계산되어 스크럽해도 일관)
  function spin(t, on, off, rate, ramp = .8) {
    if (t <= on) return 0;
    const u = t - on; let a;
    if (u <= ramp) a = u * u / (2 * ramp);
    else if (t <= off) a = ramp / 2 + (t - on - ramp);
    else { a = ramp / 2 + Math.max(0, off - on - ramp); const v = Math.min(t - off, ramp); a += v - v * v / (2 * ramp); }
    return a * rate;
  }
  function wave(x0, x1, y, amp, ph, bottom) {
    let d = `M${x0} ${bottom} L${x0} ${(y + Math.sin(x0 * .09 + ph) * amp).toFixed(2)}`;
    for (let x = x0 + 6; x <= x1; x += 6) d += ` L${x} ${(y + Math.sin(x * .09 + ph) * amp).toFixed(2)}`;
    return d + ` L${x1} ${bottom} Z`;
  }
  const hex = c => [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16));
  function lerpColor(a, b, u) {
    u = clamp(u, 0, 1); const A = hex(a), B = hex(b);
    return '#' + A.map((v, i) => Math.round(v + (B[i] - v) * u).toString(16).padStart(2, '0')).join('');
  }

  /* ---------- 엔진 기본 문구 ---------- */
  const DEF = {
    ko: {
      prev: '◀ 이전', next: '다음 ▶', reset: '↺ 처음으로', prevTip: '이전 단계 (←)', nextTip: '다음 단계 (→)', resetTip: '처음으로',
      speed: '속도', showNames: '이름 표시', partsTitle: '부품 목록 — 눌러서 도면에서 찾아보기',
      play: '▶ 재생', pause: '⏸ 일시정지', resume: '▶ 계속', replay: '↺ 다시 보기', unit: '초',
      stepHead: (i, n) => `지금 일어나는 일 · ${i}/${n}단계`, partHead: (n, o) => `부품 ${n} · ${o}`,
      secRole: '하는 일', secHow: '어떻게 작동할까?', secTrouble: '고장 나면? · 알아두면 좋은 점', secRelated: '같이 보면 좋은 부품',
      liveNow: '지금 상태 →', goDetail: '자세히 보러 가기 →',
      empty: '<div class="big">👆</div><p style="margin-top:8px"><b>부품을 눌러 보세요.</b><br>도면의 번호 원이나 부품, 아래 목록을 누르면 하는 일 · 작동 원리 · 고장 났을 때 증상을 볼 수 있어요. 재생 중에 눌러 보면 <b>지금 이 부품이 어떤 상태인지</b>도 실시간으로 보여 줘요.</p>',
    },
    en: {
      prev: '◀ Prev', next: 'Next ▶', reset: '↺ Restart', prevTip: 'Previous step (←)', nextTip: 'Next step (→)', resetTip: 'Restart',
      speed: 'Speed', showNames: 'Show names', partsTitle: 'Parts list — click to find it in the diagram',
      play: '▶ Play', pause: '⏸ Pause', resume: '▶ Resume', replay: '↺ Replay', unit: 's',
      stepHead: (i, n) => `What's happening now · step ${i}/${n}`, partHead: (n, o) => `Part ${n} · ${o}`,
      secRole: 'What it does', secHow: 'How does it work?', secTrouble: 'When it breaks · Good to know', secRelated: 'Related parts',
      liveNow: 'Right now →', goDetail: 'See it in detail →',
      empty: '<div class="big">👆</div><p style="margin-top:8px"><b>Click a part.</b><br>Click a numbered circle, a part of the diagram, or the list below to see what it does, how it works, and what goes wrong when it fails. Click one while it is playing to see <b>its state in real time</b>.</p>',
    },
  };

  function init(cfg) {
    const { scenes, modes } = cfg;
    let LANG = (window.SK && window.SK.lang) || 'ko';
    const L = x => Array.isArray(x) ? x[LANG === 'ko' ? 0 : 1] : x;
    const ui = k => { const v = cfg.ui && cfg.ui[LANG] && cfg.ui[LANG][k]; return v !== undefined ? v : DEF[LANG][k]; };

    let scene = scenes[0], mode = modes[0].id;
    let t = 0, playing = false, speed = 1, lastTs = 0, selected = null, stepIdx = -1;
    const PM = {};
    scenes.forEach(sc => sc.parts.forEach(p => { PM[p.id] = p; p._sc = sc; }));
    const Tmax = () => scene.T[mode];
    const steps = () => scene.steps[mode];
    const LBL = {};
    const pdata = p => ({
      n: p.n, name: L(p.name), other: p.name[LANG === 'ko' ? 1 : 0], short: L(p.short || p.name), zone: L(p.zone), role: L(p.role), how: L(p.how),
      trouble: L(p.trouble), safety: p.safety ? L(p.safety) : '', principle: L(p.principle) || [], lbl: p.lbl ? L(p.lbl) : '',
    });

    /* ---------- 부품 연결: 번호 원, 라벨, 클릭 ---------- */
    scenes.forEach(sc => {
      sc.root = $(`.scene[data-scene="${sc.id}"]`);
      sc.svg = $('svg', sc.root);
      sc.parts.forEach(p => {
        const g = $('#p-' + p.id, sc.svg), host = p.mkIn ? $('#' + p.mkIn, sc.svg) : g;
        if (!g) { console.warn('missing part group', p.id); return; }
        if (p.lead) {
          const ln = document.createElementNS(NS, 'path');
          ln.setAttribute('d', `M${p.lead[0].join(' ')} L${p.lead[1].join(' ')}`);
          ln.setAttribute('stroke', '#4b5a68'); ln.setAttribute('stroke-width', '1.2'); ln.setAttribute('fill', 'none');
          ln.style.pointerEvents = 'none'; host.appendChild(ln);
        }
        const mk = document.createElementNS(NS, 'g'); mk.setAttribute('class', 'mk');
        mk.innerHTML = `<circle cx="${p.m[0]}" cy="${p.m[1]}" r="${String(p.n).length > 1 ? 10.5 : 9.5}"/><text x="${p.m[0]}" y="${p.m[1] + .5}">${p.n}</text>`;
        host.appendChild(mk);
        if (p.l) {
          const tx = document.createElementNS(NS, 'text');
          tx.setAttribute('class', 'lbl' + (p.water ? ' onwater' : '')); tx.setAttribute('x', p.l.x); tx.setAttribute('y', p.l.y);
          tx.setAttribute('text-anchor', p.l.a || 'start'); tx.textContent = L(p.lbl);
          LBL[p.id] = tx; host.appendChild(tx);
        }
        g.addEventListener('click', e => { e.stopPropagation(); select(p.id); });
        g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(p.id); } });
        g.addEventListener('mouseenter', () => chipHover(p.id, true));
        g.addEventListener('mouseleave', () => chipHover(p.id, false));
      });
      sc.svg.addEventListener('click', () => select(null));
      if (sc.setup) sc.setup(sc.svg);
    });

    /* ---------- UI 조립 ---------- */
    const tabsEl = $('#sceneTabs'), segEl = $('#modeSeg');
    function renderTabs() {
      if (tabsEl) tabsEl.innerHTML = scenes.map(sc => `<button role="tab" data-scene="${sc.id}" aria-selected="${sc === scene}">${L(sc.name)}</button>`).join('');
      if (segEl) segEl.innerHTML = modes.map(m => `<button data-mode="${m.id}" aria-pressed="${m.id === mode}">${L(m.label)}</button>`).join('');
    }
    if (tabsEl) tabsEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setScene(b.dataset.scene); });
    if (segEl) segEl.addEventListener('click', e => { const b = e.target.closest('button'); if (b) setMode(b.dataset.mode); });

    function renderChips() {
      $('#partChips').innerHTML = scene.parts.map(p => `<button class="chip" data-id="${p.id}"><b>${p.n}</b>${L(p.short || p.name)}</button>`).join('');
      $$('#partChips .chip').forEach(c => c.classList.toggle('sel', c.dataset.id === selected));
    }
    $('#partChips').addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) select(b.dataset.id); });
    $('#partChips').addEventListener('mouseover', e => { const b = e.target.closest('.chip'); if (b) groupOf(b.dataset.id).classList.add('hover'); });
    $('#partChips').addEventListener('mouseout', e => { const b = e.target.closest('.chip'); if (b) groupOf(b.dataset.id).classList.remove('hover'); });
    const groupOf = id => $('#p-' + id, PM[id]._sc.svg);
    function chipHover(id, on) { const c = $(`#partChips .chip[data-id="${id}"]`); if (c) c.classList.toggle('hover', on); }

    function renderStepbar() {
      $('#stepbar').innerHTML = steps().map((st, i) => `<button data-step="${i}" title="${L(st.title)}">${i + 1}</button>`).join('');
    }
    $('#stepbar').addEventListener('click', e => { const b = e.target.closest('button'); if (b) jump(steps()[+b.dataset.step].t); });

    const chipHTML = id => { const p = PM[id]; return `<button class="chip" data-go="${id}"><b>${p.n}</b>${L(p.short || p.name)}</button>`; };
    function renderStepCard(i) {
      const st = steps()[i];
      $('#stepCard').innerHTML = `<h3>${ui('stepHead')(i + 1, steps().length)}</h3><div class="progress"><i id="prog"></i></div>
        <h2>${L(st.title)}</h2><p>${L(st.text)}</p><div class="chips">${st.focus.map(chipHTML).join('')}</div>`;
    }
    function renderPartCard() {
      const el = $('#partCard');
      if (!selected) { el.innerHTML = `<div class="empty">${ui('empty')}</div>`; return; }
      const p = PM[selected], d = pdata(p);
      el.innerHTML = `<h3>${ui('partHead')(d.n, d.other)}</h3><h2>${d.name}</h2>
        <div><span class="tag">${d.zone}</span>${d.principle.map(x => `<span class="tag pr">${x}</span>`).join('')}</div>
        <div class="sec"><h4>${ui('secRole')}</h4><p>${d.role}</p></div>
        <div class="sec"><h4>${ui('secHow')}</h4><p>${d.how}</p></div>
        <div class="live" id="live"></div>
        <div class="sec"><h4>${ui('secTrouble')}</h4><p>${d.trouble}</p></div>
        ${d.safety ? `<div class="safety">⚠️ ${d.safety}</div>` : ''}
        ${p.related && p.related.length ? `<div class="sec"><h4>${ui('secRelated')}</h4><div class="chips">${p.related.map(chipHTML).join('')}</div></div>` : ''}
        ${p.goto ? `<button class="btn go" data-goscene="${p.goto.scene}" data-gopart="${p.goto.part || ''}">${L(p.goto.label || ui('goDetail'))}</button>` : ''}`;
      updateLive();
    }
    document.addEventListener('click', e => {
      const b = e.target.closest('[data-go]'); if (b) { e.stopPropagation(); select(b.dataset.go); return; }
      const g = e.target.closest('[data-goscene]'); if (g) setScene(g.dataset.goscene, g.dataset.gopart || null);
    });
    function updateLive() {
      if (!selected) return; const el = $('#live'); if (!el) return;
      const r = PM[selected].live ? PM[selected].live(scene.sim(t, mode), mode) : null;
      el.innerHTML = r ? ui('liveNow') + ' ' + L(r) : '';
      el.hidden = !r;
    }

    /* ---------- 상태 전환 ---------- */
    function select(id) {
      selected = id;
      $$('.part').forEach(g => g.classList.toggle('active', id && g.id === 'p-' + id));
      $$('#partChips .chip').forEach(c => c.classList.toggle('sel', c.dataset.id === id));
      renderPartCard();
    }
    function resetTime() { t = 0; playing = false; stepIdx = -1; }
    function setScene(id, partId) {
      scene = scenes.find(s => s.id === id) || scene;
      scenes.forEach(s => { s.root.hidden = s !== scene; });
      resetTime(); renderTabs(); renderChips(); renderStepbar(); select(partId && PM[partId] && PM[partId]._sc === scene ? partId : null);
      $('#scrub').max = Tmax(); setPlayLabel(); frame();
    }
    function setMode(id) {
      mode = id; resetTime(); renderTabs(); renderStepbar();
      $('#scrub').max = Tmax(); document.body.dataset.mode = mode; setPlayLabel(); renderPartCard(); frame();
    }
    function jump(tt) { t = clamp(tt, 0, Tmax()); frame(); }
    const stepOf = tt => { let k = 0; steps().forEach((st, i) => { if (tt >= st.t - 1e-6) k = i; }); return k; };

    function setPlayLabel() {
      const pl = scene.playLabel && scene.playLabel[mode];
      const first = pl ? L(pl) : ui('play');
      $('#btnPlay').textContent = playing ? ui('pause') : (t >= Tmax() - .01 ? ui('replay') : (t > .01 ? ui('resume') : first));
    }
    function applyStatic() {
      document.documentElement.lang = LANG;
      if (cfg.ui && cfg.ui[LANG] && cfg.ui[LANG].title) document.title = cfg.ui[LANG].title;
      $$('[data-i]').forEach(e => { const v = ui(e.dataset.i); if (v !== undefined) e.textContent = v; });
      $$('[data-ih]').forEach(e => { const v = ui(e.dataset.ih); if (v !== undefined) e.innerHTML = v; });
      $$('[data-t]').forEach(e => { e.title = ui(e.dataset.t); });
    }

    /* ---------- 프레임 ---------- */
    function frame() {
      const s = scene.sim(t, mode);
      scene.render(s, t, mode);
      const i = stepOf(t);
      if (i !== stepIdx) {
        stepIdx = i; renderStepCard(i);
        $$('.part', scene.svg).forEach(g => g.classList.remove('focus'));
        steps()[i].focus.forEach(id => { const g = groupOf(id); if (g) g.classList.add('focus'); });
        $$('#stepbar button').forEach((b, k) => { b.classList.toggle('on', k === i); b.classList.toggle('done', k < i); });
      }
      const pr = $('#prog'); if (pr) pr.style.width = (t / Tmax() * 100).toFixed(1) + '%';
      $('#scrub').value = t; $('#tlabel').textContent = t.toFixed(1) + ' / ' + Tmax() + ui('unit');
      updateLive();
    }
    function loop(ts) {
      if (playing) {
        t += Math.min(.05, (ts - lastTs) / 1000) * speed;
        if (t >= Tmax()) { t = Tmax(); playing = false; setPlayLabel(); }
      }
      frame(); lastTs = ts; requestAnimationFrame(loop);
    }
    function togglePlay() { if (!playing && t >= Tmax() - .01) t = 0; playing = !playing; setPlayLabel(); }

    $('#btnPlay').addEventListener('click', togglePlay);
    $('#btnReset').addEventListener('click', () => { playing = false; t = 0; setPlayLabel(); });
    $('#btnPrev').addEventListener('click', () => { const i = stepOf(t); jump(steps()[(t - steps()[i].t > .3) ? i : Math.max(0, i - 1)].t); setPlayLabel(); });
    $('#btnNext').addEventListener('click', () => { jump(steps()[Math.min(steps().length - 1, stepOf(t) + 1)].t); setPlayLabel(); });
    $('#scrub').addEventListener('input', e => { playing = false; t = +e.target.value; setPlayLabel(); });
    $('#speedBox').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; speed = +b.dataset.s; $$('#speedBox button').forEach(x => x.classList.toggle('on', x === b)); });
    $('#chkLabels').addEventListener('change', e => scenes.forEach(sc => sc.svg.classList.toggle('hide-labels', !e.target.checked)));
    document.addEventListener('keydown', e => {
      if (e.target.matches('input,textarea')) return;
      if (e.key === ' ' && !e.target.closest('.part,button')) { e.preventDefault(); togglePlay(); }
      else if (e.key === 'ArrowRight') $('#btnNext').click();
      else if (e.key === 'ArrowLeft') $('#btnPrev').click();
      else if (e.key === 'Escape') select(null);
    });

    function setLang(l) {
      LANG = l; applyStatic(); renderTabs(); renderChips(); renderStepbar();
      scenes.forEach(sc => sc.parts.forEach(p => { if (LBL[p.id]) LBL[p.id].textContent = L(p.lbl); }));
      if (scene.onLang) scene.onLang(LANG);
      scenes.forEach(sc => { if (sc.onLang) sc.onLang(LANG); });
      stepIdx = -1; renderPartCard(); setPlayLabel(); frame();
    }
    if (window.SK) window.SK.onChange(setLang);

    // 시작
    scenes.forEach(s => { s.root.hidden = s !== scene; });
    document.body.dataset.mode = mode;
    applyStatic(); renderTabs(); renderChips(); renderStepbar(); renderPartCard();
    $('#scrub').max = Tmax(); setPlayLabel(); frame();
    if (scene.onLang) scenes.forEach(sc => sc.onLang && sc.onLang(LANG));
    requestAnimationFrame(loop);
    return { get lang() { return LANG; }, select, setScene, setMode, jump, get t() { return t; } };
  }

  window.Explainer = { init, kf, spin, wave, lerpColor, clamp, EASE, NS };
})();
