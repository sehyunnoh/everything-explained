/* 에어프라이어 주제 데이터 — 모든 문구는 [한국어, English] 순서 배열입니다. */
window.AIRFRYER = (function () {
  const f0 = v => Math.round(v);
  const ui = {
    ko: {
      title: '에어프라이어는 어떻게 동작할까? — 인터랙티브 단면도',
      h1: '🍟 에어프라이어는 어떻게 동작할까?',
      sub: '기름에 튀기지 않는데 왜 바삭해질까요? 작은 상자 속에서 뜨거운 바람이 빙글빙글 도는 길을 따라가 봐요. 부품을 눌러 가며 알아보세요.',
      lead: '🍟 이 페이지는 <b>서랍형 바스켓 에어프라이어</b>를 기준으로 했어요. <b>내부 단면</b> 탭에서는 히터와 팬이 만든 열풍이 음식을 지나 돌아오는 길을, <b>바삭함의 과학</b> 탭에서는 음식 속에서 수분이 마르고 갈색이 되는 이유를 봐요. <b>🍟 바삭(200°C)</b>과 <b>🍗 속까지(160°C)</b>를 비교해 보세요. 제품마다 세부 구조는 달라요.',
      foot: '도면은 이해를 돕기 위해 단순화한 모식도예요(수치는 일반적인 근삿값이고 제품마다 달라요). 작동 중에는 서랍과 배기구가 매우 뜨거워요. 화상에 주의하고 배기구를 막지 마세요. · 키보드: 스페이스(재생/정지), ←/→(단계 이동), Esc(선택 해제)',
      capSec: '감자튀김 한 조각의 단면', capSurf: '표면', capCore: '속', capAirT: '공기', capMail: '마이야르 반응(갈변)', capMailA: '수분 증발', capMailB: '갈변 시작', capMailC: '진한 갈색',
      capCmp: '열이 음식에 전해지는 속도 (상대적 비교)', capOil: '기름 튀김', capAir: '에어프라이어', capOven: '일반 오븐', capFatA: '기름 많이 흡수', capFatB: '기름 아주 조금', capFatC: '기름 없이',
      capCurve: '온도 변화', capTime: '시간', capHotAir: '뜨거운 바람', capWet: '촉촉한 속', capDry: '마른 겉', capHint: '식힘', capPre: '예열', capEnd: '끝',
    },
    en: {
      title: 'How Does an Air Fryer Work? — Interactive Cutaway',
      h1: '🍟 How does an air fryer work?',
      sub: 'It does not fry in oil, so why does food turn crisp? Follow the hot air as it circles inside a small box. Click the parts to explore.',
      lead: '🍟 This page is based on a <b>drawer-type basket air fryer</b>. The <b>Inside the fryer</b> tab follows the hot air made by the heater and fan as it passes the food and returns; the <b>Science of crispness</b> tab shows why moisture dries out and the surface browns. Compare <b>🍟 Crisp (200°C)</b> with <b>🍗 Cook through (160°C)</b>. Details differ between products.',
      foot: 'This is a simplified schematic (numbers are typical approximations and vary by model). The drawer and exhaust vent get very hot during use. Watch for burns and never block the vents. · Keyboard: Space (play/pause), ←/→ (steps), Esc (deselect)',
      capSec: 'Cross-section of one fry', capSurf: 'Surface', capCore: 'Core', capAirT: 'Air', capMail: 'Maillard reaction (browning)', capMailA: 'drying', capMailB: 'browning', capMailC: 'deep brown',
      capCmp: 'How fast heat reaches the food (relative)', capOil: 'Deep frying', capAir: 'Air fryer', capOven: 'Plain oven', capFatA: 'soaks up oil', capFatB: 'little oil', capFatC: 'no oil',
      capCurve: 'Temperatures', capTime: 'Time', capHotAir: 'Hot air', capWet: 'Moist inside', capDry: 'Dry outside', capHint: 'Cooling', capPre: 'Preheat', capEnd: 'End',
    },
  };
  const modes = [
    { id: 'crisp', label: ['🍟 바삭 (200°C)', '🍟 Crisp (200°C)'] },
    { id: 'gentle', label: ['🍗 속까지 (160°C)', '🍗 Cook through (160°C)'] },
  ];
  const names = { inside: ['내부 단면', 'Inside the fryer'], crisp: ['바삭함의 과학', 'Science of crispness'] };

  /* ---------- 장면 1: 내부 ---------- */
  const inside = [
    { id: 'panel', n: 1, m: [796, 116], l: { x: 818, y: 112, a: 'start' }, lbl: ['제어 패널', 'Control panel'],
      name: ['제어 패널 (온도·시간)', 'Control panel (temperature & time)'], short: ['제어 패널', 'Control panel'], zone: ['앞면 위쪽', 'Upper front'],
      role: ['온도와 시간을 정하고 히터·팬을 켜고 끄는 두뇌예요.', 'The brain that sets temperature and time and switches the heater and fan.'],
      how: ['다이얼이나 터치 버튼으로 설정한 온도·시간을 제어 기판이 기억해요. 센서가 알려 주는 공기 온도가 설정 온도보다 낮으면 히터를 켜고, 높으면 끄는 일을 반복해서 온도를 유지해요(온·오프 제어). 시간이 다 되면 히터는 먼저 끄고 팬은 잠시 더 돌려서 식혀요.', 'The control board remembers the temperature and time set by dial or touch buttons. It switches the heater on when the air sensor reads below the setpoint and off when above, over and over, to hold the temperature (on–off control). When time is up it turns the heater off first and lets the fan run a little longer to cool things.'],
      trouble: ['"예열" 표시가 계속되거나 온도가 안 오르면 히터·센서 문제일 수 있어요. 에러 코드는 보통 센서 연결 불량이에요.', 'If preheat never finishes or the temperature will not rise, the heater or sensor may be at fault. Error codes are often a poor sensor connection.'],
      principle: [['온·오프 제어', '피드백'], ['On–off control', 'Feedback']], related: ['sensor', 'heater', 'switch'],
      live: s => [`${s.mode === 'gentle' ? '160' : '200'}°C 설정 · ${s.phaseKo} · 공기 약 <b>${f0(s.air)}°C</b>`, `Set ${s.mode === 'gentle' ? '160' : '200'}°C · ${s.phaseEn} · air about <b>${f0(s.air)}°C</b>`] },

    { id: 'switch', n: 2, m: [642, 446], l: { x: 700, y: 450, a: 'start' }, lbl: ['서랍 안전 스위치', 'Drawer safety switch'], lead: [[652, 447], [696, 449]],
      name: ['서랍 안전 스위치', 'Drawer safety switch'], short: ['안전 스위치', 'Safety switch'], zone: ['서랍 아래', 'Under the drawer'],
      role: ['서랍이 완전히 닫혀 있을 때만 전기가 흐르게 하는 스위치예요.', 'A switch that lets power flow only when the drawer is fully closed.'],
      how: ['서랍을 빼면 작은 마이크로스위치가 눌림이 풀려서 히터와 팬 회로가 끊겨요. 다시 밀어 넣으면 이어져요. 중간에 음식을 흔들려고 서랍을 열 때 뜨거운 바람이 얼굴로 나오거나 히터에 손이 닿는 사고를 막아 줘요. 팬이 멈추는 모습을 화면의 서랍을 여는 구간(9~10초)에서 볼 수 있어요.', 'When the drawer is pulled out, a small microswitch is released and cuts the heater and fan circuit; pushing it back reconnects it. It prevents hot air blowing at your face or a hand touching the heater when you open the drawer to shake the food. The fan stops visibly during the drawer-open window (9–10 s).'],
      trouble: ['서랍이 덜 닫히면 스위치가 안 눌려서 아예 안 켜져요. 서랍 가이드에 음식 부스러기가 끼면 그렇게 돼요.', 'A half-closed drawer will not press the switch and the unit will not start; crumbs in the guide rail often cause this.'],
      safety: ['서랍을 연 직후에도 내부와 바스켓은 매우 뜨거워요.', 'Right after opening, the inside and basket are still very hot.'],
      principle: [['인터록', '안전 회로'], ['Interlock', 'Safety circuit']], related: ['drawer', 'panel'],
      live: s => s.open ? ['<b>열림</b> — 전원이 끊겨서 히터와 팬이 멈췄어요', '<b>Open</b> — power is cut; heater and fan stopped'] : ['<b>닫힘</b> — 회로가 이어져 있어요', '<b>Closed</b> — circuit complete'] },

    { id: 'motor', n: 3, m: [490, 90], l: { x: 490, y: 28, a: 'middle' }, lbl: ['팬 모터', 'Fan motor'], lead: [[490, 80], [490, 38]],
      name: ['팬 모터', 'Fan motor'], short: ['팬 모터', 'Fan motor'], zone: ['본체 위쪽', 'Top of the unit'],
      role: ['위쪽에서 팬을 빠르게 돌리는 모터예요. 열풍을 만드는 힘의 근원이에요.', 'The motor at the top that spins the fan fast; the source of the airflow.'],
      how: ['축 한 개로 아래의 팬과 연결돼 있어요. 모터도 열이 나서, 본체 옆 흡기구로 들어온 시원한 바깥 공기가 모터를 식히고 위쪽 배기구로 나가요(별도의 냉각 바람). 보통 분당 수천 번 회전해요.', 'A single shaft joins it to the fan below. The motor also makes heat, so cool outside air entering through a side intake passes over it and leaves through the top vent (a separate cooling airflow). It typically spins several thousand times a minute.'],
      trouble: ['모터에서 이상한 소리나 타는 냄새가 나면 바로 중단해요. 기름 연기가 모터 쪽으로 들어가지 않게 바스켓을 자주 닦아요.', 'Stop at once if the motor makes strange noises or a burning smell. Clean the basket often so grease smoke does not reach the motor.'],
      principle: [['전동기', '냉각'], ['Electric motor', 'Cooling']], related: ['fan', 'vent'],
      live: s => s.fanOn ? ['<b>회전 중</b>', '<b>Spinning</b>'] : ['<b>멈춤</b>', '<b>Stopped</b>'] },

    { id: 'fan', n: 4, m: [490, 134], l: { x: 566, y: 114, a: 'start' }, lbl: ['순환 팬', 'Circulation fan'], lead: [[499, 130], [560, 117]],
      name: ['순환 팬', 'Circulation fan'], short: ['순환 팬', 'Fan'], zone: ['히터 위', 'Above the heater'],
      role: ['공기를 히터 쪽으로 밀어 내려보내고, 돌아온 공기를 다시 빨아들이는 팬이에요.', 'Pushes air down past the heater and draws the returning air back in.'],
      how: ['팬은 가운데로 공기를 빨아들이고 바깥쪽 아래로 밀어 내려요. 이 바람이 히터를 지나며 뜨거워져서 음식 위로 세게 쏟아져요. 일반 오븐은 공기가 거의 그냥 있지만, 에어프라이어는 이 강한 바람 덕분에 같은 온도에서도 음식 표면에 열이 훨씬 빨리 전해져요(강제 대류).', 'The fan draws air in at its center and pushes it outward and down. This air heats as it passes the heater and pours hard over the food. A plain oven\'s air hardly moves, but the strong airflow here moves heat to the food\'s surface much faster at the same temperature (forced convection).'],
      trouble: ['날개에 기름때가 쌓이면 바람이 약해지고 연기가 나요. 가볍고 얇은 종이나 호일이 날려서 팬이나 히터에 닿으면 위험해요.', 'Grease on the blades weakens the airflow and can smoke. Light paper or foil can blow up into the fan or heater, which is dangerous.'],
      principle: [['강제 대류', '송풍'], ['Forced convection', 'Air circulation']], related: ['motor', 'heater', 'duct'],
      live: s => s.fanOn ? ['<b>열풍을 순환시키는 중</b>', '<b>Circulating the hot air</b>'] : ['<b>멈춤</b> — 서랍이 열려 있어요', '<b>Stopped</b> — the drawer is open'] },

    { id: 'heater', n: 5, m: [352, 160], l: { x: 250, y: 164, a: 'end' }, lbl: ['히터(발열 코일)', 'Heating coil'], lead: [[343, 160], [256, 163]],
      name: ['히터 (발열 코일)', 'Heating element (coil)'], short: ['히터', 'Heater'], zone: ['팬 아래', 'Below the fan'],
      role: ['전기를 열로 바꿔서 지나가는 공기를 200°C 안팎으로 달구는 코일이에요.', 'A coil that turns electricity into heat to bring the passing air to around 200°C.'],
      how: ['니크롬(니켈-크롬) 합금선이 전기 저항 때문에 달아올라 붉게 빛나요(약 1,200~1,800W). 팬이 보내는 공기가 코일 사이를 지나며 열을 가져가요. 센서가 설정 온도에 도달했다고 알리면 히터가 꺼졌다가, 온도가 내려가면 다시 켜져서 온도를 유지해요.', 'A nichrome (nickel–chromium) wire heats up from electrical resistance and glows red (about 1,200–1,800 W). Air pushed by the fan carries the heat away as it passes between the turns. When the sensor reports the setpoint is reached the heater switches off and comes back on as the air cools, holding the temperature.'],
      trouble: ['코일에 기름이 튀어 눌어붙으면 연기와 냄새가 나요. 코일이 끊어지면 팬은 도는데 음식이 안 익어요.', 'Splattered grease burning onto the coil makes smoke and smell. A broken coil leaves the fan running but the food uncooked.'],
      safety: ['코일은 전원을 끈 뒤에도 한동안 매우 뜨거워요.', 'The coil stays very hot for a while after switching off.'],
      principle: [['저항 가열(줄 열)', '온·오프 제어'], ['Resistive (Joule) heating', 'On–off control']], related: ['fan', 'sensor'],
      live: s => s.heatOn ? [`<b>가열 중</b> (코일이 붉게 달아올라요)`, `<b>Heating</b> (the coil glows red)`] : ['<b>꺼짐</b>', '<b>Off</b>'] },

    { id: 'duct', n: 6, m: [306, 300], l: { x: 250, y: 304, a: 'end' }, lbl: ['열풍 순환로', 'Air return channel'], lead: [[297, 300], [256, 303]],
      name: ['열풍 순환로', 'Hot-air circulation path'], short: ['순환로', 'Air path'], zone: ['바스켓 옆 틈', 'Gap beside the basket'],
      role: ['음식을 지나간 바람이 위로 되돌아가는 길이에요.', 'The route by which air that has passed the food returns upward.'],
      how: ['열풍은 위에서 아래로 음식을 지나 바스켓의 구멍으로 빠져나온 뒤, 서랍 벽과 바스켓 사이의 좁은 틈을 타고 올라가 팬으로 돌아와요. 같은 뜨거운 공기가 계속 돌기 때문에 열이 낭비되지 않고, 작은 공간이 빨리 달궈져요. 일부 공기는 수증기와 함께 배기구로 빠져요.', 'Hot air flows down over the food, leaves through the basket\'s holes, then climbs the narrow gap between the drawer wall and the basket back to the fan. Because the same hot air keeps circling, heat is not wasted and the small space heats fast. Some air leaves with steam through the vent.'],
      trouble: ['바스켓에 음식을 가득 채우면 바람이 지나갈 틈이 없어서 눅눅하고 덜 익어요. 한 겹으로 널리 펴는 게 좋아요.', 'Overfilling the basket leaves no room for air so food turns soggy and underdone. Spread it in a single layer.'],
      principle: [['순환 대류', '열 재활용'], ['Circulating convection', 'Heat recycling']], related: ['fan', 'basket'],
      live: s => s.fanOn ? ['<b>열풍이 한 바퀴 도는 중</b>', '<b>Hot air going round</b>'] : ['<b>정지</b>', '<b>Stopped</b>'] },

    { id: 'food', n: 7, m: [480, 352], l: { x: 480, y: 454, a: 'middle' }, lbl: ['음식 (감자튀김)', 'Food (fries)'], lead: [[480, 361], [480, 442]],
      name: ['음식', 'Food'], short: ['음식', 'Food'], zone: ['바스켓 안', 'In the basket'],
      role: ['열풍을 맞아 겉이 마르고 갈색이 되면서 익는 음식이에요.', 'The food that cooks as the hot air dries its surface and browns it.'],
      how: ['뜨거운 바람이 음식 겉의 수분을 증발시켜서 표면이 마르고 바삭해져요. 표면이 100°C를 넘으면 마이야르 반응(갈변)이 일어나서 고소한 색과 향이 생겨요. 속은 겉의 열이 전도로 천천히 전해져서 익어요. 그래서 한 번 정도 흔들어 서로 맞닿은 면에도 바람이 닿게 해 주면 고르게 돼요.', 'Hot air evaporates moisture from the surface, which dries and crisps. Once the surface is above 100°C the Maillard reaction (browning) starts, giving color and flavor. The inside cooks as heat slowly conducts in from the surface, so shaking once lets air reach the touching sides for even results.'],
      trouble: ['수분이 많은 음식은 증기가 많이 나서 겉이 덜 바삭해요. 냉동식품은 얼음 때문에 처음엔 눅눅해질 수 있어요. 너무 진한 갈색은 탄 것이라서 피해요.', 'Very watery food gives off lots of steam and crisps less. Frozen food can start soggy because of ice. Deep brown is burnt, so avoid it.'],
      principle: [['대류 열전달', '마이야르 반응', '열전도'], ['Convective heat transfer', 'Maillard reaction', 'Conduction']], related: ['basket', 'duct'],
      goto: { scene: 'crisp', part: 'crust', label: ['음식 속에서 일어나는 일 보기 →', 'See what happens inside the food →'] },
      live: s => [`겉 <b>${f0(s.surf)}°C</b> · 속 <b>${f0(s.core)}°C</b> · 갈변 <b>${f0(s.b * 100)}%</b>`, `Surface <b>${f0(s.surf)}°C</b> · core <b>${f0(s.core)}°C</b> · browning <b>${f0(s.b * 100)}%</b>`] },

    { id: 'basket', n: 8, m: [322, 360], l: { x: 250, y: 364, a: 'end' }, lbl: ['구멍 난 바스켓', 'Perforated basket'], lead: [[313, 360], [256, 363]],
      name: ['구멍 난 바스켓', 'Perforated basket'], short: ['바스켓', 'Basket'], zone: ['서랍 안', 'Inside the drawer'],
      role: ['음식을 받치고, 구멍으로 바람이 통하게 하는 망이에요.', 'Holds the food while its holes let air through.'],
      how: ['바닥과 옆면에 구멍이 뚫려 있어서 위에서 내려온 뜨거운 바람이 음식 사이를 지나 아래로 빠져요. 음식에서 나온 기름과 수분은 바스켓 아래 서랍 바닥에 떨어져 고여요. 그래서 음식이 기름에 잠기지 않고 바람만 맞아요. 바스켓 표면은 달라붙지 않게 논스틱 코팅이 돼 있어요.', 'Holes in the floor and sides let the hot air that comes down pass through the food and out. Drippings and moisture fall into the drawer beneath so food does not sit in them and only meets the air. The basket has a non-stick coating.'],
      trouble: ['금속 도구로 긁으면 코팅이 벗겨져요. 쓰고 나서 바로 닦아야 기름이 굳지 않아요.', 'Metal utensils scratch the coating. Wash soon after use before grease hardens.'],
      principle: [['통풍', '배액'], ['Airflow', 'Drainage']], related: ['food', 'drawer', 'duct'],
      live: s => [`바스켓 구멍으로 열풍이 통과 중`, `Hot air passing through the basket holes`] },

    { id: 'sensor', n: 9, m: [352, 216], l: { x: 250, y: 222, a: 'end' }, lbl: ['온도 센서', 'Temperature sensor'], lead: [[343, 214], [256, 221]],
      name: ['온도 센서와 과열 방지', 'Temperature sensor & overheat protection'], short: ['온도 센서', 'Temperature sensor'], zone: ['조리실 위쪽', 'Top of the cooking chamber'],
      role: ['공기가 얼마나 뜨거운지 재서 제어부에 알려 주는 센서예요.', 'Measures how hot the air is and tells the controller.'],
      how: ['보통 NTC 서미스터를 써요. 온도가 오르면 저항이 크게 줄어드는 소자라서 저항값으로 온도를 알 수 있어요. 제어부는 이 값을 보고 히터를 켜고 꺼요. 센서가 고장 나도 안전하도록 일정 온도를 넘으면 전기를 영구히 끊는 열 퓨즈(또는 바이메탈 스위치)도 따로 들어 있어요.', 'Usually an NTC thermistor, a part whose resistance drops sharply as it warms, so its resistance reveals temperature. The controller uses it to switch the heater. As a backup, a separate thermal fuse (or bimetal switch) permanently cuts power above a set temperature in case the sensor fails.'],
      trouble: ['센서에 기름이 묻으면 온도를 잘못 읽어요. 열 퓨즈가 끊기면 수리해야 해요.', 'Grease on the sensor makes it misread. A blown thermal fuse requires repair.'],
      principle: [['서미스터', '이중 안전장치'], ['Thermistor', 'Redundant safety']], related: ['heater', 'panel'],
      live: s => [`공기 <b>${f0(s.air)}°C</b> 측정 중`, `Reading air at <b>${f0(s.air)}°C</b>`] },

    { id: 'drawer', n: 10, m: [672, 340], l: { x: 700, y: 336, a: 'start' }, lbl: ['서랍 · 손잡이', 'Drawer & handle'],
      name: ['서랍과 손잡이', 'Drawer & handle'], short: ['서랍', 'Drawer'], zone: ['본체 앞', 'Front of the unit'],
      role: ['바스켓을 담고 앞으로 빼내는 서랍이에요.', 'The drawer that holds the basket and slides out the front.'],
      how: ['바스켓이 서랍 안에 들어 있어요. 손잡이를 잡고 빼서 음식을 넣거나 흔들 수 있어요. 서랍 바닥에는 음식에서 떨어진 기름이 고여요. 서랍 앞판은 단열돼서 상대적으로 덜 뜨겁지만 손잡이 말고는 만지지 않는 게 좋아요.', 'The basket sits in the drawer. Pull the handle to load food or shake it. Drippings collect on the drawer floor. The front is insulated and cooler but still best touched only by the handle.'],
      trouble: ['서랍 바닥에 기름이 많이 고이면 연기가 나요. 물을 조금 넣고 쓰기도 하지만 설명서를 따라야 해요.', 'A lot of oil on the drawer floor can smoke. Some people add a little water, but follow the manual.'],
      safety: ['서랍을 열 때 뜨거운 증기와 기름이 튈 수 있어요. 얼굴을 멀리하세요.', 'Hot steam and oil can spit when opening; keep your face back.'],
      principle: [['단열', '배액 받침'], ['Insulation', 'Drip tray']], related: ['switch', 'basket'],
      live: s => s.open ? ['<b>서랍을 빼서 흔드는 중</b>', '<b>Drawer pulled out and shaken</b>'] : ['<b>닫혀 있음</b>', '<b>Closed</b>'] },

    { id: 'vent', n: 11, m: [276, 92], l: { x: 250, y: 96, a: 'end' }, lbl: ['흡기 · 배기구', 'Air vents'],
      name: ['흡기구와 배기구', 'Intake & exhaust vents'], short: ['흡기·배기구', 'Vents'], zone: ['본체 옆·위', 'Side and top'],
      role: ['모터와 전자부품을 식히고, 수증기를 내보내는 통풍구예요.', 'Vents that cool the motor and electronics and let steam out.'],
      how: ['옆면 흡기구로 시원한 바깥 공기가 들어와 모터를 식힌 뒤 위쪽 배기구로 나가요. 조리실 안의 수증기와 일부 열풍도 배기구로 새 나가서, 바람이 나오는 곳은 뜨거워요. 이 통로가 막히면 모터와 전자부품이 과열돼요.', 'Cool outside air enters at a side intake, cools the motor, and leaves through the top vent. Steam and some hot air from the cooking chamber also escape by the vent, so it blows hot. If these paths are blocked, the motor and electronics overheat.'],
      trouble: ['벽에 바싹 붙이면 배기구가 막혀요. 뒷면·옆면을 10cm 이상 띄워 놓으세요.', 'Pushed against a wall the exhaust is blocked. Keep 10 cm or more of space behind and beside it.'],
      safety: ['배기구에서 나오는 바람은 매우 뜨거워요. 손을 대지 마세요.', 'The exhaust air is very hot; keep hands away.'],
      principle: [['공기 냉각', '증기 배출'], ['Air cooling', 'Steam venting']], related: ['motor'],
      live: s => s.fanOn ? ['<b>바깥 공기가 모터를 식히는 중</b>', '<b>Outside air is cooling the motor</b>'] : ['<b>정지</b>', '<b>Stopped</b>'] },
  ];

  /* ---------- 장면 2: 바삭함의 과학 ---------- */
  const crisp = [
    { id: 'hotair', n: 1, m: [60, 160], l: { x: 76, y: 130, a: 'start' }, lbl: ['뜨거운 바람', 'Hot air'], lead: [[62, 151], [74, 134]],
      name: ['뜨거운 바람 (강제 대류)', 'Hot air (forced convection)'], short: ['뜨거운 바람', 'Hot air'], zone: ['음식 둘레', 'Around the food'],
      role: ['음식 표면에 열을 빠르게 건네주고 수분을 걷어 가는 바람이에요.', 'The air that hands heat to the food surface quickly and carries moisture away.'],
      how: ['음식 표면 바로 위에는 움직이지 않는 얇은 공기층(경계층)이 있어서 열이 잘 통과하지 못해요. 센 바람이 이 층을 얇게 깎아 내면 열이 훨씬 빨리 전달돼요. 또 표면에서 나온 수증기를 바람이 바로 치워 줘서 계속 마르고 표면 온도가 올라가요.', 'Right at the food\'s surface sits a thin still layer of air (the boundary layer) that blocks heat. Strong airflow thins this layer so heat transfers much faster. The air also sweeps away the water vapor leaving the surface, so the surface keeps drying and heating.'],
      trouble: ['바람이 약하거나 음식이 겹쳐 있으면 경계층이 두꺼워지고 증기가 머물러서 눅눅해져요.', 'With weak airflow or overlapping food, the boundary layer stays thick and steam lingers, leaving it soggy.'],
      principle: [['경계층', '대류 열전달'], ['Boundary layer', 'Convective heat transfer']], related: ['crust', 'compare'],
      goto: { scene: 'inside', part: 'fan', label: ['바람을 만드는 팬 보기 →', 'See the fan that makes it →'] },
      live: s => s.fanOn ? [`열풍 <b>${f0(s.air)}°C</b>로 표면에 열을 전달 중`, `Hot air at <b>${f0(s.air)}°C</b> handing heat to the surface`] : ['<b>바람이 멈췄어요</b>', '<b>The air has stopped</b>'] },

    { id: 'crust', n: 2, m: [124, 300], l: { x: 108, y: 424, a: 'start' }, lbl: ['마르는 겉', 'Drying surface'], lead: [[124, 309], [124, 412]],
      name: ['겉이 마르는 층 (수분 증발)', 'Drying surface layer (evaporation)'], short: ['마르는 겉', 'Drying surface'], zone: ['음식 표면', 'Food surface'],
      role: ['표면의 물이 증발해 사라지면서 단단하고 바삭한 껍질이 만들어지는 곳이에요.', 'Where surface water evaporates and a firm, crisp crust forms.'],
      how: ['감자는 약 80%가 물이에요. 표면의 물이 끓어서 증기로 날아가면(파란 점이 사라져요) 그 자리에 마른 층이 생기고 점점 안쪽으로 번져요. 물이 있는 동안 표면은 100°C 이상 올라가지 못하지만(증발이 열을 빼앗아서), 마르고 나면 온도가 쑥 올라가요. 마른 층이 바삭함의 정체예요.', 'A potato is about 80% water. As surface water boils off into steam (the blue dots vanish), a dry layer forms and creeps inward. While water remains the surface cannot rise much above 100°C because evaporation steals the heat, but once dry its temperature shoots up. That dry layer is the crispness.'],
      trouble: ['겉이 마르기 전에 속이 익으면 질겨요. 그래서 높은 온도로 빨리 겉을 말리는 게 바삭함의 비결이에요.', 'If the inside cooks before the surface dries the result is chewy. A hot, fast surface dry is the secret to crispness.'],
      principle: [['증발 냉각', '수분 이동'], ['Evaporative cooling', 'Moisture transport']], related: ['hotair', 'maillard', 'core'],
      live: s => [`마른 층 두께 약 <b>${f0(s.dry * 10) / 10}</b> mm · 표면 <b>${f0(s.surf)}°C</b>`, `Dry layer about <b>${f0(s.dry * 10) / 10}</b> mm thick · surface <b>${f0(s.surf)}°C</b>`] },

    { id: 'core', n: 3, m: [330, 330], l: { x: 262, y: 296, a: 'middle' }, lbl: ['촉촉한 속', 'Moist core'],
      name: ['촉촉한 속 (열전도로 익음)', 'Moist core (cooked by conduction)'], short: ['촉촉한 속', 'Moist core'], zone: ['음식 안쪽', 'Inside the food'],
      role: ['바람이 직접 닿지 않아서 겉의 열이 천천히 전해져 익는 부분이에요.', 'The part air cannot reach, cooked as heat slowly conducts in from outside.'],
      how: ['음식 속은 물이 많아서 온도가 100°C 근처에서 더 오르지 않아요(물이 증기로 바뀌며 열을 써요). 열은 겉에서 속으로 전도로 전해지고 이 속도는 느려요. 그래서 속이 다 익을 때쯤 겉이 알맞게 갈색이 되도록 온도와 시간을 맞춰요. 속이 가진 수분이 겉으로 올라와 겉을 다시 눅눅하게 하기도 해요.', 'The core is full of water and cannot rise much past 100°C as water turns to steam, using up heat. Heat conducts inward slowly. Time and temperature are balanced so the core finishes about when the surface browns right. Moisture from inside can also wick back out and soften the crust.'],
      trouble: ['얇게 썰수록 속이 빨리 익어 겉과 속이 맞아요. 두꺼운 감자는 낮은 온도로 먼저 속을 익히고 마지막에 높은 온도로 겉을 바삭하게 해요.', 'Thinner pieces let the core cook as fast as the surface. Thick pieces are cooked through at low temperature first, then crisped at a high temperature.'],
      principle: [['열전도', '잠열'], ['Conduction', 'Latent heat']], related: ['crust', 'curve'],
      live: s => [`속 온도 <b>${f0(s.core)}°C</b> (식품 안전 기준 약 75°C 이상)`, `Core temperature <b>${f0(s.core)}°C</b> (about 75°C or more is safe)`] },

    { id: 'oilrole', n: 4, m: [366, 214], l: { x: 392, y: 178, a: 'start' }, lbl: ['소량의 기름', 'A little oil'], lead: [[368, 205], [388, 182]],
      name: ['소량의 기름이 하는 일', 'What a little oil does'], short: ['소량의 기름', 'A little oil'], zone: ['음식 표면', 'Food surface'],
      role: ['표면을 얇게 덮어서 열을 고르게 전하고 맛과 색을 돕는 기름이에요.', 'A thin coat that spreads heat evenly and helps flavor and color.'],
      how: ['한두 스푼의 기름이나 스프레이를 표면에 얇게 바르면 바람의 열이 기름막을 통해 표면 전체에 고르게 전해져요. 기름은 물보다 훨씬 높은 온도(200°C 이상)를 견뎌서 표면이 마른 뒤 온도가 올라갈 때 갈변을 돕고, 겉이 거칠어지지 않게 해 줘요. 기름은 튀길 때처럼 음식 속으로 많이 스며들지 않아요.', 'A spoon or spray of oil thinly coating the surface helps the air\'s heat spread evenly over it. Oil tolerates temperatures far above water (over 200°C), so it supports browning once the surface is dry and keeps the outside from turning rough. It does not soak into the food the way deep frying does.'],
      trouble: ['기름이 너무 많으면 서랍에서 연기가 나요. 기름이 적으면 표면이 푸석푸석해져요. 이미 기름기가 많은 음식(닭날개 등)은 따로 바르지 않아도 돼요.', 'Too much oil smokes in the drawer; too little leaves a dusty surface. Fatty food such as chicken wings needs none added.'],
      principle: [['열 전달 매질', '고온 안정성'], ['Heat-transfer medium', 'High-temperature stability']], related: ['maillard', 'compare'],
      live: s => [`기름막이 표면을 고르게 가열 중`, `The oil film is heating the surface evenly`] },

    { id: 'maillard', n: 5, m: [852, 76], l: { x: 566, y: 76, a: 'start' }, lbl: ['마이야르 반응', 'Maillard reaction'],
      name: ['마이야르 반응 (갈변)', 'Maillard reaction (browning)'], short: ['마이야르 반응', 'Maillard reaction'], zone: ['표면 온도 140°C 이상', 'Surface above 140°C'],
      role: ['음식 표면이 갈색이 되고 고소한 향이 나게 하는 화학 반응이에요.', 'The chemistry that turns the surface brown and gives it a toasty smell.'],
      how: ['단백질을 이루는 아미노산과 당이 약 140°C 이상의 건조한 열에서 반응해서 갈색 색소와 수백 가지 향 성분을 만들어요. 표면에 물이 있는 동안에는 100°C 근처에서 멈춰서 일어나지 못해요. 그래서 먼저 말려야 갈색이 돼요. 온도가 높고 마를수록 더 빠르고 진해져요(색 띠 위 표시가 표면 온도를 따라 움직여요).', 'Amino acids from proteins and sugars react in dry heat above about 140°C, making brown pigments and hundreds of flavor compounds. While water is on the surface it stays near 100°C and the reaction cannot happen, which is why the surface must dry first. Higher temperature and dryness make it faster and darker (the marker on the strip follows the surface temperature).'],
      trouble: ['너무 오래 하면 탄 맛이 나고 감자·곡물류에서는 아크릴아마이드 같은 물질이 늘어요. 황금빛 갈색에서 멈추는 게 좋아요.', 'Overdoing it tastes burnt and in potatoes and grains increases substances such as acrylamide. Stop at golden brown.'],
      principle: [['비효소적 갈변', '화학 반응 속도'], ['Non-enzymatic browning', 'Reaction rate']], related: ['crust', 'oilrole'],
      live: s => [`표면 <b>${f0(s.surf)}°C</b> · ${s.surf < 100 ? '수분이 마르는 중' : s.surf < 140 ? '곧 갈변 시작' : '갈변 중'}`, `Surface <b>${f0(s.surf)}°C</b> · ${s.surf < 100 ? 'still drying' : s.surf < 140 ? 'browning soon' : 'browning'}`] },

    { id: 'compare', n: 6, m: [852, 202], l: { x: 566, y: 202, a: 'start' }, lbl: ['열 전달 속도 비교', 'Heat-transfer comparison'],
      name: ['튀김·에어프라이어·오븐 비교', 'Deep fry vs air fryer vs oven'], short: ['세 방식 비교', 'Comparison'], zone: ['요리 방식', 'Cooking methods'],
      role: ['같은 온도라도 열을 전하는 매질에 따라 속도가 크게 달라요.', 'At the same temperature the heat-carrying medium changes speed enormously.'],
      how: ['기름은 공기보다 열을 전하는 능력이 훨씬 커요. 그래서 기름 튀김은 아주 빨리 익고 겉이 바삭하지만 기름을 흡수해요. 일반 오븐은 공기가 거의 안 움직여서 느려요(대류 오븐은 팬을 달아서 좀 더 빨라요). 에어프라이어는 작은 공간에서 센 바람을 돌려서 그 중간쯤의 빠른 속도를 내고 기름은 거의 안 써요. 막대 길이는 대략의 상대적 크기를 보여 줘요.', 'Oil carries heat far better than air, so deep frying cooks very fast and crisps but soaks up oil. A plain oven has barely moving air and is slow (a convection oven adds a fan and is faster). An air fryer circulates strong airflow in a small space for a speed in between and uses almost no oil. Bar lengths are rough relative sizes.'],
      trouble: ['에어프라이어가 튀김과 똑같은 맛이 나지 않는 이유는 기름의 열 전달 속도와 고온 기름 속에서 일어나는 반응이 다르기 때문이에요.', 'An air fryer does not taste quite like frying because oil\'s heat-transfer speed and the reactions in hot oil differ.'],
      principle: [['열전달 계수', '매질 비교'], ['Heat-transfer coefficient', 'Medium comparison']], related: ['hotair', 'oilrole'],
      live: s => [`지금은 에어프라이어 모드 — 공기 <b>${f0(s.air)}°C</b>`, `Air fryer mode now — air at <b>${f0(s.air)}°C</b>`] },

    { id: 'curve', n: 7, m: [852, 350], l: { x: 566, y: 350, a: 'start' }, lbl: ['온도 그래프', 'Temperature graph'],
      name: ['온도 변화 그래프', 'Temperature graph'], short: ['온도 그래프', 'Temperature graph'], zone: ['시간에 따른 변화', 'Change over time'],
      role: ['공기, 음식 표면, 음식 속의 온도가 시간에 따라 어떻게 변하는지 보여 줘요.', 'Shows how air, food surface and food core temperatures change over time.'],
      how: ['주황색은 공기, 갈색은 표면, 파란색은 속이에요. 공기는 예열로 빨리 오르고, 표면은 따라 올라가다가 물이 마르면서 다시 크게 올라가요. 속은 100°C 근처에서 천천히 올라가요. 9~10초의 틈은 서랍을 열고 흔드는 동안 온도가 잠깐 내려가는 모습이에요.', 'Orange is air, brown is the surface and blue is the core. Air jumps up during preheat, the surface follows and then climbs again once it dries, and the core creeps up near 100°C. The dip at 9–10 s is the temperature falling while the drawer is open for shaking.'],
      trouble: ['서랍을 자주 열면 온도가 계속 떨어져서 오래 걸려요.', 'Opening the drawer often lets the temperature keep falling, so it takes longer.'],
      principle: [['열 전달 시간 지연', '그래프 읽기'], ['Thermal lag', 'Reading graphs']], related: ['core', 'crust'],
      live: s => [`공기 <b>${f0(s.air)}°C</b> · 겉 <b>${f0(s.surf)}°C</b> · 속 <b>${f0(s.core)}°C</b>`, `Air <b>${f0(s.air)}°C</b> · surface <b>${f0(s.surf)}°C</b> · core <b>${f0(s.core)}°C</b>`] },
  ];

  /* ---------- 단계 ---------- */
  const step = (t, title, text, focus) => ({ t, title, text, focus });
  const steps = {
    inside: {
      crisp: [
        step(0, ['① 음식을 넣고 서랍을 닫아 설정한다', '① Load food, close the drawer, set it'], ['바스켓에 음식을 한 겹으로 펴 넣고 서랍을 닫으면 안전 스위치가 눌려요. 패널에서 200°C와 시간을 정하고 시작해요.', 'Spread the food in a single layer, close the drawer so the safety switch presses, then set 200°C and a time on the panel.'], ['panel', 'switch', 'drawer']),
        step(0.6, ['② 모터와 히터가 켜진다', '② Motor and heater switch on'], ['모터가 팬을 돌리기 시작하고 히터 코일이 붉게 달아올라요. 옆의 흡기구로 시원한 바깥 공기가 모터를 식혀요.', 'The motor starts the fan and the coil glows red. Cool outside air entering at the side vent cools the motor.'], ['motor', 'fan', 'heater', 'vent']),
        step(2, ['③ 열풍이 한 바퀴 돈다', '③ Hot air circulates'], ['팬이 공기를 아래로 밀면 히터를 지나며 뜨거워지고, 음식 위로 쏟아져서 바스켓 구멍으로 빠져요. 서랍 옆 틈으로 되돌아 올라와 다시 팬으로 들어가요.', 'The fan pushes air down; it heats past the coil, pours over the food, leaves through the basket holes and rises up the side gap to the fan again.'], ['fan', 'duct']),
        step(3.8, ['④ 센서가 온도를 지킨다', '④ The sensor holds the temperature'], ['공기가 200°C에 닿으면 센서가 알리고 제어부가 히터를 껐다 켰다 하며 온도를 유지해요. 히터 코일이 번갈아 빨갛게 됐다가 식는 걸 보세요.', 'When the air reaches 200°C the sensor reports and the controller cycles the heater on and off to hold it. Watch the coil alternately glow and fade.'], ['sensor', 'heater', 'panel']),
        step(5.5, ['⑤ 겉이 마르고 갈색이 된다', '⑤ The surface dries and browns'], ['열풍이 음식 겉의 수분을 날려 보내고, 표면이 140°C 가까이 오르면 갈변이 시작돼요. 음식의 색이 점점 진해지는 걸 보세요.', 'The airflow carries off surface moisture and once the surface nears 140°C it begins to brown. Watch the food darken.'], ['food', 'basket']),
        step(9, ['⑥ 서랍을 열어 한 번 흔든다', '⑥ Pull the drawer and shake once'], ['중간에 서랍을 빼서 흔들어요. 서랍이 열리는 순간 안전 스위치가 전원을 끊어서 팬과 히터가 멈춰요(코일이 식고 팬이 멈추는 걸 보세요). 맞닿아 있던 면이 바람을 맞을 수 있게 돼요.', 'Midway the drawer is pulled out and shaken. The moment it opens the safety switch cuts power so the fan and heater stop (watch the coil cool and the fan halt). Faces that were touching now meet the airflow.'], ['drawer', 'switch', 'fan']),
        step(11, ['⑦ 다시 닫으면 이어서 조리한다', '⑦ Close it and cooking resumes'], ['서랍을 닫으면 회로가 이어지고 열풍이 금세 회복돼요. 이제 골고루 마르고 갈색이 돼요.', 'Closing the drawer completes the circuit and the hot air recovers quickly. Now everything dries and browns evenly.'], ['food', 'duct']),
        step(17, ['⑧ 끝나면 히터가 꺼지고 팬이 식힌다', '⑧ At the end the heater stops and the fan cools'], ['시간이 다 되면 히터가 먼저 꺼지고, 팬은 잠시 더 돌면서 내부를 식혀요. 서랍과 배기구는 그래도 한동안 뜨거우니 조심하세요.', 'When time ends the heater stops first and the fan runs a little longer to cool the inside. The drawer and vent stay hot for a while, so be careful.'], ['vent', 'motor', 'fan']),
      ],
      gentle: [
        step(0, ['① 160°C로 설정한다', '① Set 160°C'], ['속까지 익히는 요리나 재가열은 낮은 온도로 해요. 서랍을 닫고 160°C를 설정해요.', 'Cooking through or reheating uses a lower temperature. Close the drawer and set 160°C.'], ['panel', 'drawer']),
        step(2, ['② 열풍이 순환한다', '② Hot air circulates'], ['팬과 히터가 같은 방식으로 돌지만 공기 온도는 160°C까지만 올라가요.', 'The fan and heater work the same way, but the air only reaches 160°C.'], ['fan', 'heater', 'duct']),
        step(5, ['③ 속까지 천천히 익는다', '③ Heat creeps to the center'], ['표면 온도가 낮아서 갈변은 덜하고, 열이 속으로 전도되며 속이 익어요. 두꺼운 닭고기나 생선에 알맞아요.', 'With a lower surface temperature there is less browning while heat conducts to the center. It suits thick chicken or fish.'], ['food', 'sensor']),
        step(9, ['④ 중간에 한 번 흔든다', '④ Shake once midway'], ['서랍을 열면 안전 스위치가 전원을 끊어요. 흔든 다음 닫으면 다시 이어져요.', 'Opening the drawer makes the safety switch cut power; shake and close to continue.'], ['drawer', 'switch']),
        step(14, ['⑤ 겉은 덜 바삭, 속은 촉촉', '⑤ Less crispy outside, moist inside'], ['낮은 온도에서는 겉이 덜 마르고 덜 갈색이지만 속은 촉촉하게 익어요. 마지막에 온도를 올려 바삭하게 마무리할 수도 있어요.', 'At low temperature the surface dries and browns less but the inside stays juicy. You can finish with a higher temperature to crisp.'], ['food', 'vent']),
      ],
    },
    crisp: {
      crisp: [
        step(0, ['① 뜨거운 바람이 표면을 때린다', '① Hot air hits the surface'], ['센 바람이 음식 표면의 얇은 공기막(경계층)을 깎아 내서 열이 빨리 전해져요. 주황색 바람의 흐름을 보세요.', 'Strong airflow thins the still air layer on the food\'s surface so heat transfers quickly. Watch the orange airflow.'], ['hotair']),
        step(3.8, ['② 겉의 수분이 증발한다', '② Surface water evaporates'], ['표면의 물이 증기로 날아가요(파란 점이 겉에서부터 사라지고 수증기가 올라가요). 물이 증발하며 열을 빼앗아서 표면 온도는 100°C 부근에서 잠깐 머물러요.', 'Surface water turns to steam (blue dots disappear from the outside in and vapor rises). Evaporation steals heat so the surface lingers near 100°C.'], ['crust']),
        step(7, ['③ 마른 표면이 140°C를 넘으면 갈변한다', '③ Once dry the surface passes 140°C and browns'], ['표면이 마르면 온도가 다시 훌쩍 올라가요. 140°C를 넘으면 마이야르 반응이 시작돼서 색이 진해지고 향이 나요. 색 띠 위 삼각형이 움직이는 걸 보세요.', 'Once dry the surface temperature climbs again. Past 140°C the Maillard reaction starts, deepening color and aroma. Watch the triangle move on the strip.'], ['maillard']),
        step(10, ['④ 소량의 기름이 도와준다', '④ A little oil helps'], ['표면에 얇게 바른 기름이 열을 고르게 전하고 갈변과 식감을 도와줘요. 튀길 때처럼 많이 스며들지는 않아요.', 'A thin coat of oil spreads heat evenly and helps browning and texture. It does not soak in the way frying does.'], ['oilrole']),
        step(12.5, ['⑤ 튀김·오븐과 비교하면', '⑤ Compared with frying and an oven'], ['같은 온도라도 기름은 열을 아주 빨리 전하고 오븐 안의 정지한 공기는 느려요. 에어프라이어는 그 중간쯤이라서 기름 없이도 꽤 바삭해져요.', 'At the same temperature oil moves heat very fast and still oven air is slow. The air fryer sits between, crisping decently with almost no oil.'], ['compare', 'hotair']),
        step(15, ['⑥ 속은 열전도로 익는다', '⑥ The core cooks by conduction'], ['속은 바람이 닿지 않아 겉의 열이 천천히 전해져서 익어요. 그래프에서 속(파랑) 온도가 겉(갈색)을 따라 천천히 올라가는 걸 보세요.', 'The core, out of reach of air, cooks as surface heat creeps in. On the graph the core (blue) follows the surface (brown) slowly.'], ['core', 'curve']),
      ],
      gentle: [
        step(0, ['① 열풍의 온도가 낮다', '① The hot air is cooler'], ['160°C의 바람은 표면에 열을 천천히 전해요.', '160°C air hands heat to the surface more slowly.'], ['hotair']),
        step(5, ['② 증발이 천천히 일어난다', '② Evaporation is slower'], ['표면이 천천히 마르기 때문에 겉이 얇은 층만 마르고 속의 수분이 많이 남아요.', 'The surface dries slowly so only a thin layer dries and plenty of moisture stays inside.'], ['crust', 'core']),
        step(9, ['③ 갈변은 약하다', '③ Browning is mild'], ['표면 온도가 140°C 근처에 머물러서 마이야르 반응이 약하게 일어나요. 색이 연한 황금빛이에요.', 'The surface hovers near 140°C so the Maillard reaction is mild and the color a pale gold.'], ['maillard']),
        step(14, ['④ 속은 충분히 익는다', '④ The core cooks through'], ['시간이 지나면 속 온도가 안전한 온도(약 75°C 이상)에 닿아요. 그래프의 파란 선을 보세요.', 'Given time the core reaches a safe temperature (about 75°C or more). Look at the blue line on the graph.'], ['core', 'curve']),
      ],
    },
  };

  return { ui, modes, names, inside, crisp, steps };
})();
