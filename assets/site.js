/* ============================================================
   세상의 모든 지식 / Everything, Explained — 사이트 공통 스크립트 (정적, 빌드 불필요)
   ▸ 모든 문구는 {ko, en} 두 언어로 작성합니다.
   ▸ 새 주제 추가: 아래 SITE.categories 에 항목만 추가 (README.md 참고)
   ▸ 언어: 오른쪽 위 한/EN 버튼, localStorage('sk-lang') 에 저장, ?lang=en 지원
   ============================================================ */
const SITE = {
  title:   { ko: '세상의 모든 지식', en: 'Everything, Explained' },
  tagline: { ko: '매일 쓰는 것들이 어떻게 동작하는지, 그림을 눌러 가며 알아가는 곳',
             en: 'Click through cutaway diagrams to learn how everyday things really work' },
  categories: [
    {
      id: 'house', icon: '🏠',
      title: { ko: '집', en: 'Home' },
      desc:  { ko: '매일 쓰지만 속을 들여다볼 일은 없는 집 안의 장치들.',
               en: 'Everyday devices around the house that we use daily but rarely look inside.' },
      topics: [
        { id: 'toilet', icon: '🚽', status: 'ready',
          title: { ko: '변기', en: 'Toilet' },
          desc:  { ko: '물을 내리면 왜 물이 빨려 내려가고, 어떻게 다시 차오를까? 단면도로 보는 사이펀의 원리.',
                   en: 'Why does the water get sucked down when you flush, and how does it refill? The siphon, shown in cross-section.' },
          tags:  { ko: ['배관', '사이펀', '부력', '피드백 제어'], en: ['Plumbing', 'Siphon', 'Buoyancy', 'Feedback control'] } },
        { id: 'furnace', icon: '🔥', status: 'ready',
          title: { ko: 'Furnace (가스 난방 + 에어컨)', en: 'Furnace (gas heat + AC)' },
          desc:  { ko: '겨울엔 따뜻한 바람, 여름엔 시원한 바람. 지하의 한 대 기계가 집 전체에 공기를 보내는 원리를 단면도와 집 전체 공기 흐름으로 봐요.',
                   en: 'Warm air in winter, cool air in summer. See how one basement machine moves air through the whole house, in a cutaway and a whole-house airflow view.' },
          tags:  { ko: ['난방', '냉방', '열교환기', '덕트', '필터', '냉매', '천연가스'], en: ['Heating', 'Cooling', 'Heat exchanger', 'Ducts', 'Filter', 'Refrigerant', 'Natural gas'] } },
        { id: 'fridge', icon: '🧊', status: 'ready',
          title: { ko: '냉장고', en: 'Refrigerator' },
          desc:  { ko: '차가움을 만드는 게 아니라 열을 퍼내는 기계. 압축기·응축기·증발기가 만드는 냉동 사이클과 성에를 녹이는 제상까지 단면도로 봐요.',
                   en: 'A machine that pumps heat out rather than making cold. See the compressor-condenser-evaporator cycle and the defrost that melts frost, in cutaway.' },
          tags:  { ko: ['냉동 사이클', '압축기', '증발기', '냉매', '제상', '열펌프'], en: ['Refrigeration cycle', 'Compressor', 'Evaporator', 'Refrigerant', 'Defrost', 'Heat pump'] } },
        { id: 'microwave', icon: '📡', status: 'ready',
          title: { ko: '전자레인지', en: 'Microwave oven' },
          desc:  { ko: '불도 뜨거운 판도 없이 음식이 데워지는 이유. 마그네트론이 만든 마이크로파가 물 분자를 흔들어 열을 내요. 턴테이블과 해동 모드까지 봐요.',
                   en: 'How food heats without flame or hot plate. Microwaves from the magnetron shake water molecules to make heat. Includes the turntable and defrost mode.' },
          tags:  { ko: ['전자레인지', '마이크로파', '마그네트론', '물 분자', '턴테이블', '해동', '고전압'], en: ['Microwave', 'Magnetron', 'Water molecules', 'Turntable', 'Defrost', 'High voltage'] } },
        { id: 'airfryer', icon: '🍟', status: 'ready',
          title: { ko: '에어프라이어', en: 'Air fryer' },
          desc:  { ko: '기름 없이 어떻게 바삭해질까? 히터와 팬이 만든 뜨거운 바람이 도는 길과, 음식 겉이 마르고 갈색이 되는 마이야르 반응을 봐요. 서랍을 열면 멈추는 안전 스위치도 있어요.',
                   en: 'How does food crisp without oil? Follow the hot air made by the heater and fan, and see how the surface dries and browns by the Maillard reaction. Includes the drawer safety switch.' },
          tags:  { ko: ['에어프라이어', '열풍', '대류', '마이야르 반응', '히터', '팬', '바삭함'], en: ['Air fryer', 'Hot air', 'Convection', 'Maillard reaction', 'Heater', 'Fan', 'Crispness'] } },
        { id: 'dishwasher', icon: '🍽️', status: 'ready',
          title: { ko: '식기세척기', en: 'Dishwasher' },
          desc:  { ko: '물을 채우고 데우고 뿌리고 비우고 말리는 일을 혼자 차례대로 해요. 스프레이 암이 도는 원리와 세제·온도·분사·시간이 오염을 떼어 내는 과학을 봐요.',
                   en: 'It fills, heats, sprays, drains and dries on its own, in order. See why spray arms rotate and how detergent, heat, spray and time lift soil off.' },
          tags:  { ko: ['식기세척기', '스프레이 암', '세제', '연수기', '린스 보조제', '시너 원', '응축 건조'], en: ['Dishwasher', 'Spray arm', 'Detergent', 'Water softener', 'Rinse aid', 'Sinner circle', 'Condensation drying'] } },
      ],
    },
    {
      id: 'car', icon: '🚗',
      title: { ko: '자동차', en: 'Cars' },
      desc:  { ko: '매일 타지만 보닛 속은 낯선 자동차. 엔진부터 브레이크까지 움직이는 부품을 따라가 봐요.',
               en: 'Cars we ride every day but rarely look inside. Follow the moving parts from the engine to the brakes.' },
      topics: [
        { id: 'engine', icon: '🔧', status: 'ready',
          title: { ko: '가솔린 엔진 (4행정)', en: 'Gasoline engine (4-stroke)' },
          desc:  { ko: '흡입 · 압축 · 폭발 · 배기. 피스톤이 오르내리며 어떻게 바퀴를 돌리는 힘을 만들까? 1기통 단면과 4기통 점화 순서로 봐요.',
                   en: 'Intake, compression, power, exhaust. How do pistons moving up and down make the force that turns the wheels? See a one-cylinder cutaway and the four-cylinder firing order.' },
          tags:  { ko: ['엔진', '피스톤', '크랭크축', '밸브', '점화', '4행정', '오토 사이클'], en: ['Engine', 'Piston', 'Crankshaft', 'Valves', 'Ignition', '4-stroke', 'Otto cycle'] } },
        { id: 'brake', icon: '🛑', status: 'ready',
          title: { ko: '브레이크 (유압 디스크)', en: 'Brakes (hydraulic disc)' },
          desc:  { ko: '페달을 밟은 힘이 오일을 타고 바퀴로 가서 패드가 로터를 조여요. 유압 계통과 캘리퍼 단면, 그리고 ABS가 어떻게 바퀴 잠김을 막는지 봐요.',
                   en: 'Foot force travels through fluid to the wheels, where pads squeeze the rotors. See the hydraulic system, the caliper cutaway and how ABS stops wheels from locking.' },
          tags:  { ko: ['브레이크', '디스크', '캘리퍼', '패드', '로터', '마스터 실린더', 'ABS', '유압'], en: ['Brakes', 'Disc', 'Caliper', 'Pads', 'Rotor', 'Master cylinder', 'ABS', 'Hydraulics'] } },
        { id: 'ev', icon: '⚡', status: 'ready',
          title: { ko: '전기차 구동계', en: 'EV drivetrain' },
          desc:  { ko: '배터리의 직류가 인버터와 모터를 거쳐 바퀴를 돌리고, 감속할 때는 거꾸로 전기를 되돌려 줘요. 3상 교류와 회전 자기장, 회생제동을 단면과 함께 봐요.',
                   en: 'DC from the battery passes through the inverter and motor to turn the wheels, and flows back when slowing down. See three-phase AC, the rotating field and regenerative braking in cutaway.' },
          tags:  { ko: ['전기차', '배터리', '인버터', '모터', '회전 자기장', '회생제동', '감속기'], en: ['EV', 'Battery', 'Inverter', 'Motor', 'Rotating field', 'Regenerative braking', 'Reducer'] } },
      ],
    },
    {
      id: 'city', icon: '🏙️',
      title: { ko: '도시·인프라', en: 'Cities & infrastructure' },
      desc:  { ko: '매일 쓰지만 땅 밑과 도시 뒤에 숨어 있는 시설들. 물이 우리 집에 오고 돌아가는 길부터 따라가 봐요.',
               en: 'Systems we use every day but that hide underground and behind the city. Start by following water to our homes and back.' },
      topics: [
        { id: 'water', icon: '🚰', status: 'ready',
          title: { ko: '상하수도 · 정수장', en: 'Water supply, sewers & treatment' },
          desc:  { ko: '흙탕물이 수돗물이 되는 정수장 단면과, 수돗물이 집에 오고 하수가 처리되어 강으로 돌아가는 도시의 물길을 따라가요. 평상시와 피크 시간을 비교해요.',
                   en: 'See inside a plant that turns muddy river water into tap water, then follow water to homes and sewage back to the river. Compare normal and peak hours.' },
          tags:  { ko: ['정수장', '응집', '침전', '여과', '염소 소독', '배수지', '수압', '하수처리', '활성슬러지'], en: ['Treatment plant', 'Coagulation', 'Sedimentation', 'Filtration', 'Chlorine', 'Reservoir', 'Water pressure', 'Wastewater', 'Activated sludge'] } },
      ],
    },
  ],
};

(function () {
  const me = document.currentScript;
  const ROOT = me.dataset.root || './';
  const PAGE = me.dataset.page || 'home';
  const CAT = me.dataset.category;
  const TOPIC = me.dataset.topic;

  /* ---------- 언어 상태 ---------- */
  const q = new URLSearchParams(location.search).get('lang');
  let stored = null; try { stored = localStorage.getItem('sk-lang'); } catch (e) {}
  let lang = [q, stored].find(v => v === 'ko' || v === 'en')
          || ((navigator.language || 'ko').toLowerCase().startsWith('ko') ? 'ko' : 'en');
  const listeners = [];
  const SK = window.SK = {
    get lang() { return lang; },
    onChange(fn) { listeners.push(fn); },
    set(l) {
      if (l === lang) return;
      lang = l; try { localStorage.setItem('sk-lang', l); } catch (e) {}
      document.documentElement.lang = l; paintToggle(); listeners.forEach(f => f(l));
    },
  };
  document.documentElement.lang = lang;

  const L = o => (o && typeof o === 'object' && !Array.isArray(o)) ? o[lang] : o;
  const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const cat = id => SITE.categories.find(c => c.id === id);
  const UI = {
    ko: { search: '주제 검색 (예: 변기, 사이펀, 부력)', none: '검색 결과가 없어요. 다른 단어로 찾아보세요.', more: '✨ 새로운 주제는 계속 추가돼요.',
          count: (c, t) => `지금까지 ${c}개 분야, ${t}개 주제`, soon: '준비 중', foot: '세상의 모든 지식 · 그림은 이해를 돕기 위한 모식도예요.', nav: '현재 위치', toggle: '언어 선택' },
    en: { search: 'Search topics (e.g. toilet, siphon, buoyancy)', none: 'No results. Try another word.', more: '✨ New topics are added regularly.',
          count: (c, t) => `${c} categor${c === 1 ? 'y' : 'ies'}, ${t} topic${t === 1 ? '' : 's'} so far`, soon: 'Coming soon', foot: 'Everything, Explained · Diagrams are simplified to aid understanding.', nav: 'Breadcrumb', toggle: 'Language' },
  };
  const U = () => UI[lang];

  /* ---------- 한/EN 버튼 (오른쪽 위 고정) ---------- */
  const st = document.createElement('style');
  st.textContent = `
    .sk-lang{position:fixed;top:6px;right:14px;z-index:100;display:flex;padding:3px;border-radius:999px;background:#fff;border:1px solid #e3e0d6;box-shadow:0 2px 8px rgba(31,42,55,.1);font:600 13px/1 "Pretendard","Noto Sans KR","Malgun Gothic",system-ui,sans-serif}
    .sk-lang button{border:0;background:transparent;color:#667385;padding:7px 12px;border-radius:999px;cursor:pointer;font:inherit}
    .sk-lang button[aria-pressed="true"]{background:#1d6fd6;color:#fff}
    .sk-lang button:not([aria-pressed="true"]):hover{background:#f1f4f8}
    .sk-bar{position:sticky;top:0;z-index:50;display:flex;gap:8px;align-items:center;flex-wrap:wrap;padding:8px 150px 8px 20px;min-height:42px;background:rgba(255,255,255,.92);backdrop-filter:blur(8px);border-bottom:1px solid #e3e0d6;font:14px/1.4 "Pretendard","Noto Sans KR","Malgun Gothic",system-ui,sans-serif;color:#667385}
    .sk-bar a{color:#1d6fd6;text-decoration:none;font-weight:600}.sk-bar a:hover{text-decoration:underline}.sk-bar b{color:#1f2a37}`;
  document.head.appendChild(st);
  const tg = document.createElement('div');
  tg.className = 'sk-lang'; tg.setAttribute('role', 'group');
  tg.innerHTML = '<button type="button" data-l="ko" lang="ko">한국어</button><button type="button" data-l="en" lang="en">English</button>';
  tg.addEventListener('click', e => { const b = e.target.closest('button'); if (b) SK.set(b.dataset.l); });
  document.body.appendChild(tg);
  function paintToggle() {
    tg.setAttribute('aria-label', U().toggle);
    tg.querySelectorAll('button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.l === lang)));
  }
  paintToggle();

  /* ---------- 주제 페이지: 경로 바만 주입 (본문은 주제 페이지가 직접 번역) ---------- */
  if (PAGE === 'topic') {
    const bar = document.createElement('nav'); bar.className = 'sk-bar';
    const paint = () => {
      const c = cat(CAT), t = c && c.topics.find(x => x.id === TOPIC);
      bar.setAttribute('aria-label', U().nav);
      bar.innerHTML = `<a href="${ROOT}index.html">🌍 ${esc(L(SITE.title))}</a><span>›</span><a href="${ROOT}${CAT}/index.html">${c ? c.icon + ' ' + esc(L(c.title)) : esc(CAT)}</a><span>›</span><b>${t ? esc(L(t.title)) : esc(TOPIC)}</b>`;
    };
    paint(); SK.onChange(paint);
    document.body.prepend(bar);
    return;
  }

  /* ---------- 홈 / 분야 ---------- */
  const app = document.getElementById('app');
  const foot = document.querySelector('footer');
  const total = () => SITE.categories.reduce((n, c) => n + c.topics.filter(t => t.status !== 'soon').length, 0);
  const topicCard = (c, t) => t.status === 'soon'
    ? `<div class="card soon"><div class="ic">${t.icon}</div><h3>${esc(L(t.title))}</h3><p>${esc(L(t.desc))}</p><span class="badge">${U().soon}</span></div>`
    : `<a class="card" href="${ROOT}${c.id}/${t.id}/index.html" data-q="${esc([L(t.title), L(t.desc), L(t.tags).join(' '), L(c.title), t.title.ko, t.title.en, t.tags.ko.join(' '), t.tags.en.join(' ')].join(' ').toLowerCase())}">
         <div class="ic">${t.icon}</div><h3>${esc(L(t.title))}</h3><p>${esc(L(t.desc))}</p>
         <div class="tags">${L(t.tags).map(x => `<span>${esc(x)}</span>`).join('')}</div></a>`;

  function filter(v) {
    let shown = 0;
    document.querySelectorAll('.cat').forEach(sec => {
      let n = 0;
      sec.querySelectorAll('a.card').forEach(a => { const ok = !v || a.dataset.q.includes(v); a.hidden = !ok; if (ok) n++; });
      sec.hidden = n === 0; shown += n;
    });
    const none = document.getElementById('none'); if (none) none.hidden = shown !== 0;
  }

  function render() {
    document.title = PAGE === 'home'
      ? `${L(SITE.title)} — ${L({ ko: '어떻게 동작하는지 그림으로 배우기', en: 'Learn how things work, visually' })}`
      : `${L(cat(CAT).title)} — ${L(SITE.title)}`;
    if (foot) foot.textContent = U().foot;
    if (PAGE === 'home') {
      const prev = document.getElementById('q') ? document.getElementById('q').value : '';
      app.innerHTML = `
        <section class="hero">
          <h1>🌍 ${esc(L(SITE.title))}</h1>
          <p>${esc(L(SITE.tagline))}</p>
          <input id="q" type="search" placeholder="${esc(U().search)}" aria-label="${esc(U().search)}" autocomplete="off" value="${esc(prev)}">
          <div class="count">${U().count(SITE.categories.length, total())}</div>
        </section>
        <div id="cats">${SITE.categories.map(c => `
          <section class="cat" data-cat="${c.id}">
            <div class="cat-head"><h2><a href="${ROOT}${c.id}/index.html">${c.icon} ${esc(L(c.title))}</a></h2><p>${esc(L(c.desc))}</p></div>
            <div class="grid">${c.topics.map(t => topicCard(c, t)).join('')}</div>
          </section>`).join('')}
        </div>
        <p class="empty" id="none" hidden>${U().none}</p>
        <p class="more">${U().more}</p>`;
      const qi = document.getElementById('q');
      qi.addEventListener('input', () => filter(qi.value.trim().toLowerCase()));
      filter(prev.trim().toLowerCase());
    } else {
      const c = cat(CAT);
      app.innerHTML = `
        <nav class="crumb" aria-label="${esc(U().nav)}"><a href="${ROOT}index.html">🌍 ${esc(L(SITE.title))}</a><span>›</span><b>${c.icon} ${esc(L(c.title))}</b></nav>
        <section class="hero small"><h1>${c.icon} ${esc(L(c.title))}</h1><p>${esc(L(c.desc))}</p></section>
        <div class="grid">${c.topics.map(t => topicCard(c, t)).join('')}</div>`;
    }
  }
  render(); SK.onChange(render);
})();
