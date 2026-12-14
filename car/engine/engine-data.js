/* 가솔린 엔진 주제 데이터 — 모든 문구는 [한국어, English] 순서 배열입니다. */
window.ENGINE = (function () {
  const f0 = v => Math.round(v);
  const f1 = v => v.toFixed(1);
  const fmt = v => Math.round(v).toLocaleString('en-US');

  const stroke = [['흡입', 'Intake'], ['압축', 'Compression'], ['폭발(동력)', 'Power'], ['배기', 'Exhaust']];
  const ui = {
    ko: {
      title: '가솔린 엔진은 어떻게 동작할까? — 인터랙티브 단면도',
      h1: '🔧 가솔린 엔진은 어떻게 동작할까?',
      sub: '작은 폭발이 피스톤을 밀고, 크랭크축이 그 직선 운동을 회전으로 바꿔요. 부품을 눌러 가며 알아보세요.',
      lead: '🔧 이 페이지는 일반 승용차의 <b>4행정 가솔린 엔진</b>을 기준으로 했어요. <b>1기통 단면</b> 탭에서는 흡입 → 압축 → 폭발 → 배기를 한 칸씩 따라가고(크랭크축은 2바퀴, 폭발은 단 1번), <b>4기통 점화 순서</b> 탭에서는 네 개의 실린더가 어떻게 번갈아 힘을 내는지 봐요. <b>🐢 한 사이클 천천히</b>는 한 사이클을 단계별로, <b>⚡ 연속 운전</b>은 쉬지 않고 도는 모습을 보여 줘요. 제품마다 세부 구조는 달라요.',
      foot: '도면은 이해를 돕기 위해 단순화한 모식도예요(압력·온도는 설명용 근사값). 연료·전기·고온 부품 작업은 정비 전문가에게 맡기세요. · 키보드: 스페이스(재생/정지), ←/→(단계 이동), Esc(선택 해제)',
      capIntake: '흡입', capComp: '압축', capPower: '폭발(동력)', capExh: '배기',
      capTDC: '상사점 (TDC)', capBDC: '하사점 (BDC)',
      capPV: '압력 – 부피 (P–V) 그래프', capP: '압력 ↑ (로그 눈금)', capV: '부피 →', capArea: '그래프 안의 넓이 = 얻은 일',
      capFourHint: '같은 시각에 네 실린더는 서로 다른 행정에 있어요', capFiringOrder: '점화 순서',
      playSlow: '▶ 한 사이클 재생', playFast: '▶ 연속 운전 재생',
    },
    en: {
      title: 'How Does a Gasoline Engine Work? — Interactive Cutaway',
      h1: '🔧 How does a gasoline engine work?',
      sub: 'Small explosions push the pistons, and the crankshaft turns that straight-line motion into rotation. Click the parts to explore.',
      lead: '🔧 This page is based on a typical passenger-car <b>four-stroke gasoline engine</b>. The <b>One cylinder</b> tab follows intake → compression → power → exhaust one step at a time (two crankshaft turns, just one explosion); the <b>Four-cylinder firing order</b> tab shows how four cylinders take turns delivering power. <b>🐢 One cycle, slowly</b> walks through a cycle step by step; <b>⚡ Running continuously</b> shows it never stopping. Details differ between engines.',
      foot: 'This is a simplified schematic (pressures and temperatures are approximate, for explanation). Leave fuel, electrical and hot-part work to qualified mechanics. · Keyboard: Space (play/pause), ←/→ (steps), Esc (deselect)',
      capIntake: 'Intake', capComp: 'Compression', capPower: 'Power', capExh: 'Exhaust',
      capTDC: 'Top dead center (TDC)', capBDC: 'Bottom dead center (BDC)',
      capPV: 'Pressure – Volume (P–V) graph', capP: 'Pressure ↑ (log scale)', capV: 'Volume →', capArea: 'Area inside the loop = work gained',
      capFourHint: 'At any moment the four cylinders are in four different strokes', capFiringOrder: 'Firing order',
      playSlow: '▶ Play one cycle', playFast: '▶ Play continuous running',
    },
  };
  const modes = [
    { id: 'slow', label: ['🐢 한 사이클 천천히', '🐢 One cycle, slowly'] },
    { id: 'fast', label: ['⚡ 연속 운전', '⚡ Running continuously'] },
  ];
  const names = { cyl: ['1기통 단면', 'One cylinder'], four: ['4기통 점화 순서', 'Four-cylinder firing order'] };

  const stk = s => [stroke[s.stroke][0], stroke[s.stroke][1]];

  /* ---------- 장면 1 부품 ---------- */
  const cyl = [
    { id: 'airfilter', n: 1, m: [80, 212], l: { x: 80, y: 258, a: 'middle' }, lbl: ['공기 필터', 'Air filter'],
      name: ['공기 필터', 'Air filter'], short: ['공기 필터', 'Air filter'], zone: ['흡기 입구', 'Intake inlet'],
      role: ['엔진이 들이마시는 공기에서 먼지와 모래를 걸러 내는 필터예요.', 'Filters dust and grit out of the air the engine breathes.'],
      how: ['가솔린은 공기와 무게로 약 1 : 14.7(이론 공연비)로 섞여야 완전히 타요. 가솔린 1리터를 태우는 데 공기 약 9,000리터(9m³)가 필요해요. 주름 잡힌 종이 필터가 먼지를 잡아서 실린더 벽과 피스톤 링이 갈려 나가는 걸 막아 줘요.',
            'Gasoline needs air at roughly 14.7 : 1 by mass (the stoichiometric ratio) to burn completely. Burning one liter of gasoline takes about 9,000 liters (9 m³) of air. A pleated paper element traps dust that would otherwise wear the cylinder walls and piston rings.'],
      trouble: ['많이 막히면 공기가 모자라 출력과 연비가 떨어질 수 있어요. 대체로 1.5~3만km 또는 1~2년마다 점검·교체해요(매뉴얼 기준). 먼지가 많은 길을 자주 다니면 더 일찍 막혀요.', 'A badly clogged filter starves the engine of air, costing power and fuel economy. Inspect or replace it per the manual, typically every 15,000–30,000 km (10,000–20,000 mi) or 1–2 years, sooner on dusty roads.'],
      principle: [['공연비', '여과'], ['Air–fuel ratio', 'Filtration']], related: ['throttle', 'ecu'],
      live: s => s.air > .1 ? [`<b>공기를 빨아들이는 중</b> (스로틀 ${f0(s.thr * 100)}%)`, `<b>Drawing in air</b> (throttle ${f0(s.thr * 100)}%)`] : ['<b>대기</b> — 흡입 행정이 아니에요', '<b>Idle</b> — not an intake stroke'] },

    { id: 'throttle', n: 2, m: [250, 170], lead: [[250, 180], [250, 192]], l: { x: 236, y: 174, a: 'end' }, lbl: ['스로틀', 'Throttle'],
      name: ['스로틀 바디 (스로틀 밸브)', 'Throttle body'], short: ['스로틀', 'Throttle'], zone: ['흡기 통로', 'Intake passage'],
      role: ['엔진으로 들어가는 공기의 양을 조절하는 나비 모양 판이에요. 액셀러레이터의 실체예요.', 'A butterfly plate that regulates how much air enters the engine. This is what the accelerator really controls.'],
      how: ['액셀을 밟으면 판이 눕듯 열려 공기가 더 많이 들어가요. 가솔린 엔진은 공기량에 맞춰 연료를 넣기 때문에 공기가 많아지면 폭발이 커져 출력이 올라가요. 판이 거의 닫혀 있는 공회전에서는 판 뒤쪽 압력이 대기보다 낮아져(흡기 부압) 피스톤이 공기를 힘들게 빨아들여요(펌핑 손실).',
            'Pressing the accelerator tilts the plate open so more air enters. A gasoline engine meters fuel to match the air, so more air means a bigger explosion and more power. With the plate nearly closed at idle, pressure behind it falls below atmospheric (manifold vacuum) and the pistons work to pull air in (pumping loss).'],
      trouble: ['스로틀 판에 그을음이 끼면 공회전이 불안정해지거나 시동 직후 떨릴 수 있어요. 요즘 차는 페달 신호를 ECU가 읽어 모터로 판을 여는 전자식(드라이브 바이 와이어)이 많아요.', 'Carbon on the plate can make idle unstable or rough just after starting. Most modern cars are drive-by-wire: the ECU reads the pedal and opens the plate with a motor.'],
      principle: [['유량 제어', '부압', '펌핑 손실'], ['Flow control', 'Manifold vacuum', 'Pumping loss']], related: ['airfilter', 'injector', 'ecu'],
      live: s => [`열림 <b>${f0(s.thr * 100)}%</b>`, `Open <b>${f0(s.thr * 100)}%</b>`] },

    { id: 'injector', n: 3, m: [330, 150], lead: [[339, 152], [348, 152]], l: { x: 318, y: 154, a: 'end' }, lbl: ['인젝터', 'Injector'],
      name: ['연료 인젝터', 'Fuel injector'], short: ['인젝터', 'Fuel injector'], zone: ['흡기 포트', 'Intake port'],
      role: ['전기 신호를 받아 가솔린을 안개처럼 흩뿌리는 전자 밸브예요.', 'An electric valve that sprays gasoline as a fine mist when it gets a signal.'],
      how: ['ECU가 보낸 신호로 솔레노이드가 열려 가압된 연료(포트 분사 약 3~4bar)가 미세한 분무로 분사돼요. 열려 있는 시간(약 2~10ms)이 분사량을 결정해요. 요즘은 연소실 안으로 직접 분사하는 직분사(약 150~350bar)도 많아요. 이 그림은 포트 분사예요.',
            'On a signal from the ECU a solenoid opens and pressurized fuel (about 3–4 bar in port injection) leaves as a fine spray. How long it stays open (about 2–10 ms) sets the amount. Many engines now inject straight into the cylinder (direct injection, about 150–350 bar); this drawing shows port injection.'],
      trouble: ['분사구가 막히면 해당 실린더가 덜 타서 떨림(미스파이어)이 생기고 연비가 나빠져요. 연료 첨가제나 정비소 세정으로 좋아질 때도 있어요.', 'A clogged nozzle leaves that cylinder running lean, causing a misfire shudder and poorer economy. Sometimes a fuel additive or a shop cleaning helps.'],
      safety: ['연료 배관은 고압이에요. 가솔린은 증기도 불이 붙으니 시동을 건 채 연료 계통을 열지 마세요.', 'Fuel lines are pressurized and gasoline vapor ignites. Never open fuel lines with the engine running.'],
      principle: [['분무', '전자 밸브', '연료 계량'], ['Atomization', 'Solenoid valve', 'Fuel metering']], related: ['ecu', 'throttle', 'intakevalve'],
      live: s => s.inj > .1 ? ['<b>분사 중</b> — 연료를 뿌려요', '<b>Spraying</b> — injecting fuel'] : ['<b>닫힘</b>', '<b>Closed</b>'] },

    { id: 'intakevalve', n: 4, m: [396, 170], lead: [[405, 170], [416, 170]],
      name: ['흡기 밸브', 'Intake valve'], short: ['흡기 밸브', 'Intake valve'], zone: ['실린더 헤드', 'Cylinder head'],
      role: ['공기와 연료가 연소실로 들어가는 문이에요. 흡입 행정에만 열려요.', 'The door through which air and fuel enter the cylinder. It opens only on the intake stroke.'],
      how: ['버섯 모양(포핏) 밸브가 캠에 눌려 아래로 내려가면 열리고, 캠이 지나가면 스프링이 밀어 올려 닫아요. 압축·폭발 행정에는 꽉 닫혀서 연소실을 밀폐해요. 열리는 높이(리프트)는 약 8~12mm예요.',
            'A mushroom-shaped (poppet) valve is pushed down by the cam to open, then a spring pushes it back up to close when the lobe passes. During compression and power it stays tightly shut so the chamber is sealed. Lift is about 8–12 mm (0.3–0.5 in).'],
      trouble: ['밸브 간극이 틀어지면 틱틱 소리가 나거나 출력이 떨어져요. 흡기 밸브에 카본이 끼면(특히 직분사) 공회전이 거칠어질 수 있어요.', 'Wrong valve clearance causes ticking or lost power. Carbon on intake valves (especially in direct-injection engines) can roughen idle.'],
      principle: [['캠 구동', '스프링 복원'], ['Cam drive', 'Spring return']], related: ['camshaft', 'exhaustvalve', 'injector'],
      live: s => s.li > .02 ? [`<b>열림</b> — 리프트 ${f1(s.li * 12)}mm`, `<b>Open</b> — lift ${f1(s.li * 12)} mm`] : ['<b>닫힘</b>', '<b>Closed</b>'] },

    { id: 'exhaustvalve', n: 5, m: [504, 170], lead: [[495, 170], [484, 170]],
      name: ['배기 밸브', 'Exhaust valve'], short: ['배기 밸브', 'Exhaust valve'], zone: ['실린더 헤드', 'Cylinder head'],
      role: ['연소가 끝난 뜨거운 가스를 내보내는 문이에요. 배기 행정에만 열려요.', 'The door that lets burnt gas out. It opens only on the exhaust stroke.'],
      how: ['흡기 밸브와 같은 원리지만 훨씬 뜨거운 가스(약 600~900°C)가 지나가서 열에 강한 소재를 써요. 폭발 행정이 끝날 무렵(하사점 직전)에 미리 열려 압력이 남은 가스가 스스로 빠져나가게 해요.',
            'Same principle as the intake valve, but far hotter gas (about 600–900°C) passes through, so it uses heat-resistant alloys. It opens a little before the end of the power stroke (just before BDC) so the remaining pressure helps blow the gas out.'],
      trouble: ['과열되거나 닫힐 때 틈이 생기면 압축이 새서 출력이 떨어져요(압축 누설). 타이밍 벨트가 끊어지면 밸브와 피스톤이 부딪혀 엔진이 크게 손상되는 엔진도 있어요(간섭 엔진).', 'Overheating or a leaky seat lets compression escape, costing power. On interference engines a broken timing belt lets valves and pistons collide, causing severe damage.'],
      principle: [['열 부하', '밸브 타이밍'], ['Thermal load', 'Valve timing']], related: ['camshaft', 'exmanifold', 'intakevalve'],
      live: s => s.le > .02 ? [`<b>열림</b> — 리프트 ${f1(s.le * 12)}mm`, `<b>Open</b> — lift ${f1(s.le * 12)} mm`] : ['<b>닫힘</b>', '<b>Closed</b>'] },

    { id: 'camshaft', n: 6, m: [536, 112], lead: [[527, 112], [516, 112]], l: { x: 550, y: 116 }, lbl: ['캠축', 'Camshaft'],
      name: ['캠축', 'Camshaft'], short: ['캠축', 'Camshaft'], zone: ['실린더 헤드 윗부분', 'Top of the cylinder head'],
      role: ['밸브를 정해진 때에 열고 닫아 주는 달걀 모양 돌기(캠)가 달린 축이에요.', 'A shaft with egg-shaped lobes (cams) that opens and closes the valves at the right moments.'],
      how: ['캠축은 크랭크축의 절반 속도로 돌아요(크랭크 2바퀴에 1바퀴). 그래서 한 사이클(크랭크 720°)에 각 밸브가 딱 한 번 열려요. 캠의 불룩한 부분이 밸브를 누르는 동안이 "열림"이에요. 타이밍 벨트나 체인이 크랭크축과 캠축을 정확한 비율로 이어요.',
            'The camshaft turns at half crankshaft speed (one turn per two crank turns), so each valve opens exactly once per cycle (720° of crank). Whenever a bulging lobe presses the valve, it is open. A timing belt or chain links crank and cam in the exact ratio.'],
      trouble: ['벨트 교체 주기(보통 6~10만km)는 꼭 지켜야 해요. 체인식은 길게 가지만 늘어나면 소음과 타이밍 오차가 생겨요.', 'Respect the belt replacement interval (typically 60,000–100,000 km / 40,000–60,000 mi). Chains last longer but stretch, causing noise and timing error.'],
      principle: [['캠 프로파일', '2 : 1 구동비', '타이밍'], ['Cam profile', '2 : 1 drive ratio', 'Timing']], related: ['intakevalve', 'exhaustvalve', 'crank'],
      goto: { scene: 'four', part: 'qtiming', label: ['타이밍 벨트 자세히 보기 →', 'See the timing drive →'] },
      live: s => [`캠각 <b>${f0((s.th / 2) % 360)}°</b> (크랭크 ${f0(s.th)}°의 절반)`, `Cam <b>${f0((s.th / 2) % 360)}°</b> (half of crank ${f0(s.th)}°)`] },

    { id: 'sparkplug', n: 7, m: [470, 80], l: { x: 484, y: 84 }, lead: [[462, 82], [456, 90]], lbl: ['점화 플러그', 'Spark plug'],
      name: ['점화 플러그', 'Spark plug'], short: ['점화 플러그', 'Spark plug'], zone: ['연소실 꼭대기', 'Top of the chamber'],
      role: ['압축된 혼합기에 번개 같은 불꽃을 튀겨 불을 붙이는 부품이에요.', 'Fires a lightning-like spark into the compressed mixture to ignite it.'],
      how: ['점화 코일이 12V 전기를 약 2~4만 볼트로 올려 주면 플러그 끝의 약 0.7~1.1mm 틈에서 불꽃이 튀어요. 불꽃은 피스톤이 상사점에 오기 약 10~40° 전에 튀어요(점화 진각). 불이 붙는 순간부터 화염이 퍼지는 데 시간이 걸려서, 일찍 불을 붙여야 피스톤이 상사점을 막 지났을 때 압력이 가장 높아져요.',
            'An ignition coil boosts 12 V to roughly 20,000–40,000 V, which jumps a gap of about 0.7–1.1 mm at the plug tip. The spark fires about 10–40° before the piston reaches TDC (spark advance). The flame needs time to spread, so igniting early lets pressure peak just after TDC.'],
      trouble: ['오래되면 틈이 벌어져 점화가 약해지고 떨림이나 연비 저하가 생겨요. 이리듐 플러그는 보통 6~10만km마다, 일반 플러그는 더 짧게 교체해요.', 'With age the gap widens, weakening the spark and causing misfires and worse economy. Iridium plugs are typically replaced every 60,000–100,000 km (40,000–60,000 mi); standard plugs sooner.'],
      safety: ['점화 계통에는 수만 볼트가 흘러요. 시동 중에는 플러그 선이나 코일을 만지지 마세요.', 'The ignition system carries tens of thousands of volts. Never touch plug leads or coils with the engine running.'],
      principle: [['고전압 방전', '점화 진각'], ['High-voltage discharge', 'Spark advance']], related: ['ecu', 'chamber'],
      live: s => s.spark > .1 ? ['<b>불꽃이 튀는 중!</b>', '<b>Sparking!</b>'] : ['<b>대기</b> — 점화 때를 기다려요', '<b>Waiting</b> — for the ignition moment'] },

    { id: 'chamber', n: 8, m: [548, 300], l: { x: 562, y: 304 }, lead: [[539, 300], [502, 300]], lbl: ['연소실', 'Combustion chamber'],
      name: ['연소실 (실린더 안의 기체)', 'Combustion chamber (the gas in the cylinder)'], short: ['연소실', 'Combustion chamber'], zone: ['피스톤 위', 'Above the piston'],
      role: ['공기와 연료가 섞여 타는 곳이에요. 여기서 생긴 압력이 피스톤을 밀어요.', 'Where air and fuel burn. The pressure created here pushes the piston.'],
      how: ['피스톤이 하사점에서 상사점으로 올라오면 부피가 약 1/10로 줄어요(압축비 10 : 1). 기체는 눌리면 뜨거워지고 압력이 올라가요. 불이 붙으면 온도가 2,000°C 이상으로 오르고 압력이 순식간에 40~60bar(대기압의 40~60배)까지 치솟아 피스톤을 밀어 내려요. 오른쪽 P–V 그래프의 고리 모양이 이 한 사이클이에요.',
            'When the piston rises from BDC to TDC the volume shrinks to about one tenth (10 : 1 compression ratio). Squeezed gas heats up and pressure climbs. When it ignites, temperature rises above 2,000°C and pressure spikes to 40–60 bar (40–60 times atmospheric), pushing the piston down. The loop on the P–V graph at right is exactly this one cycle.'],
      trouble: ['압축압이 낮으면 시동이 잘 안 걸리고 출력이 떨어져요(피스톤 링 마모, 밸브 누설, 헤드 가스켓). 노킹(조기 자기 점화)은 옥탄가가 낮은 연료나 과열이 원인일 수 있어요.', 'Low compression makes starting hard and costs power (worn rings, leaky valves, head gasket). Knock (premature self-ignition) can come from low-octane fuel or overheating.'],
      principle: [['압축비', '단열 압축', '오토 사이클'], ['Compression ratio', 'Adiabatic compression', 'Otto cycle']], related: ['piston', 'sparkplug', 'intakevalve', 'exhaustvalve'],
      live: s => [`<b>${stk(s)[0]} 행정</b> — 압력 <b>${f1(s.p)}bar</b> · 온도 <b>${fmt(s.Tc)}°C</b> · 부피 ${f0(s.vol * 100)}%`, `<b>${stk(s)[1]} stroke</b> — pressure <b>${f1(s.p)} bar</b> · temperature <b>${fmt(s.Tc)}°C</b> · volume ${f0(s.vol * 100)}%`] },

    { id: 'piston', n: 9, m: [450, 284],
      name: ['피스톤과 피스톤 링', 'Piston & piston rings'], short: ['피스톤', 'Piston'], zone: ['실린더 안', 'Inside the cylinder'],
      role: ['연소 압력을 받아 오르내리는 부품이에요. 링이 연소 가스가 새는 걸 막아요.', 'Takes the combustion pressure and slides up and down. Its rings stop the gas from leaking.'],
      how: ['한 사이클에 4번(상사점 2번, 하사점 2번) 방향이 바뀌고, 한가운데에서는 초속 약 15~20m에 이를 만큼 빨라요. 위쪽 두 개의 압축 링은 가스를, 아래쪽 오일 링은 실린더 벽의 기름을 긁어 내려요. 피스톤 머리는 약 300°C를 넘는 열을 견뎌야 해서 알루미늄 합금을 쓰고 오일과 냉각수로 열을 식혀요.',
            'Direction reverses 4 times per cycle (2 at TDC, 2 at BDC), and mid-stroke it moves at roughly 15–20 m/s. The two upper compression rings seal the gas; the lower oil ring scrapes surplus oil off the wall. The crown must survive over 300°C, so it is an aluminum alloy cooled by oil and coolant.'],
      trouble: ['링이 닳으면 연소 가스가 크랭크케이스로 새고(블로바이) 오일이 연소실로 올라와 파란 연기가 나요. 오일 소모가 늘고 출력이 줄어요.', 'Worn rings let combustion gas leak into the crankcase (blow-by) and oil climb into the chamber, giving blue smoke, higher oil consumption and less power.'],
      principle: [['왕복 운동', '밀봉', '열 전달'], ['Reciprocating motion', 'Sealing', 'Heat transfer']], related: ['rod', 'chamber', 'crank'],
      live: s => [`행정 <b>${stk(s)[0]}</b> · 피스톤 위치 ${f0(s.pos * 100)}% (0%=상사점)`, `Stroke <b>${stk(s)[1]}</b> · piston position ${f0(s.pos * 100)}% (0% = TDC)`] },

    { id: 'rod', n: 10, m: [450, 400],
      name: ['커넥팅 로드', 'Connecting rod'], short: ['커넥팅 로드', 'Connecting rod'], zone: ['피스톤 ↔ 크랭크축', 'Piston ↔ crankshaft'],
      role: ['피스톤의 직선 운동을 크랭크축으로 전해 주는 막대예요.', 'The link that passes the piston\'s straight-line push to the crankshaft.'],
      how: ['위쪽은 피스톤 핀으로 피스톤에, 아래쪽(큰 끝)은 크랭크 핀을 감싸요. 피스톤은 위아래로만 움직이지만 크랭크 핀은 원을 그리므로 막대가 좌우로 기울며 흔들려요. 큰 끝에는 오일막 위를 미끄러지는 얇은 금속 베어링이 들어 있어요.',
            'Its small end is on the piston pin and its big end wraps the crank pin. The piston only moves up and down but the crank pin travels in a circle, so the rod swings side to side as it goes. A thin metal bearing rides on an oil film in the big end.'],
      trouble: ['오일이 부족하면 큰 끝 베어링이 먼저 손상돼 "쿵쿵" 하는 소리(로드 노킹)가 나요. 이때는 즉시 시동을 꺼야 해요.', 'Low oil damages the big-end bearing first, giving a deep knock (rod knock). Shut the engine off immediately if you hear it.'],
      principle: [['슬라이더-크랭크 기구', '베어링'], ['Slider-crank mechanism', 'Bearings']], related: ['piston', 'crank'],
      live: s => [`로드 기울기 <b>${f1(s.rodTilt)}°</b>`, `Rod tilt <b>${f1(s.rodTilt)}°</b>`] },

    { id: 'crank', n: 11, m: [450, 500], l: { x: 330, y: 504, a: 'end' }, lbl: ['크랭크축', 'Crankshaft'],
      name: ['크랭크축', 'Crankshaft'], short: ['크랭크축', 'Crankshaft'], zone: ['크랭크케이스', 'Crankcase'],
      role: ['피스톤의 오르내림을 회전으로 바꿔 변속기와 바퀴로 보내는 엔진의 출력축이에요.', 'The engine\'s output shaft: it turns the pistons\' up-and-down push into rotation toward the transmission and wheels.'],
      how: ['핸들 모양으로 휘어진 구조예요. 로드가 옆으로 비껴 밀 때 생기는 비틀림이 축을 돌려요. 크랭크 핀의 반대쪽 무거운 평형추(카운터웨이트)가 피스톤·로드의 흔들림을 상쇄해서 진동을 줄여요. 한 사이클 동안 2바퀴(720°) 돌지만 힘을 주는 건 폭발 행정의 180° 동안뿐이에요.',
            'It is bent like a hand crank. The sideways component of the rod\'s push twists the shaft around. The heavy counterweights opposite the crank pin cancel the shaking of the piston and rod. In one cycle it turns twice (720°), but only receives power during the 180° of the power stroke.'],
      trouble: ['폭발 사이사이(흡입·압축·배기)에는 힘을 못 받아서 크랭크축 끝에 무거운 플라이휠을 달아 관성으로 돌려요. 4기통이면 180°마다 폭발이 일어나 훨씬 부드러워져요.', 'Between explosions (intake, compression, exhaust) it gets no push, so a heavy flywheel on its end keeps it turning by inertia. A four-cylinder fires every 180°, much smoother.'],
      principle: [['왕복 → 회전 변환', '평형추', '토크'], ['Reciprocating-to-rotary conversion', 'Counterweights', 'Torque']], related: ['rod', 'oilpan', 'camshaft'],
      goto: { scene: 'four', part: 'qcrank', label: ['4기통 크랭크축 보기 →', 'See the four-cylinder crankshaft →'] },
      live: s => [`크랭크각 <b>${f0(s.th % 360)}°</b> · 사이클 위치 ${f0(s.th)}° / 720°`, `Crank angle <b>${f0(s.th % 360)}°</b> · cycle position ${f0(s.th)}° / 720°`] },

    { id: 'coolant', n: 12, m: [385, 346], l: { x: 370, y: 350, a: 'end' }, lbl: ['냉각수 통로', 'Coolant jacket'],
      name: ['냉각수 통로 (워터 재킷)', 'Coolant passages (water jacket)'], short: ['냉각수 통로', 'Water jacket'], zone: ['실린더 벽 둘레', 'Around the cylinder wall'],
      role: ['연소열을 식혀 엔진이 녹거나 타지 않게 하는 물길이에요.', 'Channels that carry combustion heat away so the engine does not melt or seize.'],
      how: ['연료가 가진 에너지의 약 1/3만 일이 되고, 약 1/3은 배기가스로, 나머지 약 1/3은 열로 엔진에 남아요. 이 열을 냉각수가 가져가 라디에이터에서 바깥 공기로 버려요. 냉각수는 워터 펌프가 돌리고 서모스탯이 약 90°C 안팎에 맞춰요. 겨울에는 히터가 이 따뜻한 물을 써요.',
            'Only about a third of the fuel\'s energy becomes work; about a third leaves with the exhaust and about a third stays in the engine as heat. Coolant carries that heat to the radiator, which dumps it into the outside air. A water pump circulates it and a thermostat holds roughly 90°C (195°F). In winter the cabin heater uses this warm water.'],
      trouble: ['냉각수가 모자라거나 순환이 막히면 과열돼 헤드 가스켓이 손상될 수 있어요. 계기판 온도 게이지가 빨간 쪽으로 오르면 안전한 곳에 세우고 끄세요.', 'Low coolant or blocked flow overheats the engine and can blow the head gasket. If the temperature gauge climbs toward red, pull over safely and shut off.'],
      safety: ['뜨거울 때 라디에이터 캡을 열지 마세요. 끓는 물과 증기가 뿜어 나와요.', 'Never open the radiator cap when hot: boiling coolant and steam can spray out.'],
      principle: [['열 방출', '강제 순환', '서모스탯'], ['Heat rejection', 'Forced circulation', 'Thermostat']], related: ['piston', 'oilpan', 'chamber'],
      live: s => [`<b>냉각수 순환 중</b> — 연소열의 약 1/3을 옮겨요`, `<b>Coolant circulating</b> — carrying away about a third of the heat`] },

    { id: 'oilpan', n: 13, m: [450, 596], l: { x: 450, y: 634, a: 'middle' }, lbl: ['오일 팬', 'Oil pan'],
      name: ['오일 팬 (엔진 오일)', 'Oil pan (engine oil)'], short: ['오일 팬', 'Oil pan'], zone: ['엔진 맨 아래', 'Bottom of the engine'],
      role: ['엔진 오일을 모아 두는 곳이에요. 오일은 움직이는 부품 사이의 마찰을 줄여요.', 'Holds the engine oil, which reduces friction between moving parts.'],
      how: ['오일 펌프가 팬의 오일을 빨아올려 약 2~5bar로 크랭크축 베어링, 커넥팅 로드, 캠축으로 보내요. 금속 사이에 수 마이크로미터(머리카락 굵기의 수십분의 1) 두께의 기름막이 생겨 서로 닿지 않고 미끄러져요. 오일은 마찰과 일부 열도 가져가고 오일 필터가 쇳가루와 그을음을 걸러요.',
            'An oil pump draws oil from the pan and pushes it at about 2–5 bar to the crank bearings, connecting rods and camshaft. A film only a few micrometers thick (a fraction of a hair\'s width) keeps metal surfaces from touching. The oil also carries away some heat, and an oil filter traps metal particles and soot.'],
      trouble: ['오일이 부족하거나 오래되면 엔진이 빨리 마모돼요. 교체 주기는 제조사 기준(보통 6개월~1년 또는 7,500~15,000km)을 따르세요. 계기판 오일 경고등이 켜지면 즉시 멈추세요.', 'Low or old oil wears the engine fast. Follow the maker\'s interval (often 6–12 months or 7,500–15,000 km / 5,000–10,000 mi). If the oil warning light comes on, stop right away.'],
      principle: [['윤활', '유막', '마찰'], ['Lubrication', 'Oil film', 'Friction']], related: ['crank', 'coolant'],
      live: s => [`<b>오일이 순환 중</b> — 부품이 서로 닿지 않게 해요`, `<b>Oil circulating</b> — keeping parts from touching`] },

    { id: 'exmanifold', n: 14, m: [580, 212], l: { x: 618, y: 176, a: 'end' }, lbl: ['배기 매니폴드', 'Exhaust manifold'],
      name: ['배기 포트와 배기 매니폴드', 'Exhaust port & manifold'], short: ['배기 매니폴드', 'Exhaust manifold'], zone: ['배기 밸브 뒤', 'Beyond the exhaust valve'],
      role: ['각 실린더에서 나온 뜨거운 가스를 모아 배기 계통으로 보내는 관이에요.', 'Collects the hot gas from each cylinder and sends it down the exhaust system.'],
      how: ['배기 가스는 약 600~900°C라서 이 관은 빨갛게 달아오를 만큼 뜨거워요. 배기 가스의 압력과 속도를 이용해 터보차저를 돌리는 엔진도 있어요.', 'Exhaust gas is about 600–900°C, so this pipe can glow red. Turbocharged engines use the gas\'s pressure and speed to spin the turbine.'],
      trouble: ['매니폴드나 가스켓이 갈라지면 "틱틱" 하는 소리가 나고 배기가스가 새요. 일산화탄소가 실내로 들어올 수 있어요.', 'A cracked manifold or gasket ticks and leaks exhaust gas, which can let carbon monoxide into the cabin.'],
      safety: ['배기가스에는 무색무취의 일산화탄소(CO)가 있어요. 밀폐된 차고에서 시동을 켜 두지 마세요.', 'Exhaust contains odorless, colorless carbon monoxide (CO). Never leave the engine running in a closed garage.'],
      principle: [['배기 흐름', '열 부하'], ['Exhaust flow', 'Thermal load']], related: ['exhaustvalve', 'cat'],
      live: s => s.exh > .1 ? ['<b>뜨거운 가스가 지나가는 중</b>', '<b>Hot gas passing</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'cat', n: 15, m: [680, 212], l: { x: 692, y: 176, a: 'middle' }, lbl: ['촉매 변환기', 'Catalytic converter'],
      name: ['촉매 변환기와 산소 센서', 'Catalytic converter & oxygen sensor'], short: ['촉매 변환기', 'Catalytic converter'], zone: ['배기관 중간', 'Mid exhaust pipe'],
      role: ['해로운 배기가스를 덜 해로운 물질로 바꾸는 장치예요.', 'Converts harmful exhaust gases into less harmful ones.'],
      how: ['벌집 모양 세라믹에 백금·팔라듐·로듐이 얇게 입혀져 있어요. 약 400°C 이상에서 일산화탄소(CO)는 이산화탄소로, 미연소 탄화수소(HC)는 물과 이산화탄소로, 질소산화물(NOx)은 질소로 바꿔요(삼원 촉매). 앞쪽 산소 센서(람다 센서)가 배기 속 산소를 재서 ECU에 알려 주면 ECU는 공연비를 14.7 : 1 부근으로 계속 맞춰요.',
            'A honeycomb ceramic coated with platinum, palladium and rhodium. Above about 400°C it turns carbon monoxide (CO) into carbon dioxide, unburnt hydrocarbons (HC) into water and carbon dioxide, and nitrogen oxides (NOx) into nitrogen (a three-way catalyst). The oxygen (lambda) sensor measures oxygen in the exhaust and tells the ECU, which keeps the mixture near 14.7 : 1.'],
      trouble: ['엔진 경고등이 켜지고 연비가 나빠지거나 "썩은 달걀" 냄새가 나면 촉매나 산소 센서 이상일 수 있어요. 오일이나 냉각수가 연소실에 들어가면 촉매가 빨리 망가져요.', 'A check-engine light, poor economy or a rotten-egg smell can point to a failing catalyst or oxygen sensor. Oil or coolant burning in the chamber ruins the catalyst quickly.'],
      principle: [['촉매 반응', '삼원 촉매', '폐루프 제어'], ['Catalysis', 'Three-way catalyst', 'Closed-loop control']], related: ['exmanifold', 'muffler', 'ecu'],
      live: s => s.exh > .1 ? ['<b>가스를 정화하는 중</b> — CO · HC · NOx → CO₂ · H₂O · N₂', '<b>Cleaning the gas</b> — CO · HC · NOx → CO₂ · H₂O · N₂'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'muffler', n: 16, m: [810, 212], l: { x: 810, y: 176, a: 'middle' }, lbl: ['머플러', 'Muffler'],
      name: ['머플러 (소음기)', 'Muffler'], short: ['머플러', 'Muffler'], zone: ['배기관 끝', 'End of the exhaust'],
      role: ['폭발이 만든 큰 소리를 줄여서 내보내는 상자예요.', 'A box that quiets the loud pulses of the explosions before they leave.'],
      how: ['배기 가스는 한 번씩 "펑" 하고 압력 파동으로 나와요. 머플러 안의 칸막이와 구멍 뚫린 관이 이 파동을 여러 방에 부딪히고 흩어서 서로 상쇄시켜 소리를 줄여요. 하지만 통로가 좁으면 엔진이 가스를 내보내기 힘들어져(배압) 출력이 떨어지니 소음과 배압 사이의 균형이 중요해요.',
            'Exhaust leaves as pressure pulses, one "bang" at a time. Baffles and perforated tubes inside bounce and scatter the pulses so they partly cancel. But a tight passage makes it harder for the engine to push gas out (back pressure) and costs power, so noise and back pressure must be balanced.'],
      trouble: ['구멍이 나거나 부식되면 소리가 커져요. 겨울에 배기관에서 나오는 하얀 김은 연소로 생긴 수증기예요(정상).', 'Holes or corrosion make it loud. White vapor from the tailpipe in winter is water vapor produced by combustion (normal).'],
      principle: [['음파 간섭', '배압'], ['Sound-wave interference', 'Back pressure']], related: ['cat', 'exmanifold'],
      live: s => s.exh > .1 ? ['<b>소리를 줄이는 중</b>', '<b>Muffling the sound</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'ecu', n: 17, m: [116, 86], l: { x: 150, y: 140, a: 'middle' }, lbl: ['ECU', 'ECU'],
      name: ['ECU (엔진 제어 컴퓨터)', 'ECU (engine control unit)'], short: ['ECU', 'ECU'], zone: ['엔진룸 또는 실내', 'Engine bay or cabin'],
      role: ['센서 값을 읽어 분사량과 점화 시기를 계산하는 엔진의 두뇌예요.', 'The engine\'s brain: it reads sensors and calculates how much to inject and when to spark.'],
      how: ['크랭크·캠 위치, 공기 유량, 흡기 압력, 냉각수 온도, 노크 센서, 산소 센서, 액셀 위치를 읽어요. 이를 바탕으로 1초에 수백 번 분사 시간과 점화 시기를 다시 계산해요. 예: 차가울 때는 연료를 더 넣고, 노킹이 감지되면 점화를 늦춰요.',
            'It reads crank and cam position, airflow, manifold pressure, coolant temperature, knock sensor, oxygen sensor and pedal position, and recalculates injection time and spark timing hundreds of times a second. For example it adds fuel when cold and retards the spark if it hears knock.'],
      trouble: ['엔진 경고등(체크 엔진)이 켜지면 ECU가 이상을 기록한 거예요. 진단기(OBD-II)로 고장 코드를 읽으면 원인을 좁힐 수 있어요.', 'A check-engine light means the ECU logged a fault. An OBD-II scan tool reads the code and narrows the cause.'],
      principle: [['센서 융합', '폐루프 제어', '맵 기반 제어'], ['Sensor fusion', 'Closed-loop control', 'Map-based control']], related: ['injector', 'sparkplug', 'throttle', 'cat'],
      live: s => s.ecu ? ['<b>제어 중</b> — 분사와 점화를 지휘해요', '<b>Controlling</b> — directing injection and spark'] : ['<b>대기</b>', '<b>Standby</b>'] },
  ];

  /* ---------- 장면 2 부품 ---------- */
  const four = [
    { id: 'qpistons', n: 1, m: [595, 330],
      name: ['네 개의 피스톤', 'Four pistons'], short: ['피스톤 4개', 'Four pistons'], zone: ['실린더 1~4번', 'Cylinders 1–4'],
      role: ['각자 다른 시각에 다른 행정을 하면서 번갈아 힘을 내요.', 'Each does a different stroke at a different time and they take turns delivering power.'],
      how: ['4기통 엔진은 실린더 4개가 한 줄로 서 있어요(직렬 4기통). 크랭크축 각도가 같아도 실린더마다 사이클의 위치가 180°씩 달라서, 항상 하나는 흡입, 하나는 압축, 하나는 폭발, 하나는 배기 중이에요.', 'An inline-four has four cylinders in a row. At any crank angle each cylinder is 180° apart in its cycle, so one is always on intake, one on compression, one on power and one on exhaust.'],
      trouble: ['한 실린더가 점화하지 못하면(미스파이어) 엔진이 덜덜 떨려요. 나머지 3개로 달리는 거라 힘이 부족하고 연비가 나빠져요.', 'If one cylinder fails to fire (a misfire) the engine shudders and runs on three, losing power and economy.'],
      principle: [['위상차 180°', '직렬 4기통'], ['180° phasing', 'Inline-four']], related: ['qcrank', 'qfiring'],
      goto: { scene: 'cyl', part: 'piston', label: ['1기통 단면으로 돌아가기 →', 'Back to the one-cylinder view →'] },
      live: s => [`<b>${s.cyl.map((c, i) => `${i + 1}번 ${stroke[c.stroke][0]}`).join(' · ')}</b>`, `<b>${s.cyl.map((c, i) => `#${i + 1} ${stroke[c.stroke][1]}`).join(' · ')}</b>`] },

    { id: 'qcrank', n: 2, m: [445, 545], lead: [[445, 536], [445, 492]],
      name: ['크랭크축 (180° 배치)', 'Crankshaft (180° throws)'], short: ['크랭크축', 'Crankshaft'], zone: ['엔진 아래쪽', 'Bottom of the engine'],
      role: ['네 피스톤의 힘을 하나의 회전으로 모아요.', 'Combines the push of four pistons into one rotation.'],
      how: ['1번과 4번 피스톤은 위로, 2번과 3번은 아래로 가도록 크랭크 핀이 배치돼요(180° 간격). 그래서 두 개가 올라갈 때 두 개는 내려가 엔진 전체의 흔들림이 서로 상쇄돼요. 크랭크 핀이 움직이는 모습이 화면의 위아래 움직임이에요.',
            'The crank pins are arranged so pistons 1 and 4 go up while 2 and 3 go down (180° apart). With two rising as two fall, much of the shaking cancels out. The pins\' motion appears as the up-and-down movement on screen.'],
      trouble: ['직렬 4기통은 2배 속도의 진동(2차 진동)이 남아서 일부 엔진은 밸런스 샤프트를 달아 상쇄해요.', 'An inline-four keeps some double-frequency (second-order) vibration, so some engines add balance shafts to cancel it.'],
      principle: [['진동 상쇄', '크랭크 위상'], ['Vibration cancelling', 'Crank phasing']], related: ['qpistons', 'qfly'],
      goto: { scene: 'cyl', part: 'crank', label: ['1기통에서 크랭크축 보기 →', 'See the crank in one cylinder →'] },
      live: s => [`크랭크각 <b>${f0(s.th % 360)}°</b>`, `Crank angle <b>${f0(s.th % 360)}°</b>`] },

    { id: 'qfly', n: 3, m: [820, 410],
      name: ['플라이휠', 'Flywheel'], short: ['플라이휠', 'Flywheel'], zone: ['크랭크축 끝', 'Crankshaft end'],
      role: ['무거운 원판의 관성으로 크랭크축 회전을 부드럽게 하는 장치예요.', 'A heavy disc whose inertia smooths out the crankshaft\'s rotation.'],
      how: ['폭발은 순간적이고 다음 폭발까지는 힘이 없어요. 무거운 플라이휠이 폭발 때 에너지를 저장했다가 힘이 없는 구간에 돌려 줘서 회전 속도가 크게 흔들리지 않아요. 가장자리의 톱니(링 기어)는 시동 모터가 물려 돌리는 부분이고, 수동변속기 차에서는 클러치가 여기에 붙어요.',
            'An explosion is a brief pulse with no push until the next one. The heavy flywheel stores energy during each power stroke and returns it in between, keeping speed steady. Its toothed ring gear is what the starter motor engages, and in a manual car the clutch bolts to it.'],
      trouble: ['플라이휠이 너무 가벼우면 공회전이 불안해지고, 너무 무거우면 반응이 느려져요. 클러치 정비 때 함께 점검하는 경우가 많아요.', 'Too light and idle gets unsteady; too heavy and response gets sluggish. It is often checked during clutch work.'],
      principle: [['관성 모멘트', '에너지 저장'], ['Moment of inertia', 'Energy storage']], related: ['qcrank'],
      live: s => [`회전 중 · 각도 ${f0(s.th % 360)}°`, `Spinning · angle ${f0(s.th % 360)}°`] },

    { id: 'qtiming', n: 4, m: [96, 365],
      name: ['타이밍 벨트 (크랭크 ↔ 캠축)', 'Timing belt (crank ↔ camshaft)'], short: ['타이밍 벨트', 'Timing belt'], zone: ['엔진 앞쪽', 'Front of the engine'],
      role: ['아래쪽 크랭크축과 위쪽 캠축을 정확한 비율로 이어서 밸브가 맞는 때에 열리게 해요.', 'Links the crankshaft at the bottom to the camshaft above in an exact ratio so the valves open at the right time.'],
      how: ['캠축 기어의 톱니 수는 크랭크축 기어의 2배라서 캠축은 절반 속도로 돌아요(2 : 1). 톱니 하나만 어긋나도 밸브가 열리는 때가 틀어져서 시동이 안 걸리거나 엔진이 상할 수 있어요. 벨트 대신 금속 체인을 쓰는 엔진도 많아요.',
            'The camshaft sprocket has twice the teeth of the crank sprocket, so the camshaft turns at half speed (2 : 1). A single tooth off and valve timing is wrong, so it may not start or the engine may be damaged. Many engines use a metal chain instead of a belt.'],
      trouble: ['보통 6~10만km 또는 5~7년마다 교체해요. 벨트가 끊어지면 시동이 꺼지고 간섭 엔진에서는 밸브가 휘어요.', 'Typically replaced every 60,000–100,000 km or 5–7 years. A snapped belt stops the engine and bends valves on interference engines.'],
      principle: [['2 : 1 기어비', '동기화'], ['2 : 1 gear ratio', 'Synchronization']], related: ['qcams', 'qcrank'],
      goto: { scene: 'cyl', part: 'camshaft', label: ['1기통에서 캠축 보기 →', 'See the camshaft in one cylinder →'] },
      live: s => [`크랭크 ${f0(s.th % 360)}° → 캠축 ${f0((s.th / 2) % 360)}°`, `Crank ${f0(s.th % 360)}° → camshaft ${f0((s.th / 2) % 360)}°`] },

    { id: 'qcams', n: 5, m: [445, 250],
      name: ['캠과 밸브 (실린더 헤드)', 'Cams & valves (cylinder heads)'], short: ['캠과 밸브', 'Cams & valves'], zone: ['실린더 헤드', 'Cylinder heads'],
      role: ['각 실린더의 흡기·배기 밸브를 자기 차례에 열어 줘요.', 'Opens each cylinder\'s intake and exhaust valves on its own schedule.'],
      how: ['캠축 하나에 실린더마다 캠이 달려 있고, 캠의 방향이 실린더마다 달라요. 그래서 같은 시각에 어떤 실린더는 흡기 밸브를, 어떤 실린더는 배기 밸브를 열어요. 화면에서 밸브가 눌려 내려가는 정도가 열림이에요.',
            'A single camshaft carries a cam for each cylinder, each pointing in a different direction. So at the same moment one cylinder\'s intake valve is open while another\'s exhaust valve is open. The amount a valve is pushed down on screen is how open it is.'],
      trouble: ['밸브 소음이 커지면 간극 점검이 필요해요. 요즘은 유압 래시 어저스터가 자동으로 맞춰 주는 엔진이 많아요.', 'Louder valve noise calls for a clearance check. Many modern engines use hydraulic lash adjusters that set it automatically.'],
      principle: [['캠 타이밍', '밸브 시퀀스'], ['Cam timing', 'Valve sequence']], related: ['qtiming', 'qpistons'],
      goto: { scene: 'cyl', part: 'intakevalve', label: ['1기통에서 밸브 보기 →', 'See the valves in one cylinder →'] },
      live: s => [`<b>${s.cyl.map((c, i) => c.li > .05 ? `${i + 1}번 흡기` : c.le > .05 ? `${i + 1}번 배기` : '').filter(Boolean).join(' · ') || '모두 닫힘'}</b>`, `<b>${s.cyl.map((c, i) => c.li > .05 ? `#${i + 1} intake` : c.le > .05 ? `#${i + 1} exhaust` : '').filter(Boolean).join(' · ') || 'all closed'}</b>`] },

    { id: 'qfiring', n: 6, m: [255, 590],
      name: ['점화 순서 (1 → 3 → 4 → 2)', 'Firing order (1 → 3 → 4 → 2)'], short: ['점화 순서', 'Firing order'], zone: ['엔진 전체', 'Whole engine'],
      role: ['어느 실린더가 어떤 순서로 폭발하는지를 정한 약속이에요.', 'The agreed sequence in which the cylinders fire.'],
      how: ['직렬 4기통은 보통 1-3-4-2 순서로 점화해요. 크랭크가 180° 돌 때마다 한 실린더가 폭발해서 출력이 끊기지 않고 이어져요. 이웃한 실린더가 연달아 터지지 않도록 순서를 섞어서 크랭크축에 걸리는 비틀림과 진동도 고르게 나누어요.',
            'Inline-fours usually fire 1-3-4-2. One cylinder fires every 180° of crank rotation so power flows without gaps. Neighboring cylinders are not fired back to back, spreading torsion and vibration evenly along the crankshaft.'],
      trouble: ['점화 코일이나 플러그 선을 바꿔 꽂으면 순서가 틀려 시동이 안 걸리거나 심하게 떨려요. 정비할 때는 번호를 기억해 두세요.', 'Swapping coils or plug leads breaks the order and the engine will not start or will shake badly. Note the numbers when servicing.'],
      principle: [['점화 순서', '토크 평활화'], ['Firing order', 'Torque smoothing']], related: ['qpistons', 'qcrank'],
      live: s => [`지금 폭발 중인 실린더: <b>${s.firing}번</b>`, `Currently firing: <b>cylinder ${s.firing}</b>`] },
  ];

  /* ---------- 단계 ---------- */
  const step = (t, title, text, focus) => ({ t, title, text, focus });
  const steps = {
    cyl: {
      slow: [
        step(0, ['① 흡입 행정 — 피스톤이 내려가며 공기와 연료를 빨아들인다', '① Intake stroke — the piston descends and draws in air and fuel'], ['흡기 밸브가 열리고 피스톤이 내려가요. 부피가 커지면 안쪽 압력이 낮아져서 바깥 공기가 필터와 스로틀을 지나 빨려 들어와요. 인젝터가 연료를 뿌려 공기와 섞여요(약 14.7 : 1). 이때 크랭크는 0°에서 180°까지 반 바퀴 돌아요.', 'The intake valve opens and the piston moves down. As volume grows, pressure inside falls and outside air is pulled in through the filter and throttle. The injector sprays fuel that mixes with it (about 14.7 : 1). The crank turns half a revolution, 0° to 180°.'], ['airfilter', 'throttle', 'injector', 'intakevalve', 'piston']),
        step(6.0, ['② 압축 행정 — 밸브를 닫고 피스톤이 위로 올라오며 누른다', '② Compression stroke — valves shut and the piston rises and squeezes'], ['두 밸브가 닫혀 연소실이 밀폐돼요. 피스톤이 올라오며 혼합기를 약 1/10 부피로 눌러요. 눌린 기체는 뜨거워지고 압력은 약 15~20bar까지 올라요. 오른쪽 P–V 그래프에서 선이 위로 올라가는 구간이에요.', 'Both valves are closed, sealing the chamber. The rising piston squeezes the mixture to about a tenth of its volume. Compressed gas heats up and pressure climbs to about 15–20 bar. On the P–V graph the line rises steeply.'], ['piston', 'chamber', 'rod']),
        step(11.4, ['③ 점화 — 상사점 직전에 불꽃이 튄다', '③ Ignition — the spark fires just before TDC'], ['피스톤이 상사점에 오기 약 15° 전에 ECU의 신호로 점화 플러그가 불꽃을 튀겨요. 불이 퍼지는 데 시간이 걸려서 미리 붙여야 상사점을 막 지났을 때 압력이 가장 높아져요.', 'About 15° before the piston reaches TDC, a signal from the ECU makes the spark plug fire. The flame takes time to spread, so igniting early makes pressure peak just after TDC.'], ['sparkplug', 'ecu', 'chamber']),
        step(12.3, ['④ 폭발(동력) 행정 — 불이 퍼져 압력이 치솟고 피스톤을 민다', '④ Power stroke — the flame spreads, pressure spikes and drives the piston'], ['불꽃이 연소실로 퍼지며 압력이 40~60bar, 온도는 2,000°C 이상으로 솟아요. 이 압력이 피스톤을 아래로 밀고, 커넥팅 로드가 크랭크축을 돌려요. 네 행정 중 일을 하는 건 이 행정뿐이에요. 연소열의 일부는 냉각수가 가져가요.', 'The flame sweeps the chamber and pressure spikes to 40–60 bar at over 2,000°C. That pressure drives the piston down and the connecting rod turns the crankshaft. Of the four strokes this is the only one that does work. Coolant carries off part of the heat.'], ['chamber', 'piston', 'rod', 'crank', 'coolant']),
        step(18.0, ['⑤ 배기 행정 — 배기 밸브가 열리고 연소 가스를 밀어낸다', '⑤ Exhaust stroke — the exhaust valve opens and the burnt gas is pushed out'], ['폭발이 끝날 무렵 배기 밸브가 열려 압력이 남은 가스가 빠져나가기 시작하고, 올라오는 피스톤이 나머지를 밀어내요. 가스는 배기 매니폴드 → 촉매 변환기(정화) → 머플러(소음 감소)를 지나 밖으로 나가요.', 'Near the end of the power stroke the exhaust valve opens so gas under pressure starts leaving, and the rising piston pushes the rest out. The gas passes the exhaust manifold, the catalytic converter (cleaning) and the muffler (quieting) on its way out.'], ['exhaustvalve', 'exmanifold', 'cat', 'muffler']),
        step(22.5, ['⑥ 한 사이클 끝 — 크랭크 2바퀴, 폭발은 단 1번', '⑥ One cycle done — two crank turns, just one explosion'], ['배기 행정 끝에서 흡기 밸브가 열릴 준비를 하며 다음 사이클이 이어져요. 캠축은 1바퀴, 크랭크축은 2바퀴(720°) 돌았고 일은 한 번만 했어요. 4기통은 이걸 네 개 실린더가 시차를 두고 하는 거예요.', 'At the end of exhaust the intake valve gets ready to open and the next cycle begins. The camshaft turned once, the crankshaft twice (720°), and work was done just once. A four-cylinder does this with four cylinders staggered in time.'], ['camshaft', 'crank']),
      ],
      fast: [
        step(0, ['① 쉬지 않고 반복한다', '① It repeats without a pause'], ['한 사이클이 끝나면 곧바로 다음 사이클이 시작돼요. 공회전(약 700~900rpm)에서도 1초에 약 6~7번 폭발이 일어나요(1기통 기준). 이 화면은 실제보다 훨씬 천천히 보여 주는 거예요.', 'When a cycle ends the next begins at once. Even at idle (about 700–900 rpm) a single cylinder fires about 6–7 times a second. This screen is running far slower than reality.'], ['crank', 'piston']),
        step(3.5, ['② 액셀을 밟으면 더 큰 폭발', '② Press the accelerator for bigger explosions'], ['스로틀이 열리면 더 많은 공기가 들어오고 ECU가 연료도 같이 늘려요. 흡입 압력이 오르고 폭발 압력과 P–V 그래프의 고리가 커져요. 고리가 클수록 한 사이클에 얻는 일이 커요.', 'As the throttle opens more air enters and the ECU adds fuel to match. Intake pressure rises, the explosion pressure grows and the loop on the P–V graph gets bigger. A bigger loop means more work per cycle.'], ['throttle', 'airfilter', 'injector', 'chamber']),
        step(7.0, ['③ 연료 에너지는 어디로 갈까?', '③ Where does the fuel\'s energy go?'], ['보통의 가솔린 엔진은 연료 에너지의 약 30~35%만 일이 돼요. 나머지는 배기가스(약 1/3)와 냉각수·오일(약 1/3)로 열이 되어 나가요. 그래서 엔진은 뜨겁고 배기관도 뜨거워요.', 'A typical gasoline engine turns only about 30–35% of the fuel\'s energy into work. The rest leaves as heat: about a third in the exhaust and about a third into coolant and oil. That is why the engine and exhaust get so hot.'], ['coolant', 'oilpan', 'exmanifold', 'cat', 'muffler']),
      ],
    },
    four: {
      slow: [
        step(0, ['① 4번 실린더가 폭발한다 (0°~180°)', '① Cylinder 4 fires (0°–180°)'], ['이 시각 4번이 폭발해 크랭크축을 돌려요. 다른 실린더는 각각 흡입·압축·배기 중이에요. 화면 아래의 점화 순서 표시가 불이 켜진 번호예요.', 'Cylinder 4 is firing and turning the crankshaft. The others are on intake, compression and exhaust. The lit number in the firing-order strip shows who is firing.'], ['qfiring', 'qpistons']),
        step(6.0, ['② 2번 실린더가 폭발한다 (180°~360°)', '② Cylinder 2 fires (180°–360°)'], ['크랭크가 180° 돌아 이제 2번이 폭발해요. 4번은 배기로 넘어가고 1번은 압축을 끝내요.', 'The crank has turned 180° and cylinder 2 fires. Cylinder 4 moves to exhaust and cylinder 1 finishes compression.'], ['qfiring', 'qpistons']),
        step(12.0, ['③ 1번 실린더가 폭발한다 (360°~540°)', '③ Cylinder 1 fires (360°–540°)'], ['1번의 폭발이에요. 1번과 4번 피스톤은 늘 같은 높이에 있지만 행정은 한 사이클(720°)만큼 어긋나 있어요(하나는 압축 끝, 하나는 배기 끝).', 'Cylinder 1 fires. Pistons 1 and 4 are always at the same height, yet in different strokes: one finishing compression, the other finishing exhaust.'], ['qfiring', 'qcrank']),
        step(18.0, ['④ 3번 실린더가 폭발한다 (540°~720°)', '④ Cylinder 3 fires (540°–720°)'], ['3번의 폭발이에요. 이제 한 사이클(720°)이 끝나고 4번이 다시 폭발해요. 순서는 4 → 2 → 1 → 3 → 4…, 즉 1 → 3 → 4 → 2가 반복돼요.', 'Cylinder 3 fires. A full cycle (720°) completes and 4 fires again. The sequence 4 → 2 → 1 → 3 → 4… is the same loop as 1 → 3 → 4 → 2.'], ['qfiring', 'qpistons']),
        step(21.0, ['⑤ 캠축은 크랭크축의 절반 속도', '⑤ The camshaft turns at half crank speed'], ['왼쪽의 타이밍 벨트가 크랭크축(작은 기어)과 캠축(큰 기어)을 2 : 1로 이어요. 그래서 크랭크 2바퀴에 밸브가 정확히 한 번씩 열려요.', 'On the left a timing belt ties the crank (small sprocket) to the camshaft (large) at 2 : 1, so for every two crank turns each valve opens exactly once.'], ['qtiming', 'qcams']),
      ],
      fast: [
        step(0, ['① 네 실린더가 쉬지 않고 번갈아 폭발', '① Four cylinders firing in turn without a pause'], ['180°마다 한 번씩 폭발이 이어져서 출력이 끊기지 않아요. 1기통이면 720°에 한 번뿐이라 아주 거칠어요.', 'A power pulse arrives every 180°, so output never lapses. A single cylinder fires only once in 720° and runs much rougher.'], ['qfiring', 'qpistons']),
        step(3.5, ['② 크랭크축과 플라이휠이 회전을 매끄럽게', '② The crankshaft and flywheel smooth the rotation'], ['크랭크 핀이 위·아래로 번갈아 움직이며 흔들림을 서로 상쇄하고, 무거운 플라이휠이 폭발 사이의 빈틈을 관성으로 메워요.', 'The crank pins alternate up and down, cancelling shake, while the heavy flywheel\'s inertia fills the gaps between explosions.'], ['qcrank', 'qfly']),
        step(7.0, ['③ 밸브도 실린더마다 시차를 두고 열린다', '③ Valves open on a stagger too'], ['캠축 하나에 달린 캠들이 실린더마다 다른 방향을 향해서 밸브가 각자의 차례에 열려요.', 'The cams on a single camshaft point in different directions, so each cylinder\'s valves open on their own turn.'], ['qcams', 'qtiming']),
      ],
    },
  };

  return { ui, modes, names, stroke, cyl, four, steps };
})();
