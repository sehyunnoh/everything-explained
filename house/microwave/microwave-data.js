/* 전자레인지 주제 데이터 — 모든 문구는 [한국어, English] 순서 배열입니다. */
window.MICROWAVE = (function () {
  const f0 = v => Math.round(v);
  const ui = {
    ko: {
      title: '전자레인지는 어떻게 동작할까? — 인터랙티브 단면도',
      h1: '📡 전자레인지는 어떻게 동작할까?',
      sub: '마그네트론이 만든 마이크로파가 음식 속 물 분자를 흔들어 열을 내요. 불도 없고 뜨거운 판도 없어요. 부품을 눌러 가며 알아보세요.',
      lead: '📡 이 페이지는 일반 가정용 <b>턴테이블식 전자레인지</b>를 기준으로 했어요. <b>전자레인지 내부</b> 탭에서는 전기가 고전압이 되고 마이크로파가 되어 음식에 닿는 길을, <b>마이크로파와 물 분자</b> 탭에서는 왜 물이 있는 음식만 데워지는지, 왜 턴테이블이 필요한지를 봐요. <b>🔥 가열</b>과 <b>❄ 해동</b>(저출력으로 켰다 껐다 반복)을 비교해 보세요. 제품마다 세부 구조는 달라요.',
      foot: '도면은 이해를 돕기 위해 단순화한 모식도예요(수치는 설명용 근사값, 전기장은 실제보다 훨씬 느리게 보여 줘요). 전자레인지 안에는 매우 위험한 고전압 부품이 있어요. 열어 보거나 수리하지 말고 전문가에게 맡기세요. · 키보드: 스페이스(재생/정지), ←/→(단계 이동), Esc(선택 해제)',
      capFood: '음식', capTemp: '음식 온도', capField: '전기장 (실제로는 초당 24억 5천만 번 뒤집혀요)', capLiquid: '물(액체)', capIce: '얼음(고체)',
      capMap: '캐비티 안 전자기파의 세기(위에서 본 모습)', capNo: '턴테이블 없음', capYes: '턴테이블 있음', capDepth: '음식을 자른 단면: 열이 들어가는 깊이', capSurf: '표면', capInner: '안쪽',
      capThermo: '물 온도', capHot: '센 곳', capCold: '약한 곳',
      defrost: '해동', cook: '가열', fix: '고정', bonds: '수소결합으로 갇힘',
    },
    en: {
      title: 'How Does a Microwave Oven Work? — Interactive Cutaway',
      h1: '📡 How does a microwave oven work?',
      sub: 'Microwaves made by the magnetron shake the water molecules in food and make heat. No flame, no hot plate. Click the parts to explore.',
      lead: '📡 This page is based on a typical home <b>turntable microwave oven</b>. The <b>Inside the oven</b> tab follows electricity as it becomes high voltage, then microwaves, then heat in the food; the <b>Microwaves & water</b> tab shows why only food with water heats and why the turntable matters. Compare <b>🔥 Cook</b> with <b>❄ Defrost</b> (low power, switching on and off). Details differ between products.',
      foot: 'This is a simplified schematic (numbers are approximate, and the electric field is shown far slower than reality). A microwave oven contains extremely dangerous high-voltage parts. Do not open or repair it; leave that to professionals. · Keyboard: Space (play/pause), ←/→ (steps), Esc (deselect)',
      capFood: 'Food', capTemp: 'Food temperature', capField: 'Electric field (in reality it flips 2.45 billion times a second)', capLiquid: 'Water (liquid)', capIce: 'Ice (solid)',
      capMap: 'Microwave strength inside the cavity (top view)', capNo: 'No turntable', capYes: 'With turntable', capDepth: 'Food cut open: how deep the heat goes', capSurf: 'Surface', capInner: 'Inside',
      capThermo: 'Water temp', capHot: 'Strong', capCold: 'Weak',
      defrost: 'Defrost', cook: 'Cook', fix: 'Locked', bonds: 'Locked by hydrogen bonds',
    },
  };
  const modes = [
    { id: 'heat', label: ['🔥 가열 (100%)', '🔥 Cook (100%)'] },
    { id: 'cool', label: ['❄ 해동 (저출력 반복)', '❄ Defrost (low power cycling)'] },
  ];
  const names = { oven: ['전자레인지 내부', 'Inside the oven'], wave: ['마이크로파와 물 분자', 'Microwaves & water'] };

  /* ---------- 장면 1: 내부 ---------- */
  const oven = [
    { id: 'magnetron', n: 1, m: [700, 108], l: { x: 700, y: 66, a: 'middle' }, lbl: ['마그네트론', 'Magnetron'],
      name: ['마그네트론', 'Magnetron'], short: ['마그네트론', 'Magnetron'], zone: ['기계실 위쪽', 'Top of the machine compartment'],
      role: ['전기를 마이크로파(2.45GHz 전자기파)로 바꾸는 진공관이에요. 전자레인지의 심장이에요.', 'A vacuum tube that turns electricity into microwaves (2.45 GHz). It is the heart of the oven.'],
      how: ['가운데 뜨거운 필라멘트(음극)가 전자를 내뿜어요. 약 4,000V의 전압이 전자를 바깥 원통(양극)으로 끌어당기는데, 자석이 전자의 길을 휘게 해서 빙글빙글 돌아요. 전자 무리가 양극에 뚫린 공동(구멍)들 앞을 지날 때마다 공동이 종처럼 울려서 2.45GHz의 전자기파가 나와요. 안테나가 이 파를 도파관으로 내보내요. 입력 전력의 약 65%가 마이크로파가 되고 나머지는 열이라서 팬으로 식혀요.',
            'A hot filament (cathode) at the center releases electrons. About 4,000 V pulls them toward the outer cylinder (anode), while magnets bend their path so they swirl around. Each time the electron cloud sweeps past the cavities cut in the anode, the cavities ring like a bell and give off 2.45 GHz waves. An antenna passes the waves into the waveguide. About 65% of input power becomes microwaves; the rest is heat, which a fan carries away.'],
      trouble: ['오래 쓰면 출력이 약해져서 같은 시간에도 덜 데워져요. 비어 있는 채로 돌리면 마이크로파가 갈 곳이 없어 마그네트론이 과열·손상돼요. 과열되면 열 퓨즈가 끊겨서 아예 안 켜질 수 있어요.', 'With age its output weakens, so the same time heats less. Running it empty leaves the microwaves nowhere to go and can overheat and damage the magnetron. If it overheats a thermal fuse can blow and the oven will not start.'],
      safety: ['마그네트론 쪽에는 수천 V가 걸려요. 열어 보지 마세요.', 'Thousands of volts reach the magnetron. Never open the oven.'],
      principle: [['진공관', '자기장과 전자 운동', '공동 공진'], ['Vacuum tube', 'Magnetic field & electron motion', 'Cavity resonance']], related: ['waveguide', 'hvtrans', 'fan'],
      goto: { scene: 'wave', part: 'efield', label: ['마이크로파가 하는 일 보기 →', 'See what the microwaves do →'] },
      live: s => s.power > .05 ? ['<b>마이크로파 발생 중</b> — 2.45GHz, 파장 약 12cm', '<b>Generating microwaves</b> — 2.45 GHz, wavelength about 12 cm'] : ['<b>꺼져 있음</b>', '<b>Off</b>'] },

    { id: 'waveguide', n: 2, m: [610, 140], l: { x: 610, y: 106, a: 'middle' }, lbl: ['도파관', 'Waveguide'],
      name: ['도파관', 'Waveguide'], short: ['도파관', 'Waveguide'], zone: ['마그네트론 ↔ 캐비티', 'Between magnetron and cavity'],
      role: ['마이크로파를 새지 않게 모아서 캐비티로 안내하는 금속 상자예요.', 'A metal box that guides microwaves into the cavity without leaking.'],
      how: ['사각 금속관 안에서는 마이크로파가 벽에 반사되며 앞으로만 나아가요. 끝에는 마이크로파는 통과시키고 음식 기름이나 수증기는 막는 얇은 마이카(운모) 판이 붙어 있어요. 마이카가 더러워지거나 타면 불꽃이 튈 수 있어요.', 'Inside the rectangular metal tube the microwaves bounce off the walls and can only travel forward. At the end a thin mica sheet lets microwaves through but keeps grease and steam out. If it gets dirty or burnt it can spark.'],
      trouble: ['마이카 판에 기름이 눌어붙으면 "지직" 하는 불꽃 소리가 나요. 닦거나 교체해야 해요.', 'Grease burnt onto the mica makes a crackling spark noise; it needs cleaning or replacing.'],
      principle: [['도파관', '반사'], ['Waveguide', 'Reflection']], related: ['magnetron', 'cavity'],
      live: s => s.power > .05 ? ['<b>마이크로파가 캐비티 쪽으로 흘러요</b>', '<b>Microwaves flow toward the cavity</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'hvtrans', n: 3, m: [710, 262], l: { x: 710, y: 346, a: 'middle' }, lbl: ['고전압 변압기', 'High-voltage transformer'],
      name: ['고전압 변압기', 'High-voltage transformer'], short: ['고전압 변압기', 'HV transformer'], zone: ['기계실 중간', 'Middle of the machine compartment'],
      role: ['가정용 전기(약 120~230V)를 약 2,000V까지 끌어올리는 변압기예요.', 'Steps household power (about 120–230 V) up to about 2,000 V.'],
      how: ['감은 횟수가 많은 2차 코일에서 전압이 크게 올라가요. 별도의 작은 코일은 마그네트론 필라멘트를 달구는 3V 정도 전기를 만들어요. 이 변압기는 무거운 구리 코일과 철심이라서 전자레인지가 묵직한 이유 중 하나예요. 요즘은 가볍고 효율 좋은 인버터 방식을 쓰는 제품도 많아요.', 'The secondary coil, with many more turns, raises the voltage greatly. A separate small winding makes about 3 V to heat the magnetron filament. Heavy copper coils and an iron core are part of why microwave ovens are so heavy. Many newer models use a lighter, more efficient inverter instead.'],
      trouble: ['웅웅거리는 소리는 정상이에요. 타는 냄새가 나거나 켜져도 안 데워지면 변압기·다이오드·콘덴서 문제일 수 있어요.', 'A hum is normal. A burning smell, or running without heating, can mean the transformer, diode or capacitor has failed.'],
      safety: ['전원을 뽑아도 콘덴서에 위험한 전기가 남아 있어요. 절대 열지 마세요.', 'Even unplugged, the capacitor can hold a dangerous charge. Never open it.'],
      principle: [['전자기 유도', '권선비'], ['Electromagnetic induction', 'Turns ratio']], related: ['capdiode', 'magnetron', 'panel'],
      live: s => s.power > .05 ? ['<b>약 2,000V로 승압 중</b>', '<b>Stepping up to about 2,000 V</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'capdiode', n: 4, m: [800, 262], l: { x: 795, y: 334, a: 'middle' }, lbl: ['콘덴서 · 다이오드', 'Capacitor & diode'],
      name: ['고전압 콘덴서와 다이오드', 'High-voltage capacitor & diode'], short: ['콘덴서·다이오드', 'Capacitor & diode'], zone: ['변압기 옆', 'Beside the transformer'],
      role: ['변압기 전압을 약 4,000V 직류로 두 배로 만들어 마그네트론에 주는 부품이에요.', 'Doubles the transformer\'s voltage into about 4,000 V DC for the magnetron.'],
      how: ['다이오드는 전기를 한 방향으로만 흘려요. 교류의 한 쪽 반주기에 콘덴서가 약 2,000V로 충전되고, 반대쪽 반주기에는 변압기 전압이 거기에 더해져 약 4,000V가 돼요(배전압 회로). 마그네트론은 이 한 방향의 높은 전압이 있어야 전자를 끌어당길 수 있어요.', 'A diode lets current flow one way. During one half-cycle the capacitor charges to about 2,000 V; during the other half-cycle the transformer voltage adds to it, giving about 4,000 V (a voltage-doubler circuit). The magnetron needs this one-way high voltage to pull the electrons.'],
      trouble: ['콘덴서나 다이오드가 고장 나면 소리는 나는데 음식이 안 데워지는 증상이 흔해요.', 'A failed capacitor or diode commonly gives the usual noises but no heating.'],
      safety: ['콘덴서에는 전원을 뽑은 뒤에도 치명적인 전하가 남아요. 일반인은 절대 만지지 마세요.', 'The capacitor can hold a lethal charge after unplugging. Non-professionals must never touch it.'],
      principle: [['정류', '배전압'], ['Rectification', 'Voltage doubling']], related: ['hvtrans', 'magnetron'],
      live: s => s.power > .05 ? ['<b>약 4,000V 직류 공급 중</b>', '<b>Supplying about 4,000 V DC</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },

    { id: 'fan', n: 5, m: [700, 404], l: { x: 700, y: 456, a: 'middle' }, lbl: ['냉각 팬', 'Cooling fan'],
      name: ['냉각 팬', 'Cooling fan'], short: ['냉각 팬', 'Cooling fan'], zone: ['기계실 아래', 'Bottom of the machine compartment'],
      role: ['마그네트론과 변압기가 내는 열을 식히는 팬이에요.', 'Cools the heat from the magnetron and transformer.'],
      how: ['팬이 바깥 공기를 빨아들여 마그네트론 냉각핀과 변압기를 지나게 해요. 공기는 일부가 캐비티로도 들어가 음식에서 나온 수증기를 밖으로 내보내요. 조리가 끝난 뒤에도 잠깐 더 돌아가는 제품이 있어요.', 'It draws outside air past the magnetron fins and the transformer. Some air also enters the cavity to carry steam from the food outside. Some ovens keep the fan running briefly after cooking ends.'],
      trouble: ['통풍구가 막히면 과열돼서 열 퓨즈가 끊길 수 있어요. 뒷면과 옆면을 벽에서 띄워 두세요.', 'Blocked vents cause overheating and can blow the thermal fuse. Keep the back and sides clear of walls.'],
      principle: [['강제 대류'], ['Forced convection']], related: ['magnetron', 'hvtrans'],
      live: s => s.fan > .05 ? ['<b>돌아가는 중</b> — 열을 밖으로', '<b>Spinning</b> — carrying heat out'] : ['<b>멈춤</b>', '<b>Stopped</b>'] },

    { id: 'turntable', n: 6, m: [190, 386], l: { x: 190, y: 430, a: 'middle' }, lbl: ['유리 턴테이블', 'Glass turntable'],
      name: ['유리 턴테이블과 롤러', 'Glass turntable & roller ring'], short: ['턴테이블', 'Turntable'], zone: ['캐비티 바닥', 'Cavity floor'],
      role: ['음식을 천천히 돌려서 마이크로파가 골고루 닿게 하는 접시예요.', 'A plate that slowly rotates the food so the microwaves reach it evenly.'],
      how: ['캐비티 안 전자기파는 반사가 겹쳐서 세기가 센 곳과 약한 곳이 정해진 자리에 생겨요(정재파). 음식을 가만히 두면 센 곳만 먼저 뜨거워져요. 접시를 분당 약 5~6번 돌리면 음식이 센 곳과 약한 곳을 번갈아 지나가서 평균이 비슷해져요. 유리는 마이크로파를 통과시켜서 데워지지 않아요. 아래 롤러가 접시를 받치고 모터 축이 돌려요.', 'The waves in the cavity overlap and reflect, so strong and weak zones sit in fixed places (standing waves). Leave food still and only the strong spots get hot. Turning the plate about 5–6 times a minute moves the food through strong and weak zones so the average evens out. Glass lets microwaves pass, so it does not heat. Rollers underneath support the plate and a motor shaft turns it.'],
      trouble: ['접시가 롤러에서 어긋나면 덜컹거려요. 접시 아래 롤러 링의 먼지·음식물을 가끔 닦아 주세요. 유리가 깨졌으면 쓰지 마세요.', 'A misplaced plate rattles. Occasionally wipe food and dust from the roller ring. Do not use a cracked plate.'],
      principle: [['정재파', '평균화'], ['Standing waves', 'Averaging']], related: ['tmotor', 'food'],
      goto: { scene: 'wave', part: 'plates', label: ['턴테이블이 필요한 이유 보기 →', 'See why the turntable matters →'] },
      live: s => s.rotating ? [`<b>회전 중</b> — 약 5~6 rpm (화면은 ${f0(s.rate)}°/초)`, `<b>Turning</b> — about 5–6 rpm (screen: ${f0(s.rate)}°/s)`] : ['<b>멈춤</b>', '<b>Stopped</b>'] },

    { id: 'tmotor', n: 7, m: [330, 430], l: { x: 330, y: 464, a: 'middle' }, lbl: ['턴테이블 모터', 'Turntable motor'],
      name: ['턴테이블 모터', 'Turntable motor'], short: ['턴테이블 모터', 'Turntable motor'], zone: ['캐비티 바닥 아래', 'Under the cavity floor'],
      role: ['접시를 천천히 돌리는 작은 모터예요.', 'A small motor that turns the plate slowly.'],
      how: ['작은 교류 동기 모터와 감속기어가 분당 5~6회전으로 줄여서 축을 돌려요. 축 끝의 삼각형 모양 걸림쇠가 접시 가운데 홈에 끼워져요.', 'A small AC synchronous motor with reduction gears slows the shaft to 5–6 turns per minute. A triangular coupler at the shaft tip engages the recess in the middle of the plate.'],
      trouble: ['접시가 안 돌면 모터나 걸림쇠 마모가 원인일 수 있어요. 음식이 한쪽만 익어요.', 'If the plate stops, the motor or coupler may be worn, and food cooks on one side only.'],
      principle: [['감속', '동기 모터'], ['Gear reduction', 'Synchronous motor']], related: ['turntable'],
      live: s => s.rotating ? ['<b>회전 중</b>', '<b>Running</b>'] : ['<b>멈춤</b>', '<b>Stopped</b>'] },

    { id: 'food', n: 8, m: [268, 346], l: { x: 424, y: 340, a: 'start' }, lbl: ['음식 (물이 든 그릇)', 'Food (cup of water)'],
      name: ['음식과 그릇', 'Food & container'], short: ['음식', 'Food'], zone: ['턴테이블 위', 'On the turntable'],
      role: ['마이크로파를 흡수해서 열로 바꾸는 곳이에요. 주로 물이 일을 해요.', 'Where microwaves are absorbed and turned into heat, mostly by the water.'],
      how: ['음식 속 물 분자가 마이크로파의 전기장을 따라 뒤집히며 흔들려서 열이 나요. 마이크로파는 음식 표면에서 약 1~2.5cm 깊이까지만 파고들어요. 그보다 안쪽은 표면의 열이 전도로 전해져 익어요. 그래서 두꺼운 음식은 속이 차갑기 쉬워요. 그릇은 마이크로파를 통과시키는 유리·도자기·전용 플라스틱을 써요.', 'Water molecules in food flip and shake in step with the microwaves\' electric field, producing heat. Microwaves only penetrate about 1–2.5 cm into the food; deeper parts cook by heat conducting inward from the surface, so thick food can stay cold inside. Use glass, ceramic or microwave-safe plastic containers that let the waves through.'],
      trouble: ['물이 없는 것(마른 도자기, 기름)은 잘 안 데워져요. 설탕·기름은 물보다 훨씬 뜨거워져요. 달걀을 껍질째 데우면 증기가 갇혀서 터져요.', 'Things without water (dry ceramic) barely heat, while sugar and fat get much hotter than water. A whole egg in its shell builds up trapped steam and bursts.'],
      safety: ['금속 그릇·은박지·금속 테두리 접시는 불꽃이 튀어요. 맑은 물만 오래 데우면 끓지 않다가 꺼내는 순간 확 끓어 넘치는 과열(superheating)이 생길 수 있어요. 컵에 나무젓가락을 넣거나 시간을 짧게 나눠서 데우세요.', 'Metal containers, foil and metal-rimmed plates spark. Heating plain water for long can superheat it so it boils over violently when moved: put a wooden stick in the cup or heat in short bursts.'],
      principle: [['유전 가열', '침투 깊이', '열전도'], ['Dielectric heating', 'Penetration depth', 'Conduction']], related: ['turntable', 'cavity'],
      goto: { scene: 'wave', part: 'water', label: ['물 분자가 흔들리는 모습 보기 →', 'See water molecules shake →'] },
      live: s => [`${s.mode === 'cool' ? '해동' : '가열'} · 음식 온도 약 <b>${f0(s.temp)}°C</b>`, `${s.mode === 'cool' ? 'Defrost' : 'Cooking'} · food about <b>${f0(s.temp)}°C</b>`] },

    { id: 'door', n: 9, m: [82, 150], l: { x: 62, y: 66, a: 'start' }, lbl: ['도어 · 금속망', 'Door & mesh'],
      name: ['도어와 금속망(차폐 망)', 'Door & metal mesh screen'], short: ['도어·금속망', 'Door & mesh'], zone: ['앞면', 'Front'],
      role: ['안이 보이게 하면서 마이크로파는 밖으로 못 나가게 막는 창이에요.', 'A window that lets you see in while stopping the microwaves from escaping.'],
      how: ['도어 유리 안쪽에 작은 구멍이 뚫린 금속망이 있어요. 구멍 지름(약 2mm)이 마이크로파 파장(약 12cm)보다 훨씬 작아서 파가 통과하지 못하고 반사돼요(패러데이 차폐). 빛은 파장이 훨씬 짧아서(약 0.0005mm) 구멍을 지나 안이 보여요. 문틀에는 새어 나오는 파를 되돌리는 홈(초크)과 전도성 패킹도 있어요.', 'Behind the door glass is a metal screen with small holes. The holes (about 2 mm) are far smaller than the microwave wavelength (about 12 cm), so the waves cannot pass and are reflected (Faraday shielding). Light has a much shorter wavelength (about 0.0005 mm), so it gets through and you can see inside. The door frame also has a choke groove and conductive seal that bounce back leaking waves.'],
      trouble: ['문틀이 휘거나 패킹이 상하면 마이크로파가 샐 수 있어요. 문틀 사이에 음식물이 끼면 닫힘이 불완전해질 수 있어요. 도어가 손상되었으면 쓰지 마세요.', 'A warped frame or damaged seal can leak microwaves, and food caught in the frame can stop the door closing fully. Do not use the oven with a damaged door.'],
      safety: ['도어를 열면 즉시 마이크로파가 멈춰요. 문이 파손됐거나 닫히지 않는 상태로 작동시키지 마세요.', 'Opening the door stops the microwaves at once. Never run the oven with a broken door or one that will not close.'],
      principle: [['패러데이 차폐', '파장 대 구멍 크기'], ['Faraday shielding', 'Wavelength vs hole size']], related: ['interlock', 'cavity'],
      live: s => ['<b>닫힘</b> — 마이크로파가 안에 갇혀 있어요', '<b>Closed</b> — microwaves are trapped inside'] },

    { id: 'interlock', n: 10, m: [136, 100], lead: [[127, 100], [118, 96]],
      name: ['도어 안전 스위치(인터록)', 'Door interlock switches'], short: ['도어 스위치', 'Door switches'], zone: ['도어 걸쇠 옆', 'Beside the door latch'],
      role: ['문이 완전히 닫힐 때만 전원이 들어가게 하는 스위치예요.', 'Switches that allow power only when the door is fully closed.'],
      how: ['도어 걸쇠가 닫히면 연달아 있는 스위치 2~3개가 눌려서 회로가 이어져요. 문을 열면 곧바로 끊겨서 마이크로파가 멈춰요. 마지막 스위치(모니터 스위치)는 다른 스위치가 고장 났을 때 일부러 퓨즈를 끊어 아예 작동 못 하게 해요. 안전을 겹겹이 보장하는 구조예요.', 'When the door latches, two or three switches in series close the circuit. Opening the door breaks it immediately and the microwaves stop. The last one (the monitor switch) deliberately blows a fuse if the others fail, so the oven cannot run at all. Layers of redundancy keep it safe.'],
      trouble: ['문을 닫았는데 안 켜지거나 중간에 꺼지면 스위치 접촉 불량일 수 있어요. 직접 우회하면 매우 위험해요.', 'If it will not start with the door closed, or cuts out midway, a switch contact may be bad. Bypassing a switch is extremely dangerous.'],
      safety: ['인터록은 절대 우회하거나 고정하지 마세요.', 'Never bypass or tape down an interlock.'],
      principle: [['직렬 안전 회로', '중복 설계'], ['Series safety circuit', 'Redundancy']], related: ['door', 'panel'],
      live: s => s.power > .05 ? ['<b>닫힘 — 회로가 이어져 있어요</b>', '<b>Closed — circuit is complete</b>'] : ['<b>문이 닫혀 대기 중</b>', '<b>Door closed, standing by</b>'] },

    { id: 'panel', n: 11, m: [398, 430], l: { x: 470, y: 508, a: 'middle' }, lbl: ['제어부 (타이머 · 릴레이)', 'Controls (timer & relay)'],
      name: ['제어부 (타이머 · 출력 조절)', 'Controls (timer & power setting)'], short: ['제어부', 'Controls'], zone: ['앞면 아래', 'Front, lower'],
      role: ['시간과 출력을 정하고 마그네트론을 켰다 껐다 하는 부분이에요.', 'Sets time and power and switches the magnetron on and off.'],
      how: ['대부분의 전자레인지는 출력을 "연속으로 줄이지" 않아요. 마그네트론을 100% 출력으로 켰다 껐다(듀티 사이클)를 반복해서 평균 출력을 맞춰요. 예를 들어 30% 해동이면 약 10초 중 3초만 켜요. 인버터 방식은 실제로 출력을 연속으로 조절해서 더 고르게 데워요.', 'Most microwave ovens do not lower power smoothly. They switch the magnetron fully on and off (duty cycle) to set the average. For example 30% defrost is on for about 3 of every 10 seconds. Inverter models truly vary the output continuously and heat more evenly.'],
      trouble: ['버튼이 안 눌리거나 표시가 이상하면 제어 기판 문제일 수 있어요. 릴레이가 닫히는 "딸깍" 소리가 주기적으로 나는 건 해동 모드에서 정상이에요.', 'Dead buttons or odd displays can mean a control-board fault. A periodic relay click is normal during defrost.'],
      principle: [['듀티 사이클', '타이머', '릴레이'], ['Duty cycle', 'Timer', 'Relay']], related: ['interlock', 'hvtrans'],
      live: s => [`${s.mode === 'cool' ? '해동' : '가열'} · 마그네트론 <b>${s.power > .5 ? 'ON' : 'OFF'}</b> · 평균 출력 <b>${s.mode === 'cool' ? '약 40' : '100'}%</b>`, `${s.mode === 'cool' ? 'Defrost' : 'Cook'} · magnetron <b>${s.power > .5 ? 'ON' : 'OFF'}</b> · average power <b>${s.mode === 'cool' ? 'about 40' : '100'}%</b>`] },

    { id: 'cavity', n: 12, m: [200, 100], l: { x: 222, y: 104, a: 'start' }, lbl: ['금속 캐비티', 'Metal cavity'],
      name: ['금속 캐비티(조리실)', 'Metal cavity (cooking chamber)'], short: ['금속 캐비티', 'Metal cavity'], zone: ['본체 안', 'Inside the body'],
      role: ['금속 벽으로 마이크로파를 가두고 반사해서 음식에 모아 주는 상자예요.', 'A metal box that traps the microwaves and bounces them back onto the food.'],
      how: ['금속 벽은 마이크로파를 흡수하지 않고 거울처럼 반사해요. 마이크로파가 벽 사이를 오가다가 음식에 닿으면 흡수돼요. 음식이 없으면 마이크로파가 계속 반사만 되다가 마그네트론으로 되돌아가 손상시키므로 빈 채로 돌리면 안 돼요. 벽은 페인트나 에나멜로 덮여 있어요.', 'The metal walls do not absorb microwaves; they reflect them like mirrors. The waves bounce back and forth until the food absorbs them. With no food they keep reflecting and return to the magnetron, harming it, so never run the oven empty. The walls are coated with paint or enamel.'],
      trouble: ['벽의 페인트가 벗겨져 금속이 드러나면 불꽃이 튈 수 있어요. 안쪽 기름때는 불꽃과 냄새의 원인이 돼요.', 'Flaked paint exposing bare metal can spark, and grease buildup causes sparks and smells.'],
      safety: ['캐비티 안에 포크·은박지·금속 장식 접시를 넣지 마세요. 뾰족한 금속 끝에 전기장이 몰려 불꽃(아크)이 튀어요.', 'Do not put forks, foil or metal-trimmed plates inside. The field concentrates at sharp metal points and makes sparks (arcing).'],
      principle: [['반사', '전자기파의 차폐'], ['Reflection', 'EM shielding']], related: ['door', 'food', 'waveguide'],
      goto: { scene: 'wave', part: 'standing', label: ['캐비티 안 센 곳과 약한 곳 보기 →', 'See strong and weak spots →'] },
      live: s => s.power > .05 ? ['<b>마이크로파가 벽에 반사되며 음식으로</b>', '<b>Microwaves bouncing off the walls onto the food</b>'] : ['<b>대기</b>', '<b>Idle</b>'] },
  ];

  /* ---------- 장면 2: 마이크로파와 물 분자 ---------- */
  const wave = [
    { id: 'efield', n: 1, m: [60, 74], l: { x: 76, y: 78, a: 'start' }, lbl: ['전기장 (2.45GHz)', 'Electric field (2.45 GHz)'],
      name: ['마이크로파의 전기장', 'The microwave\'s electric field'], short: ['전기장', 'Electric field'], zone: ['캐비티 안', 'Inside the cavity'],
      role: ['방향이 계속 뒤집히는 전기의 파동이에요. 이게 물 분자를 흔들어요.', 'A wave of electric force that keeps flipping direction. This is what shakes the water molecules.'],
      how: ['마이크로파는 빛과 같은 종류의 전자기파로, 전기장과 자기장이 서로를 만들며 나아가요. 2.45GHz는 전기장 방향이 1초에 24억 5천만 번 뒤집힌다는 뜻이에요. 화살표의 방향과 길이가 그 자리의 전기장 방향과 세기를 나타내요(화면은 훨씬 느리게 보여 줘요). 마이크로파는 방사선 중에서도 에너지가 약해서 분자를 이온으로 만들지 않아요(비이온화).', 'Microwaves are electromagnetic waves like light, with electric and magnetic fields sustaining each other as they travel. 2.45 GHz means the field direction flips 2.45 billion times per second. Arrow direction and length show the field there (drawn far slower than reality). Microwaves carry too little energy per photon to ionize molecules (non-ionizing).'],
      trouble: ['"전자레인지를 쓰면 음식이 방사능에 오염된다"는 오해가 있지만 아니에요. 마이크로파는 꺼지면 사라지고 음식에 남지 않아요.', 'The myth that food becomes radioactive is false: microwaves vanish when switched off and leave nothing in the food.'],
      principle: [['전자기파', '진동수와 파장', '비이온화 방사'], ['Electromagnetic waves', 'Frequency & wavelength', 'Non-ionizing radiation']], related: ['water', 'heating'],
      goto: { scene: 'oven', part: 'magnetron', label: ['마이크로파를 만드는 곳 보기 →', 'See where it is made →'] },
      live: s => s.power > .05 ? [`<b>전기장이 ${s.mode === 'cool' ? '짧게 켜졌다 꺼짐' : '계속 진동 중'}</b> · 파장 약 12cm`, `<b>Field ${s.mode === 'cool' ? 'pulsing on and off' : 'oscillating continuously'}</b> · wavelength about 12 cm`] : ['<b>꺼져 있음 — 전기장이 없어요</b>', '<b>Off — there is no field</b>'] },

    { id: 'water', n: 2, m: [62, 222],
      name: ['물 분자의 쌍극자', 'The water molecule\'s dipole'], short: ['물 분자', 'Water molecule'], zone: ['음식 속', 'Inside the food'],
      role: ['물 분자는 한쪽이 (−), 한쪽이 (+)인 작은 자석 같아서 전기장에 맞춰 돌아요.', 'A water molecule is like a tiny magnet with a negative end and a positive end, so it turns to follow an electric field.'],
      how: ['물 분자(H₂O)는 산소(빨강) 쪽이 약간 (−), 수소(흰색) 쪽이 약간 (+)로 치우친 "쌍극자"예요. 전기장이 위를 향하면 (+) 끝이 위로, 아래를 향하면 반대로 돌아서 전기장을 따라 1초에 24억 번 넘게 뒤집혀요. 액체 물에서는 이 움직임이 이웃 분자와 부딪히며 마찰이 되고 그게 열이에요. 소금물처럼 이온이 있으면 이온이 전기장에 끌려 다니며 마찰열을 더 보태요.', 'A water molecule (H₂O) is a dipole: the oxygen (red) end is slightly negative and the hydrogen (white) end slightly positive. When the field points up the positive end turns up, when it flips the molecule turns back, following the field billions of times a second. In liquid water this motion bumps into neighbouring molecules, and that friction is heat. Dissolved ions, as in salty water, are dragged by the field and add more frictional heat.'],
      trouble: ['얼음 속 물 분자는 격자에 갇혀서(오른쪽 모드 ❄) 잘 못 돌아요. 그래서 꽁꽁 언 음식은 마이크로파를 잘 흡수하지 못해요. 마른 접시나 기름도 상대적으로 덜 데워져요.', 'Molecules in ice are locked in a lattice (see the ❄ mode) and cannot turn easily, so frozen food absorbs microwaves poorly. Dry plates and oil also heat less than water.'],
      principle: [['극성 분자', '쌍극자 회전', '수소결합'], ['Polar molecules', 'Dipole rotation', 'Hydrogen bonding']], related: ['efield', 'heating'],
      live: s => [`${s.mode === 'cool' ? '대부분 <b>얼음</b>(격자에 갇힘), 표면부터 <b>액체</b>로' : '<b>액체 물</b> — 전기장을 따라 자유롭게 회전'}`, `${s.mode === 'cool' ? 'Mostly <b>ice</b> (locked in the lattice), turning <b>liquid</b> from the surface' : '<b>Liquid water</b> — turns freely with the field'}`] },

    { id: 'heating', n: 3, m: [550, 300],
      name: ['유전 가열 (분자 마찰열)', 'Dielectric heating (molecular friction)'], short: ['가열(온도)', 'Heating'], zone: ['음식 속 물', 'Water inside the food'],
      role: ['흔들리는 분자들의 운동에너지가 곧 온도예요.', 'The kinetic energy of the jostling molecules is the temperature.'],
      how: ['온도는 분자가 얼마나 격하게 움직이는가에 해당해요. 전기장이 분자를 계속 뒤집으면서 이웃과 부딪혀 운동 에너지가 퍼지고, 분자들이 더 격하게 떨리며(화면에서 흔들림이 커져요) 온도계 눈금이 올라가요. 열판이나 불꽃이 필요 없고 음식이 직접 열원이 되는 거예요. 그래서 그릇은 상대적으로 덜 뜨거워요(음식 열이 전해져서 뜨거워지긴 해요).', 'Temperature is how violently molecules move. The field keeps flipping the molecules, which bump neighbours and spread kinetic energy, so they jitter harder (the shaking grows on screen) and the thermometer rises. No hot plate or flame is needed: the food itself is the heat source. The container stays cooler, though it still warms from the food.'],
      trouble: ['효율은 대체로 50~65% 정도예요. 물이 많은 음식은 빨리 데워지고 건조한 음식은 더딘 이유가 이 때문이에요.', 'Efficiency is typically around 50–65%. That is why watery food heats fast and dry food slowly.'],
      principle: [['온도 = 분자 운동', '에너지 보존'], ['Temperature = molecular motion', 'Energy conservation']], related: ['water', 'depth'],
      live: s => [`${s.mode === 'cool' ? '얼음 → 물' : '물'} 온도 약 <b>${f0(s.tw)}°C</b>`, `${s.mode === 'cool' ? 'Ice → water' : 'Water'} temperature about <b>${f0(s.tw)}°C</b>`] },

    { id: 'standing', n: 4, m: [616, 86], l: { x: 740, y: 62, a: 'middle' }, lbl: ['정재파 지도', 'Standing-wave map'],
      name: ['정재파 — 센 곳과 약한 곳', 'Standing waves — strong and weak spots'], short: ['정재파', 'Standing waves'], zone: ['캐비티 안(위에서 본 모습)', 'Inside the cavity (top view)'],
      role: ['반사된 마이크로파가 겹쳐서 만드는 "센 곳/약한 곳" 무늬예요.', 'The strong/weak pattern made when reflected microwaves overlap.'],
      how: ['벽에서 반사된 파와 들어오는 파가 겹치면 어떤 자리는 서로 키우고(센 곳, 노랑·빨강) 어떤 자리는 서로 지워요(약한 곳, 파랑). 이 무늬는 제자리에 서 있어서 "정재파"라고 해요. 센 곳과 센 곳 사이 거리는 파장의 절반(약 6cm)이에요. 그래서 접시를 돌리지 않으면 어떤 곳은 타고 어떤 곳은 차가워요.', 'When a wave reflected from the walls overlaps the incoming one, some places reinforce (strong: yellow/red) and some cancel (weak: blue). The pattern stands still, hence "standing wave". The distance between strong spots is half a wavelength (about 6 cm). Without turning the plate some spots burn while others stay cold.'],
      trouble: ['접시 모양 음식의 가운데가 차갑고 가장자리가 뜨거운 현상도 이 무늬와 침투 깊이의 영향을 받아요. 요즘은 안테나를 돌리는 방식(스터러)이나 여러 방향 급전으로도 고르게 해요.', 'A plate of food that is cold in the middle and hot at the edge also reflects this pattern and penetration depth. Some ovens even out heating by a rotating antenna (stirrer) or multi-direction feeding.'],
      principle: [['정재파', '간섭'], ['Standing waves', 'Interference']], related: ['plates', 'efield'],
      goto: { scene: 'oven', part: 'cavity', label: ['금속 캐비티 보기 →', 'See the metal cavity →'] },
      live: s => [`가열 진행 <b>${f0(s.prog * 100)}%</b> — 센 곳이 먼저 달아올라요`, `Heating <b>${f0(s.prog * 100)}%</b> done — strong spots heat first`] },

    { id: 'plates', n: 5, m: [612, 292],
      name: ['턴테이블 효과 비교', 'Turntable comparison'], short: ['턴테이블 효과', 'Turntable effect'], zone: ['위에서 본 접시', 'Plate seen from above'],
      role: ['같은 시간 같은 무늬 속에서 접시를 돌렸을 때와 안 돌렸을 때의 차이예요.', 'The difference between a turning and a still plate in the same pattern for the same time.'],
      how: ['왼쪽은 접시를 가만히 둔 경우라서 센 곳의 점만 빨갛게 달아올라요. 오른쪽은 접시를 돌린 경우라서 한 바퀴 돌 동안 센 곳과 약한 곳을 번갈아 지나서, 같은 거리(반지름)에 있는 곳은 모두 비슷한 평균을 받아 고르게 데워져요. 완벽히 같지는 않아서 가운데와 가장자리에 약간 차이가 남아요.', 'On the left the plate is still, so only the dots at strong spots glow red. On the right the plate turns, passing through strong and weak zones each revolution, so every point at the same radius gets a similar average and heats evenly. It is not perfect: the center and edge still differ slightly.'],
      trouble: ['음식을 접시 한가운데에 두면 오히려 덜 데워지고 가장자리 쪽이 더 잘 데워지는 경우가 많아요. 가장자리 쪽에 두껍고 안쪽에 얇게 놓는 것이 좋아요.', 'Food at the exact center often heats less than food near the rim. Place thick pieces toward the edge and thin ones in the middle.'],
      principle: [['평균화', '회전 대칭'], ['Averaging', 'Rotational symmetry']], related: ['standing'],
      goto: { scene: 'oven', part: 'turntable', label: ['턴테이블 장치 보기 →', 'See the turntable →'] },
      live: s => [`접시 회전 <b>${f0(s.ang % 360)}°</b> · 가열 진행 <b>${f0(s.prog * 100)}%</b>`, `Plate angle <b>${f0(s.ang % 360)}°</b> · heating <b>${f0(s.prog * 100)}%</b>`] },

    { id: 'depth', n: 6, m: [612, 468],
      name: ['침투 깊이와 열전도', 'Penetration depth & conduction'], short: ['침투 깊이', 'Penetration depth'], zone: ['음식 단면', 'Food cross-section'],
      role: ['마이크로파는 음식 속으로 1~2.5cm만 파고들어요. 속은 전도로 익어요.', 'Microwaves only get 1–2.5 cm into the food. The inside cooks by conduction.'],
      how: ['음식이 마이크로파를 흡수할수록 에너지가 줄어서(지수적으로 감소) 깊이 들어갈수록 약해져요. 그래서 겉에서부터 약 1~2.5cm까지가 직접 가열되고, 그 안쪽은 겉의 열이 천천히 전도돼서 익어요. 가열 후 1~2분 그대로 두면 열이 속까지 퍼져 고르게 돼요(대기 시간). 해동에서 켰다 껐다 하는 것도 같은 이유예요.', 'The more the food absorbs, the weaker the wave gets (exponentially) as it goes deeper. So roughly the outer 1–2.5 cm heats directly, and the deeper part cooks as heat slowly conducts in. Letting food stand 1–2 minutes after heating lets heat spread inward (standing time). Pulsing power in defrost works for the same reason.'],
      trouble: ['두꺼운 음식은 겉만 뜨겁고 속이 차가울 수 있어요. 중간에 한 번 뒤집거나 저어 주고 얇게 펴서 데우세요.', 'Thick food can be hot outside and cold inside. Stir or flip it once midway and spread it thin.'],
      principle: [['지수적 감쇠', '열전도'], ['Exponential decay', 'Conduction']], related: ['heating', 'standing'],
      live: s => [`겉 <b>${f0(s.edgeT)}°C</b> · 속 <b>${f0(s.coreT)}°C</b>`, `Outside <b>${f0(s.edgeT)}°C</b> · inside <b>${f0(s.coreT)}°C</b>`] },
  ];

  /* ---------- 단계 ---------- */
  const step = (t, title, text, focus) => ({ t, title, text, focus });
  const steps = {
    oven: {
      heat: [
        step(0, ['① 음식을 넣고 문을 닫는다', '① Put food in and close the door'], ['문을 닫으면 도어의 걸쇠가 안전 스위치를 눌러요. 도어의 금속망과 캐비티 벽이 마이크로파가 밖으로 새지 않는 철제 상자를 만들어요.', 'Closing the door makes the latch press the safety switches. The door mesh and cavity walls form a metal box the microwaves cannot leave.'], ['door', 'interlock', 'cavity']),
        step(2, ['② 시작 — 변압기가 전압을 높인다', '② Start — the transformer raises the voltage'], ['시작 버튼을 누르면 제어부가 릴레이를 닫아 변압기에 전기를 보내요. 변압기가 약 2,000V로 올리고, 콘덴서와 다이오드가 이를 약 4,000V 직류로 만들어요. 팬과 턴테이블 모터도 같이 켜져요.', 'On Start the control board closes a relay and feeds the transformer. It steps up to about 2,000 V and the capacitor and diode turn that into about 4,000 V DC. The fan and turntable motor start too.'], ['panel', 'hvtrans', 'capdiode', 'fan']),
        step(4.5, ['③ 마그네트론이 마이크로파를 만든다', '③ The magnetron makes microwaves'], ['4,000V를 받은 마그네트론이 2.45GHz의 마이크로파를 만들어요. 이 전자기파의 파장은 약 12cm예요. 출력이 약 700~1,200W라서 열이 많이 나고 팬이 식혀요.', 'With 4,000 V the magnetron produces 2.45 GHz microwaves, with a wavelength of about 12 cm. Output is roughly 700–1,200 W, so it makes plenty of heat and the fan cools it.'], ['magnetron', 'fan']),
        step(7, ['④ 도파관이 안내하고, 금속 벽이 반사한다', '④ The waveguide guides them; the metal walls reflect them'], ['마이크로파는 도파관을 지나 캐비티로 들어와서 금속 벽에 반사돼요. 반사된 파가 겹쳐서 센 곳과 약한 곳이 생기고, 이게 음식 안에서 흡수돼요.', 'The microwaves pass through the waveguide into the cavity and reflect off the metal walls. The reflections overlap into strong and weak spots, and the food absorbs them.'], ['waveguide', 'cavity']),
        step(9, ['⑤ 음식 속 물 분자가 흔들려 열이 난다', '⑤ Water molecules in the food shake and make heat'], ['음식 속 물 분자가 전기장을 따라 뒤집히며 마찰열을 내요. 물이 담긴 그릇의 온도가 올라가는 걸 보세요. 턴테이블이 음식을 돌려서 센 곳과 약한 곳을 고르게 지나가게 해요.', 'Water molecules flip with the field and make frictional heat. Watch the water temperature rise. The turntable carries the food through strong and weak spots evenly.'], ['food', 'turntable', 'tmotor']),
        step(14, ['⑥ 타이머가 끝나면 모든 게 꺼진다', '⑥ Timer ends and everything stops'], ['제어부가 릴레이를 열어 마그네트론이 꺼지고 마이크로파가 즉시 사라져요. 팬은 잠시 더 돌아 열을 빼요. 문을 열면 안전 스위치가 회로를 끊어요. 꺼낸 음식은 1~2분 두면 속까지 열이 퍼져요.', 'The control board opens the relay, the magnetron stops and the microwaves vanish instantly. The fan runs a little longer to remove heat. Opening the door makes the interlocks cut the circuit. Let the food stand 1–2 minutes so heat spreads inward.'], ['panel', 'interlock', 'door']),
      ],
      cool: [
        step(0, ['① 해동 모드를 고른다', '① Choose defrost'], ['해동은 출력을 약 30~40%로 낮춘 모드예요. 꽁꽁 언 음식은 물 분자가 얼음 격자에 갇혀 있어서 마이크로파를 잘 흡수하지 못해요. 그래서 조심스럽게 데워야 해요.', 'Defrost is a low-power mode of about 30–40%. In frozen food the water molecules are locked in an ice lattice and absorb microwaves poorly, so it needs a gentle approach.'], ['panel', 'food']),
        step(1.6, ['② 켰다 껐다를 반복한다', '② Switching on and off repeatedly'], ['마그네트론은 100% 출력으로 1.4초 켜졌다 2.2초 꺼지기를 반복해요(화면의 노란 파동이 깜빡이는 구간). 평균 출력은 약 40%예요. 켜질 때마다 변압기와 팬이 같이 반응해요.', 'The magnetron switches fully on for 1.4 s then off for 2.2 s, repeatedly (the yellow waves flicker). The average power is about 40%. Each time it turns on, the transformer and fan respond too.'], ['magnetron', 'hvtrans', 'panel']),
        step(6, ['③ 켜진 동안 표면이 녹고, 꺼진 동안 열이 안으로 퍼진다', '③ While on the surface thaws; while off heat spreads inward'], ['켜진 동안에는 얼음이 조금 녹은 표면 부분이 마이크로파를 흡수해서 데워져요. 꺼진 동안에는 그 열이 전도로 얼음 쪽으로 퍼져요. 이 쉬는 시간이 없으면 녹은 곳만 계속 달아올라 다른 곳은 얼어 있는데 어떤 곳은 익어 버려요.', 'While on, the slightly thawed surface absorbs the microwaves and warms. While off, that heat conducts into the ice. Without these pauses the thawed spots would keep absorbing and overheat while other parts stay frozen.'], ['food']),
        step(12, ['④ 얼음은 천천히, 물은 빠르게', '④ Ice slowly, water quickly'], ['액체 물은 얼음보다 마이크로파를 훨씬 잘 흡수해요. 한 번 녹은 곳은 더 빨리 뜨거워져서(열 폭주) 쉽게 익어 버려요. 그래서 해동 모드는 저출력으로 천천히 해요. 오른쪽 탭의 얼음 격자 그림에서 이 이유를 더 볼 수 있어요.', 'Liquid water absorbs microwaves far better than ice. Spots that have melted heat even faster (thermal runaway) and can start to cook, so defrost goes slowly at low power. The ice-lattice picture in the other tab shows why.'], ['food', 'door']),
        step(17.4, ['⑤ 끝났다면 한 번 뒤집어서 마무리', '⑤ Done — flip once and finish'], ['고르게 해동되도록 중간에 뒤집거나 자리를 바꿔요. 해동 후에는 몇 분 두면 속까지 녹아요. 다 녹은 뒤에는 바로 조리해야 안전해요(세균은 따뜻하면 빨리 번식해요).', 'Flip or rearrange food midway for even thawing, then let it stand a few minutes for the middle to finish. Cook right after thawing, because bacteria multiply quickly when warm.'], ['turntable', 'panel']),
      ],
    },
    wave: {
      heat: [
        step(0, ['① 전기장이 계속 방향을 뒤집는다', '① The field keeps flipping direction'], ['마이크로파는 전기장이 위·아래로 빠르게 뒤집히는 파동이에요. 화살표는 그 자리의 전기장 방향과 세기예요. 실제로는 1초에 24억 5천만 번 뒤집혀서 화면은 천천히 보여 줘요.', 'A microwave is a wave of electric field flipping up and down rapidly. Arrows show the field direction and strength at each point. In reality it flips 2.45 billion times a second, so the screen shows it slowed down.'], ['efield']),
        step(3, ['② 물 분자가 전기장을 따라 돈다', '② Water molecules turn with the field'], ['물 분자는 한쪽이 (+), 한쪽이 (−)인 쌍극자라서 전기장 방향에 맞춰 돌아요. 전기장이 뒤집히면 분자도 같이 뒤집혀요. 빨강이 산소, 흰색이 수소예요.', 'A water molecule is a dipole, so it turns to align with the field. When the field flips, the molecule flips too. Red is oxygen, white is hydrogen.'], ['water']),
        step(6, ['③ 분자의 흔들림이 곧 열이다', '③ Molecular jostling is heat'], ['분자가 이웃과 부딪히며 운동에너지가 퍼져서 더 격하게 흔들려요. 오른쪽 온도계가 오르는 걸 보세요. 가열 중인 곳은 겉이 가장 뜨거워요.', 'The molecules bump neighbours and spread their kinetic energy, jostling harder. Watch the thermometer rise. The outside heats most.'], ['heating', 'water']),
        step(8.5, ['④ 캐비티 안에는 센 곳과 약한 곳이 있다', '④ The cavity has strong and weak spots'], ['반사된 마이크로파가 겹쳐서 센 곳(노랑·빨강)과 약한 곳(파랑)이 고정된 무늬로 생겨요. 음식을 가만히 두면 센 곳만 먼저 달아올라요.', 'Reflected microwaves overlap into a fixed pattern of strong (yellow/red) and weak (blue) spots. A still plate heats only at the strong spots first.'], ['standing', 'plates']),
        step(11, ['⑤ 그래서 접시를 돌린다', '⑤ So the plate is turned'], ['왼쪽 접시는 센 곳만 달아올랐고, 오른쪽(턴테이블 있음)은 돌면서 평균을 받아 고르게 데워졌어요.', 'The still plate on the left heated only at strong spots; the turning plate on the right averaged them out and heated evenly.'], ['plates']),
        step(13.5, ['⑥ 열은 겉에서 속으로 퍼진다', '⑥ Heat spreads from outside in'], ['마이크로파는 겉에서 약 1~2.5cm까지만 파고들고 속은 열이 전도돼서 익어요. 그래서 가열 후 잠시 두면 속까지 고르게 돼요.', 'Microwaves only reach about 1–2.5 cm in; deeper parts cook by conduction. Standing time after heating lets it even out.'], ['depth']),
      ],
      cool: [
        step(0, ['① 얼음 속 물 분자는 격자에 갇혀 있다', '① Molecules in ice are locked in a lattice'], ['얼음에서는 물 분자가 수소결합으로 서로 단단히 묶여 있어요(점선). 그래서 전기장이 와도 거의 돌지 못하고 마이크로파를 잘 흡수하지 못해요. 이게 꽁꽁 언 음식이 잘 안 데워지는 이유예요.', 'In ice the water molecules are held tightly by hydrogen bonds (dotted lines). When the field comes they barely turn and absorb little. That is why frozen food heats poorly.'], ['water']),
        step(2, ['② 마이크로파가 짧게 켜졌다 꺼진다', '② The microwaves pulse on and off'], ['해동 모드에서는 전기장이 켜졌다 꺼졌다 해요. 켜진 동안만 분자가 흔들려요.', 'In defrost the field pulses on and off. Molecules only shake while it is on.'], ['efield']),
        step(7, ['③ 표면부터 조금씩 녹는다', '③ The surface melts first, bit by bit'], ['표면이 녹아서 자유로워진 분자들(왼쪽 열)은 전기장에 빠르게 반응하고, 더 안쪽 얼음은 아직 갇혀 있어요. 온도계의 값이 0°C 근처에 머무는 이유는 얼음이 녹는 데 열을 쓰기 때문이에요(융해열).', 'Molecules freed by melting at the surface (the left columns) respond quickly to the field while deeper ice stays locked. The thermometer lingers near 0°C because melting uses the heat (latent heat of fusion).'], ['water', 'heating']),
        step(12, ['④ 쉬는 시간에 열이 안으로 번진다', '④ Pauses let heat spread inward'], ['꺼진 동안 표면의 열이 전도로 속으로 전해져요. 단면 그림에서 겉과 속의 온도 차이가 점점 줄어드는 걸 보세요.', 'During the pauses surface heat conducts inward. Watch the gap between outside and inside temperature shrink in the cross-section.'], ['depth']),
        step(17.4, ['⑤ 정재파 무늬는 그대로', '⑤ The standing-wave pattern is still there'], ['해동에서도 센 곳과 약한 곳은 생기므로 접시를 돌리고 중간에 뒤집어서 고르게 만들어요.', 'Strong and weak spots exist in defrost too, so turn the plate and flip the food midway to even it out.'], ['standing', 'plates']),
      ],
    },
  };

  return { ui, modes, names, oven, wave, steps };
})();
