/* 상하수도·정수장 주제 데이터 — 모든 문구는 [한국어, English] 순서 배열입니다. */
window.WATER = (function () {
  const f0 = v => Math.round(v);
  const ui = {
    ko: {
      title: '상하수도와 정수장은 어떻게 동작할까? — 인터랙티브 단면도',
      h1: '🚰 상하수도와 정수장은 어떻게 동작할까?',
      sub: '강물이 정수장에서 깨끗한 수돗물이 되고, 우리 집에서 쓰인 뒤 하수처리장을 거쳐 다시 강으로 돌아가는 길을 따라가 봐요. 부품을 눌러 가며 알아보세요.',
      lead: '🚰 이 페이지는 <b>강물을 쓰는 일반적인 정수장</b>(응집·침전·모래여과·염소 소독)을 기준으로 했어요. <b>정수장 단면</b> 탭에서는 흙탕물이 어떻게 맑아지는지를, <b>도시의 물길</b> 탭에서는 수돗물이 우리 집까지 가는 길과 하수가 처리되어 돌아가는 길을 봐요. <b>💧 평상시</b>와 <b>🚿 피크 시간</b>(수요가 몰릴 때)을 비교해 보세요. 도시마다 세부 방식은 달라요.',
      foot: '도면은 이해를 돕기 위해 단순화한 모식도예요(수치는 일반적인 근삿값이고, 실제 크기와 비율은 달라요). 수도 시설에는 염소 같은 위험한 약품과 깊은 수조가 있어요. 맨홀·수조에 들어가거나 시설을 만지지 마세요. · 키보드: 스페이스(재생/정지), ←/→(단계 이동), Esc(선택 해제)',
      capRaw: '원수(강물)', capClean: '정수 → 도시로', capLakeW: '수원(댐·강)', capSewage: '하수', capTap: '수돗물', capNTU: '탁도',
      capTower: '배수지 수위', capPress: '수압', capLiving: '가정', capRiver: '강으로',
      capSludge: '슬러지', capAir: '공기', capReturn: '반송 슬러지',
    },
    en: {
      title: 'How Do Water Supply, Sewers and Treatment Plants Work? — Interactive Cutaway',
      h1: '🚰 How do water supply, sewers and treatment plants work?',
      sub: 'Follow river water through a treatment plant into clean tap water, through your home, and back through a wastewater plant to the river. Click the parts to explore.',
      lead: '🚰 This page is based on a typical <b>river-water treatment plant</b> (coagulation, sedimentation, sand filtration, chlorine disinfection). The <b>Treatment plant</b> tab shows how muddy water turns clear; the <b>City water cycle</b> tab shows the trip of tap water to your home and of sewage back to the river. Compare <b>💧 Normal</b> with <b>🚿 Peak hours</b> (when demand surges). Details differ from city to city.',
      foot: 'This is a simplified schematic (numbers are typical approximations; real sizes and proportions differ). Water facilities contain hazardous chemicals such as chlorine and deep tanks. Never enter manholes or tanks or touch the equipment. · Keyboard: Space (play/pause), ←/→ (steps), Esc (deselect)',
      capRaw: 'Raw water', capClean: 'To the city', capLakeW: 'Source (dam/river)', capSewage: 'Sewage', capTap: 'Tap water', capNTU: 'Turbidity',
      capTower: 'Reservoir level', capPress: 'Pressure', capLiving: 'Homes', capRiver: 'To the river',
      capSludge: 'Sludge', capAir: 'Air', capReturn: 'Returned sludge',
    },
  };
  const modes = [
    { id: 'normal', label: ['💧 평상시', '💧 Normal'] },
    { id: 'peak', label: ['🚿 피크 시간 (수요 급증)', '🚿 Peak hours (demand surge)'] },
  ];
  const names = { plant: ['정수장 단면', 'Treatment plant'], city: ['도시의 물길', 'City water cycle'] };

  /* ---------- 장면 1: 정수장 ---------- */
  const plant = [
    { id: 'intake', n: 1, m: [76, 205], l: { x: 20, y: 172, a: 'start' }, lbl: ['취수구 · 스크린', 'Intake & screen'],
      name: ['취수구와 스크린', 'Intake & screen'], short: ['취수구', 'Intake'], zone: ['강 가장자리', 'River edge'],
      role: ['강물을 정수장으로 끌어오고, 큰 쓰레기를 걸러 내는 첫 관문이에요.', 'The first gate: it draws river water in and strains out large debris.'],
      how: ['강이나 호수에 설치한 취수구에 굵은 쇠창살(스크린)이 있어서 나뭇가지·물고기·비닐 같은 큰 것을 막아요. 이어서 침사지에서 모래처럼 무거운 알갱이를 가라앉히고, 취수펌프가 물을 정수장으로 보내요. 이렇게 들어온 물을 "원수"라고 불러요.', 'An intake in the river or lake has coarse bar screens that stop big things like branches, fish and plastic bags. A grit pond then lets heavy particles such as sand sink, and intake pumps send the water to the plant. Water at this stage is called "raw water".'],
      trouble: ['비가 많이 오면 원수가 흙탕물이 되고(탁도 급상승), 여름에는 녹조(남조류)가 늘어서 냄새와 독소가 문제가 돼요. 이럴 때는 약품 양과 처리 방식을 바꿔요.', 'After heavy rain raw water turns muddy (turbidity spikes), and in summer algal blooms (cyanobacteria) bring odor and toxin problems. Operators then change chemical doses and treatment.'],
      principle: [['스크리닝', '중력 침강'], ['Screening', 'Gravity settling']], related: ['chem', 'mixer'],
      live: s => [`원수 <b>${f0(s.fl * 100)}%</b> 유입 중`, `Raw water intake at <b>${f0(s.fl * 100)}%</b>`] },

    { id: 'chem', n: 2, m: [195, 75], l: { x: 242, y: 72, a: 'start' }, lbl: ['응집제 투입', 'Coagulant dosing'],
      name: ['응집제 투입', 'Coagulant dosing'], short: ['응집제', 'Coagulant'], zone: ['혼화지 위', 'Above the mixing tank'],
      role: ['아주 작은 흙 입자가 서로 뭉치게 만드는 약품(응집제)을 넣는 곳이에요.', 'Adds the chemical (coagulant) that makes tiny dirt particles clump together.'],
      how: ['물속의 흙·세균 같은 작은 입자는 표면이 (−)로 대전돼 있어서 서로 밀어내고 오래 떠 있어요. 알루미늄 계열 응집제(PAC, 황산알루미늄)를 넣으면 (+) 이온이 입자의 전기적 반발을 줄여서 서로 달라붙을 수 있게 해요. 알맞은 양은 원수 탁도와 pH에 따라 달라서, 비커 시험(자테스트)으로 정해요.', 'Tiny particles of clay and microbes carry a negative surface charge, so they repel each other and stay suspended. Aluminium-based coagulants (PAC, aluminium sulfate) bring positive ions that cancel this repulsion so the particles can stick. The right dose depends on raw-water turbidity and pH and is found with a jar test.'],
      trouble: ['너무 적으면 입자가 뭉치지 않아 탁한 물이 그대로 넘어가고, 너무 많으면 약품이 남거나 슬러지가 늘어요.', 'Too little and the particles do not clump so cloudy water passes through; too much leaves residual chemical and more sludge.'],
      safety: ['정수 약품은 눈·피부에 자극이 있어요. 시설 안에서는 보호장비를 써요.', 'Water-treatment chemicals irritate eyes and skin; staff wear protective gear.'],
      principle: [['전기적 중화', '응집'], ['Charge neutralisation', 'Coagulation']], related: ['mixer', 'floc'],
      live: s => [`응집제를 물에 <b>${f0(s.fl * 100)}%</b> 비율로 주입 중`, `Dosing coagulant in proportion to flow (<b>${f0(s.fl * 100)}%</b>)`] },

    { id: 'mixer', n: 3, m: [190, 300], l: { x: 190, y: 432, a: 'middle' }, lbl: ['급속 혼화지', 'Rapid mix tank'], lead: [[190, 309], [190, 420]],
      name: ['급속 혼화지', 'Rapid mix tank'], short: ['급속 혼화', 'Rapid mix'], zone: ['1단계 수조', 'Tank 1'],
      role: ['응집제를 물 전체에 순식간에 퍼뜨리는 격렬한 교반 수조예요.', 'A violently stirred tank that spreads the coagulant through all the water in seconds.'],
      how: ['빠르게 도는 프로펠러가 1~2분 동안 물을 세게 휘저어요. 응집제가 입자와 만나는 반응은 아주 빠르게 끝나서 모든 입자에 고르게 닿는 것이 중요해요. 이때 아주 작은 알갱이가 생기기 시작해요.', 'A fast propeller stirs hard for one to two minutes. The reaction between coagulant and particles is very quick, so reaching every particle evenly matters. Very small clumps begin to form here.'],
      trouble: ['교반이 약하면 약품이 고르게 안 섞이고, 약품이 닿는 즉시 일어나는 반응을 놓쳐요.', 'Weak mixing leaves the chemical unevenly spread and misses the instant reaction.'],
      principle: [['난류 혼합'], ['Turbulent mixing']], related: ['chem', 'floc'],
      live: s => [`프로펠러 <b>회전 중</b> · 체류 약 1~2분`, `Propeller <b>spinning</b> · about 1–2 min residence`] },

    { id: 'floc', n: 4, m: [305, 262], l: { x: 305, y: 150, a: 'middle' }, lbl: ['응집지(플록 형성)', 'Flocculation basin'], lead: [[305, 253], [305, 160]],
      name: ['응집지 (플록 형성)', 'Flocculation basin'], short: ['응집지', 'Flocculation'], zone: ['2단계 수조', 'Tank 2'],
      role: ['작은 알갱이를 천천히 저어서 눈에 보이는 덩어리(플록)로 키우는 수조예요.', 'Gently stirs small clumps until they grow into visible lumps (floc).'],
      how: ['이번에는 큰 패들이 천천히(20~30분 동안) 돌아요. 부드럽게 저어야 입자끼리 자주 부딪혀서 뭉치고, 세게 저으면 만들어진 덩어리가 깨져요. 그래서 점점 느린 속도의 칸을 연달아 두기도 해요. 덩어리는 크고 무거워져서 가라앉을 준비가 돼요.', 'Now large paddles turn slowly for 20–30 minutes. Gentle stirring makes particles meet and stick, while hard stirring breaks the lumps apart, so plants often chain compartments of decreasing speed. The lumps become large and heavy enough to sink.'],
      trouble: ['패들이 너무 빠르면 플록이 깨지고, 너무 느리면 덩어리가 크지 않아요. 물이 차가우면 반응이 느려져서 겨울에는 더 오래 저어요.', 'Paddles that are too fast break the floc and too slow make small lumps. Cold water reacts slowly, so winter needs longer mixing.'],
      principle: [['응집·플록', '속도경사'], ['Flocculation', 'Velocity gradient']], related: ['mixer', 'settle'],
      live: s => [`패들 <b>회전 중</b> · 입자가 점점 커져요`, `Paddles <b>turning</b> · particles keep growing`] },

    { id: 'settle', n: 5, m: [465, 240], l: { x: 465, y: 150, a: 'middle' }, lbl: ['침전지', 'Sedimentation basin'], lead: [[465, 231], [465, 160]],
      name: ['침전지', 'Sedimentation basin'], short: ['침전지', 'Sedimentation'], zone: ['3단계 수조', 'Tank 3'],
      role: ['큰 플록이 가라앉도록 물을 아주 천천히 흘려보내는 큰 수조예요.', 'A big tank where water flows very slowly so the heavy floc can sink out.'],
      how: ['물이 거의 멈춘 듯 천천히 흐르는 3~4시간 동안 플록이 중력으로 바닥에 가라앉아요. 맑아진 위쪽 물만 끝 부분의 홈통으로 넘쳐 나가요. 이 단계에서 탁도의 90% 이상이 제거돼요. 가라앉은 침전물(슬러지)은 바닥의 호퍼로 긁어 모아서 빼내요.', 'Over 3–4 hours of near-still flow the floc sinks to the bottom under gravity, and only the clearer upper water spills over a trough at the far end. More than 90% of the turbidity is removed here. Settled material (sludge) is scraped into a hopper and drawn off.'],
      trouble: ['유입이 너무 빠르면 가라앉던 플록이 쓸려 가요. 햇빛이 강한 여름에는 조류가 늘고 수온 차이로 흐름이 흩어져서 효율이 떨어질 수 있어요.', 'Too fast an inflow carries the sinking floc away. In sunny summers algae growth and temperature layering can disturb the flow and lower efficiency.'],
      principle: [['스토크스 법칙(침강)', '체류시간'], ['Stokes settling', 'Residence time']], related: ['floc', 'sludge', 'filter'],
      live: s => [`침전 진행 중 · 처리량 <b>${f0(s.fl * 100)}%</b>`, `Settling in progress · flow <b>${f0(s.fl * 100)}%</b>`] },

    { id: 'sludge', n: 6, m: [465, 372], l: { x: 465, y: 432, a: 'middle' }, lbl: ['슬러지 배출', 'Sludge removal'], lead: [[465, 381], [465, 420]],
      name: ['슬러지 호퍼와 긁개', 'Sludge hopper & scraper'], short: ['슬러지', 'Sludge'], zone: ['침전지 바닥', 'Bottom of the basin'],
      role: ['가라앉은 찌꺼기를 모아서 밖으로 빼내는 곳이에요.', 'Collects the settled dirt and draws it out.'],
      how: ['바닥을 천천히 오가는 긁개가 슬러지를 호퍼로 밀어 모으고, 밸브나 펌프로 주기적으로 빼내요. 빼낸 슬러지는 농축하고 탈수해서 케이크로 만든 뒤 처리해요. 정수장에서 나오는 폐기물의 대부분이 이거예요.', 'A scraper creeping along the floor pushes sludge into a hopper, and a valve or pump draws it off regularly. The sludge is thickened and dewatered into cake for disposal; it is most of a plant\'s waste.'],
      trouble: ['슬러지가 쌓이다가 오래되면 썩어서 물에 냄새를 줘요. 긁개와 배출 배관이 막히지 않게 점검해요.', 'Old sludge left to build up rots and smells. Scrapers and drain pipes are checked so they do not jam.'],
      principle: [['고액 분리', '탈수'], ['Solid–liquid separation', 'Dewatering']], related: ['settle'],
      live: s => [`슬러지가 쌓이는 중 · 배출 밸브 <b>${s.sl > .65 ? '열림' : '닫힘'}</b>`, `Sludge accumulating · drain valve <b>${s.sl > .65 ? 'open' : 'closed'}</b>`] },

    { id: 'filter', n: 7, m: [610, 250], l: { x: 610, y: 150, a: 'middle' }, lbl: ['모래 여과지', 'Sand filter'], lead: [[610, 241], [610, 160]],
      name: ['급속 모래 여과지', 'Rapid sand filter'], short: ['여과지', 'Sand filter'], zone: ['4단계 수조', 'Tank 4'],
      role: ['침전지에서 못 걸러진 미세한 알갱이를 모래 층으로 걸러 내는 곳이에요.', 'Strains the fine particles that sedimentation missed through layers of sand.'],
      how: ['물이 위에서 아래로 안트라사이트(굵은 입자)·모래·자갈 층을 지나가요. 입자가 층 사이에서 붙잡히면서 탁도가 약 0.1 NTU까지 내려가요. 굵은 층이 위에 있어서 모래 사이에 깊이 걸러 내요. 바닥에는 구멍 뚫린 배수관(집수장치)이 깨끗한 물만 모아요.', 'Water passes top to bottom through anthracite (coarse), sand and gravel. Particles are caught between the grains and turbidity drops to about 0.1 NTU. The coarse layer on top lets filtration work deep into the bed. A perforated underdrain at the bottom collects only the clean water.'],
      trouble: ['걸러진 찌꺼기가 쌓이면 물이 잘 안 빠지고 수위가 올라가요. 그러면 역세척을 해요. 처음 재가동할 때 잠깐 탁한 물이 나와서 버리기도 해요.', 'As caught dirt accumulates the water drains poorly and the level rises, which triggers backwashing. Right after restart the first cloudy water is sometimes discarded.'],
      principle: [['여과', '심층 여과'], ['Filtration', 'Depth filtration']], related: ['settle', 'backwash', 'sensor'],
      live: s => s.bw > .5 ? ['<b>역세척 중</b> — 이 여과지는 쉬는 중이고 다른 여과지가 일해요', '<b>Backwashing</b> — this filter rests while others carry the load'] : [`여과 중 · 속도 약 <b>${f0(5 * s.fl * 10) / 10}</b> m/시`, `Filtering · about <b>${f0(5 * s.fl * 10) / 10}</b> m/h`] },

    { id: 'backwash', n: 8, m: [610, 372], l: { x: 610, y: 432, a: 'middle' }, lbl: ['역세척', 'Backwash'], lead: [[610, 381], [610, 420]],
      name: ['역세척 (거꾸로 씻기)', 'Backwash'], short: ['역세척', 'Backwash'], zone: ['여과지 바닥', 'Filter underdrain'],
      role: ['깨끗한 물을 아래에서 위로 거꾸로 뿜어서 모래 층의 찌꺼기를 씻어 내요.', 'Pumps clean water upward through the bed to wash out the trapped dirt.'],
      how: ['보통 하루~사흘마다, 한 번에 5~15분쯤 걸려요. 정수를 바닥에서 위로 보내면 모래 층이 부풀어 올라 서로 비벼지면서 찌꺼기가 떨어져 나가고, 더러워진 물은 위쪽 홈통으로 넘쳐 폐수로 가요. 공기를 함께 불어서 더 잘 씻기도 해요. 끝나면 모래가 다시 가라앉아 층이 정리돼요.', 'Typically every one to three days for 5–15 minutes. Sending treated water up from the bottom lifts the bed so grains rub and shed their dirt, and the dirty water spills over a top trough to waste. Air is often added to scrub better. Afterwards the grains resettle in order.'],
      trouble: ['너무 세게 하면 모래가 물과 함께 넘쳐 나가고, 약하면 덜 씻겨서 공 모양 덩어리(머드볼)가 생겨요. 여과지를 한 칸씩 번갈아 씻어서 전체 생산은 멈추지 않아요.', 'Too hard and sand washes out; too gentle and dirt balls (mud balls) form. Filters are washed one at a time so production never stops.'],
      principle: [['유동화', '마찰 세정'], ['Fluidisation', 'Scouring']], related: ['filter', 'clearwell'],
      live: s => s.bw > .5 ? [`<b>역세척 진행 중</b> — 모래 층이 부풀었어요`, `<b>Backwashing</b> — the bed is expanded`] : ['<b>대기</b> — 일반 모드에서 마지막 단계에 시연해요', '<b>Standing by</b> — demonstrated at the last step in normal mode'] },

    { id: 'sensor', n: 9, m: [706, 154], l: { x: 672, y: 126, a: 'middle' }, lbl: ['탁도계', 'Turbidity meter'],
      name: ['탁도계 (수질 감시)', 'Turbidity meter (quality monitor)'], short: ['탁도계', 'Turbidity meter'], zone: ['여과수 배관', 'Filtered-water pipe'],
      role: ['여과된 물이 얼마나 맑은지 24시간 재는 센서예요.', 'A sensor that measures how clear the filtered water is around the clock.'],
      how: ['물에 빛을 쏘고 옆으로 흩어지는 빛의 세기(NTU)를 재요. 입자가 많을수록 빛이 많이 흩어져요. 값이 기준을 넘으면 경보가 울리고 해당 여과지를 멈춰요. 이 밖에도 pH·잔류염소·수온을 자동으로 재요.', 'It shines light through the water and measures how much scatters sideways (NTU): more particles scatter more. If the reading passes a limit an alarm sounds and that filter is stopped. Plants also measure pH, residual chlorine and temperature automatically.'],
      trouble: ['센서 창에 기포나 때가 끼면 값이 튀어요. 정기적으로 청소하고 기준액으로 보정해요.', 'Bubbles or film on the sensor window make readings jump; it is cleaned and calibrated regularly.'],
      principle: [['산란', '연속 모니터링'], ['Light scattering', 'Continuous monitoring']], related: ['filter', 'chlor'],
      live: s => [`탁도 <b>${s.ntu.toFixed(2)}</b> NTU (기준 0.5 이하)`, `Turbidity <b>${s.ntu.toFixed(2)}</b> NTU (limit 0.5)`] },

    { id: 'chlor', n: 10, m: [715, 75], l: { x: 760, y: 72, a: 'start' }, lbl: ['염소 소독', 'Chlorine disinfection'],
      name: ['염소 소독', 'Chlorine disinfection'], short: ['염소 소독', 'Chlorine'], zone: ['정수지 위', 'Above the clearwell'],
      role: ['남은 세균·바이러스를 죽이고, 수돗물이 집까지 가는 동안 깨끗하게 지켜 주는 약품이에요.', 'Kills remaining bacteria and viruses, and keeps the water safe all the way to the tap.'],
      how: ['차아염소산나트륨(또는 염소 가스)을 아주 소량 넣어요. 염소가 세균의 세포벽을 뚫고 안쪽을 산화시켜 죽여요. 물에 남은 염소(잔류염소)는 배관을 지나는 동안에도 세균이 자라지 못하게 지켜요. 수도꼭지에서 잔류염소는 최소 0.1 mg/L 이상이어야 해요(우리나라 기준).', 'A small amount of sodium hypochlorite (or chlorine gas) is added. Chlorine breaks into bacterial cells and oxidises them. The leftover chlorine (residual) keeps bacteria from growing while the water travels in pipes. At the tap the residual must be at least 0.1 mg/L (Korean standard).'],
      trouble: ['염소 냄새는 정상적인 소독의 신호예요. 너무 많이 넣으면 냄새가 강하고, 유기물이 많으면 소독부산물이 생기므로 그 전에 충분히 걸러 내요.', 'A chlorine smell is a sign of normal disinfection. Too much smells strong, and many organics create by-products, so enough is filtered out beforehand.'],
      safety: ['염소 가스는 독성이 있어서 엄격히 관리해요.', 'Chlorine gas is toxic and strictly controlled.'],
      principle: [['산화', '잔류 소독'], ['Oxidation', 'Residual disinfection']], related: ['clearwell', 'sensor'],
      live: s => [`염소 <b>주입 중</b> (유량에 비례)`, `Chlorine <b>being dosed</b> (flow-proportional)`] },

    { id: 'clearwell', n: 11, m: [740, 300], l: { x: 740, y: 432, a: 'middle' }, lbl: ['정수지', 'Clearwell'], lead: [[740, 309], [740, 420]],
      name: ['정수지 (염소 접촉 · 저장)', 'Clearwell (contact & storage)'], short: ['정수지', 'Clearwell'], zone: ['5단계 수조', 'Tank 5'],
      role: ['염소가 충분히 일하도록 물을 머물게 하고, 만들어 둔 깨끗한 물을 잠시 저장하는 큰 수조예요.', 'Holds the water long enough for chlorine to work, and stores treated water as a buffer.'],
      how: ['칸막이(배플)가 물을 구불구불 돌게 해서 염소가 구석구석 접촉하게 해요(약 1시간 이상). 정수지는 저수조 역할도 해요. 수돗물 사용량은 시간마다 달라지는데, 정수 생산은 거의 일정해서 정수지가 그 차이를 완충해요. 그래서 피크 시간에는 정수지 수위가 내려가요.', 'Baffles force the water to snake around so chlorine reaches everywhere (an hour or more). The clearwell is also a storage tank: demand changes hour by hour while treatment is almost constant, so the clearwell absorbs the difference, and its level drops during peak hours.'],
      trouble: ['수위가 너무 낮아지면 송수가 불안해지므로 수위를 보며 생산량을 조절해요. 청소·점검을 위해 정기적으로 비워요.', 'If the level gets too low supply becomes shaky, so output is adjusted by watching the level. The tank is periodically drained for cleaning and inspection.'],
      principle: [['접촉 시간', '완충 저장'], ['Contact time', 'Buffer storage']], related: ['chlor', 'pump', 'backwash'],
      live: s => [`정수지 수위 <b>${f0(s.lvl * 100)}%</b>`, `Clearwell level <b>${f0(s.lvl * 100)}%</b>`] },

    { id: 'pump', n: 12, m: [838, 372], l: { x: 838, y: 432, a: 'middle' }, lbl: ['송수 펌프', 'Distribution pump'], lead: [[838, 381], [838, 420]],
      name: ['송수 펌프', 'High-service pump'], short: ['송수 펌프', 'Pump'], zone: ['정수지 출구', 'Clearwell outlet'],
      role: ['깨끗해진 물을 큰 관으로 밀어서 도시로 보내는 힘센 펌프예요.', 'A powerful pump that pushes the treated water into big mains toward the city.'],
      how: ['원심펌프가 회전 날개로 물에 속도를 주고, 이것이 압력으로 바뀌어 관을 따라 수 km 떨어진 배수지까지 올라가요. 수요가 늘면 펌프 회전수를 높여 더 많이 보내요(인버터). 정전에 대비해 예비 펌프와 비상 발전기를 갖춰요.', 'A centrifugal pump gives the water speed with a spinning impeller, which turns into pressure that carries it through pipes to reservoirs several kilometres away. When demand rises the pump speeds up (inverter drive). Spare pumps and backup generators cover power cuts.'],
      trouble: ['공기가 들어가거나 흡입 수위가 너무 낮으면 헛돌아서(캐비테이션) 소리가 나고 날개가 상해요.', 'If air enters or the suction level is too low the pump cavitates, making noise and damaging the impeller.'],
      principle: [['원심력', '펌프 양정'], ['Centrifugal force', 'Pump head']], related: ['clearwell'],
      goto: { scene: 'city', part: 'tower', label: ['물이 도시로 가는 길 보기 →', 'See the water\'s trip into the city →'] },
      live: s => [`펌프 회전 <b>${f0(s.fl * 100)}%</b> 출력`, `Pump running at <b>${f0(s.fl * 100)}%</b> output`] },
  ];

  /* ---------- 장면 2: 도시의 물길 ---------- */
  const city = [
    { id: 'source', n: 1, m: [118, 226], l: { x: 110, y: 158, a: 'middle' }, lbl: ['수원 (댐·강)', 'Source (dam/river)'], lead: [[118, 217], [118, 168]],
      name: ['수원 (댐·호수·강)', 'Source (dam, lake, river)'], short: ['수원', 'Source'], zone: ['도시 바깥', 'Outside the city'],
      role: ['수돗물의 원료가 되는 물이 모이는 곳이에요.', 'Where the water that becomes tap water is collected.'],
      how: ['빗물과 눈 녹은 물이 모이는 댐·호수·강에서 취수탑이 물을 끌어와요. 수위에 따라 높이가 다른 여러 취수구에서 가장 깨끗한 층의 물을 골라 취수해요. 한국은 취수의 대부분이 강과 댐에서 나와요.', 'An intake tower draws water from a dam, lake or river that collects rain and snowmelt. Ports at several heights let operators pick the cleanest layer. Most of Korea\'s supply comes from rivers and dams.'],
      trouble: ['가뭄이면 수위가 낮아지고, 녹조나 오염 사고가 나면 취수를 멈출 수도 있어요.', 'Drought lowers the level, and algal blooms or pollution accidents can force intake to stop.'],
      principle: [['수문 순환', '다층 취수'], ['Water cycle', 'Multi-level intake']], related: ['wtp'],
      live: s => [`취수 중 · 사용량 <b>${f0(s.draw * 100)}%</b>`, `Drawing water · demand <b>${f0(s.draw * 100)}%</b>`] },

    { id: 'wtp', n: 2, m: [265, 205], l: { x: 265, y: 150, a: 'middle' }, lbl: ['정수장', 'Treatment plant'], lead: [[265, 196], [265, 160]],
      name: ['정수장', 'Water treatment plant'], short: ['정수장', 'Treatment plant'], zone: ['도시 외곽', 'City edge'],
      role: ['강물을 마셔도 되는 깨끗한 물로 바꾸는 공장이에요.', 'The factory that turns river water into water safe to drink.'],
      how: ['취수한 원수에 응집제를 넣고 → 플록을 만들고 → 가라앉히고 → 모래로 거르고 → 염소로 소독해요. 한 곳에서 하루 수십만~수백만 ㎥를 만들어요. 우리나라 수돗물은 수질기준 60개 항목 이상을 검사해요(정수장 단면 탭에서 안쪽을 볼 수 있어요).', 'Raw water gets coagulant, then floc formation, settling, sand filtration and chlorine disinfection. One plant makes hundreds of thousands to millions of cubic metres a day. Korean tap water is tested against more than 60 quality items (see inside it in the Treatment plant tab).'],
      trouble: ['정수장이 멈추면 도시 전체가 영향을 받아서 설비를 이중화하고 배수지에 물을 비축해요.', 'If a plant stops the whole city is affected, so equipment is duplicated and reservoirs hold stored water.'],
      principle: [['응집·침전·여과·소독'], ['Coagulation, settling, filtration, disinfection']], related: ['source', 'pumpst'],
      goto: { scene: 'plant', part: 'intake', label: ['정수장 안으로 들어가 보기 →', 'Go inside the plant →'] },
      live: s => [`정수 생산 중`, `Producing treated water`] },

    { id: 'pumpst', n: 3, m: [362, 300], l: { x: 362, y: 352, a: 'middle' }, lbl: ['가압 펌프장', 'Pump station'], lead: [[362, 309], [362, 340]],
      name: ['가압 펌프장', 'Pumping station'], short: ['가압 펌프', 'Pump station'], zone: ['정수장과 배수지 사이', 'Between plant and reservoir'],
      role: ['물을 높은 곳의 배수지까지 밀어 올리는 펌프예요.', 'Pumps that push water up to the reservoir on high ground.'],
      how: ['도시의 높은 곳에 있는 배수지까지 올리려면 펌프가 중력을 이기는 압력을 줘야 해요. 배수지 수위가 낮아지면 펌프가 켜지고, 가득 차면 꺼져요. 피크 시간에는 펌프가 계속 돌아요. 값싼 야간 전력을 이용해 밤에 물을 올려 두기도 해요.', 'Lifting water to a reservoir on high ground needs a pump that beats gravity. It turns on when the reservoir level falls and off when full; at peak hours it runs continuously. Some systems pump at night to use cheaper electricity.'],
      trouble: ['정전에 대비해 비상 발전기와 예비 펌프를 둬요. 펌프가 갑자기 서면 관 안에서 물 망치(수격) 충격이 생길 수 있어요.', 'Backup generators and spare pumps cover power loss. If a pump stops suddenly, a water-hammer shock can run through the pipe.'],
      principle: [['양정', '수격 현상'], ['Pump head', 'Water hammer']], related: ['wtp', 'tower'],
      live: s => s.pumpOn ? ['<b>가동 중</b> — 배수지로 물을 올려요', '<b>Running</b> — lifting water to the reservoir'] : ['<b>정지</b> — 배수지 수위가 충분해요', '<b>Stopped</b> — reservoir level is sufficient'] },

    { id: 'tower', n: 4, m: [430, 146], l: { x: 430, y: 114, a: 'middle' }, lbl: ['배수지 (높은 곳의 물탱크)', 'Service reservoir (tank on high ground)'],
      name: ['배수지 (또는 배수탑)', 'Service reservoir (or water tower)'], short: ['배수지', 'Reservoir'], zone: ['언덕 꼭대기', 'Hilltop'],
      role: ['높은 곳에 물을 저장해서 수압과 비상 물을 만들어 주는 탱크예요.', 'A tank on high ground that stores water and creates pressure and emergency supply.'],
      how: ['물은 높이 10m마다 약 0.1 MPa(약 1기압)의 압력을 가져요. 언덕 위 배수지에서 관으로 내려 보내면 펌프 없이 중력만으로 집까지 압력이 생겨요. 또 사용량이 시간마다 다른 것을 저장량으로 완충하고, 정수장이 멈춰도 몇 시간 버틸 수 있어요. 언덕이 없는 곳은 배수탑(물탱크 탑)이나 가압 펌프를 써요.', 'Water gains about 0.1 MPa (about 1 atm) of pressure for every 10 m of height. Sending it down pipes from a hilltop reservoir gives pressure by gravity alone, with no pump. The stored volume also smooths hourly swings in use and can last a few hours if the plant stops. Flat areas use water towers or booster pumps.'],
      trouble: ['수위가 너무 낮아지면 아래쪽 집들은 괜찮아도 높은 곳 집에서 수압이 약해져요. 탱크 안 물이 오래 머물면 염소가 줄어들어서 청소와 순환이 필요해요.', 'If the level gets too low, homes on higher ground see weak pressure. Water sitting long in the tank loses chlorine, so tanks need cleaning and turnover.'],
      principle: [['수두와 압력', '중력 급수'], ['Hydraulic head & pressure', 'Gravity feed']], related: ['pumpst', 'main'],
      live: s => [`수위 <b>${f0(s.lvl * 100)}%</b> · 집 수압 약 <b>${s.press.toFixed(2)}</b> MPa`, `Level <b>${f0(s.lvl * 100)}%</b> · pressure at homes about <b>${s.press.toFixed(2)}</b> MPa`] },

    { id: 'main', n: 5, m: [640, 320], l: { x: 640, y: 358, a: 'middle' }, lbl: ['배수관 (상수도관)', 'Water main'], lead: [[640, 329], [640, 346]],
      name: ['배수관 (상수도관)', 'Water main'], short: ['배수관', 'Water main'], zone: ['도로 아래 1~1.5m', '1–1.5 m under the road'],
      role: ['땅 밑에서 도시 곳곳으로 물을 나눠 주는 압력 있는 관이에요.', 'Pressurised pipes underground that deliver water all over the city.'],
      how: ['굵은 본관에서 가는 지관으로 나뉘고, 각 집으로 가는 급수관으로 이어져요. 관은 늘 물이 가득 차 있고 압력이 걸려 있어서 수도꼭지를 열면 바로 물이 나와요. 중간의 밸브로 구간을 잠글 수 있어요. 오래된 관은 새거나 녹물이 나올 수 있어서 계속 교체해요.', 'Thick mains branch into smaller pipes, then into service pipes for each home. The pipes stay full and pressurised, so water flows the instant a tap opens. Valves along the way can isolate sections. Old pipes can leak or give rusty water, so they are continually replaced.'],
      trouble: ['누수는 가장 큰 문제라서 센서와 소리로 새는 곳을 찾아요. 피크 시간에는 압력이 내려가요. 얼면 관이 터질 수 있어서 깊이 묻어요.', 'Leaks are the biggest problem, so sensors and listening devices hunt for them. Pressure dips at peak hours, and pipes are buried deep to avoid freeze bursts.'],
      principle: [['압력 관로', '수두 손실'], ['Pressurised pipe flow', 'Head loss']], related: ['tower', 'meter'],
      live: s => [`관 속 물 흐름 <b>${f0(s.draw * 100)}%</b> · 수압 <b>${s.press.toFixed(2)}</b> MPa`, `Flow in the pipe <b>${f0(s.draw * 100)}%</b> · pressure <b>${s.press.toFixed(2)}</b> MPa`] },

    { id: 'meter', n: 6, m: [582, 278], l: { x: 562, y: 282, a: 'end' }, lbl: ['수도 계량기', 'Water meter'],
      name: ['수도 계량기', 'Water meter'], short: ['계량기', 'Meter'], zone: ['집 앞 지하', 'Underground at the house'],
      role: ['집으로 들어가는 물의 양을 재서 요금의 기준을 만드는 장치예요.', 'Measures the water entering the house so it can be billed.'],
      how: ['물이 흐르면 안쪽 날개바퀴가 돌고, 회전 수를 세어 사용량(㎥)으로 보여 줘요. 요즘은 전자식이 늘어서 원격으로 검침해요. 집 안에서 물을 안 쓰는데 계량기 바늘이 돌면 어딘가 새고 있다는 신호예요.', 'Flowing water turns an inner wheel, and the revolutions are counted as volume (m³). Electronic meters are spreading and are read remotely. If the dial turns when nothing in the house is using water, something is leaking.'],
      trouble: ['한겨울에 동파되는 경우가 많아서 보온재로 감싸요. 변기 물이 새는 작은 누수가 요금을 크게 올리기도 해요.', 'Meters often freeze and crack in winter so they are insulated. A small leaking toilet can raise the bill noticeably.'],
      principle: [['유량 측정', '체적 적산'], ['Flow measurement', 'Volume totalising']], related: ['main'],
      live: s => [`지금 사용량 <b>${f0(s.draw * 100)}%</b> · 바늘이 ${s.draw > .7 ? '빠르게' : '천천히'} 돌아요`, `Use now <b>${f0(s.draw * 100)}%</b> · dial turning ${s.draw > .7 ? 'fast' : 'slowly'}`] },

    { id: 'sewer', n: 7, m: [690, 414], l: { x: 690, y: 480, a: 'middle' }, lbl: ['하수관', 'Sewer'], lead: [[690, 424], [690, 468]],
      name: ['하수관 (자연 유하)', 'Sewer (gravity flow)'], short: ['하수관', 'Sewer'], zone: ['상수관보다 더 아래', 'Deeper than the water main'],
      role: ['사용한 물(하수)을 중력으로 흘려서 하수처리장까지 모으는 관이에요.', 'Pipes that gather used water (sewage) by gravity and carry it to the treatment plant.'],
      how: ['수돗물 관과 달리 하수관은 압력 없이 비스듬히 기울여서 반쯤만 채우고 흘러요. 그래서 상수관보다 더 깊이, 일정한 기울기로 묻어요. 집의 변기·싱크대·세탁기 물이 모여 굵은 관으로 합쳐지고, 맨홀로 점검해요. 기울기가 모자라면 중간에 펌프장으로 퍼 올려요. 빗물은 분리해서 따로 보내거나(분류식), 같이 보내요(합류식).', 'Unlike water mains, sewers are not pressurised: they slope and run only partly full, so they are buried deeper at a steady gradient. Water from toilets, sinks and washers gathers into larger pipes, with manholes for inspection. Where the slope runs out, pumps lift it. Rainwater is sent separately (separate system) or together (combined system).'],
      trouble: ['기름·물티슈·머리카락이 굳어서 막히기 쉬워요(지방 덩어리). 맨홀에는 황화수소 같은 독가스가 있어서 들어가면 위험해요. 폭우 때 합류식은 넘칠 수 있어요.', 'Grease, wipes and hair can harden into blockages (fatbergs). Manholes can hold toxic gases like hydrogen sulfide, so entering is dangerous. Combined systems can overflow in storms.'],
      safety: ['맨홀 안은 유독가스와 산소 부족 때문에 전문가만 장비를 갖추고 들어가요.', 'Manholes hold toxic gas and low oxygen; only trained workers with equipment enter.'],
      principle: [['자연 유하', '개수로 흐름'], ['Gravity flow', 'Open-channel flow']], related: ['screen', 'meter'],
      live: s => [`하수 <b>${f0(s.draw * 100)}%</b> 흐르는 중 · 기울기를 따라 아래로`, `Sewage flowing at <b>${f0(s.draw * 100)}%</b> · downhill by slope`] },

    { id: 'screen', n: 8, m: [849, 400], l: { x: 849, y: 500, a: 'middle' }, lbl: ['유입 펌프 · 스크린 · 침사지', 'Inlet pump, screen & grit'], lead: [[849, 409], [849, 488]],
      name: ['유입 펌프 · 스크린 · 침사지', 'Inlet pump, screen & grit chamber'], short: ['유입·스크린', 'Inlet & screen'], zone: ['하수처리장 입구', 'Plant entrance'],
      role: ['하수처리장 입구에서 하수를 끌어 올리고 쓰레기와 모래를 걸러 내요.', 'At the plant entrance it lifts the sewage and strains out trash and sand.'],
      how: ['낮게 도착한 하수를 펌프가 처리장 수조 높이로 끌어 올려요. 스크린(쇠창살)이 휴지·비닐 같은 큰 쓰레기를 막고, 침사지에서 속도를 줄여 모래·자갈을 가라앉혀요. 이 둘을 먼저 빼야 이후 설비가 상하지 않아요.', 'A pump lifts the low-lying sewage to the level of the plant\'s tanks. Bar screens catch big trash like tissue and plastic, and a grit chamber slows the flow so sand and gravel settle. Removing these first protects the equipment downstream.'],
      trouble: ['스크린이 걸러 낸 쓰레기 양이 많으면 막혀서 하수가 넘칠 수 있어요. 물티슈를 변기에 버리지 않는 게 가장 좋은 예방이에요.', 'Too much trash can clog the screen and let sewage overflow. Not flushing wipes is the best prevention.'],
      principle: [['스크리닝', '침강'], ['Screening', 'Settling']], related: ['sewer', 'aeration'],
      live: s => [`유입 펌프 <b>${f0(s.draw * 100)}%</b> 출력`, `Inlet pump at <b>${f0(s.draw * 100)}%</b> output`] },

    { id: 'aeration', n: 9, m: [958, 400], l: { x: 940, y: 526, a: 'middle' }, lbl: ['포기조 (활성슬러지)', 'Aeration tank (activated sludge)'], lead: [[958, 409], [940, 508]],
      name: ['포기조 (활성슬러지)', 'Aeration tank (activated sludge)'], short: ['포기조', 'Aeration tank'], zone: ['하수처리장 가운데', 'Middle of the plant'],
      role: ['공기를 불어 넣어 미생물이 하수 속 더러움을 먹어 치우게 하는 수조예요.', 'Blows in air so microbes can eat the dirt in sewage.'],
      how: ['하수에 미생물 덩어리(활성슬러지)를 섞고 바닥에서 공기를 불어 줘요. 산소를 얻은 미생물이 유기물을 먹고 이산화탄소와 물로 분해하며 자라요. 질소·인도 줄이려면 산소 없는 구간(무산소조)을 섞어서 단계적으로 처리해요. 공기를 넣는 송풍기가 하수처리장 전기의 큰 부분을 차지해요.', 'Microbial lumps (activated sludge) are mixed into sewage and air is blown in from the bottom. With oxygen the microbes eat organic matter, turning it into carbon dioxide and water as they grow. To cut nitrogen and phosphorus too, oxygen-free zones are added in stages. The blowers use a large share of a plant\'s electricity.'],
      trouble: ['독한 화학물질이나 기름이 많이 들어오면 미생물이 약해져요. 슬러지가 잘 안 가라앉는 벌킹 현상이 생기면 처리가 나빠져요.', 'Toxic chemicals or lots of grease weaken the microbes, and "bulking" sludge that will not settle degrades treatment.'],
      principle: [['생물학적 처리', '호기성 분해'], ['Biological treatment', 'Aerobic decomposition']], related: ['screen', 'outfall'],
      live: s => [`공기 공급 중 · 미생물이 유기물을 분해해요`, `Air on · microbes are breaking down the organics`] },

    { id: 'outfall', n: 10, m: [1048, 296], l: { x: 1056, y: 190, a: 'end' }, lbl: ['침전 · 방류', 'Clarifier & discharge'], lead: [[1048, 287], [1048, 200]],
      name: ['최종 침전지와 방류', 'Final clarifier & discharge'], short: ['방류', 'Discharge'], zone: ['하수처리장 끝', 'End of the plant'],
      role: ['미생물 덩어리를 가라앉혀 맑은 물만 강으로 돌려보내는 마지막 단계예요.', 'The last step: microbe lumps settle out and only clean water returns to the river.'],
      how: ['포기조를 나온 물을 거의 멈춘 듯 흐르게 하면 슬러지가 가라앉고 맑은 윗물이 남아요. 가라앉은 슬러지의 일부는 포기조로 되돌려(반송) 미생물을 유지하고, 남는 것(잉여 슬러지)은 탈수·소화해서 처리해요. 맑은 물은 소독(자외선 또는 염소)을 거쳐 수질 기준에 맞춰 강으로 방류해요. 이 물은 강 하류에서 다시 누군가의 수원이 될 수 있어요.', 'In the almost still tank the sludge settles and clear water stays on top. Part of the settled sludge is returned to the aeration tank to keep the microbes going, and the surplus is dewatered and digested. The clear water is disinfected (UV or chlorine) and released into the river within quality limits. Downstream it may become someone else\'s source water.'],
      trouble: ['폭우로 유입이 갑자기 늘면 처리 용량을 넘을 수 있어요. 방류수 수질은 계속 측정해서 기준을 넘지 않게 관리해요.', 'A storm surge can exceed capacity. Effluent quality is measured continuously to stay within limits.'],
      principle: [['침강', '슬러지 반송', '방류 기준'], ['Settling', 'Sludge return', 'Discharge limits']], related: ['aeration', 'source'],
      goto: { scene: 'city', part: 'source', label: ['다시 수원으로 → 물의 순환', 'Back to the source — the water cycle'] },
      live: s => [`맑은 물을 강으로 방류 중`, `Releasing clean water to the river`] },
  ];

  /* ---------- 단계 ---------- */
  const step = (t, title, text, focus) => ({ t, title, text, focus });
  const steps = {
    plant: {
      normal: [
        step(0, ['① 강물을 끌어온다', '① Draw in the river water'], ['취수구의 쇠창살(스크린)이 큰 쓰레기를 막고, 취수펌프가 강물(원수)을 정수장으로 보내요. 원수는 흙탕물 색이에요.', 'Bar screens at the intake stop big debris and intake pumps send river water (raw water) to the plant. It is muddy.'], ['intake']),
        step(2.2, ['② 응집제를 넣고 세게 섞는다', '② Add coagulant and mix hard'], ['응집제가 흙 입자의 (−) 전기를 중화해서 서로 붙을 수 있게 해요. 프로펠러가 1~2분 동안 격렬하게 저어서 약품을 순식간에 퍼뜨려요.', 'The coagulant neutralises the negative charge on the particles so they can stick. A propeller mixes hard for one to two minutes to spread the chemical instantly.'], ['chem', 'mixer']),
        step(4.2, ['③ 천천히 저어서 플록을 키운다', '③ Stir slowly to grow floc'], ['큰 패들이 20~30분 동안 천천히 저어요. 작은 알갱이가 서로 부딪히며 눈에 보이는 덩어리로 자라고(점이 커지는 걸 보세요), 무거워져서 가라앉을 준비가 돼요.', 'Large paddles stir slowly for 20–30 minutes. Small particles collide and grow into visible lumps (watch the dots get bigger), heavy enough to sink.'], ['floc']),
        step(6.4, ['④ 침전지에서 가라앉힌다', '④ Let it settle in the sedimentation basin'], ['물이 거의 멈춘 듯 3~4시간 흐르는 동안 플록이 바닥으로 가라앉고, 맑은 윗물만 다음 단계로 넘어가요. 바닥에는 슬러지가 쌓여요.', 'During 3–4 hours of near-still flow the floc sinks and only the clearer upper water moves on. Sludge builds up on the bottom.'], ['settle', 'sludge']),
        step(8.6, ['⑤ 모래층으로 여과한다', '⑤ Filter through sand'], ['남은 미세 알갱이를 안트라사이트·모래·자갈 층이 붙잡아요. 여과수는 아주 맑아져서(탁도 약 0.1 NTU) 탁도계가 계속 확인해요.', 'The anthracite, sand and gravel layers catch the remaining fine particles. The filtered water gets very clear (about 0.1 NTU) and the turbidity meter checks it constantly.'], ['filter', 'sensor']),
        step(10.8, ['⑥ 염소로 소독하고 정수지에 모은다', '⑥ Disinfect with chlorine and collect in the clearwell'], ['염소를 소량 넣고, 칸막이를 따라 구불구불 돌며 1시간 이상 접촉시켜요. 세균이 죽고 수돗물이 지나가는 동안에도 깨끗하게 지키는 잔류염소가 남아요.', 'A little chlorine is added and the water snakes around baffles for an hour or more. Bacteria are killed and a residual remains to protect the water on its way.'], ['chlor', 'clearwell']),
        step(13, ['⑦ 송수펌프가 도시로 보낸다', '⑦ Pumps send it to the city'], ['깨끗한 물이 송수펌프에 의해 큰 관을 타고 도시의 배수지로 가요. 오른쪽 탭에서 그 뒤의 길을 볼 수 있어요.', 'The clean water is pushed by pumps through big mains to the city\'s reservoirs. The other tab follows it from there.'], ['pump']),
        step(14.6, ['⑧ 여과지를 거꾸로 씻는다 (역세척)', '⑧ Wash the filter backwards (backwash)'], ['모래층이 찌꺼기로 막히면 정수를 바닥에서 위로 뿜어서 모래 층을 부풀리고 찌꺼기를 씻어 내요. 더러워진 물은 위로 넘쳐 폐수로 가요. 여과지를 한 칸씩 번갈아 씻어서 생산은 멈추지 않아요.', 'When the sand clogs, treated water is pumped up from the bottom to lift the bed and wash the dirt out; the dirty water spills over to waste. Filters are washed one at a time so production never stops.'], ['backwash', 'filter']),
      ],
      peak: [
        step(0, ['① 아침·저녁에 수요가 몰린다', '① Morning and evening demand surges'], ['씻고 요리하는 시간에는 수돗물 사용량이 크게 늘어요. 정수지에서 도시로 나가는 물이 많아져요.', 'Water use jumps when people wash and cook, and more flows from the clearwell to the city.'], ['pump']),
        step(3, ['② 정수지 수위가 내려가고 펌프가 속도를 높인다', '② Clearwell level falls and pumps speed up'], ['생산은 일정한데 나가는 양이 더 많으니 정수지 수위가 내려가요. 송수펌프는 회전수를 높여서 더 많이 보내요.', 'Production is steady but outflow is larger, so the clearwell level drops. The pumps speed up to send more.'], ['clearwell', 'pump']),
        step(6.5, ['③ 정수 생산량을 올린다', '③ Raise treatment output'], ['취수량을 늘리고, 응집제·염소는 물의 양에 비례해서 더 넣어요. 물이 각 단계를 더 빨리 지나가요(화면의 흐름이 빨라져요).', 'Intake is increased and coagulant and chlorine are dosed in proportion. The water moves through each stage faster (the flow animation speeds up).'], ['intake', 'chem', 'chlor']),
        step(10.5, ['④ 여과 속도 상승과 수위 회복', '④ Faster filtration, level recovers'], ['여과지의 속도가 빨라지면 찌꺼기가 더 빨리 쌓이지만 탁도 기준은 지켜요. 수요가 줄면 정수지 수위가 다시 올라가요.', 'Filters run faster and clog sooner, but the turbidity limit must still hold. When demand eases the clearwell refills.'], ['filter', 'sensor', 'clearwell']),
      ],
    },
    city: {
      normal: [
        step(0, ['① 수원에서 물을 끌어온다', '① Water is drawn from the source'], ['댐·호수·강의 취수탑에서 물을 끌어와 관으로 정수장에 보내요.', 'An intake tower on the dam, lake or river sends water by pipe to the treatment plant.'], ['source']),
        step(2, ['② 정수장에서 마실 수 있는 물로 바뀐다', '② The plant makes it drinkable'], ['응집·침전·여과·소독을 거쳐 마셔도 되는 물이 돼요. 안쪽은 정수장 단면 탭에서 볼 수 있어요.', 'Coagulation, settling, filtration and disinfection make it safe to drink. See inside in the Treatment plant tab.'], ['wtp']),
        step(4, ['③ 펌프가 높은 곳의 배수지로 올린다', '③ Pumps lift it to the hilltop reservoir'], ['가압 펌프가 물을 언덕 위 배수지까지 밀어 올려서 저장해요. 수위가 충분해지면 펌프는 멈춰요.', 'Booster pumps push water to the reservoir on the hill, where it is stored. When the level is enough the pumps stop.'], ['pumpst', 'tower']),
        step(6.5, ['④ 높이가 수압이 된다', '④ Height becomes pressure'], ['배수지의 물이 관을 타고 내려오면서 높이 차이만큼의 압력(10m당 약 0.1 MPa)이 생겨요. 그래서 집에서는 펌프 없이도 수도꼭지에서 세게 나와요.', 'Water flowing down from the reservoir carries pressure from the height difference (about 0.1 MPa per 10 m). That is why taps flow strongly without a pump at each home.'], ['tower', 'main']),
        step(8.5, ['⑤ 계량기를 지나 집으로 들어온다', '⑤ Through the meter into the home'], ['지관과 급수관을 지나 집 앞 계량기에서 사용량이 기록되고, 수도꼭지로 나와요.', 'Through smaller pipes and the service line it passes the meter, which records the use, then reaches the taps.'], ['main', 'meter']),
        step(10.5, ['⑥ 쓰고 난 물은 하수관으로', '⑥ Used water goes to the sewer'], ['변기·싱크대·세탁기의 물은 집 밖 하수관으로 나가요. 하수관은 압력이 아니라 기울기(중력)로 흘러서 아래쪽 하수처리장까지 가요.', 'Water from toilets, sinks and washers leaves via the sewer. It flows by slope (gravity), not pressure, down to the treatment plant.'], ['sewer']),
        step(12.2, ['⑦ 하수처리장에서 걸러 내고 미생물이 먹는다', '⑦ The plant strains it and microbes eat the dirt'], ['처리장 입구에서 펌프로 끌어 올려 쓰레기·모래를 거르고, 포기조에서 공기를 불어 미생물이 더러움을 분해하게 해요.', 'At the plant entrance a pump lifts the sewage and screens remove trash and sand, then in the aeration tank air feeds microbes that break the dirt down.'], ['screen', 'aeration']),
        step(14.2, ['⑧ 맑아진 물을 강으로 돌려보낸다', '⑧ Clean water returns to the river'], ['슬러지를 가라앉히고 소독한 맑은 물을 강으로 방류해요. 이 물은 강 하류에서 다시 수원이 될 수 있어요. 물은 이렇게 순환해요.', 'The sludge settles, the water is disinfected and released to the river, where it may become source water again downstream. The water goes round and round.'], ['outfall', 'source']),
      ],
      peak: [
        step(0, ['① 아침 샤워·저녁 식사 시간', '① Morning showers, evening meals'], ['많은 집에서 동시에 물을 쓰기 시작해요. 계량기 바늘이 빨라지고 배수관 흐름이 늘어요.', 'Many homes start using water at once. The meter dials speed up and flow in the main grows.'], ['meter', 'main']),
        step(3.5, ['② 배수지 수위가 내려간다', '② The reservoir level falls'], ['나가는 물이 더 많아서 배수지 수위가 낮아지고, 가압 펌프가 쉬지 않고 돌아요. 수압도 조금 내려가요.', 'More goes out, so the reservoir level drops and the pumps run nonstop. Pressure dips a little.'], ['tower', 'pumpst']),
        step(8, ['③ 하수도 흐름도 같이 늘어난다', '③ Sewer flow rises too'], ['쓰는 물만큼 하수가 나와서 하수관과 처리장 입구의 흐름도 커져요. 처리장은 이 변화를 견디도록 설계돼요.', 'Sewage comes out in step with use, so flow in the sewers and at the plant entrance grows. Plants are designed to ride out the swing.'], ['sewer', 'screen']),
        step(12.5, ['④ 수요가 줄고 수위가 회복된다', '④ Demand eases and the level recovers'], ['사용량이 줄면 펌프가 배수지를 다시 채워서 수위와 수압이 돌아와요. 하루 동안 이런 오르내림이 반복돼요.', 'As use falls the pumps refill the reservoir and level and pressure recover. This cycle repeats every day.'], ['tower', 'pumpst']),
      ],
    },
  };

  return { ui, modes, names, plant, city, steps };
})();
