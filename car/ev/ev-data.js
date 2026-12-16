/* 전기차 구동계 주제 데이터 — 모든 문구는 [한국어, English] 순서 배열입니다. */
window.EV = (function () {
  const f0 = v => Math.round(v);
  const f1 = v => (Math.round(v * 10) / 10).toFixed(1);
  const ui = {
    ko: {
      title: '전기차 구동계는 어떻게 동작할까? — 인터랙티브 단면도',
      h1: '⚡ 전기차 구동계는 어떻게 동작할까?',
      sub: '배터리의 직류 전기가 인버터와 모터를 거쳐 바퀴를 돌려요. 감속할 때는 거꾸로 전기를 되돌려 줘요. 부품을 눌러 가며 알아보세요.',
      lead: '⚡ 이 페이지는 승용 전기차의 <b>구동계(배터리 → 인버터 → 모터 → 감속기 → 바퀴)</b>를 기준으로 했어요. <b>구동계 배치</b> 탭에서는 에너지가 흐르는 길을 위에서 내려다본 단면으로 따라가고, <b>모터와 인버터의 원리</b> 탭에서는 3상 교류와 회전 자기장이 어떻게 회전자를 돌리는지 봐요. <b>🚀 가속</b>과 <b>🔋 회생제동</b> 모드를 비교해 보세요. 충전과 배터리 셀 내부는 다음 주제로 남겨 뒀어요.',
      foot: '도면은 이해를 돕기 위해 단순화한 모식도예요(수치는 설명용 근사값이고 차종마다 크게 달라요. 시간도 짧게 줄여서 보여 줘요). 전기차의 고전압 배터리와 주황색 케이블은 위험해요. 절대 직접 만지거나 분해하지 말고 전문 정비소에 맡기세요. ⌨ 키보드: 스페이스(재생/정지), ←/→(단계), Esc(선택 해제)',
      capSpeed: '속도', capPower: '출력', capRpm: '모터 회전수', capSoc: '배터리 잔량', capReady: '준비됨',
      capSec: '모터 단면 (회전축 방향에서 본 모습)', capField: '자기장', capFreq: '전기 주파수',
      capPh: '3상 교류 전류', capPwm: '인버터 스위치 (켜짐=초록)', capDc: '직류', capPw: '구동 출력(+)과 회생 출력(−)', capTm: '시간', capKw: '출력',
    },
    en: {
      title: 'How Does an EV Drivetrain Work? — Interactive Cutaway',
      h1: '⚡ How does an electric-car drivetrain work?',
      sub: 'DC power from the battery passes through the inverter and motor to turn the wheels, and flows back when you slow down. Click the parts to explore.',
      lead: '⚡ This page is based on the <b>drivetrain of a passenger EV (battery → inverter → motor → reducer → wheels)</b>. The <b>Drivetrain layout</b> tab follows the energy path in a top-down cutaway, and the <b>Motor & inverter principle</b> tab shows how three-phase AC and a rotating magnetic field turn the rotor. Compare the <b>🚀 Accelerate</b> and <b>🔋 Regenerate</b> modes. Charging and the inside of battery cells are left for a later topic.',
      foot: 'This is a simplified schematic (numbers are typical approximations and vary a lot between models; time is compressed). An EV\'s high-voltage battery and orange cables are dangerous. Never touch or open them; leave that to a qualified shop. ⌨ Keyboard: Space (play/pause), ←/→ (steps), Esc (deselect)',
      capSpeed: 'Speed', capPower: 'Power', capRpm: 'Motor speed', capSoc: 'Battery charge', capReady: 'Ready',
      capSec: 'Motor cross-section (looking along the shaft)', capField: 'Field', capFreq: 'Electrical frequency',
      capPh: 'Three-phase AC currents', capPwm: 'Inverter switches (on = green)', capDc: 'DC', capPw: 'Drive power (+) and regen power (−)', capTm: 'Time', capKw: 'Power',
    },
  };
  const modes = [
    { id: 'accel', label: ['🚀 가속', '🚀 Accelerate'] },
    { id: 'regen', label: ['🔋 회생제동', '🔋 Regenerate'] },
  ];
  const names = { drive: ['구동계 배치', 'Drivetrain layout'], motor: ['모터와 인버터의 원리', 'Motor & inverter principle'] };

  /* ---------- 장면 1: 구동계 배치 ---------- */
  const drive = [
    { id: 'pedal', n: 1, m: [209, 256], l: { x: 170, y: 436, a: 'middle' }, lbl: ['가속 페달·제어기', 'Pedal & controller'], lead: [[209, 266], [176, 422]],
      name: ['가속 페달과 차량 제어기 (VCU)', 'Accelerator pedal & vehicle controller (VCU)'], short: ['페달·VCU', 'Pedal & VCU'], zone: ['운전석 발밑', 'Driver\'s footwell'],
      role: ['운전자가 원하는 힘을 읽어서 인버터에게 "이만큼 돌려 줘"라고 전하는 곳이에요.', 'Where the driver\'s wish is read and passed to the inverter as "give me this much torque".'],
      how: ['페달의 각도를 위치 센서(보통 2개)가 읽어요. 차량 제어기(VCU)는 그 값에 속도, 배터리가 줄 수 있는 전력, 온도를 함께 따져서 모터가 내야 할 토크를 정하고 인버터로 전달해요. 페달에서 발을 떼면 마이너스 토크(회생제동)를 요청해서 차가 천천히 감속해요. 원 페달 주행이라고 불러요. 가솔린 차의 변속기 같은 기어 선택 없이 토크가 바로 나와요.', 'Position sensors (usually two) read the pedal angle. The vehicle controller (VCU) combines that with speed, available battery power and temperatures to decide the motor torque and sends it to the inverter. Lifting off the pedal requests negative torque (regenerative braking), so the car slows by itself, known as one-pedal driving. There is no gear selection like a gasoline car\'s transmission: torque arrives directly.'],
      trouble: ['페달 센서가 서로 다른 값을 내면 안전을 위해 출력을 제한해요(거북이 경고등). 회생제동이 강하다고 느끼면 설정에서 단계를 바꿀 수 있어요.', 'If the two pedal sensors disagree, power is limited for safety (a "turtle" warning). If regen feels too strong, the level can usually be changed in settings.'],
      principle: [['토크 지령', '이중 센서'], ['Torque request', 'Redundant sensors']], related: ['inverter', 'motor'],
      live: s => [`페달 <b>${Math.round(s.p * 100)}%</b> · 요청 출력 <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)}kW</b>`, `Pedal <b>${Math.round(s.p * 100)}%</b> · requested <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW</b>`] },

    { id: 'battery', n: 2, m: [430, 256], l: { x: 430, y: 96, a: 'middle' }, lbl: ['고전압 배터리 팩', 'High-voltage battery pack'], lead: [[430, 246], [430, 102]],
      name: ['고전압 배터리 팩', 'High-voltage battery pack'], short: ['배터리 팩', 'Battery pack'], zone: ['바닥 한가운데', 'Under the floor, center'],
      role: ['차가 움직일 전기를 담아 두는 큰 전지 묶음이에요. 승용차 한 대분의 연료 탱크 역할을 해요.', 'The big bundle of cells that stores the electricity the car will use, the fuel tank of an EV.'],
      how: ['수천 개의 리튬이온 전지 셀을 모듈로 묶고 직렬로 이어서 약 400V(차종에 따라 800V)를 만들어요. 용량은 보통 50~100kWh이고 무게는 400~600kg에 이르러요. 바닥에 넓게 깔려서 차의 무게중심이 낮아져요. 전기는 직류(DC)로 나와요. 그림에서 칸마다의 색은 남은 양이고 많이 쓰면 따뜻해져요.', 'Thousands of lithium-ion cells are grouped into modules and wired in series to make roughly 400 V (800 V on some models). Capacity is typically 50–100 kWh and weight 400–600 kg. Spread flat under the floor, it lowers the center of gravity. Power comes out as direct current (DC). In the picture each block\'s color shows its charge, and it warms up under heavy use.'],
      trouble: ['너무 춥거나 더우면 낼 수 있는 힘과 충전 속도가 줄어요. 완충·완전 방전을 자주 하면 수명이 빨리 줄어서 보통 20~80% 사이를 권해요.', 'Cold or heat reduces the power it can deliver and its charging speed. Frequent 100% or 0% extremes shorten its life, so 20–80% is often recommended.'],
      safety: ['고전압 배터리는 사고 때 위험해요. 파손된 차에는 가까이 가지 말고 정비는 반드시 전문가에게 맡기세요.', 'High-voltage batteries are hazardous after damage. Stay away from a damaged car and leave all service to professionals.'],
      principle: [['리튬이온 전지', '직렬 연결'], ['Lithium-ion cells', 'Series connection']], related: ['bms', 'contactor', 'cooling'],
      live: s => [`잔량 <b>${f1(s.soc)}%</b> · 출력 <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)}kW</b> (${s.kw >= 0 ? '방전' : '충전'}) · 전류 약 ${f0(Math.abs(s.amp))}A`, `Charge <b>${f1(s.soc)}%</b> · <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW</b> (${s.kw >= 0 ? 'discharging' : 'charging'}) · about ${f0(Math.abs(s.amp))} A`] },

    { id: 'bms', n: 3, m: [281, 256], l: { x: 262, y: 96, a: 'middle' }, lbl: ['배터리 관리 장치 (BMS)', 'Battery management (BMS)'], lead: [[281, 246], [266, 102]],
      name: ['배터리 관리 장치 (BMS)', 'Battery management system (BMS)'], short: ['BMS', 'BMS'], zone: ['배터리 팩 앞쪽', 'Front of the battery pack'],
      role: ['전지 셀 하나하나의 전압과 온도를 지켜보고 위험하면 전기를 끊는 감시 장치예요.', 'The watchdog that checks every cell\'s voltage and temperature and cuts power when something is unsafe.'],
      how: ['셀 전압을 거의 실시간으로 재서 가장 약한 셀이 한계를 넘지 않게 해요. 셀마다 충전량이 달라지면 높은 셀의 전기를 조금 덜어 내서 맞춰요(셀 밸런싱). 전압·전류·온도로 남은 양(SOC)을 추정해서 계기판에 보내 주고, 지금 낼 수 있는 최대 출력도 VCU에 알려 줘요. 이상이 생기면 컨택터를 열어서 팩을 차에서 분리해요.', 'It measures cell voltages continuously so the weakest cell never crosses its limits. When charge drifts between cells, it bleeds a little from the high ones (cell balancing). From voltage, current and temperature it estimates the state of charge (SOC) for the dashboard and tells the VCU the maximum power available now. On a fault it opens the contactors to isolate the pack.'],
      trouble: ['남은 양 표시는 추정치라서 추운 날이나 노후 배터리에서는 오차가 커져요. 가끔 100%까지 충전하면 보정이 도움 돼요.', 'The charge gauge is an estimate, so it drifts in cold weather or on an aging pack. An occasional full charge helps recalibrate it.'],
      principle: [['셀 감시', '밸런싱'], ['Cell monitoring', 'Balancing']], related: ['battery', 'contactor'],
      live: s => [`잔량 추정 <b>${f1(s.soc)}%</b> · 상태 <b>정상</b> · 허용 출력 약 ${s.maxKw}kW`, `Estimated charge <b>${f1(s.soc)}%</b> · status <b>OK</b> · allowed power about ${s.maxKw} kW`] },

    { id: 'contactor', n: 4, m: [584, 256], l: { x: 540, y: 436, a: 'middle' }, lbl: ['메인 컨택터', 'Contactor'], lead: [[582, 270], [546, 422]],
      name: ['메인 컨택터 (고전압 릴레이)', 'Main contactor (high-voltage relay)'], short: ['컨택터', 'Contactor'], zone: ['배터리와 인버터 사이', 'Between battery and inverter'],
      role: ['시동을 걸 때 닫혀서 배터리 전기를 차에 연결하고, 위험하면 열어서 끊는 큰 스위치예요.', 'A big switch that closes at power-up to connect the battery to the car and opens to cut it when unsafe.'],
      how: ['전자석으로 큰 접점을 붙였다 떼는 릴레이예요. 시동을 걸면 먼저 저항을 거쳐 천천히 전기를 보내서(프리차지) 인버터 안의 큰 콘덴서를 충전한 뒤, 메인 접점이 닫혀요. 처음부터 확 닫으면 순간 전류가 너무 커서 접점이 녹아붙어요. 시동 소리가 "딸깍" 하는 게 이 소리예요. 사고로 에어백이 터지면 자동으로 열려요.', 'A relay in which an electromagnet brings large contacts together or apart. At power-up it first feeds current through a resistor (precharge) to fill the inverter\'s big capacitor, then the main contact closes. Slamming shut at once would draw a huge inrush that welds the contacts. The "click" at start-up is this. It opens automatically when airbags deploy.'],
      trouble: ['컨택터가 안 닫히면 "시스템 점검" 같은 경고가 뜨고 출발할 수 없어요. 12V 보조 배터리가 약해도 증상이 같아요.', 'If it fails to close, a warning appears and the car cannot move. A weak 12 V battery causes the same symptom.'],
      safety: ['컨택터는 차가 꺼지면 열려요. 그래도 인버터 속 콘덴서가 한동안 전기를 머금고 있어서 정비는 전문가만 해야 해요.', 'It opens when the car is off, but capacitors in the inverter hold charge for a while, so only professionals should service it.'],
      principle: [['전자석 릴레이', '프리차지'], ['Electromagnetic relay', 'Precharge']], related: ['battery', 'inverter'],
      live: s => s.contact ? ['<b>닫힘</b> · 배터리와 인버터가 연결됨', '<b>Closed</b> · battery connected to inverter'] : ['<b>열림</b> · 고전압이 차단됨', '<b>Open</b> · high voltage isolated'] },

    { id: 'inverter', n: 5, m: [639, 238], l: { x: 625, y: 96, a: 'middle' }, lbl: ['인버터', 'Inverter'], lead: [[639, 228], [628, 102]],
      name: ['인버터 (직류↔3상 교류 변환)', 'Inverter (DC ↔ three-phase AC)'], short: ['인버터', 'Inverter'], zone: ['모터 옆', 'Next to the motor'],
      role: ['배터리의 직류를 모터가 쓰는 3상 교류로 바꾸고, 회생할 때는 거꾸로 바꿔요.', 'Turns the battery\'s DC into the three-phase AC the motor uses, and back again during regeneration.'],
      how: ['반도체 스위치(IGBT 또는 SiC MOSFET) 6개가 1초에 수천~수만 번 켜졌다 꺼지면서 직류를 잘게 썰어요(PWM). 이 펄스의 폭을 사인파 모양으로 바꿔 주면 모터 코일에는 평균적으로 부드러운 교류가 흘러요. 교류의 주파수가 높으면 모터가 빨리 돌고, 전류가 크면 힘이 세져요. 효율이 97~99%로 높지만 남는 열은 냉각수로 식혀요.', 'Six semiconductor switches (IGBTs or SiC MOSFETs) turn on and off thousands to tens of thousands of times a second, chopping the DC (PWM). By varying pulse widths in a sine pattern, the motor coils see a smooth AC on average. Higher AC frequency spins the motor faster; more current gives more torque. Efficiency is 97–99%, and the remaining heat is carried away by coolant.'],
      trouble: ['과열하면 출력이 줄어요. 인버터 고장은 큰 수리비가 들지만 대부분 경고등으로 먼저 알려 줘요.', 'Overheating reduces power. An inverter failure is costly but usually warns you first with a dashboard light.'],
      safety: ['인버터 안에는 전원이 꺼진 뒤에도 전기가 남은 콘덴서가 있어요. 뚜껑을 열지 마세요.', 'Inverter capacitors can stay charged after power-off. Never open the cover.'],
      principle: [['PWM', '전력 반도체'], ['PWM', 'Power semiconductors']], related: ['motor', 'cooling'],
      goto: { scene: 'motor', part: 'igbt', label: ['스위칭 원리 보기', 'See the switching'] },
      live: s => [`${s.kw >= 0 ? '직류 → 교류 (구동)' : '교류 → 직류 (회생)'} · 주파수 <b>${f0(s.freq)}Hz</b> · 온도 <b>${f0(s.tI)}°C</b>`, `${s.kw >= 0 ? 'DC → AC (drive)' : 'AC → DC (regen)'} · frequency <b>${f0(s.freq)} Hz</b> · <b>${f0(s.tI)}°C</b>`] },

    { id: 'motor', n: 6, m: [720, 206], l: { x: 790, y: 96, a: 'middle' }, lbl: ['구동 모터', 'Drive motor'], lead: [[722, 196], [786, 102]],
      name: ['구동 모터 (영구자석 동기 모터)', 'Drive motor (permanent-magnet synchronous)'], short: ['구동 모터', 'Drive motor'], zone: ['뒷바퀴 차축', 'Rear axle'],
      role: ['전기를 받아 회전하는 힘으로 바꾸는 장치예요. 엔진을 대신해요.', 'Converts electricity into rotating force, taking the place of the engine.'],
      how: ['고정된 바깥쪽 코일(스테이터)에 3상 교류를 흘리면 회전하는 자기장이 생겨요. 안쪽 회전자에는 강한 영구자석이 있어서 이 자기장을 따라 돌아요. 정지한 순간부터 최대 토크를 낼 수 있어서 출발이 힘차고 분당 15,000회전 안팎까지 돌아요. 효율은 90~97%로 엔진(약 30~40%)보다 훨씬 높아요. 부품 수가 적어서 오일 교환이 필요 없어요.', 'Three-phase AC through the fixed outer coils (the stator) creates a rotating magnetic field. The rotor inside carries strong permanent magnets and follows that field. It can give full torque from standstill, so launch is strong, and it spins up to about 15,000 rpm. Efficiency is 90–97%, far above an engine\'s 30–40%. With few parts it needs no oil changes.'],
      trouble: ['모터 자체는 고장이 적지만 과열하면 자석이 힘을 잃을 수 있어서 온도가 높으면 출력을 제한해요. 베어링 소음이 나면 점검이 필요해요.', 'Motors rarely fail, but heat can weaken the magnets, so power is limited when hot. A bearing whine calls for inspection.'],
      principle: [['회전 자기장', '영구자석 동기'], ['Rotating field', 'Synchronous motor']], related: ['inverter', 'reducer', 'cooling'],
      goto: { scene: 'motor', part: 'rfield', label: ['회전 자기장 보기', 'See the rotating field'] },
      live: s => [`회전수 <b>${f0(s.rpm)}rpm</b> · 출력 <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)}kW</b> · 온도 <b>${f0(s.tM)}°C</b>`, `<b>${f0(s.rpm)} rpm</b> · <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW</b> · <b>${f0(s.tM)}°C</b>`] },

    { id: 'reducer', n: 7, m: [720, 261], l: { x: 780, y: 436, a: 'middle' }, lbl: ['감속기·차동장치', 'Reducer & differential'], lead: [[726, 274], [776, 422]],
      name: ['감속기와 차동장치', 'Reducer & differential'], short: ['감속기', 'Reducer'], zone: ['모터 바로 아래', 'Just below the motor'],
      role: ['모터의 빠른 회전을 늦추고 힘을 키운 뒤, 좌우 바퀴에 나눠 주는 기어 상자예요.', 'A gearbox that slows the motor\'s fast spin, multiplies torque, and splits it between the left and right wheels.'],
      how: ['모터는 분당 만 회전 넘게 돌지만 바퀴는 천 회전 안팎이어서 기어비 약 8~10:1로 줄여요. 회전이 1/9로 줄면 힘은 약 9배로 커져요. 가솔린 차와 달리 여러 단 변속기가 없는 고정 1단이에요. 모터가 아주 넓은 회전수에서 힘을 내기 때문이에요. 차동장치는 코너에서 안쪽과 바깥쪽 바퀴가 다른 속도로 돌 수 있게 해요.', 'The motor spins past 10,000 rpm while the wheels turn around 1,000, so a ratio of about 8–10:1 slows it down. Cutting speed to 1/9 multiplies torque about nine times. Unlike a gasoline car there is no multi-speed gearbox, just one fixed ratio, because the motor gives torque over a very wide speed range. The differential lets the inner and outer wheels turn at different speeds in a corner.'],
      trouble: ['기어 오일은 오래 써도 되지만 주기적인 점검이 필요해요. 가속할 때 "윙" 하는 소리는 기어와 모터의 고주파 소리라서 어느 정도 정상이에요.', 'The gear oil lasts long but still needs periodic checks. A whine under acceleration is partly normal motor-and-gear noise.'],
      principle: [['기어비', '토크 증폭'], ['Gear ratio', 'Torque multiplication']], related: ['motor', 'wheel'],
      live: s => [`모터 <b>${f0(s.rpm)}rpm</b> → 바퀴 <b>${f0(s.rpm / 9)}rpm</b> (감속비 9:1)`, `Motor <b>${f0(s.rpm)} rpm</b> → wheels <b>${f0(s.rpm / 9)} rpm</b> (9:1 reduction)`] },

    { id: 'wheel', n: 8, m: [720, 371], l: { x: 772, y: 372, a: 'start' }, lbl: ['구동축·바퀴', 'Drive shafts & wheels'], lead: [[729, 371], [768, 372]],
      name: ['구동축과 바퀴', 'Drive shafts & wheels'], short: ['구동축·바퀴', 'Shafts & wheels'], zone: ['뒷바퀴', 'Rear wheels'],
      role: ['모터의 힘을 도로로 전하는 마지막 부품이에요. 감속할 때는 반대로 바퀴가 모터를 돌려요.', 'The final link that delivers motor force to the road. When slowing down, the wheels spin the motor instead.'],
      how: ['감속기 양쪽에서 나온 구동축(드라이브샤프트)이 바퀴를 돌려요. 가속할 때는 모터 → 바퀴 방향으로 힘이 가고, 페달에서 발을 떼면 차의 관성이 바퀴를 거쳐 모터를 돌려요. 이때 모터는 발전기가 되어 전기를 만들고, 그 전기를 만드는 데 드는 저항이 차를 감속시켜요. 평소 감속의 상당 부분을 회생제동이 맡아서 일반 브레이크 패드는 거의 닳지 않아요.', 'Drive shafts from either side of the reducer turn the wheels. While accelerating, force goes motor → wheels. Lift off the pedal and the car\'s momentum turns the motor through the wheels: the motor becomes a generator, and the resistance of making electricity slows the car. Regenerative braking handles most everyday slowing, so friction brake pads barely wear.'],
      trouble: ['회생제동은 배터리가 가득 찼거나 매우 차가우면 약해져요. 급하게 멈출 때나 속도가 아주 낮을 때는 마찰 브레이크가 함께 일해요(회생과 마찰의 협조 제어).', 'Regen weakens when the battery is full or very cold. In hard stops or at very low speed, the friction brakes work along with it (blended braking).'],
      principle: [['관성', '회생제동'], ['Inertia', 'Regenerative braking']], related: ['reducer', 'motor'],
      live: s => [`속도 <b>${f0(s.v)}km/h</b> · ${s.kw >= 0 ? '모터가 바퀴를 돌림' : '바퀴가 모터를 돌림 (회생)'}`, `Speed <b>${f0(s.v)} km/h</b> · ${s.kw >= 0 ? 'motor drives the wheels' : 'wheels drive the motor (regen)'}`] },

    { id: 'dcdc', n: 9, m: [668, 318], l: { x: 650, y: 436, a: 'middle' }, lbl: ['12V 변환기', '12 V converter'], lead: [[668, 328], [652, 422]],
      name: ['저전압 변환기 (DC-DC)', 'Low-voltage converter (DC-DC)'], short: ['DC-DC', 'DC-DC'], zone: ['인버터 아래', 'Below the inverter'],
      role: ['고전압을 12V로 낮춰서 전조등·화면·펌프 같은 작은 장치에 쓰게 해 줘요.', 'Steps the high voltage down to 12 V for headlights, screens, pumps and other small loads.'],
      how: ['전기차에도 12V 보조 배터리가 있어요. 컴퓨터와 조명, 와이퍼, 도어락 등 대부분의 장치가 12V로 작동하기 때문이에요. 가솔린 차에서는 엔진이 돌리는 발전기(알터네이터)가 12V 배터리를 충전하지만 전기차에는 엔진이 없어서 DC-DC 변환기가 고전압에서 12V를 만들어 대신 충전해요.', 'EVs also have a 12 V auxiliary battery, because most devices (computers, lights, wipers, door locks) run on 12 V. A gasoline car\'s engine-driven alternator charges it, but an EV has no engine, so a DC-DC converter makes 12 V from the high-voltage pack instead.'],
      trouble: ['큰 배터리가 가득 있어도 12V 보조 배터리가 방전되면 시동이 안 걸려요. 전기차에서 가장 흔한 "안 켜짐"의 원인이에요.', 'Even with a full traction battery, a dead 12 V battery means the car will not start. It is the most common "won\'t turn on" cause in EVs.'],
      principle: [['강압 변환', '스위칭 전원'], ['Step-down conversion', 'Switching supply']], related: ['battery', 'contactor'],
      live: s => s.contact ? [`<b>작동 중</b> · 12V 장치에 약 ${f1(0.35 + Math.abs(s.kw) * .004)}kW 공급`, `<b>Running</b> · supplying about ${f1(0.35 + Math.abs(s.kw) * .004)} kW to 12 V loads`] : ['<b>대기</b>', '<b>Standby</b>'] },

    { id: 'cooling', n: 10, m: [122, 256], l: { x: 116, y: 96, a: 'middle' }, lbl: ['냉각 회로', 'Cooling loop'], lead: [[122, 246], [118, 102]],
      name: ['냉각 회로', 'Cooling loop'], short: ['냉각 회로', 'Cooling'], zone: ['차 앞쪽에서 한 바퀴', 'A loop from the front'],
      role: ['배터리·인버터·모터가 쓰고 남은 열을 물로 실어 나르는 순환 회로예요.', 'A circulating loop that carries the waste heat of the battery, inverter and motor away in coolant.'],
      how: ['전기 펌프가 부동액(냉각수)을 순환시켜요. 인버터와 모터를 지나며 열을 받아서 앞쪽 라디에이터로 가서 바람에 식어요. 배터리는 20~40°C에서 가장 좋아서 추울 때는 오히려 데우고 더울 때는 식혀요. 최근 차들은 히트펌프로 실내 난방과 배터리 온도를 함께 관리해서 겨울 주행거리 감소를 줄여요. 그림에서 파란 선이 순환하는 냉각수예요.', 'An electric pump circulates coolant. It picks up heat from the inverter and motor and cools in the front radiator. A battery works best at 20–40 °C, so it is warmed when cold and cooled when hot. Recent cars use a heat pump to manage cabin heating and battery temperature together, easing winter range loss. The blue line in the picture is the circulating coolant.'],
      trouble: ['냉각수가 부족하면 과열 경고와 함께 출력이 제한돼요. 엔진 냉각수와 달리 고전압 부품을 식혀서 전기 전도가 낮은 전용 냉각수를 써야 해요.', 'Low coolant brings an overheating warning and reduced power. Unlike engine coolant, it must be a special low-conductivity type because it touches high-voltage parts.'],
      principle: [['강제 순환', '열 관리'], ['Forced circulation', 'Thermal management']], related: ['inverter', 'motor', 'battery'],
      live: s => [`인버터 <b>${f0(s.tI)}°C</b> · 모터 <b>${f0(s.tM)}°C</b> · 배터리 <b>${f0(s.tB)}°C</b>`, `Inverter <b>${f0(s.tI)}°C</b> · motor <b>${f0(s.tM)}°C</b> · battery <b>${f0(s.tB)}°C</b>`] },
  ];

  /* ---------- 장면 2: 모터와 인버터의 원리 ---------- */
  const motor = [
    { id: 'stator', n: 1, m: [170, 190], l: { x: 46, y: 112, a: 'start' }, lbl: ['스테이터 코일', 'Stator coils'], lead: [[162, 182], [100, 118]],
      name: ['스테이터 (고정된 3상 코일)', 'Stator (fixed three-phase coils)'], short: ['스테이터', 'Stator'], zone: ['바깥쪽 고리', 'Outer ring'],
      role: ['안쪽 회전자를 감싸고 있는 고정된 코일이에요. 전류가 흐르면 전자석이 돼요.', 'The fixed coils around the rotor; they become electromagnets when current flows.'],
      how: ['철심 이빨(톱니)마다 구리선을 감아 놨어요. 그림에서는 6개의 이빨이 U·V·W 세 상으로 나뉘어요. 전류가 한 방향이면 N극, 반대 방향이면 S극이 돼요(주황은 N극, 파랑은 S극 쪽 전류). 세 상의 전류가 서로 120도씩 어긋나게 흐르면 자기장이 이빨을 따라 한 칸씩 이동하며 원을 그려요.', 'Copper wire is wound around each iron tooth. Here six teeth are split into three phases, U, V and W. Current one way makes a north pole, the other way a south (orange = north-side current, blue = south-side). When the three currents are 120° apart in timing, the field moves tooth to tooth around the circle.'],
      trouble: ['과열하면 코일 절연이 열화돼요. 그래서 모터 안에 온도 센서가 있고 냉각수가 케이스를 감싸고 있어요.', 'Overheating degrades coil insulation, which is why motors have temperature sensors and a coolant jacket.'],
      principle: [['전자석', '3상 권선'], ['Electromagnet', 'Three-phase winding']], related: ['rfield', 'phase'],
      live: s => [`U <b>${f1(s.iu)}</b> · V <b>${f1(s.iv)}</b> · W <b>${f1(s.iw)}</b> (상대 전류)`, `U <b>${f1(s.iu)}</b> · V <b>${f1(s.iv)}</b> · W <b>${f1(s.iw)}</b> (relative current)`] },

    { id: 'rotor', n: 2, m: [250, 310], l: { x: 46, y: 478, a: 'start' }, lbl: ['영구자석 회전자', 'Permanent-magnet rotor'], lead: [[240, 316], [96, 468]],
      name: ['회전자 (영구자석)', 'Rotor (permanent magnets)'], short: ['회전자', 'Rotor'], zone: ['가운데 원통', 'Central cylinder'],
      role: ['가운데에서 도는 부분이에요. 강한 자석이 들어 있어서 스테이터의 자기장을 따라가요.', 'The turning part in the middle. Its strong magnets follow the stator\'s field.'],
      how: ['회전자에는 네오디뮴 같은 강한 영구자석이 박혀 있어요(그림은 한 쌍인 N-S 2극 모형이고 실제 모터는 4~8극이에요). 자석은 스테이터 자기장이 도는 방향으로 끌려가요. 자기장보다 조금 뒤처져서 따라갈 때 구동 토크가 나요(그림의 각도 차이). 반대로 자기장보다 앞서 가면 자석이 코일을 훑고 지나가며 전기를 만들어 내요(발전, 회생).', 'The rotor carries strong permanent magnets such as neodymium (the picture shows a single N–S pair; real motors have 4–8 poles). The magnets are pulled along as the stator field turns. When the rotor trails slightly behind the field, it produces drive torque (see the angle between them). When it leads the field instead, the magnets sweep past the coils and generate electricity (regen).'],
      trouble: ['영구자석은 매우 뜨거우면 자력이 약해지므로 모터 온도를 지켜야 해요. 희토류 자석을 아예 쓰지 않는 모터도 있어요.', 'Permanent magnets weaken when very hot, so motor temperature is guarded. Some motors avoid rare-earth magnets altogether.'],
      principle: [['영구자석', '토크 각'], ['Permanent magnet', 'Torque angle']], related: ['rfield', 'stator'],
      live: s => [`${s.kw >= 0 ? '회전자가 자기장보다 <b>뒤</b> → 구동' : '회전자가 자기장보다 <b>앞</b> → 발전'} · 각도 차 <b>${f0(Math.abs(s.delta) * 57.3)}°</b>`, `${s.kw >= 0 ? 'Rotor <b>behind</b> the field → driving' : 'Rotor <b>ahead</b> of the field → generating'} · angle gap <b>${f0(Math.abs(s.delta) * 57.3)}°</b>`] },

    { id: 'rfield', n: 3, m: [380, 200], l: { x: 504, y: 112, a: 'end' }, lbl: ['회전 자기장', 'Rotating field'], lead: [[388, 192], [470, 118]],
      name: ['회전 자기장', 'Rotating magnetic field'], short: ['회전 자기장', 'Rotating field'], zone: ['모터 안 공간', 'Inside the motor'],
      role: ['세 상의 전류가 합쳐져서 만드는, 돌아가는 자석이에요. 모터가 도는 이유예요.', 'The spinning "magnet" made by the three currents together; the reason the motor turns.'],
      how: ['U·V·W 세 코일에 120도씩 어긋난 교류가 흐르면 각 코일의 자기장이 합쳐져서 크기가 일정하고 방향이 빙글빙글 도는 하나의 자기장이 돼요(주황 화살표). 인버터가 교류의 주파수를 높이면 자기장이 빨리 돌고 회전자도 따라서 빨리 돌아요. 이처럼 자기장과 같은 속도로 도는 모터를 동기 모터라고 불러요. 사실 속도를 정하는 건 주파수예요.', 'When AC currents 120° apart flow in coils U, V and W, their fields add up to a single field of constant size whose direction keeps turning (the orange arrow). Raising the AC frequency in the inverter makes the field, and so the rotor, spin faster. A motor that turns in step with the field is called synchronous. In effect, frequency sets the speed.'],
      trouble: ['자기장과 회전자의 각도(토크 각)가 너무 크면 동기가 풀려서 힘이 갑자기 떨어져요. 인버터가 회전자의 위치를 센서로 보면서 각도를 맞춰요.', 'If the angle between field and rotor gets too large, synchronism is lost and torque collapses. The inverter watches the rotor position with a sensor and keeps the angle right.'],
      principle: [['회전 자기장', '동기 속도'], ['Rotating field', 'Synchronous speed']], related: ['phase', 'rotor'],
      goto: { scene: 'drive', part: 'motor', label: ['구동 모터로 가기', 'Back to the motor'] },
      live: s => [`전기 주파수 <b>${f0(s.freq)}Hz</b> · 회전수 <b>${f0(s.rpm)}rpm</b>`, `Electrical frequency <b>${f0(s.freq)} Hz</b> · <b>${f0(s.rpm)} rpm</b>`] },

    { id: 'phase', n: 4, m: [852, 76], l: { x: 566, y: 76, a: 'start' }, lbl: ['3상 교류 파형', 'Three-phase waveforms'],
      name: ['3상 교류 전류', 'Three-phase AC currents'], short: ['3상 교류', 'Three-phase AC'], zone: ['오른쪽 위 카드', 'Top-right card'],
      role: ['120도씩 어긋난 세 개의 사인파 전류예요. 이 어긋남이 자기장을 돌게 해요.', 'Three sine-wave currents 120° apart; that offset is what makes the field turn.'],
      how: ['빨강(U), 초록(V), 파랑(W) 곡선이 한 주기에 세 번 어긋나서 차례로 가장 높아져요. 세로선은 지금 시점이고 세 선과 만나는 높이가 그 순간 코일에 흐르는 전류예요. 세 전류의 합은 언제나 0이라서 세 가닥의 선만으로 에너지를 보낼 수 있어요. 속도가 올라가면 곡선이 빽빽해져요(주파수 증가).', 'The red (U), green (V) and blue (W) curves peak one after another, each offset by a third of a cycle. The vertical line is now, and where it meets each curve is the current in that coil at this instant. The three always sum to zero, so three wires are enough to carry the energy. As speed rises the curves bunch up (higher frequency).'],
      trouble: ['세 상의 균형이 깨지면 진동과 소음이 생기고 효율이 떨어져요.', 'If the three phases become unbalanced, vibration, noise and lower efficiency follow.'],
      principle: [['3상 교류', '위상차 120°'], ['Three-phase AC', '120° phase shift']], related: ['stator', 'igbt'],
      live: s => [`U <b>${f1(s.iu)}</b> · V <b>${f1(s.iv)}</b> · W <b>${f1(s.iw)}</b> · 주파수 <b>${f0(s.freq)}Hz</b>`, `U <b>${f1(s.iu)}</b> · V <b>${f1(s.iv)}</b> · W <b>${f1(s.iw)}</b> · <b>${f0(s.freq)} Hz</b>`] },

    { id: 'igbt', n: 5, m: [852, 222], l: { x: 566, y: 222, a: 'start' }, lbl: ['인버터 스위치', 'Inverter switches'],
      name: ['인버터 스위칭 (PWM)', 'Inverter switching (PWM)'], short: ['스위칭', 'Switching'], zone: ['오른쪽 가운데 카드', 'Middle-right card'],
      role: ['위·아래 스위치를 번갈아 켜서 직류를 교류처럼 만드는 부분이에요.', 'The upper and lower switches that alternate to make DC behave like AC.'],
      how: ['상마다 위(+쪽)와 아래(−쪽) 스위치가 한 쌍이에요. 위가 켜지면 그 상이 배터리의 +와 이어지고 아래가 켜지면 −와 이어져요(둘은 절대 동시에 켜지지 않아요). 아주 빠르게 번갈아 켜서 켜진 시간의 비율(듀티)을 사인파 모양으로 바꾸면 모터 코일에는 평균적으로 부드러운 교류 전류가 흘러요. 그림의 초록색이 지금 켜진 스위치예요. 회생할 때는 모터에서 생긴 교류를 같은 스위치로 직류로 되돌려요.', 'Each phase has an upper (+) and a lower (−) switch. When the upper is on the phase connects to the battery\'s +, when the lower is on it connects to − (never both at once). Alternating extremely fast and varying the on-time fraction (duty) in a sine pattern gives the coil a smooth AC on average. Green in the picture marks the switch that is on right now. In regeneration the same switches rectify the motor\'s AC back to DC.'],
      trouble: ['스위치는 켜지고 꺼질 때마다 조금씩 열이 나요. 스위칭 속도를 높이면 더 부드럽지만 열이 늘어나서 SiC 같은 새 소재가 쓰여요.', 'Each switch turn-on and turn-off wastes a bit of heat. Faster switching is smoother but hotter, which is why newer materials like SiC are used.'],
      principle: [['PWM', '정류와 인버팅'], ['PWM', 'Inversion & rectification']], related: ['phase', 'stator'],
      goto: { scene: 'drive', part: 'inverter', label: ['인버터로 가기', 'Back to the inverter'] },
      live: s => [`${s.kw >= 0 ? '직류를 교류로 (구동)' : '교류를 직류로 (회생)'} · 듀티 U <b>${Math.round(s.dutyU * 100)}%</b>`, `${s.kw >= 0 ? 'DC to AC (drive)' : 'AC to DC (regen)'} · duty U <b>${Math.round(s.dutyU * 100)}%</b>`] },

    { id: 'power', n: 6, m: [852, 362], l: { x: 566, y: 362, a: 'start' }, lbl: ['구동·회생 전력', 'Drive & regen power'],
      name: ['구동 전력과 회생 전력', 'Drive power and regen power'], short: ['전력 그래프', 'Power graph'], zone: ['오른쪽 아래 카드', 'Bottom-right card'],
      role: ['배터리에서 나가는 전력(+)과 들어오는 전력(−)이 시간에 따라 어떻게 변하는지 보여 줘요.', 'Shows how power leaving the battery (+) and entering it (−) changes over time.'],
      how: ['주황 영역은 배터리가 내보내는 구동 전력이고 초록 영역은 감속하면서 배터리로 되돌려 주는 회생 전력이에요. 가속 모드에서는 힘차게 출발할 때 크게 올라갔다가 정속 주행에서는 작아져요. 회생 모드에서는 페달에서 발을 뗀 순간부터 영역이 0 아래로 내려가요. 속도가 줄어들면 얻는 전력도 따라서 줄어요(운동 에너지가 줄기 때문이에요). 회생으로 되돌려 받는 에너지는 쓴 에너지의 일부이고 전부 돌려받을 수는 없어요.', 'The orange area is drive power leaving the battery; the green area is regen power sent back while slowing. In accelerate mode it spikes at launch and falls to a small value at cruise. In regenerate mode it drops below zero the moment you lift off the pedal. As speed falls the power recovered falls too, since less kinetic energy is left. What returns is only a part of what was spent, never all of it.'],
      trouble: ['회생은 배터리가 가득 찼을 때, 아주 차가울 때, 속도가 매우 낮을 때는 거의 못 해요. 그럴 때는 마찰 브레이크가 일해요.', 'Regen is limited when the battery is full, very cold, or at very low speed; friction brakes take over then.'],
      principle: [['에너지 보존', '회생 효율'], ['Energy conservation', 'Regen efficiency']], related: ['rotor', 'igbt'],
      live: s => [`지금 <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)}kW</b> · 속도 <b>${f0(s.v)}km/h</b> · 잔량 <b>${f1(s.soc)}%</b>`, `Now <b>${s.kw >= 0 ? '+' : ''}${f0(s.kw)} kW</b> · <b>${f0(s.v)} km/h</b> · charge <b>${f1(s.soc)}%</b>`] },
  ];

  /* ---------- 단계 ---------- */
  const step = (t, title, text, focus) => ({ t, title, text, focus });
  const steps = {
    drive: {
      accel: [
        step(0, ['① 시동을 켜면 컨택터가 닫힌다', '① Power on: the contactor closes'], ['BMS가 팩 상태를 확인하면 메인 컨택터가 "딸깍" 닫혀서 배터리와 인버터가 이어져요. 아직 모터는 돌지 않고 차는 준비 상태예요.', 'Once the BMS checks the pack, the main contactor clicks shut and connects battery to inverter. The motor is not turning yet; the car is in Ready state.'], ['bms', 'contactor', 'battery']),
        step(1.2, ['② 페달을 밟는다', '② The pedal is pressed'], ['페달 센서가 각도를 읽고 제어기(VCU)가 "이만큼의 토크가 필요하다"고 정해서 인버터에 보내요. 아래의 출력 숫자가 올라가요.', 'The pedal sensors read the angle and the VCU decides "this much torque is needed" and sends it to the inverter. Watch the power figure climb.'], ['pedal']),
        step(2.4, ['③ 인버터가 직류를 교류로 바꾼다', '③ The inverter turns DC into AC'], ['배터리의 직류가 주황색 케이블을 타고 인버터로 가요. 인버터가 스위치를 빠르게 켜고 꺼서 3상 교류를 만들어 모터로 보내요.', 'DC flows along the orange cable to the inverter, which switches rapidly to make three-phase AC for the motor.'], ['battery', 'inverter']),
        step(3.6, ['④ 모터가 회전력을 만든다', '④ The motor makes torque'], ['3상 교류가 회전 자기장을 만들고, 회전자의 영구자석이 따라 돌아요. 정지 상태에서도 바로 큰 토크가 나서 차가 부드럽고 힘차게 출발해요.', 'The three-phase AC creates a rotating field and the rotor magnets follow it. Full torque is available even at a standstill, so the car pulls away smoothly and strongly.'], ['motor']),
        step(5, ['⑤ 감속기를 거쳐 바퀴를 돌린다', '⑤ The reducer turns the wheels'], ['모터는 빠르게 돌고 감속기가 9분의 1로 줄여서 힘을 키워요. 구동축이 양쪽 바퀴를 돌려서 속도가 오르는 게 보여요.', 'The motor spins fast and the reducer cuts it to one-ninth, multiplying torque. The shafts turn both wheels and speed rises.'], ['reducer', 'wheel']),
        step(8.5, ['⑥ 일하면서 열이 난다', '⑥ Working makes heat'], ['인버터와 모터와 배터리가 쓰고 남은 전기가 열이 돼요. 냉각수가 부품을 지나서 앞쪽 라디에이터로 열을 가져가요. 온도 숫자가 오르는 걸 보세요.', 'Electricity not turned into motion becomes heat in the inverter, motor and battery. Coolant passes through and carries it to the front radiator. Watch the temperatures rise.'], ['cooling', 'inverter', 'motor']),
        step(10.5, ['⑦ 속도가 유지되면 출력이 줄어든다', '⑦ At cruise, power drops'], ['페달을 조금만 밟아도 속도가 유지돼요. 공기저항과 바닥 저항만 이기면 되므로 출력이 크게 줄어요. 이때도 DC-DC 변환기는 12V 장치에 전기를 계속 줘요.', 'A light touch of the pedal holds speed. Only air and rolling resistance must be overcome, so power drops a lot. The DC-DC converter keeps feeding the 12 V devices all the while.'], ['pedal', 'dcdc']),
      ],
      regen: [
        step(0, ['① 80km/h로 달리는 중', '① Cruising at 80 km/h'], ['모터가 작은 출력으로 속도를 유지하고 있어요. 바퀴가 모터를 돌리는 것이 아니라 모터가 바퀴를 돌리는 상태예요.', 'The motor holds speed with a little power. The motor is driving the wheels, not the other way around.'], ['motor', 'wheel']),
        step(2, ['② 페달에서 발을 뗀다', '② The foot comes off the pedal'], ['제어기가 마이너스 토크를 요청해요. 이제 힘을 내라는 게 아니라 "속도를 줄이면서 전기를 만들어라"는 명령이에요.', 'The controller requests negative torque: not "push", but "slow down while making electricity".'], ['pedal']),
        step(3.2, ['③ 모터가 발전기가 된다', '③ The motor becomes a generator'], ['차의 관성이 바퀴를 거쳐 모터를 돌려요. 회전자의 자석이 코일 옆을 지나가며 전기를 만들고, 이 저항이 차를 감속시켜요.', 'The car\'s momentum turns the motor through the wheels. The rotor magnets sweep past the coils and generate electricity, and that resistance slows the car.'], ['motor', 'wheel']),
        step(5, ['④ 인버터가 교류를 직류로 바꾼다', '④ The inverter turns AC into DC'], ['모터가 만든 교류를 인버터가 직류로 바꿔요. 주황색 케이블의 에너지가 이제 배터리 쪽으로 흘러요. 컨택터를 지나서 배터리에 닿아요.', 'The inverter converts the motor\'s AC to DC. The energy on the orange cable now flows towards the battery, through the contactor.'], ['inverter', 'contactor']),
        step(8, ['⑤ 배터리가 충전된다', '⑤ The battery charges'], ['되돌아온 전기가 배터리에 담겨서 잔량이 조금 올라가요. BMS는 충전 전류가 한계 안인지 지켜봐요.', 'The returned electricity is stored and the charge creeps up. The BMS ensures the charging current stays within limits.'], ['battery', 'bms']),
        step(14, ['⑥ 속도가 낮으면 회생이 약해진다', '⑥ Regen fades at low speed'], ['운동 에너지가 줄면 얻는 전기도 줄어요. 아주 낮은 속도에서는 일반 마찰 브레이크가 마무리해요. 회생제동은 일부의 에너지만 되돌려 줘요.', 'As kinetic energy falls, so does the electricity gained. At very low speed the friction brakes finish the job. Regen returns only part of the energy.'], ['wheel', 'bms']),
      ],
    },
    motor: {
      accel: [
        step(0, ['① 세 쌍의 코일', '① Three pairs of coils'], ['바깥의 스테이터에는 U·V·W 세 상의 코일이 있어요. 아직 전류가 없어서 회색이에요.', 'The outer stator holds the U, V and W coils. No current yet, so they are gray.'], ['stator']),
        step(2, ['② 인버터가 3상 교류를 만든다', '② The inverter makes three-phase AC'], ['페달을 밟으면 인버터가 120도씩 어긋난 세 교류를 코일에 보내요. 파형 카드에서 세 곡선을 보세요.', 'Press the pedal and the inverter sends three currents 120° apart to the coils. See the three curves in the waveform card.'], ['phase', 'igbt']),
        step(3.6, ['③ 자기장이 돈다', '③ The field turns'], ['세 코일의 자기장이 합쳐져서 하나의 자기장(주황 화살표)이 돼요. 코일의 주황과 파랑이 한 칸씩 옮겨 가며 자기장이 원을 그려요.', 'The three coil fields add into one field (the orange arrow). The orange and blue coils shift tooth by tooth as the field draws a circle.'], ['rfield', 'stator']),
        step(5.5, ['④ 회전자가 자기장을 쫓아간다', '④ The rotor chases the field'], ['회전자의 영구자석이 자기장에 끌려서 돌아요. 자기장이 조금 앞서 있어서 회전자를 앞으로 끌어당기는 거예요. 둘 사이의 각도가 토크예요.', 'The rotor magnets are dragged along. The field is slightly ahead, pulling the rotor forward; the angle between them is the torque.'], ['rotor', 'rfield']),
        step(9, ['⑤ 켜고 끄는 비율을 바꾼다', '⑤ The on-time ratio is varied'], ['스위치가 켜지는 시간의 비율(듀티)이 사인파로 바뀌며 코일에 부드러운 교류가 흘러요. 초록색 스위치가 번갈아 바뀌어요.', 'The on-time ratio (duty) varies like a sine wave, giving the coils a smooth AC. The green switches alternate.'], ['igbt']),
        step(13, ['⑥ 빨라질수록 주파수가 올라간다', '⑥ Faster means higher frequency'], ['속도가 올라가면 인버터가 교류의 주파수를 높여서 자기장이 더 빨리 돌아요. 파형이 빽빽해지고 출력은 정속 주행에서 줄어들어요.', 'As speed rises the inverter raises the AC frequency so the field turns faster. The waveform bunches up and power falls at cruise.'], ['phase', 'power']),
      ],
      regen: [
        step(0, ['① 같은 모터, 같은 구조', '① Same motor, same structure'], ['정속 주행 중이라 약한 구동 토크가 걸려 있어요. 자기장이 회전자보다 아주 조금 앞서 있어요.', 'At cruise a small drive torque is applied. The field is just slightly ahead of the rotor.'], ['rotor']),
        step(2.2, ['② 자기장이 회전자보다 뒤처진다', '② The field falls behind the rotor'], ['페달에서 발을 떼면 인버터가 자기장의 각도를 늦춰요. 이제 회전자가 자기장보다 앞서서 달려요. 각도 차이가 마이너스 토크예요.', 'When the pedal is released the inverter retards the field angle. Now the rotor runs ahead of the field. That angle gap is negative torque.'], ['rotor', 'rfield']),
        step(4, ['③ 코일에서 전기가 만들어진다', '③ The coils generate electricity'], ['돌아가는 자석이 코일 옆을 지나면서 전류를 일으켜요. 인버터의 스위치는 이 전류를 직류로 바꿔서 배터리 쪽으로 보내요.', 'The turning magnets induce current in the coils. The inverter switches rectify it and send it as DC towards the battery.'], ['igbt', 'phase']),
        step(6, ['④ 전력 그래프가 0 아래로 내려간다', '④ The power graph goes below zero'], ['초록색 영역이 0 아래로 생기면서 배터리가 충전돼요. 회생이 가장 센 순간은 속도가 높을 때예요.', 'The green area appears below zero as the battery charges. Regen is strongest at high speed.'], ['power']),
        step(12, ['⑤ 속도가 줄면 회생이 약해진다', '⑤ Regen fades as speed drops'], ['운동 에너지가 줄어들면서 되돌려 받는 전력도 줄어요. 아주 낮은 속도에서는 거의 얻지 못해서 마찰 브레이크가 필요해요.', 'With less kinetic energy, less power is recovered. At very low speed almost nothing is gained and friction brakes are needed.'], ['power']),
      ],
    },
  };

  return { ui, modes, names, drive, motor, steps };
})();
