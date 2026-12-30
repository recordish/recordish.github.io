// NORMANDY D-DAY — 모래언덕과 절벽이 이어진 해안의 1인칭 상륙전(미국·영국·프랑스·독일). 구조와 규칙은 docs/NormandyHandoff.md
(() => {
'use strict'
const VER = 'BETA 0.9', $ = s => document.querySelector(s), T3 = THREE, V = (x, y, z) => new T3.Vector3(x, y, z)
const { sin, cos, min, max, abs, hypot, random, PI, floor, exp } = Math
const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t, rr = (a, b) => a + random() * (b - a)
const sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v) }
let seed = 1944; const sr = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + seed / 2147483647 * (b - a) }
let se2 = 77; const sv = (a = 0, b = 1) => { se2 = (se2 * 16807) % 2147483647; return a + se2 / 2147483647 * (b - a) } // 모양에만 쓰는 난수(sr을 쓰면 장애물 자리가 바뀐다)
const store = { get: k => { try { return localStorage.getItem('normandy_' + k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem('normandy_' + k, v) } catch { /* 저장이 막힌 브라우저 */ } } }

// ── 글 ──
const TX = {
ko: { go: '참전국 고르기', lang: 'English', son: '소리 켜짐', soff: '소리 꺼짐', pick: '참전국 선택', back: '뒤로',
  intro: '1944년 6월 6일 아침, 노르망디 해안. 나라를 고르고 그날의 한 병사가 되어 끝까지 살아남으세요.',
  keys: 'WASD 이동 · 마우스 조준·사격 · 우클릭 정조준 · C 숙이기 · R 장전 · G 수류탄 · E 행동', tch: '왼쪽 원으로 이동, 화면을 밀어 둘러보기. 이어폰을 끼면 더 좋습니다.',
  F: '사격', A: '조준', R: '장전', C: '숙이기', G: '수류탄', hp: '체력', gren: '수류탄', squad: '분대', pause: '일시정지', resume: '계속하기', restart: '처음부터', sens: '시야 속도',
  dead: '쓰러졌습니다', again: '이어서 다시', cover: '엄폐 중', exp: '노출됨', crouchtip: '숙이면 엄폐됩니다', reload: '장전 중', empty: '장전하세요', best: '최고 기록', re: '다시 고르기',
  deadI: '기관총이 쏠 때는 장애물 뒤에서 숙이고, 멈췄을 때 달리세요. 총구를 쏘면 잠시 조용해집니다.', deadF: '숙이면 발소리가 안 나고 멀리서는 안 보입니다. 등불이 돌아설 때 움직이고, 등 뒤에서 조용히 제압하세요.', hid: '숨음', sus: '누가 보고 있다!', al: '들켰다!', deadD: '모래주머니 뒤에서 숙이면 총알이 막힙니다. 쏠 때만 일어나고, 맞으면 숙여서 회복하세요.',
  o: { 0: '상륙정이 해안에 닿을 때까지 대기', 1: '해변을 건너 방파제까지 가기', 2: '방파제 뒤에서 폭약통 챙기기', 3: '폭약통을 철조망에 설치하기', 4: '물러서기! 곧 터집니다', 5: '모래언덕의 기관총 진지 두 곳 제압하기', 6: '마을 안길로 들어가 신호탄 쏘기', 31: '집 뒤로 숨어 마을에 들어가기', 32: '전화선을 지키는 초병 제압하기', 33: '진지의 전화선 끊기', 34: '카지노 뒷문에 폭약 설치하기', 35: '물러서기! 곧 터집니다', 36: '신호탄을 쏘아 전차 부르기', 37: '전차가 진지를 넘을 때까지 지키기', 11: '방어선을 끝까지 지키기', 21: '자갈 해변을 건너 절벽 밑까지 가기', 22: '갈고리를 쏘아 절벽 오르기', 23: '절벽 위 포대 확인하기', 24: '안쪽에 숨긴 대포 두 문 파괴하기', 25: '포대로 돌아와 신호탄 쏘기' },
  s: { 0: '', 1: '기관총이 멈출 때 장애물에서 장애물로 달리세요', 2: '방파제 뒤는 안전합니다', 3: '설치하는 동안 분대가 엄호합니다', 4: '7미터 넘게 떨어지세요', 5: '수류탄을 던지거나 뒷문으로 들어가세요', 6: '집 사이 가운데 길로 가세요', 31: '숙여서 담장을 따라가세요. 뛰거나 쏘면 들킵니다', 32: '등불이 돌아서면 등 뒤로 다가가세요', 33: '끊기 전에 들키면 적이 몰려옵니다', 34: '안길에는 기관총이 있습니다. 집 뒤로 돌아가세요', 35: '10미터 넘게 떨어지세요', 36: '무너진 진지 남쪽에서 쏘세요', 37: '남은 적을 조심하세요', 11: '한 명이라도 남아 지키면 됩니다. 모두 쓰러지면 집니다', 21: '바위와 구덩이 뒤에 숨으며 달리세요', 22: '가운데는 가깝지만 적이 많고, 오른쪽 끝은 멀지만 조용합니다. 갈고리를 쏜 뒤 앞으로 밀어 오르세요', 23: '구덩이가 많습니다. 숙이면 숨을 수 있습니다', 24: '나무 울타리 사이를 찾아보세요', 25: '남은 적을 조심하세요' },
  a: { hook: '갈고리 쏘기', tube: '폭약통 챙기기', set: '누르고 있기: 설치', nest: '누르고 있기: 제압', flare: '누르고 있기: 신호탄', knife: '조용히 제압', cut: '누르고 있기: 전화선 끊기', sat: '누르고 있기: 폭약 설치', rope: '밧줄 잡기', therm: '누르고 있기: 대포 파괴' },
  y: { b1: '30초 전! 장비 확인해!', b2: '문이 열리면 멈추지 말고 달려!', b3: '행운을 빈다. 해변에서 보자!', f1: '우리 마을이다. 숙이고, 소리 내지 마.', f2: '초병이 있다. 등불이 돌아설 때 움직여.', fk: '조용히 처리했다.', fc: '전화선 끊었다. 이제 아무도 못 부른다.', spot: '들켰다! 전화로 지원을 부른다!', spot2: '들켰다! 여기 있는 적만 막으면 된다!', lost: '놓친 것 같다. 다시 숨어서 가자.', fs: '폭약 설치! 물러서!', ramp: '문 열렸다! 나가! 나가!', mg: '기관총이다! 장애물 뒤로!', go: '쏘는 게 멈췄다! 지금 뛰어!', sup: '기관총이 조용해졌다! 전진!', wall: '방파제다! 여기 붙어!', tube: '폭약통 확보! 철조망으로!', fuse: '터진다! 엎드려!', gap: '길이 열렸다! 모래언덕으로!', n1: '진지 하나 제압! 하나 남았다!', n2: '기관총 전부 제압! 마을로!', man: '한 명 쓰러졌다!', tk1: '전차가 온다! 길을 비켜!', cas: '카지노가 무너졌다! 신호탄을 쏴!', u1: '저 절벽이 우리 목표다! 밧줄 준비해!', u3: '레인저가 길을 연다! 준비!', base: '절벽 밑이다! 밧줄 걸렸다, 올라가!', top: '올라왔다! 포대로!', empty: '대포가 없다! 전신주뿐이야! 안쪽을 찾아!', g1: '대포 하나 파괴! 하나 더 있다!', g2: '대포 두 문 다 부쉈다! 포대로 돌아가!', mg1: '기관총 진지 제압!', d1: '상륙정이다! 자리를 지켜!', d2: '철조망이 뚫렸다! 올라온다!', d3: '멈췄다! 방어선을 지켰다!', d4: '참호 안까지 들어왔다!', sm: '연막이다! 지금 건너!', br: '브렌, 엄호 사격! 지금 움직여!', hook: '갈고리가 걸렸다! 올라가!', rush: '적이 몰려온다! 남은 대포로 서둘러!', side: '포대 뒤쪽이 비었다!' },
  win: { US: '포대를 침묵시켰습니다', GB: '해변이 열렸습니다', FR: '카지노를 되찾았습니다', DE: '방어선을 지켰습니다' }, lose: '분대가 모두 쓰러졌습니다', loseD: '방어선이 무너졌습니다', left: n => `남은 동료 ${n}명 가운데 한 사람이 이어서 싸웁니다.`, S: '연막', B: '엄호', smk: '연막',
  n: { US: ['미국', '제2레인저대대 · 절벽 상륙', '밧줄로 절벽을 올라 숨긴 대포 파괴'], GB: ['영국', '제3보병사단 · 07:25 상륙', '철조망을 폭파하고 해안 진지 제압'], FR: ['프랑스', '키페르 코만도 · 새벽 잠입', '마을 뒤로 숨어들어 카지노 진지 폭파'], DE: ['독일', '제716사단 · 해안 방어', '상륙군을 막아 방어선 지키기'] },
  res: (t, a, n, d) => `걸린 시간 ${t} · 분대 생존 ${a}/${n} · 다시 일어선 횟수 ${d}`, resD: (t, k, d) => `걸린 시간 ${t} · 멈춰 세운 병사 ${k} · 다시 일어선 횟수 ${d}`,
  hd: { US: '실제 푸앵트 뒤 오크에서는 레인저 225명이 약 30미터 절벽을 밧줄로 올랐습니다. 포대에는 대포 대신 전신주가 놓여 있었고, 진짜 대포는 안쪽에서 찾아 부쉈습니다. 이틀 뒤 싸울 수 있는 사람은 약 90명이었습니다. 이 게임은 여러 해변을 한 해안으로 이어 붙였고, 지형과 분대는 지어낸 것입니다.', GB: '실제 소드 해변에는 이날 약 29,000명이 상륙했고, 사상자는 약 630명으로 전해집니다. 해변은 열렸지만 그날 목표였던 캉에는 닿지 못했습니다. 이 게임의 지형과 분대는 단순하게 지어낸 것입니다.', FR: '필리프 키페르가 이끈 프랑스인 코만도 177명은 이날 소드 해변에 내려 위스트르앙의 카지노 진지를 빼앗았습니다. 약 40명이 죽거나 다친 것으로 전해집니다. 마을 뒤에서 숨어드는 이야기와 이 게임의 지형과 분대는 단순하게 지어낸 것입니다.', DE: '이 게임의 결말은 실제와 다를 수 있습니다. 실제로는 나치 독일이 점령한 해안이 이날 뚫렸고, 프랑스 해방이 시작됐습니다. 오후에 제21기갑사단이 바다까지 반격했지만 해변을 되찾지 못했습니다. 이 게임의 지형과 인물은 지어낸 것입니다.' } },
en: { go: 'Choose your country', lang: '한국어', son: 'Sound on', soff: 'Sound off', pick: 'Choose your country', back: 'Back',
  intro: 'The morning of June 6, 1944, on the Normandy coast. Choose a country and live through the day as one soldier.',
  keys: 'WASD move · Mouse aim and fire · Right click sights · C crouch · R reload · G grenade · E action', tch: 'Move with the left circle, drag anywhere to look. Best with headphones.',
  F: 'Fire', A: 'Aim', R: 'Reload', C: 'Crouch', G: 'Grenade', hp: 'Health', gren: 'Grenades', squad: 'Squad', pause: 'Paused', resume: 'Resume', restart: 'Start over', sens: 'Look speed',
  dead: 'You are down', again: 'Try again from here', cover: 'In cover', exp: 'Exposed', crouchtip: 'Crouch to take cover', reload: 'Reloading', empty: 'Reload', best: 'Best time', re: 'Choose again',
  deadI: 'Crouch behind obstacles while the guns fire and run when they stop. Shooting at a muzzle keeps it quiet for a moment.', deadF: 'Crouching is silent and hard to see from afar. Move when the lamp turns away, and take sentries from behind.', hid: 'Hidden', sus: 'Someone is looking!', al: 'Spotted!', deadD: 'Crouching behind sandbags stops bullets. Stand only to fire, and duck to recover when hit.',
  o: { 0: 'Wait until the craft reaches the shore', 1: 'Cross the beach to the seawall', 2: 'Pick up the bangalore behind the seawall', 3: 'Set the bangalore under the wire', 4: 'Get back! It is about to blow', 5: 'Silence both machine gun nests on the dunes', 6: 'Enter the village lane and fire a flare', 31: 'Slip into the village behind the houses', 32: 'Take out the sentry at the phone line', 33: 'Cut the phone line to the strongpoint', 34: 'Set a charge at the casino back door', 35: 'Get back! It is about to blow', 36: 'Fire a flare to call the tank', 37: 'Hold until the tank crosses the strongpoint', 11: 'Hold the line to the end', 21: 'Cross the shingle to the foot of the cliff', 22: 'Fire a grapnel and climb the cliff', 23: 'Check the gun battery on the cliff', 24: 'Destroy the two guns hidden inland', 25: 'Return to the battery and fire a flare' },
  s: { 0: '', 1: 'Run from obstacle to obstacle when the guns pause', 2: 'You are safe behind the wall', 3: 'Your squad will cover you', 4: 'Stay more than 7 metres away', 5: 'Throw a grenade, or go in by the back door', 6: 'Take the lane between the houses', 31: 'Crouch along the walls. Running or shooting gives you away', 32: 'When the lamp turns away, come up from behind', 33: 'If they spot you before it is cut, more will come', 34: 'A machine gun watches the lane. Go behind the houses', 35: 'Stay more than 10 metres away', 36: 'Fire it south of the ruins', 37: 'Watch for anyone left', 11: 'One man left standing is enough. You lose if everyone falls', 21: 'Run between the rocks and craters', 22: 'The middle is close but guarded, the far right is quiet. Fire the hook, then push forward to climb', 23: 'Craters are everywhere. Crouch in one to hide', 24: 'Look among the hedgerow trees', 25: 'Watch for anyone left' },
  a: { hook: 'Fire grapnel', tube: 'Pick up bangalore', set: 'Hold: set charge', nest: 'Hold: clear nest', flare: 'Hold: fire flare', knife: 'Silent takedown', cut: 'Hold: cut the line', sat: 'Hold: set charge', rope: 'Take the rope', therm: 'Hold: destroy gun' },
  y: { b1: 'Thirty seconds! Check your gear!', b2: 'When the ramp drops, keep moving!', b3: 'Good luck. See you on the beach!', f1: 'This is our town. Stay low and quiet.', f2: 'Sentry ahead. Move when the lamp turns away.', fk: 'Quietly done.', fc: 'The line is cut. No one can call for help.', spot: 'They saw us! They are calling for help!', spot2: 'They saw us! Only these men are left to stop!', lost: 'They lost us. Stay hidden and move.', fs: 'Charge is set! Get back!', ramp: 'Ramp down! Go! Go!', mg: 'Machine gun! Get behind something!', go: 'They stopped firing! Run!', sup: 'That gun is quiet! Move up!', wall: 'Seawall! Get tight against it!', tube: 'Got the bangalore! To the wire!', fuse: 'Fire in the hole!', gap: 'We have a gap! Up the dunes!', n1: 'One nest down! One to go!', n2: 'Both guns are out! Into the village!', man: 'Man down!', tk1: 'Here comes the tank! Clear the way!', cas: 'The casino is down! Fire the flare!', u1: 'That cliff is ours! Get the ropes ready!', u3: 'Rangers lead the way! Stand by!', base: 'We are at the cliff! Ropes are up, climb!', top: 'We are up! To the battery!', empty: 'No guns here! Just telephone poles! Search inland!', g1: 'One gun gone! There is another!', g2: 'Both guns destroyed! Back to the battery!', mg1: 'Machine gun nest is out!', d1: 'Landing craft! Hold your position!', d2: 'They are through the wire!', d3: 'They have stopped! The line held!', d4: 'They are in the trench!', sm: 'Smoke is out! Cross now!', br: 'Bren, covering fire! Move!', hook: 'The hook holds! Climb!', rush: 'They are coming! Get to the last gun!', side: 'The far side is clear!' },
  win: { US: 'The battery is silent', GB: 'The beach is open', FR: 'The casino is taken back', DE: 'The line held' }, lose: 'The whole squad is down', loseD: 'The line has fallen', left: n => `One of the ${n} still standing fights on.`, S: 'Smoke', B: 'Cover', smk: 'Smoke',
  n: { US: ['United States', '2nd Ranger Battalion · Cliff assault', 'Climb by rope, destroy the hidden guns', 'US'], GB: ['United Kingdom', '3rd Infantry Division · 07:25', 'Blow the wire, silence the strongpoint', 'UK'], FR: ['France', 'Kieffer commando · Dawn infiltration', 'Slip in behind the village, blow up the casino'], DE: ['Germany', '716th Division · Coastal defence', 'Stop the landing and hold the line'] },
  res: (t, a, n, d) => `Time ${t} · Squad alive ${a}/${n} · Got back up ${d}`, resD: (t, k, d) => `Time ${t} · Soldiers stopped ${k} · Got back up ${d}`,
  hd: { US: 'At the real Pointe du Hoc, 225 Rangers climbed cliffs of about 100 feet by rope. The battery held telephone poles instead of guns; the real guns were found and destroyed inland. Two days later about 90 men could still fight. This game joins several beaches into one coast, and its terrain and squad are invented.', GB: 'About 29,000 men landed on the real Sword Beach that day, with roughly 630 casualties. The beach was opened, but Caen, the goal for the day, was not reached. The terrain and squad here are simplified and invented.', FR: 'The 177 French commandos led by Philippe Kieffer landed on Sword Beach that day and took the casino strongpoint in Ouistreham. About 40 are reported killed or wounded. The approach from behind the village, the terrain and the squad here are simplified and invented.', DE: 'The ending here can differ from history. In reality, the coast occupied by Nazi Germany was broken open that day and the liberation of France began. The 21st Panzer Division counterattacked as far as the sea that afternoon but could not retake the beaches. The terrain and people here are invented.' } } }
// 나라: 총(탄창·연사 간격). DE는 참호에서 버티는 다른 임무
const NA = { US: { mag: 8, cd: .2, gun: 'M1 Garand' }, GB: { mag: 10, cd: .82, bolt: 1, one: 1, sp: .5, gun: 'Lee-Enfield No.4' }, FR: { mag: 10, cd: .82, bolt: 1, one: 1, sp: .5, gun: 'Lee-Enfield No.4' }, DE: { mag: 5, cd: .95, bolt: 1, gun: 'Kar98k' } }
let NC = NA[store.get('nation')] ? store.get('nation') : 'GB', DE = NC === 'DE', FR = NC === 'FR', US = NC === 'US', NG = NA[NC]
let L = store.get('lang') || (/^ko/i.test(navigator.language) ? 'ko' : 'en'), X = TX[L] || TX.en
const TOUCH = matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)
document.body.classList.toggle('touch', TOUCH)
const LOW = TOUCH // 휴대폰은 바위·모래주머니 삼각형과 땅 무늬 거리를 줄인다
let sens = +store.get('sens') || 1, sound = store.get('sound') !== '0'

// ── 렌더러 ──
const R = new T3.WebGLRenderer({ canvas: $('#c'), antialias: true, powerPreference: 'high-performance' })
let PR = min(devicePixelRatio || 1, TOUCH ? 1.6 : 2)
R.setPixelRatio(PR); R.outputEncoding = T3.sRGBEncoding; R.toneMapping = T3.ACESFilmicToneMapping; R.toneMappingExposure = 1.02
R.shadowMap.enabled = true; R.shadowMap.type = T3.PCFSoftShadowMap
// 이 버전의 three는 안개를 색 보정 뒤에 섞어 먼 것이 어두워진다. 보정 앞으로 옮긴다
// 실감그래픽 [젖은 모래, 역광, 땅안개·색감] 세기 0~1.5. 사용자가 고른 값 .8 셋. 끄고 볼 때는 ?gfx=0,0,0
const GFX = ((/[?&]gfx=([\d.,]+)/.exec(location.search) || [])[1] || '.8,.8,.8').split(',').map(v => clamp(+v || 0, 0, 1.5)), F = v => v.toFixed(3)
const SUNL = 'normalize(vec3(-.8,.3,.3))', GLSL = `
float gH(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float gN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+vec2(1,1)),f.x),f.y);}
vec3 gHaze(vec3 f,vec3 d){float s=max(dot(normalize(vec3(d.x,d.y*.6,d.z)),normalize(vec3(-.8,.12,.3))),0.);return f+vec3(.62,.33,.12)*(pow(s,5.)*.55+pow(s,26.)*.5)*${F(GFX[1])};}
vec3 gGrade(vec3 c){float k=${F(GFX[2])},l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.-.22*k);c*=mix(vec3(1.),mix(vec3(.84,.97,1.1),vec3(1.09,1.01,.88),smoothstep(.12,.72,l)),k);return mix(c,c*c*(3.-2.*c),.3*k);}
#ifdef STANDARD
vec3 gW(){return cameraPosition-vViewPosition*mat3(viewMatrix);}
#endif
`
T3.ShaderChunk.fog_pars_fragment += '\n' + GLSL
T3.ShaderChunk.tonemapping_fragment = `#ifdef USE_FOG
#ifdef STANDARD
{vec3 w=gW(),d=w-cameraPosition;float D=length(d),a=1.-exp(-fogDensity*fogDensity*fogDepth*fogDepth);float low=exp(-max(w.y-.5,0.)*.27)*(1.-exp(-D*.03))*(.55+.75*gN(w.xz*.045+vec2(D*.004,0.)));a=1.-(1.-a)*(1.-min(low*${F(GFX[2] * .8)},.8));gl_FragColor.rgb=mix(gl_FragColor.rgb,gHaze(fogColor,d/D),a);}
#else
${T3.ShaderChunk.fog_fragment.replace(/#ifdef USE_FOG|#endif\s*$/g, '')}
#endif
#endif
` + T3.ShaderChunk.tonemapping_fragment + (GFX[2] ? '\n#ifdef USE_FOG\ngl_FragColor.rgb=gGrade(gl_FragColor.rgb);\n#endif' : ''); T3.ShaderChunk.fog_fragment = ''
// 젖은 모래: 물가와 구덩이가 어두워지고 하늘이 비친다
const wetten = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>' + BUMP).replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal=gB(normal,gh);').replace('#include <color_fragment>', `#include <color_fragment>
vec3 gw=gW();float gz=gw.z+56.*smoothstep(62.,74.,gw.x),gp=gN(gw.xz*vec2(.16,.34))*.65+gN(gw.xz*vec2(.5,.9)+9.)*.35;
float gwet=max(smoothstep(66.,86.,gz+(gp-.5)*22.),smoothstep(.56,.66,gp)*smoothstep(26.,60.,gz)*.95)*smoothstep(2.1,1.2,gw.y);gwet=max(gwet,smoothstep(.62,.7,gp)*smoothstep(-20.,-22.,gw.z)*smoothstep(-58.,-56.,gw.z)*smoothstep(66.,60.,gw.x)*.8);
// 가까운 땅의 결: 절벽 지층과 금, 모래 물결과 조개·자갈, 풀, 자갈길
float gh=0.,gD=length(vViewPosition),gf=1.-smoothstep(${LOW ? '4.,20.' : '5.,30.'},gD),gf2=1.-smoothstep(40.,170.,gD);vec3 gn=normalize(vNormal)*mat3(viewMatrix);float gs=smoothstep(.72,.5,gn.y)*step(58.,gw.x),gg=smoothstep(.0,.05,vColor.g-vColor.r)*(1.-gs),gc=smoothstep(.075,.03,vColor.r-vColor.b)*(1.-gs)*(1.-gg);
{vec3 c=diffuseColor.rgb;float a=gN(gw.xz*.9),b=gf2>0.?gN(gw.xz*6.):.5,d=gf>0.?gN(gw.xz*31.):.5;
if(gs>.0){float x=gw.x+gw.z*.3,wv=gN(vec2(x*.16,gw.y*.3))*2.2,y=gw.y+wv*.5;float la=gN(vec2(x*.22,y*2.3))*.6+gN(vec2(x*.7,y*6.5))*.4,bd=smoothstep(.56,.72,gN(vec2(x*.09+4.,y*.85)));vec2 cp=vec2(x*.55,gw.y*.16);float c1=abs(gN(cp+gN(vec2(x,gw.y)*.7)*.8)-.5),c2=abs(gN(vec2(x*.3,y*1.5)+gN(vec2(x,y)*1.4)*.35)-.5);float ve=gN(vec2(x*1.1,gw.y*.12))*.6+gN(vec2(x*3.1,gw.y*.3))*.4;
vec3 k=mix(vec3(.5,.41,.28),vec3(.62,.56,.44),la);k=mix(k,vec3(.36,.24,.13),bd*.6);k*=.55+.7*ve;float cm=smoothstep(.35,.65,gN(vec2(x*.4,gw.y*.5)+20.));k*=1.-.5*smoothstep(.022,.0,c1)*cm*gf2;k*=1.-.4*smoothstep(.03,.0,c2)*(1.-cm*.6)*gf2;float fi=gf>0.?gN(vec2(x*5.,gw.y*3.)):.5;k*=.86+.2*fi;k=mix(k,vec3(.15,.17,.08),smoothstep(.62,.74,gN(vec2(x*.5,gw.y*.6)+9.))*smoothstep(4.,12.,gw.y)*.7);k*=mix(.55,1.,smoothstep(.6,3.4,gw.y+a));c=mix(c,k*.86,gs);gh+=gs*(la*.2+ve*.35+min(c1,.05)*1.1*cm+min(c2,.05)*1.2+ve*.1+fi*.07)*gf2;}
float sa=(1.-gs)*(1.-gg)*(1.-gc);float rw=0.,rp=0.;if(gf>0.&&sa>0.){rw=smoothstep(.3,.7,gN(gw.xz*.13+3.))*smoothstep(20.,44.,gw.z);rp=sin((gw.z+gN(gw.xz*vec2(.35,.7))*2.4+gw.x*.12)*13.);}c*=1.+sa*(.2*(a-.5)+.16*(b-.5)+.22*(d-.5)*gf+rp*rw*.07*gf);gh+=sa*(rp*rw*.008+b*.012+d*.0022)*gf;
if(gf>.12&&gs<.9){vec3 v=gVo(gw.xz*3.4);float pb=step(.9,v.z)*smoothstep(.2,.15,v.x*(1.+v.z))*(1.-gg*.7)*(1.-gs);vec3 pc=mix(vec3(.16,.14,.12),vec3(.46,.42,.35),fract(v.z*37.));c=mix(c,pc*(.8+.4*d),pb*(gf-.12));gh+=pb*(gf-.12)*.02*(1.-v.x*3.);}
if(gg>.01){float bl=gN(gw.xz*vec2(24.,9.))*.5+gN(gw.zx*vec2(29.,11.)+7.)*.5;vec3 k=mix(vec3(.085,.1,.032),vec3(.29,.27,.115),bl*.6+a*.5);c=mix(c,k*(.75+.5*b),gg*(.25+.6*max(gf,.35)));gh+=gg*bl*.03*gf;}
if(gc>.01){float to=smoothstep(-42.,-45.,gw.z)*smoothstep(66.,60.,gw.x);vec3 v=gVo(gw.xz*mix(vec2(6.),vec2(4.6,4.6),to));float e=smoothstep(.02,.16,v.y);vec3 k=mix(c*(.7+.6*v.z),c*.38,1.-e);c=mix(c,k,gc*max(gf,.25)*mix(.55,.95,to));gh+=gc*gf*(e*.014+(1.-v.x)*.012);}
diffuseColor.rgb=c;}
diffuseColor.rgb*=1.-gwet*${F(.5 * min(GFX[0], 1.2))};`).replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
{vec3 V=normalize(cameraPosition-gw),N=normalize(vec3((gN(gw.xz*3.)-.5)*.05,1.,(gN(gw.xz*3.+5.)-.5)*.05)+(1.-gwet)*.2*(normal*mat3(viewMatrix)-vec3(0.,1.,0.))),L=reflect(-V,N);float fr=.05+.95*pow(1.-max(dot(N,V),0.),3.2);vec2 c=L.xz/(L.y+.16);float cl=gN(c*1.3)*.6+gN(c*2.9)*.4;vec3 sk=mix(vec3(.2,.235,.28),vec3(.6,.59,.56),smoothstep(.25,.72,cl));sk=mix(gHaze(fogColor,L),sk,smoothstep(0.,.35,L.y));sk+=vec3(1.,.66,.34)*pow(max(dot(L,normalize(vec3(-.8,.16,.3))),0.),40.)*1.3;outgoingLight=mix(outgoingLight,sk,clamp(gwet*fr*${F(GFX[0] * 1.05)},0.,.92));}
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`) }; return m }
// 재질 결: 꼭짓점마다 재질 번호(q.z)와 겉면 좌표(q.xy, 미터)를 두고 나무·벽돌·기와·콘크리트·바위의 무늬와 굴곡을 셰이더로 그린다. 그리기 횟수와 삼각형은 늘지 않는다
const KIND = {}; [['1', '6b563f 4d3d2c 4a3b2b b39a5c a58c50 5a4a38 5a4431 4a4032 54452f 5a3a20 4a2f1a 54371f 5a4632 4a3a2a 3a2d22 5d5a3c 48462f 6a5a45 46301c 3a2716 4f6b66 7b3f34 56617a 5c6a47 6f7468 62675c'], ['2', '9c5f48 a8674e 8d5a45'], ['3', '6b4438 4d5157 7a4a38 5b4a42'], ['4', '97907f 8b897e 7d7b70 87857a 85806f 6f6b5d 8d8b80 96948a a39c8b 6f6b60 8f897b 8a887e 77756b 7f7768 7b7264'], ['5', 'c9b994 b8a48a d2c7ab a59b86 a99f8a'], ['6', '94897a 8a8272'], ['7', '8d8260 7c7356'], ['8', '4b4f38 474b34 36352d 3c3f2d 42462f 2f2f28 5b4638 4d3b30 5b5f55 6a6f66 646960 4b4f48 565b52 4f544b 666b62 50554c 4d5348 575d50 3b3a30 454a3f 33352f 5e6340 3b3f3c 5a6169 6b737b 4b525a 747c83'], ['9', '746c5e 9a917e 7d7566 a39679 93876d a99b7d 968a70 8d897c 77746a'], ['10', '4b5633 5b6339 46502f 525a38'], ['11', '20262a 1f2325 1b1c1a'], ['12', '2b2c2b 262726 1c1c1b 3a3b3a']].forEach(([k, v]) => v.split(' ').forEach(c => { KIND['#' + c] = +k }))
const BUMP = `
#ifdef STANDARD
vec3 gB(vec3 N,float h){vec3 p=-vViewPosition,a=dFdx(p),b=dFdy(p),r=cross(b,N),q=cross(N,a);float d=dot(a,r);vec3 g=(dFdx(h)*r+dFdy(h)*q)*sign(d)/max(abs(d),1e-9);float l=length(g);return normalize(N-g*min(1.,.9/max(l,1e-5)));}
vec3 gVo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),o=vec2(gH(i+g),gH(i+g+17.))*.7+.15;float d=length(g+o-f);if(d<a){b=a;a=d;h=gH(i+g+5.);}else if(d<b)b=d;}return vec3(a,b-a,h);}
#endif
`
const detail = (m, chain) => { const f0 = m.onBeforeCompile; m.onBeforeCompile = q => { f0(q); q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec4 q;varying vec4 vQ;').replace('#include <begin_vertex>', '#include <begin_vertex>\nvQ=q;'); q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec4 vQ;').replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>' + BUMP).replace('#include <color_fragment>', `#include <color_fragment>
float gh=0.,gr=0.,gk=floor(vQ.z+.5),gD=length(vViewPosition),gf=1.-smoothstep(5.,34.,gD),gf2=1.-smoothstep(25.,95.,gD);vec2 u=vQ.xy;vec3 c=diffuseColor.rgb;float n1=gN(u*1.3+vQ.w*31.),n2=gN(u*9.+vQ.w*17.);
if(gk<.5)c*=.9+.2*n1;
else if(gk<1.5){float a=gN(vec2(u.x*2.5,u.y*46.)+vQ.w*50.),b=gN(vec2(u.x*7.+gN(u*vec2(3.,14.))*3.,u.y*140.));float l=mix(.5,a*.6+b*.4,gf);c*=.78+.4*l;c=mix(c,vec3(dot(c,vec3(.34))),.12*n1);gh=l*.0009*gf;gr=-.1*l;}
else if(gk<2.5){vec2 g=u/vec2(.24,.078);float ro=floor(g.y);g.x+=.5*mod(ro,2.);vec2 i=floor(g),e=abs(fract(g)-.5);float w=smoothstep(.44,.475,e.x)+smoothstep(.36,.45,e.y);w=min(w,1.);float h=gH(i+floor(vQ.w*97.+.5));vec3 br=c*mix(.68,1.24,h)*(.85+.3*n2);c=mix(mix(c,br,gf2),mix(c,vec3(.36,.32,.26)*(.8+.3*n2),.85),w*gf2*.9);c*=.8+.3*n1;gh=(1.-w)*.006*gf;}
else if(gk<3.5){vec2 g=u/vec2(.22,.3);float ro=floor(g.y);g.x+=.5*mod(ro,2.);vec2 i=floor(g),f=fract(g);float h=gH(i+floor(vQ.w*89.+.5));float ed=smoothstep(.0,.16,f.y)*smoothstep(.5,.44,abs(f.x-.5));c*=mix(1.,mix(.62,1.22,h)*(.45+.55*ed),gf2);c=mix(c,vec3(.2,.2,.11),smoothstep(.62,.85,n1)*.45);gh=(1.-f.y)*.009*gf*ed;gr=.1;}
else if(gk<4.5){float st=gN(vec2(u.x*3.3+vQ.w*9.,u.y*.35))*.6+gN(vec2(u.x*11.,u.y*.8))*.4;c*=.66+.3*n1+.36*st;float bd=abs(fract(u.y/.62)-.5);c*=1.-.24*smoothstep(.478,.496,bd)*gf2;float pt=smoothstep(.8,.86,gN(u*21.+vQ.w*9.))*step(.5,n1)*gf;c*=1.-.35*pt;float cr=abs(gN(u*1.7+gN(u*6.)*.5+3.)-.5);c*=1.-.5*smoothstep(.014,.0,cr)*gf*step(.55,n1);gh=(n2*.002-pt*.002)*gf;}
else if(gk<5.5){float st=gN(vec2(u.x*2.6+vQ.w*9.,u.y*.4));c*=.7+.2*n1+.3*st;float hole=smoothstep(.70,.735,gN(u*.55+vQ.w*40.)*.75+gN(u*2.3)*.25+n2*.05);if(hole>.0){vec2 g=u/vec2(.24,.078);g.x+=.5*mod(floor(g.y),2.);vec2 e=abs(fract(g)-.5);float w=min(1.,smoothstep(.44,.475,e.x)+smoothstep(.36,.45,e.y));vec3 br=mix(vec3(.3,.13,.08)*mix(.7,1.2,gH(floor(g))),vec3(.32,.28,.22),w*gf2);c=mix(c,br,hole);gh=(1.-hole)*.012*gf+(1.-w)*.004*gf*hole;}float cr=abs(gN(u*1.1+gN(u*4.)*.6+7.)-.5);c*=1.-.45*smoothstep(.01,.0,cr)*gf*step(.5,n1);gh+=n2*.0025*gf;}
else if(gk<6.5){vec2 g=u/vec2(.46,.24);g.x+=.37*floor(g.y)+gN(vec2(floor(g.y)*3.,1.));vec2 i=floor(g),e=abs(fract(g)-.5);float w=max(smoothstep(.42,.48,e.x),smoothstep(.36,.46,e.y));c*=mix(1.,mix(.72,1.2,gH(i))*(1.-.5*w),gf2)*(.85+.3*n2);gh=(1.-w)*.014*gf+n2*.004*gf;}
else if(gk<7.5){float w=sin(u.x*620.)*sin(u.y*620.);c*=.72+.3*n1+.22*n2+.12*w*gf*step(gD,6.);gh=(gN(u*vec2(7.,3.))*.02+w*.0004)*gf;}
else if(gk<8.5){float st=gN(vec2(u.x*5.+vQ.w*9.,u.y*.7)),ch=smoothstep(.7,.8,gN(u*4.3+vQ.w*23.)*.6+gN(u*17.)*.4)*.8;c*=.74+.24*n1+.24*st;c=mix(c,vec3(.2,.085,.035)*(.6+.8*n2),ch*.7);gh=(n2*.0008-ch*.0012)*gf;gr=ch*.2-.22*(1.-ch);}
else if(gk<9.5){float cr=min(abs(gN(u*1.2+gN(u*3.)*.7+vQ.w*9.)-.5),abs(gN(u*2.7+gN(u*5.)*.5+vQ.w*5.)-.5)*1.6);float la=gN(vec2(u.x*.8,u.y*7.+n1*3.));c*=.62+.34*n1+.3*la+.16*n2;c*=1.-.5*smoothstep(.03,.0,cr)*gf2;gh=(n1*.07+la*.02+n2*.012+min(cr,.06)*.25)*gf2;}
else if(gk<10.5){vec3 v=gVo(u*7.);c*=.42+.95*v.z*gf2+.45*(1.-gf2);c*=1.-.5*smoothstep(.0,.5,v.x)*gf2;gh=-v.x*.05*gf2;}
else if(gk<11.5){float re=gN(u*1.6+gD*.05);c=mix(c*.6,vec3(.3,.34,.38),smoothstep(.45,.9,re)*.5);gr=-.6;}
else if(gk>12.5&&gk<13.5){float a=gN(u*70.),b=gN(u*240.),d=gN(u*23.);c=mix(c,c*vec3(1.1,.74,.66),.45*d);c*=.94+.08*a+.04*b;c=mix(c,vec3(.07,.05,.03),smoothstep(.5,1.,gN(u*23.+3.))*.25);gh=b*.00008;gr=.02;}
else if(gk>13.5){float wq=gN(u*9.),fo=gN(vec2(u.x*14.,u.y*22.)),fd=1.-abs(2.*gN(vec2(u.x*26.+wq*3.,u.y*9.+wq*2.))-1.);fd*=fd;float w=sin(u.x*1500.)*sin(u.y*1500.);c*=.78+.16*fo+.12*fd+.06*w+.05*n2;gh=fo*.0035+fd*.0016;gr=.3;}
else{c*=.75+.5*gN(vec2(u.x*3.,u.y*60.));c+=.012*n2;gr=-.12;}
diffuseColor.rgb=c;`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+gr,.12,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(gh!=0.)normal=gB(normal,gh);') }; m.extensions = { derivatives: true }; return m }
// 역광: 해 쪽 윤곽에 빛 테두리
const rimmed = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
{vec3 V=normalize(vViewPosition),L=normalize((viewMatrix*vec4(${SUNL},0.)).xyz);vec3 gN0=normalize(vNormal);float e=pow(1.-clamp(dot(gN0,V),0.,1.),2.6),b=smoothstep(-.35,.7,dot(gN0,L)),k=.35+.65*smoothstep(.2,-.9,dot(L,V));outgoingLight+=vec3(1.,.72,.42)*e*b*k*${F(GFX[1] * 1.5)};}
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`) }; return m }
const S = new T3.Scene(), C = new T3.PerspectiveCamera(70, 1, .04, 1400), FOG = new T3.Color('#a3a59f').convertSRGBToLinear()
S.fog = new T3.FogExp2(FOG, .0062); C.rotation.order = 'YXZ'; S.add(C)
S.add(new T3.HemisphereLight(0xc3ccd2, 0x6d6250, .78))
const sun = new T3.DirectionalLight(0xffdfb4, 1.35), SO = V(-46, 34, 24)
sun.castShadow = true; sun.shadow.mapSize.set(TOUCH ? 1024 : 2048, TOUCH ? 1024 : 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .05
Object.assign(sun.shadow.camera, { left: -30, right: 30, top: 30, bottom: -30, near: 1, far: 140 }); S.add(sun, sun.target)
const size = () => { const w = innerWidth, h = innerHeight; R.setSize(w, h, false); C.aspect = w / h; C.updateProjectionMatrix() }
addEventListener('resize', size); size()

// ── 땅 ──  +z 바다(북), -x 동쪽. 물가 z=88, 방파제 0.5, 철조망 -5, 모래언덕·진지 -14, 바닷가 길 -21~-28, 집 -31~-43, 안길 -46~-56, 뒷집 -58
const CR = [[-9, 70, 3.2], [13, 62, 3.6], [-20, 52, 3.4], [4, 44, 4], [24, 40, 3.2], [-12, 32, 3.8], [15, 24, 3.6], [-3, 17, 3.4], [-28, 20, 4], [32, 14, 3.4], [-40, 44, 4], [44, 56, 4], [-15, -9, 2.6], [13, -10, 2.8], [-9, -25, 2.2], [30, -24, 2.4], [14, -51, 2.2],
  [84, 26, 3], [97, 20, 3.2], [90, 13, 2.8], [104, 14, 2.8], [79, 15, 2.6], [86, -9, 3.4], [97, -8, 3], [79, -16, 3.6], [103, -16, 3.8], [92, -15, 2.8], [83, -26, 3.2], [105, -29, 3.6], [79, -38, 3.4], [97, -41, 3.8], [88, -46, 3], [108, -46, 3.4], [84, -55, 3.4], [100, -57, 3]]
const HI = 13, edge = (x, z) => z + sin(x * .55) * .7 + sin(x * 1.37 + 1) * .4, capeX = x => sm(60, 73, x) // 절벽: x 73부터, 바다 쪽 끝은 z 2~6
const n2 = (x, z) => sin(x * .31 + z * .17) * .5 + sin(x * .13 - z * .29 + 2) * .6 + sin(x * .71 + z * .63) * .18
const H = (x, z) => {
  let h = z > 0 ? .03 * (88 - z) : 2.64 + min(1, -z / 8) * .5
  h += .95 * sm(4.5, .5, z) + 2.3 * sm(-6, -13, z) - 1.5 * sm(-18, -21, z) + 9 * sm(-120, -250, z) + n2(x, z) * (.07 + .2 * sm(-6, -10, z) * sm(-20, -17, z)) * (z > 95 ? .3 : 1)
  if (x > 60) { const k = capeX(x); h = lerp(h, .045 * (28 - max(z, -6)) + n2(x, z) * .1 + HI * sm(6.2, 2, edge(x, z)), k) }
  for (const [a, b, r] of CR) { if (abs(x - a) > r * 1.7) continue; const d = hypot(x - a, z - b) / r; if (d < 1.7) h += -.95 * exp(-d * d * 2.4) + .34 * exp(-((d - 1.05) ** 2) * 14) }
  return h
}
const cv = (n, f) => { const c = document.createElement('canvas'); c.width = c.height = n; f(c.getContext('2d'), n); return c }
const grain = new T3.CanvasTexture(cv(256, (g, n) => {
  const im = g.createImageData(n, n), a = new Float32Array(n * n)
  for (const [k, w] of [[8, 26], [32, 22], [128, 24], [256, 30]]) { const q = Array.from({ length: k * k }, () => sr(-.5, .5)); for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) { const u = x * k / n, v = y * k / n, i = floor(u), j = floor(v), s = u - i, t = v - j, p = (a, b) => q[(b % k) * k + a % k]; a[y * n + x] += w * lerp(lerp(p(i, j), p(i + 1, j), s), lerp(p(i, j + 1), p(i + 1, j + 1), s), t) } }
  for (let i = 0; i < n * n; i++) { const v = 214 + a[i] * 1.5; im.data.set([v, v, v, 255], i * 4) } g.putImageData(im, 0, 0)
}))
grain.wrapS = grain.wrapT = T3.RepeatWrapping; grain.anisotropy = 4
const col = c => new T3.Color(c).convertSRGBToLinear()
const PAL = { rock: col('#b0a183'), road: col('#77736a'), wet: col('#75694f'), dry: col('#b09c74'), stone: col('#8b8779'), grass: col('#5f6640'), dirt: col('#7a6a4c'), black: col('#3a342a') }
const gm = new T3.MeshStandardMaterial({ map: grain, bumpMap: grain, bumpScale: .018, vertexColors: true, roughness: .96 }); if (GFX[0]) wetten(gm)
function ground(x0, x1, z0, z1, nx, nz) {
  const p = [], c = [], uv = [], id = [], k = new T3.Color()
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) {
    const x = lerp(x0, x1, i / nx), z = lerp(z0, z1, j / nz), y = H(x, z), n = n2(x * 2.1, z * 1.7)
    k.copy(PAL.wet).lerp(PAL.dry, sm(74, 46, z + n * 7)).lerp(PAL.stone, sm(9, 4, z + n) * .85).lerp(PAL.dry, sm(1, -5, z)).lerp(PAL.grass, sm(-7, -12, z + n * 2) * clamp(.42 + .4 * sin(n * 3), 0, .85)).lerp(PAL.dirt, sm(-18, -21, z) * .6).lerp(PAL.road, max(sm(-20.5, -21.5, z) * sm(-28.5, -27.5, z) * sm(66, 60, x), sm(5, 4, abs(x)) * sm(-27, -28, z) * sm(-57, -56, z), sm(-45.5, -46.5, z) * sm(-57, -56, z) * sm(66, 60, x)) * .9)
    if (x > 58) { const cx = capeX(x), g = abs(H(x, z - .7) - H(x, z + .7)) + abs(H(x - .7, z) - H(x + .7, z)) * .6; if (z > 6) k.lerp(PAL.stone, cx * .8); k.lerp(PAL.rock, sm(1, 2.2, g) * (.8 + .2 * sin(y * 3.1))); if (sin(y * 2.2 + sin(x) * .6) > .75) k.lerp(PAL.black, sm(1.4, 2.6, g) * .35) }
    for (const [a, b, r] of CR) { const d = hypot(x - a, z - b) / r; if (d < 1.5) k.lerp(PAL.black, (1 - sm(.5, 1.5, d)) * .62) }
    const sl = x > 60 ? sm(1.4, 3, H(x, z - .7) - H(x, z + .7)) * min(1, ...[88.5, 92, 95.5].map(q => sm(.7, 2.2, abs(x - q)))) * capeX(x) : 0; p.push(x, y, z + sl * (abs(sin(x * .9 + sin(y * .7))) * 1.1 + sin(y * 2.1 + x * .4) * .35 - .55)); c.push(k.r, k.g, k.b); uv.push(x / 5, z / 5)
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1; id.push(a, d, b, b, d, d + 1) }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals()
  const m = new T3.Mesh(g, gm); m.receiveShadow = true; S.add(m)
}
ground(-64, 64, -84, 126, 128, 210); ground(64, 124, -84, 126, 66, 230); ground(-420, -64, -84, 126, 50, 105); ground(124, 420, -84, 126, 60, 140); ground(-420, 420, -300, -84, 60, 18)

// ── 덩어리 만들기: 상자·원통을 한 덩어리로 합친다 ──
const M4 = new T3.Matrix4(), Q = new T3.Quaternion(), EU = new T3.Euler()
// 겉면 좌표: 면이 보는 쪽에 따라 펼친다. 나무는 긴 쪽이 결 방향
const kuv = (g, kd, along) => { g.computeBoundingBox(); const b = g.boundingBox, d = [b.max.x - b.min.x, b.max.y - b.min.y, b.max.z - b.min.z], lg = along ? 2 : d.indexOf(max(...d)), p = g.attributes.position, n = g.attributes.normal, o = []
  for (let i = 0; i < p.count; i += 3) { let ax = 0, ay = 0, az = 0; for (let j = 0; j < 3; j++) { ax += n.getX(i + j); ay += n.getY(i + j); az += n.getZ(i + j) } ax = abs(ax); ay = abs(ay); az = abs(az)
    for (let j = 0; j < 3; j++) { const P = [p.getX(i + j), p.getY(i + j), p.getZ(i + j)]; if (kd === 1) { const w = [0, 1, 2].filter(k => k !== lg); o.push([P[lg], P[w[0]] + P[w[1]] * .83]); continue } if (kd === 3) { o.push(az > max(ax, ay) ? [P[0], P[1]] : [P[2], P[1] * 1.4]); continue } o.push(ax >= max(ay, az) ? [P[2], P[1]] : ay >= az ? [P[0], P[2]] : [P[0], P[1]]) } }
  return o }
// 울퉁불퉁한 바위·나뭇잎 덩어리와 모래주머니
const lump = (r, n, k) => { const g = new T3.IcosahedronGeometry(r, n), p = g.attributes.position, a = sv(0, 40), sq = V(sv(.85, 1.15), sv(.75, 1), sv(.85, 1.15)); for (let i = 0; i < p.count; i++) { const x = p.getX(i) / r, y = p.getY(i) / r, z = p.getZ(i) / r, f = 1 + k * (sin(x * 2.3 + a) * sin(y * 2.9 + a * 1.7) + .5 * sin(z * 5.1 + a + x * 3.7) * sin(y * 4.3 - a) - .1); p.setXYZ(i, p.getX(i) * f * sq.x, p.getY(i) * f * sq.y, p.getZ(i) * f * sq.z) } g.computeVertexNormals(); return g }
const pillow = (w, h, d) => { const g = new T3.SphereGeometry(1, LOW ? 6 : 8, LOW ? 4 : 5), p = g.attributes.position, e = v => Math.sign(v) * abs(v) ** .5; for (let i = 0; i < p.count; i++) { const x = e(p.getX(i)), y = e(p.getY(i)), z = e(p.getZ(i)); p.setXYZ(i, x * w * .53, y * h * .56 * (1 - .22 * x * x), z * d * .53 * (1 - .12 * x * x)) } g.computeVertexNormals(); return g }
class B {
  constructor() { this.p = []; this.n = []; this.c = []; this.q = []; this.o = new T3.Matrix4() }
  at(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) { this.o.compose(V(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, rz, 'YXZ')), V(s, s, s)); return this }
  add(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    const kd = KIND[color] || 0, r0 = g.parameters && g.parameters.radius; if (g.type === 'DodecahedronGeometry' && r0 > .42) g = lump(r0, r0 > .9 ? (LOW ? 2 : 3) : LOW ? 0 : 1, .2); else if (g.type === 'IcosahedronGeometry' && kd === 10) g = lump(r0 * 1.06, 1, .34)
    g = g.index ? g.toNonIndexed() : g; const L = kuv(g, kd), rnd = sv(); this.q.push(...L.flatMap(v => [v[0], v[1], kd, rnd])); M4.compose(V(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), V(1, 1, 1)).premultiply(this.o); g.applyMatrix4(M4)
    const k = col(color), a = g.attributes, f = sr(.9, 1.06)
    for (let i = 0; i < a.position.count; i++) { this.p.push(a.position.getX(i), a.position.getY(i), a.position.getZ(i)); this.n.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)); this.c.push(k.r * f, k.g * f, k.b * f) }
    return this
  }
  box(w, h, d, c, ...r) { return this.add(KIND[c] === 7 ? pillow(w, h, d) : new T3.BoxGeometry(w, h, d), c, ...r) }
  body(b, kd = 0) { const g = b.geo().toNonIndexed(), a = g.attributes, L = kuv(g, kd, 1); for (const [k, v] of [['p', 'position'], ['n', 'normal'], ['c', 'color']]) for (const x of a[v].array) this[k].push(x); const ac = a.color; for (let i = 0; i < L.length; i++) this.q.push(L[i][0], L[i][1], kd < 0 ? ac.getX(i) > ac.getY(i) * 1.6 ? 13 : 14 : kd, .37); return this }
  cyl(a, b, h, c, x, y, z, rx, ry, rz, s = 8) { return this.add(new T3.CylinderGeometry(a, b, h, s), c, x, y, z, rx, ry, rz) }
  ball(r, c, x, y, z, half) { return this.add(new T3.SphereGeometry(r, 12, 8, 0, PI * 2, 0, half ? PI / 2 : PI), c, x, y, z) }
  geo() { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(this.c, 3)); g.setAttribute('q', new T3.Float32BufferAttribute(this.q, 4)); return g }
  mesh(m = MT, par = S) { const q = new T3.Mesh(this.geo(), m); q.castShadow = q.receiveShadow = true; par.add(q); return q }
}
const MT = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .85, metalness: .05 }), MV = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .15, fog: false }); if (GFX[1]) rimmed(MT); detail(MT); detail(MV)

// ── 해변의 것들. COV: 총알을 막는 것 [x, z, 반지름, 윗높이], OB: 몸이 막히는 것 [x, z, 반지름] ──
const COV = [], OB = [], BX = [], W = new B() // BX: 집처럼 네모난 것 [x0, x1, z0, z1, 윗높이]
const hedge = (x, z) => { const y = H(x, z); for (let i = 0; i < 3; i++) { W.at(x, y + .62, z, i * PI * 2 / 3 + sr(-.2, .2), .92); W.box(.15, 2.3, .05, '#5b4638').box(.05, 2.3, .15, '#4d3b30') } COV.push([x, z, .85, y + 1.42]); OB.push([x, z, .75]) }
for (const [z, n] of [[78, 7], [66, 8], [55, 8], [43, 8], [31, 8], [19, 8]]) for (let i = 0; i < n; i++) hedge(-54 + (i + .5) * 108 / n + sr(-4, 4), z + sr(-3.5, 3.5))
for (const [x, z] of [[-3, 72], [5, 58], [-5, 48], [6, 36], [-7, 25], [3, 12]]) hedge(x, z)
for (let i = 0; i < 26; i++) { const x = sr(-60, 60), z = sr(70, 94), y = H(x, z); W.at(x, y, z, sr(-.3, .3), .28); W.cyl(.11, .14, 3.4, '#5a4a38', 0, 1.3, 0); if (i % 3 === 0) W.cyl(.2, .2, .1, '#33352f', 0, 3.05, 0) }
const tankB = b => { b.box(2.5, .8, 5.2, '#4b4f38', 0, 1.15, 0).box(2.4, .5, 4.4, '#474b34', 0, 1.7, .2).box(.5, 1, 5.7, '#36352d', -1.25, .6, 0).box(.5, 1, 5.7, '#36352d', 1.25, .6, 0).cyl(.95, 1.1, .75, '#4b4f38', 0, 2.25, .1, 0, 0, 0, 12).cyl(.07, .09, 2.8, '#3c3f2d', 0, 2.35, -2.1, PI / 2).box(1.5, .9, .3, '#42462f', 0, 1.2, -2.6, .7); for (let i = 0; i < 5; i++) b.cyl(.36, .36, .6, '#2f2f28', -1.27, .42, -2 + i, 0, 0, PI / 2, 10).cyl(.36, .36, .6, '#2f2f28', 1.27, .42, -2 + i, 0, 0, PI / 2, 10); return b }
const tank = (x, z, r) => { const y = H(x, z) - .1; W.at(x, y, z, r, sr(-.03, .03), sr(-.05, .05)); tankB(W); COV.push([x, z, 2, y + 2.4]); OB.push([x, z, 2.5]) }
tank(-15, 60, .3); tank(19, 47, -.4); tank(-22, 30, 2.6); tank(38, 70, .1)
for (let s = -1; s <= 1; s += 2) for (let i = 0; i < 15; i++) { const x = s * (5.6 + i * 4), y = H(x, .5); W.at(x, y - .5, .5); W.box(4.05, 1.9, .5, '#85806f', 0, .45, 0).box(4.1, .16, .7, '#6f6b5d', 0, 1.45, 0) } // 방파제
for (let i = 0; i < 90; i++) { const x = sr(-60, 60), z = sr(1.6, 7); if (abs(x) < 3 && z < 3) continue; W.at(x, H(x, z), z, sr(0, 6), sr(0, 3)); W.add(new T3.DodecahedronGeometry(sr(.1, .3), 0), sr() > .5 ? '#8d897c' : '#77746a') }
for (let i = 0; i < 6; i++) { const x = sr(-40, 40), z = sr(1.9, 3.4); W.at(x, H(x, z), z, sr(0, 3)); W.box(.8, .45, .5, '#5d5a3c', 0, .22, 0).box(.82, .06, .52, '#48462f', 0, .42, 0) }
// 상륙정(LCVP). 앞은 -z
const craft = (b, ramp, uk) => {
  if (uk) { const a = '#6b737b', k = '#4b525a', l = '#747c83'
    b.box(3, .16, 9, k, 0, .1, 0).box(3.9, 1, 8.7, a, 0, -.5, .1).box(.1, 1.3, 7.6, a, -1.5, .8, .6).box(.1, 1.3, 7.6, a, 1.5, .8, .6).box(3.9, 1.9, .14, a, 0, .95, 4.45)
    for (const e of [-1, 1]) { b.box(.1, 1.45, 8.6, a, e * 1.93, .75, .1).box(.62, .06, 7.9, l, e * 1.72, 1.5, .5).box(.05, .12, 7.9, k, e * 1.42, 1.44, .5).cyl(.03, .03, 7.6, k, e * 1.45, 1.62, .5, PI / 2, 0, 0, 6).box(.2, .05, 6.6, '#6f7468', e * 1.38, .55, .5).box(.62, 1.75, .1, a, e * 1.65, .95, -3.3); for (let i = 0; i < 6; i++) b.box(.07, 1.26, .07, k, e * 1.44, .8, -2.6 + i * 1.25).box(.12, .06, .3, k, e * 1.93, 1.56, -2.8 + i * 1.3); for (let i = 0; i < 4; i++) b.cyl(.16, .16, .34, '#5a6169', e * 2.05, .75, -2.4 + i * 1.9, 0, 0, 0, 8)
      b.box(.07, 1.7, 1.25, l, e * 1.42, 1, -3.95).box(.09, .1, 1.25, k, e * 1.41, 1.5, -3.95).box(.09, .1, 1.25, k, e * 1.41, .5, -3.95) } // 활짝 열린 장갑문
    b.box(.72, .75, 1.05, a, 1.72, 1.85, -2.7).box(.76, .06, 1.12, k, 1.72, 2.25, -2.7).box(.4, .09, .04, '#1b1c1a', 1.72, 2.02, -3.24).box(.6, .5, .9, a, -1.72, 1.75, -2.75).box(.4, .09, .04, '#1b1c1a', -1.72, 1.86, -3.22).box(2.9, .5, .9, k, 0, 1.55, 3.95).cyl(.09, .09, .5, k, .6, 2, 4, 0, 0, 0, 8)
    if (ramp) b.box(2.7, .1, 2.2, k, 0, -.3, -5.4, -.35); return b }
  const g = '#6f7468', d = '#62675c', m = '#4b4f48'
  b.box(3.2, .16, 9, m, 0, .1, 0).box(3.3, .9, 8.6, '#646960', 0, -.45, .2); for (let i = 0; i < 17; i++) b.box(3.05, .035, .09, d, 0, .19, -4.2 + i * .5) // 미끄럼 막이 나무
  for (const e of [-1, 1]) { for (let i = 0; i < 6; i++) b.box(.07, .29, 9, i % 2 ? g : d, e * 1.63, .33 + i * .292, 0); b.box(.3, .08, 9, m, e * 1.66, 2.08, 0).box(.12, .12, 9, d, e * 1.74, 1.5, 0).box(.12, .12, 9, d, e * 1.74, .75, 0).cyl(.028, .028, 8.4, '#3a3b3a', e * 1.5, 1.8, 0, PI / 2, 0, 0, 6); for (let i = 0; i < 8; i++) b.box(.09, 1.86, .09, m, e * 1.55, 1.1, -4.1 + i * 1.12).box(.05, .05, .1, '#3a3b3a', e * 1.52, 1.8, -3.6 + i * 1.12)
    b.box(.16, 2.3, .22, '#5b5f55', e * 1.62, 1.15, -4.42).cyl(.11, .11, .1, m, e * 1.5, 2.3, -4.42, 0, 0, PI / 2, 10).cyl(.012, .012, 8, '#262726', e * 1.63, 2.17, -.4, PI / 2, 0, 0, 4) } // 문을 내리는 줄
  b.box(3.3, 2, .14, g, 0, 1, 4.5).box(1.2, 1, 1, '#5b5f55', 0, .7, 3.8).box(1.26, .06, 1.06, m, 0, 1.23, 3.8).box(.9, 1.2, .1, '#5b5f55', -1.05, 1.9, 3.3).box(.94, .06, .5, m, -1.05, 2.5, 3.5).add(new T3.TorusGeometry(.2, .02, 6, 16), '#2b2c2b', -1.05, 1.95, 3.55, .5)
  for (const x of [-.9, .9]) b.add(new T3.TorusGeometry(.42, .04, 6, 18), '#3a3b3a', x, 2.15, 4.35, PI / 2).cyl(.03, .03, 1.1, '#262726', x, 2.42, 4.2, PI / 2 - .2, 0, 0, 6).box(.09, .14, .5, '#2b2c2b', x, 2.36, 4.55, -.2)
  if (ramp) { b.box(3, .12, 2.3, '#666b62', 0, -.3, -5.5, -.35) } return b }
const rampB = (b, uk) => { if (uk) { b.box(2.75, 1.75, .1, '#6b737b', 0, .9, 0); for (let i = 0; i < 6; i++) b.box(2.6, .05, .05, '#4b525a', 0, .25 + i * .27, .07); return b.box(.07, 1.7, .08, '#4b525a', -1.3, .9, .05).box(.07, 1.7, .08, '#4b525a', 1.3, .9, .05) }
  b.box(3.1, 1.5, .12, '#666b62', 0, .75, 0).box(3.1, .16, .12, '#666b62', 0, 2.12, 0); for (const x of [-1.47, 0, 1.47]) b.box(.16, .6, .12, '#666b62', x, 1.77, 0); for (let i = 0; i < 6; i++) b.box(2.7, .05, .05, '#50554c', 0, .2 + i * .24, .08); for (const x of [-1.4, -.5, .5, 1.4]) b.box(.08, 1.5, .08, '#50554c', x, .75, .08); for (let i = 0; i < 9; i++) b.box(.025, .55, .03, '#3a3b3a', -1.25 + i * .3125, 1.77, 0); return b } // 위쪽은 앞이 보이는 창살
for (const [x, z, r] of [[-26, 100, .08], [-47, 97, -.1], [21, 98, -.06], [43, 101, .12], [-90, 100, 0], [66, 103, .1], [150, 60, 0], [178, 66, -.1]]) { W.at(x, -.35, z, r); const k0 = seed; craft(W, 1, x < 60); seed = k0; for (let i = 0; i < 19; i++) sr() // 배 모양이 바뀌어도 뒤에 놓는 것들의 자리는 그대로
  COV.push([x, z, 2, 1.8]); OB.push([x, z, 3]) }
// 진지: 0·1은 모래언덕(바다 쪽), 2는 카지노(안길 끝, 서쪽을 봄). r은 방향
const CSW = new B() // 카지노와 그 진지: 프랑스 편에서 무너진다
const NEST = [[-24, -14, 0], [25, -14, 0], [-46, -51, PI / 2], [81, -1.6, 0]].map(([x, z, r], i) => { const y = i === 2 ? H(x, z) - .1 : i === 3 ? H(x, z - 1) - .1 : H(x, z + 2) - .5, k = i === 2 ? .1 : 0; const w = i === 2 ? CSW : W; w.at(x, y, z, r); w.box(5.6, 2.4, .6, '#8b897e', 0, -.5, 2).box(5.6, .5, 4.6, '#7d7b70', 0, 2, 0).box(2, 1, .7, '#8b897e', -1.8, 1.2, 2).box(2, 1, .7, '#8b897e', 1.8, 1.2, 2).box(.6, 3.4, 4.4, '#87857a', -2.6, .4, 0).box(.6, 3.4, 4.4, '#87857a', 2.6, .4, 0).box(1.7, 3, .5, '#87857a', -1.7, .4, -2.1).box(1.7, 3, .5, '#87857a', 1.7, .4, -2.1).box(2.2, .9, .3, '#1b1c1a', 0, 1.2, 1.4).box(5.8, .2, 4.8, i === 2 ? '#77756b' : '#8f8a5c', 0, 2.33, 0); for (let q = 0; q < 9; q++) w.box(.75, .24, .4, '#8d8260', -3 + q * .75, .62 + (q % 2) * .05, 2.5, 0, sr(-.2, .2)); OB.push([x, z, 3.1]); COV.push([x, z, 2.4, y + 2.2]); return { i, x, z, y, gun: V(x + sin(r) * 2.75, y + 1.15 + k, z + cos(r) * 2.75), t: 1, on: false, sup: 0, dead: false, n: 0 } })
const PIT = [[-11, -16], [10, -16], [-16, -24], [17, -25], [7, -48], [-19, -54], [-30, -48]].map(([x, z]) => { const y = H(x, z); W.at(x, y, z); for (let k = 0; k < 14; k++) { const a = -.4 + k % 7 * .6; W.box(.75, .25, .42, k % 2 ? '#8d8260' : '#7c7356', cos(a) * 1.3, .15 + floor(k / 7) * .24, sin(a) * 1.3, 0, -a + PI / 2) } COV.push([x, z + 1.1, .9, y + .55]); return { x, z, y } })
const PITU = [[88, .4], [99, .6], [94, -3.6], [85, -20], [101, -23], [80, -44], [107, -38], [93, -53]].map(([x, z]) => { const y = H(x, z); W.at(x, y, z); for (let k = 0; k < 14; k++) { const a = -.4 + k % 7 * .6; W.box(.75, .25, .42, k % 2 ? '#8d8260' : '#7c7356', cos(a) * 1.3, .15 + floor(k / 7) * .24, sin(a) * 1.3, 0, -a + PI / 2) } COV.push([x, z + 1.1, .9, y + .55]); return { x, z, y } })
// 절벽: 떨어진 바위, 밧줄 셋, 빈 포대, 숨긴 대포 둘
for (const [x, z, q] of [[86, 31, 1.3], [98, 29, 1.2], [91, 22, 1.5], [81, 21, 1.3], [103, 22, 1.4], [95, 13.5, 1.3], [85, 14, 1.2], [108, 15, 1.4]]) { const y = H(x, z); W.at(x, y + q * .4, z, sr(0, 6), sr(-.3, .3)); W.add(new T3.DodecahedronGeometry(q, 0), '#a39679').add(new T3.DodecahedronGeometry(q * .5, 0), '#93876d', q * .9, -q * .2, .5); COV.push([x, z, q * .95, y + q * 1.05]); OB.push([x, z, q * .9]) }
for (let i = 0; i < 120; i++) { const x = sr(74, 122), z = sr(6.6, 9.4), y = H(x, z); W.at(x, y, z, sr(0, 6), sr(0, 3)); W.add(new T3.DodecahedronGeometry(z > 6.5 ? sr(.15, .5) : sr(.4, 1), 0), sr() > .5 ? '#a99b7d' : '#968a70') }
const ROPE = [88.5, 92, 95.5]; for (const x of ROPE) { let a = V(x, H(x, 9) + .1, 8.2); for (let z = 7.6; z >= -1.4; z -= .3) { const b = V(x, H(x, z) + .35, z + .35), m = a.clone().add(b).multiplyScalar(.5), l = a.distanceTo(b), q = new T3.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()); W.o.compose(m, q, V(1, 1, 1)); W.cyl(.035, .035, l * 1.03, '#c8b68c', 0, 0, 0, 0, 0, 0, 5); a = b } W.at(x, a.y, a.z); W.cyl(.03, .03, .8, '#33352f', 0, 0, 0, .9).box(.5, .05, .05, '#33352f', 0, -.2, -.3) }
{ const x = 92, z = -32, y = H(x, z + 6) - .1; W.at(x, y, z); W.box(13, 1, 10, '#8d8b80', 0, 4.3, 0).box(13, 4, 1, '#96948a', 0, 2, -4.5).box(1.6, 4, 9, '#96948a', -5.7, 2, 0).box(1.6, 4, 9, '#96948a', 5.7, 2, 0).box(9.8, .1, 9, '#5d594e', 0, .12, 0).box(9.8, .9, .8, '#8d8b80', 0, 3.7, 4.2).cyl(.17, .2, 8.4, '#5a4632', 0, 1.5, 2, PI / 2 - .12).box(.3, 1.4, .3, '#4a3a2a', 0, .7, 1).box(1.2, .2, 1.2, '#4a3a2a', 0, .2, 1); for (let i = 0; i < 14; i++) W.box(sr(.4, 1.3), sr(.3, .7), sr(.4, 1.2), '#8a887e', sr(-8, 8), .2, sr(5, 8), sr(0, 1), sr(0, 3)); BX.push([85.5, 98.5, -37, -36, y + 5], [85.5, 87.1, -36.6, -27.5, y + 5], [96.9, 98.5, -36.6, -27.5, y + 5]) }
const HG = [[82, -67, .5], [103, -69, -.4]].map(([x, z, q]) => { const y = H(x, z); W.at(x, y, z, q); W.cyl(.13, .2, 5.4, '#4d5348', 0, 1.7, -1.6, PI / 2 - .16, 0, 0, 10).box(1.7, 1.5, .1, '#575d50', 0, 1.4, .1).box(1, .7, 1.3, '#4d5348', 0, 1.1, .8).cyl(.75, .75, .2, '#3b3a30', -1, .75, .5, 0, 0, PI / 2, 14).cyl(.75, .75, .2, '#3b3a30', 1, .75, .5, 0, 0, PI / 2, 14).box(.18, .2, 3.4, '#454a3f', -.5, .4, 2.4, .08, .2).box(.18, .2, 3.4, '#454a3f', .5, .4, 2.4, .08, -.2); for (let i = 0; i < 9; i++) W.add(new T3.IcosahedronGeometry(sr(.6, 1.1), 0), sr() > .5 ? '#4b5633' : '#5b6339', sr(1.8, 3.4) * (i % 2 ? 1 : -1), .5, sr(-3, 3)); OB.push([x, z, 1.5]); return { x, z, y } })
for (let i = 0; i < 26; i++) { const x = 72 + i * 1.9, z = -60.5 + sin(i) * .6; if (abs(x - 92) < 4) continue; W.at(x, H(x, z), z); W.add(new T3.IcosahedronGeometry(sr(.9, 1.4), 0), sr() > .5 ? '#4b5633' : '#5b6339', 0, .6, 0); if (i % 4 === 0) W.cyl(.09, .16, 3, '#4a4032', 0, 1.5, 0).add(new T3.IcosahedronGeometry(1.5, 0), '#525a38', 0, 3.6, 0) }
// 방어 쪽 참호(모래주머니) 셋
for (const x of [-5, 0, 5]) { const y = H(x, -17); W.at(x, y, -17); for (let k = 0; k < 12; k++) W.box(.8, .27, .44, k % 2 ? '#8d8260' : '#7c7356', -1.5 + k % 4 * .98 + floor(k / 4) % 2 * .1, .1 + floor(k / 4) * .26, 1.1, 0, sr(-.12, .12)); COV.push([x - .8, -15.9, .9, y + .82], [x + .8, -15.9, .9, y + .82]) }
// 바닷가 마을: 벽돌과 나무 뼈대 집, 뾰족지붕
const roof = (w, h, d) => { const q = new T3.Shape(); q.moveTo(-w / 2, 0); q.lineTo(0, h); q.lineTo(w / 2, 0); const g = new T3.ExtrudeGeometry(q, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); return g }
const house = (x, z, w, d, h, broken) => { const y = H(x, z) - .2, c = ['#c9b994', '#b8a48a', '#9c5f48', '#d2c7ab', '#a8674e'][floor(sr(0, 4.99))], rf = ['#6b4438', '#4d5157', '#7a4a38'][floor(sr(0, 2.99))], sh = ['#4f6b66', '#7b3f34', '#56617a', '#5c6a47'][floor(sr(0, 3.99))], tim = c === '#c9b994' || c === '#d2c7ab'
  W.at(x, y, z); W.box(w, h, d, c, 0, h / 2, 0).box(w + .16, .5, d + .16, '#7f7768', 0, .25, 0).box(w + .1, .16, d + .1, '#6a5a45', 0, h * .52, 0)
  if (broken) { for (let i = 0; i < 9; i++) W.box(sr(.6, 1.6), sr(.4, 1.8), .35, c, sr(-w / 2, w / 2) * .9, h + .4, (i % 2 ? 1 : -1) * (d / 2 - .2)); for (let i = 0; i < 12; i++) W.box(sr(.4, 1), sr(.2, .5), sr(.4, .9), i % 2 ? c : rf, sr(-w, w) * .6, .3, d / 2 + sr(.3, 1.8), sr(0, 1), sr(0, 3)); W.box(.2, .2, d, '#3a2d22', -w * .2, h + .5, 0, .2, .3) } else { W.add(roof(w + .8, w * .52, d + .7), rf, 0, h, 0); W.box(.8, w * .5, .8, '#8d5a45', w * .27, h + w * .33, -d * .22); if (tim) for (const k of [-1, 1]) for (let i = 0; i < 5; i++) W.box(.13, h * .46, .06, '#5a4431', -w / 2 + .3 + i * (w - .6) / 4, h * .76, k * (d / 2 + .02)) }
  for (const k of [-1, 1]) for (let f = 0; f < 2; f++) for (let i = 0; i < 3; i++) { const u = (i - 1) * w * .31, v = f ? h * .75 : h * .28; if (!f && i === 1) { W.box(1.1, 2.2, .1, sh, u, 1.2, k * (d / 2 + .04)); continue } W.box(1, 1.3, .08, '#20262a', u, v, k * (d / 2 + .02)).box(.08, 1.3, .06, '#d8d0bb', u, v, k * (d / 2 + .06)).box(1.2, .1, .16, '#d8d0bb', u, v - .7, k * (d / 2 + .06)); for (const e of [-1, 1]) W.box(.46, 1.3, .07, sh, u + e * .76, v, k * (d / 2 + .06)) }
  BX.push([x - w / 2, x + w / 2, z - d / 2, z + d / 2, y + h + (broken ? 0 : w * .3)]) }
for (const e of [-1, 1]) [[12, 9.5], [27, 10.5], [42, 9], [56, 10], [72, 11], [90, 10], [110, 12]].forEach(([x, w], i) => { if (e > 0 && i > 3) return; house(e * x, -37 + sr(-.8, .8), w, 11, sr(5.4, 6.6), (e > 0 && i === 1) || (e < 0 && i === 0)); if (!(e < 0 && i === 3)) house(e * (x - 4), -63.5, w, 9, sr(5, 6.2), e > 0 && i === 0) })
for (const e of [-1, 1]) for (let i = 0; i < (e > 0 ? 3 : 4); i++) { const x = e * [19.6, 34.9, 49, 63][i], y = H(x, -37); W.at(x, y, -37); W.box(3.4, 1.7, .3, '#94897a', 0, .8, 4.6).box(3.6, .14, .44, '#7b7264', 0, 1.7, 4.6); BX.push([x - 2.4, x + 2.4, -32.7, -32.1, y + 1.7]) }
// 카지노: 진지로 바꾼 낮은 콘크리트 건물
{ const y = H(-53, -51); CSW.at(-54, y, -51); CSW.box(9, 3.6, 13, '#a39c8b', 0, 1.5, 0).box(9.4, .4, 13.4, '#6f6b60', 0, 3.4, 0).box(3, 1.4, 5, '#8f897b', -.6, 4.2, 0); for (let i = 0; i < 4; i++) CSW.box(.1, .7, 1.6, '#1f2325', 4.52, 2.2, -4.8 + i * 3.2); CSW.box(.12, 2.3, 1.3, '#3a2d22', -4.54, 1.3, 0).box(.2, .16, 1.7, '#6f6b60', -4.6, 2.55, 0); BX.push([-58.6, -49.4, -57.6, -44.4, y + 3.6]) }
const CAS = CSW.mesh(), CBX = BX[BX.length - 1], COB = OB.find(o => o[0] === -46 && o[1] === -51), CCV = COV.find(o => o[0] === -46 && o[1] === -51)
const RUIN = (() => { const w = new B(); for (let i = 0; i < 90; i++) { const u = (i * .618) % 1, v = (i * .3819 + .2) % 1, x = -59.5 + u * 16.5, z = -58 + v * 14, k = 1 - abs(v - .5) * .7; w.at(x, H(x, z) + .15 * k, z, i * 1.7, sin(i * 3) * .3, cos(i * 5) * .3); w.box(1 + (i % 5) * .45, .35 + (i % 3) * .18, .9 + (i % 4) * .4, ['#a39c8b', '#8b897e', '#6f6b60', '#7d7b70'][i % 4]) } for (const [x, z, h] of [[-58.4, -57, 2.6], [-58.4, -45, 1.9], [-49.6, -57.2, 1.6]]) { w.at(x, H(x, z), z, .2, .06, .08); w.box(1.4, h, .5, '#a39c8b', 0, h / 2, 0).box(.5, h * .8, 1.6, '#97907f', .5, h * .4, .6) } return w.mesh() })()
const ruin = on => { CAS.visible = !on; RUIN.visible = on; CBX[0] = on ? 900 : -58.6; CBX[1] = on ? 901 : -49.4; COB[0] = CCV[0] = on ? 900 : -46 }
// 마을 뒤편: 돌담, 헛간, 건초, 전화선. 프랑스 편의 숨을 곳
const PH = [-31, -71.2], SAT = [-59.7, -51]
for (const [a, b, z] of [[14, 22, -74.6], [2, 9, -72.6], [-10, -3, -76.4], [-21, -14, -72.8], [-42, -35, -75.6], [-60, -53, -72]]) { const x = (a + b) / 2, y = H(x, z), n = Math.round((b - a) / .7); W.at(x, y, z); W.box(b - a, 1.5, .42, '#8a8272', 0, .5, 0).box(b - a + .1, .12, .56, '#746c5e', 0, 1.3, 0); for (let i = 0; i < n; i++) W.box(.5, .24, .5, i % 2 ? '#9a917e' : '#7d7566', (i + .5) * .7 - (b - a) / 2, .3 + i % 3 * .33, 0); BX.push([a, b, z - .25, z + .25, y + 1.35]) }
for (const [x, a, b] of [[11.6, -84, -78.5], [-13, -83, -78], [-47.5, -83, -77.5], [-62, -58, -54.5]]) { const z = (a + b) / 2, y = H(x, z); W.at(x, y, z); W.box(.42, 1.5, b - a, '#8a8272', 0, .5, 0).box(.56, .12, b - a + .1, '#746c5e', 0, 1.3, 0); BX.push([x - .25, x + .25, a, b, y + 1.35]) }
for (const [x, z] of [[-1, -84.5], [-49, -87]]) { const y = H(x, z); W.at(x, y, z); W.box(5, 2.6, 3.6, '#6b563f', 0, 1.2, 0).add(roof(5.6, 1.5, 4.2), '#4d5157', 0, 2.5, 0); for (let i = 0; i < 6; i++) W.box(.1, 2.5, .06, '#4d3d2c', -2.2 + i * .88, 1.25, 1.83); BX.push([x - 2.5, x + 2.5, z - 1.8, z + 1.8, y + 3.4]) }
for (const [x, z] of [[25, -80], [-23, -80.5], [-37, -82]]) { const y = H(x, z); W.at(x, y, z); W.cyl(1.2, 1.7, 1.6, '#b39a5c', 0, .8, 0, 0, 0, 0, 10).add(new T3.ConeGeometry(1.35, 1.3, 10), '#a58c50', 0, 2.2, 0); OB.push([x, z, 1.6]); COV.push([x, z, 1.4, y + 2.2]) }
{ const [x, z] = PH, y = H(x, z); W.at(x, y, z); W.cyl(.09, .13, 6, '#4a3b2b', 0, 3, 0).box(1.4, .1, .1, '#4a3b2b', 0, 5.6, 0).box(.42, .6, .3, '#5c6456', 0, 1.35, -.2); for (const k of [-.6, .6]) W.cyl(.05, .05, .16, '#cfcab8', k, 5.75, 0) }
const LINE = (() => { const p = []; for (const k of [-.6, .6]) for (let i = 0; i < 20; i++) for (const q of [i, i + 1]) { const t = q / 20, x = lerp(PH[0] + k, -52, t), z = lerp(PH[1], -57 + k, t); p.push(x, lerp(H(...PH) + 5.8, H(-53, -51) + 4, t) - sin(t * PI) * 1.2, z) } const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); const m = new T3.LineSegments(g, new T3.LineBasicMaterial({ color: 0x1c1c1a })); S.add(m); return m })()
BX.push([31.5, 36.5, -94.5, -89.5, 25], [29.5, 38.5, -110.5, -93.5, 12])
// 교회 탑, 나무, 가로등, 언덕 풀
{ const x = 34, z = -92, y = H(x, z); W.at(x, y, z); W.box(5, 17, 5, '#a59b86', 0, 8, 0).box(9, 7, 17, '#a99f8a', 0, 3.5, -10).add(new T3.ConeGeometry(4, 9, 4), '#4d5157', 0, 21, 0, 0, PI / 4).add(roof(10, 5, 17.5), '#5b4a42', 0, 7, -10) }
for (let i = 0; i < 46; i++) { const x = sr(-150, 150), z = sr(-74, -125), y = H(x, z); if (abs(x - 34) < 9 && z < -84) continue; if (x > -85 && x < 45 && z > -112) OB.push([x, z, .3]); W.at(x, y, z); W.cyl(.1, .22, 3.8, '#4a4032', 0, 1.8, 0, sr(-.1, .1), 0, sr(-.1, .1)); for (let k = 0; k < 4; k++) W.add(new T3.IcosahedronGeometry(sr(1, 2), 0), sr() > .5 ? '#46502f' : '#525a38', sr(-1.1, 1.1), sr(3.2, 5.6), sr(-1.1, 1.1)) }
for (let i = 0; i < 9; i++) { const x = -52 + i * 13 + sr(-2, 2), z = -20.4; W.at(x, H(x, z), z, 0, 0, i % 4 === 1 ? .5 : 0); W.cyl(.05, .08, 4.4, '#3b3f3c', 0, 2.2, 0).box(.9, .06, .06, '#3b3f3c', .4, 4.3, 0).ball(.16, '#cfcab8', .8, 4.2, 0) }
const GR = []; for (let i = 0; i < 420; i++) { const x = sr(-64, 64), z = sr(-7, -19.5); if (NEST.some(n => hypot(n.x - x, n.z - z) < 3.6) || abs(x) < 7 && z < -14) continue; W.at(x, H(x, z), z, sr(0, 3)); for (let k = 0; k < 3; k++) sr(), sr(), sr(), sr(), sr(), sr(), sr(); GR.push([x, z]) }
W.mesh()
// 철조망: 기둥과 고리 줄. 가운데 [-4,4]는 따로 두어 폭파하면 사라진다
const wire = (a, b) => { const p = new B(), pts = []; for (let x = a; x <= b; x += 2) { const y = H(x, -5); p.at(x, y, -5); p.cyl(.05, .06, 1.5, '#54452f', 0, .6, 0, .1) } for (let x = a; x < b; x += .06) for (const k of [0, .06]) { const u = x + k, t = u * 7; pts.push(u, H(u, -5) + .55 + sin(t) * .5, -5 + cos(t) * .5) } const g = new T3.Group(); p.mesh(MT, g); const q = new T3.BufferGeometry(); q.setAttribute('position', new T3.Float32BufferAttribute(pts, 3)); g.add(new T3.LineSegments(q, new T3.LineBasicMaterial({ color: 0x2b2a26 }))); S.add(g); return g }
wire(-64, -4); wire(4, 64); const GAPW = wire(-4, 4)
// 먼 바다의 배와 기구
{ const f = new B(); for (let i = 0; i < 15; i++) { const s = sr(.8, 2); f.at(-380 + i * 54 + sr(-15, 15), -1, sr(300, 430), sr(-.3, .3), 0, 0, s); f.box(34, 4, 6, '#8b9190', 0, 2, 0).box(10, 5, 5, '#939996', 1, 6, 0).box(5, 4, 4, '#8b9190', 2, 10, 0).cyl(1, 1.2, 5, '#838988', -5, 8, 0).cyl(.2, .3, 12, '#838988', 3, 14, 0).box(5, 1.6, 3, '#878d8c', 11, 5, 0).box(5, 1.6, 3, '#878d8c', -12, 5, 0) } for (const [x, y, z] of [[-70, 62, 130], [30, 70, 160], [95, 58, 120], [-150, 66, 180], [-20, 74, 220]]) { f.at(x, y, z, .4); for (let k = 0; k < 5; k++) f.ball([1.6, 2.6, 3, 2.4, 1.3][k], '#8d9291', -4 + k * 2, 0, 0); f.box(3, 3.4, .2, '#7f8483', -5, 0, 0).box(3, .2, 3.4, '#7f8483', -5, 0, 0).cyl(.03, .03, 70, '#777', 0, -36, 0, 0, 0, .1, 3) } const m = f.mesh(new T3.MeshLambertMaterial({ vertexColors: true, fog: false })); m.castShadow = false }

// ── 하늘과 바다 ──
const NOI = `float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fb(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+7.;a*=.5;}return s;}`
const TAIL = '\n#include <tonemapping_fragment>' + (GFX[2] ? '\ngl_FragColor.rgb=gGrade(gl_FragColor.rgb);' : '') + '\n#include <encodings_fragment>\n}'
const uT = { value: 0 }, uF = { value: FOG }
const sky = new T3.Mesh(new T3.SphereGeometry(1100, 32, 16), new T3.ShaderMaterial({ side: T3.BackSide, depthWrite: false, uniforms: { t: uT, f: uF }, vertexShader: 'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader: GLSL + `varying vec3 d;uniform float t;uniform vec3 f;${NOI}void main(){vec3 v=normalize(d);float y=max(v.y,0.);vec2 p=v.xz/(y+.16);float c=fb(p*1.3+t*.006),c2=fb(p*3.1-t*.01);vec3 k=mix(vec3(.17,.205,.25),vec3(.56,.55,.52),smoothstep(.25,.72,c*.7+c2*.35));float s=max(dot(v,normalize(vec3(-.8,.12,.3))),0.);k+=vec3(.75,.42,.16)*pow(s,7.)*(.35+c*.7)*.8;k=mix(gHaze(f,v),k,smoothstep(.0,.3,y));vec3 sd=normalize(vec3(-.8,.2,.3));vec3 q=v-sd*dot(v,sd);vec2 an=normalize(vec2(dot(q,normalize(cross(sd,vec3(0.,1.,0.)))),q.y)+1e-5);float ray=smoothstep(.36,.86,n(an*3.+t*.03)*.6+n(an*7.5+3.-t*.03)*.4)*pow(max(dot(v,sd),0.),4.)*smoothstep(0.,.05,length(q));k+=vec3(.95,.66,.38)*(ray*.3*smoothstep(.06,.4,length(q))*mix(.3,1.,smoothstep(.16,-.12,q.y))+pow(max(dot(v,sd),0.),160.)*.9)*${F(GFX[1])};gl_FragColor=vec4(k,1.);${TAIL}` })); S.add(sky)
const seaG = new T3.PlaneGeometry(900, 490, TOUCH ? 150 : 240, 150); seaG.rotateX(-PI / 2); seaG.translate(0, 0, 255)
const sea = new T3.Mesh(seaG, new T3.ShaderMaterial({ transparent: true, uniforms: { t: uT, f: uF }, vertexShader: `varying vec3 w;varying float e;uniform float t;void main(){vec3 p=position;float a=smoothstep(84.,125.,p.z+56.*smoothstep(62.,74.,p.x));e=sin(p.z*.16+t*1.05+sin(p.x*.05)*1.6)*.32+sin(p.x*.17+p.z*.09+t*.8)*.16;p.y+=e*(.22+a*.8)-.05;w=p;gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);}`,
  fragmentShader: GLSL + `varying vec3 w;varying float e;uniform float t;uniform vec3 f;${NOI}void main(){float wz=w.z+56.*smoothstep(62.,74.,w.x);float a=n(w.xz*.9+vec2(t*.5,t*.9)),b=n(w.xz*2.7-vec2(t*.7,t*.2));vec3 N=normalize(vec3(a-.5,2.1,b-.5)+vec3(0.,0.,-e*.8));vec3 v=normalize(cameraPosition-w);float r=pow(1.-max(dot(N,v),0.),4.);vec3 k=mix(vec3(.045,.07,.07),vec3(.42,.44,.43),r*.85+.08);k+=vec3(.9,.6,.32)*pow(max(dot(reflect(-v,N),normalize(vec3(-.8,.3,.3))),0.),26.)*.5;float nr=1.-smoothstep(12.,130.,length(cameraPosition-w)),sh=1.-smoothstep(0.,22.,wz-83.);vec2 q=w.xz*vec2(.32,.55)+vec2(t*.05,t*.22);float wp=fb(q),ln=1.-abs(2.*n(w.xz*vec2(1.1,1.9)+wp*5.+vec2(0.,t*.35))-1.),l2=1.-abs(2.*n(w.xz*vec2(3.1,4.7)-wp*4.+vec2(t*.2,t*.3))-1.);float br=sin((wz+wp*7.-t*-1.6)*.42),cover=clamp(sh*.62+max(e,0.)*.55+smoothstep(.55,.98,br)*sh*.55+(wp-.5)*.9,0.,1.);float fo=smoothstep(.98-cover*.62,1.06-cover*.3,ln*.68+l2*.34)*.9+smoothstep(.78,1.,cover)*.4*n(w.xz*7.);fo=mix(cover*cover*.5,fo*(.5+.7*n(w.xz*8.+wp*6.))*(.7+.5*n(w.xz*23.)),nr);k*=.8+.35*n(w.xz*1.7+wp*3.);k+=vec3(.02,.05,.045)*max(e,0.)*1.6;k=mix(k,vec3(.66,.68,.65)*(.82+.25*b),clamp(fo,0.,.92));float D=length(cameraPosition-w);k=mix(k,gHaze(f,-v),1.-exp(-D*D*.000012));gl_FragColor=vec4(k,clamp(.5+(wz-84.)*.045,.35,1.));${TAIL}` })); S.add(sea)

// ── 풀과 발밑 그늘 ── 각각 그리기 한 번
{ const p = [], c = [], h = [], A = col('#4f5630'), D2 = col('#a39a5e'), k = new T3.Color(), tuft = (x, z, n, s) => { for (let i = 0; i < n; i++) { const X = x + sv(-.32, .32) * s, Z = z + sv(-.32, .32) * s, y = H(X, Z) - .03, a = sv(0, PI * 2), l = sv(.28, .72) * s, w = sv(.009, .018), b = sv(.08, .3) * s, cx = cos(a), sz = sin(a), f = sv(); k.copy(A).lerp(D2, f)
  const P = [[X - sz * w, y, Z + cx * w, 0], [X + sz * w, y, Z - cx * w, 0], [X + cx * b * .3 + sz * w * .7, y + l * .6, Z + sz * b * .3 - cx * w * .7, .5], [X + cx * b * .3 - sz * w * .7, y + l * .6, Z + sz * b * .3 + cx * w * .7, .5], [X + cx * b, y + l, Z + sz * b, 1]]; for (const i of [0, 1, 2, 0, 2, 3, 3, 2, 4]) { const v = P[i], m = .45 + v[3] * .75; p.push(v[0], v[1], v[2]); c.push(k.r * m, k.g * m, k.b * m); h.push(v[3]) } } }
  for (const [x, z] of GR) tuft(x, z, TOUCH ? 7 : 11, 1.15)
  for (let i = 0; i < (TOUCH ? 700 : 1300); i++) { const x = sv(-64, 64), z = sv(-6.6, -20.4); if (NEST.some(n => hypot(n.x - x, n.z - z) < 3.4) || abs(x) < 7 && z < -14) continue; tuft(x, z, 5, .75) }
  for (let i = 0; i < (TOUCH ? 500 : 900); i++) { const x = sv(74, 118), z = sv(-1.6, -58); if (CR.some(q => hypot(q[0] - x, q[1] - z) < q[2] * .8) || abs(x - 92) < 9 && z < -25 && z > -39) continue; tuft(x, z, 5, .7) }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.setAttribute('h', new T3.Float32BufferAttribute(h, 1)); g.setAttribute('normal', new T3.Float32BufferAttribute(p.map((_, i) => i % 3 === 1 ? 1 : 0), 3))
  const m = new T3.MeshLambertMaterial({ vertexColors: true, side: T3.DoubleSide }); m.onBeforeCompile = q => { q.uniforms.t = uT; q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute float h;uniform float t;').replace('#include <begin_vertex>', '#include <begin_vertex>\nfloat gw=sin(t*2.1+position.x*.7+position.z*.5)+.5*sin(t*4.7+position.x*2.3);transformed.x+=gw*.05*h*h;transformed.z+=gw*.02*h*h;') }
  const q = new T3.Mesh(g, m); q.receiveShadow = true; S.add(q) }
const BLN = 96, BLOB = new T3.InstancedMesh(new T3.PlaneGeometry(1, 1).rotateX(-PI / 2), new T3.MeshBasicMaterial({ transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, fog: false, map: new T3.CanvasTexture(cv(64, g => { const q = g.createRadialGradient(32, 32, 2, 32, 32, 31); q.addColorStop(0, 'rgba(12,10,8,.72)'); q.addColorStop(.45, 'rgba(12,10,8,.4)'); q.addColorStop(1, 'rgba(12,10,8,0)'); g.fillStyle = q; g.fillRect(0, 0, 64, 64) })) }), BLN); BLOB.frustumCulled = false; S.add(BLOB)
const blobs = () => { let n = 0; for (const s of [...SQ, ...EN]) { if (!s.g.visible || n >= BLN) continue; const p = s.g.position; if (hypot(p.x - C.position.x, p.z - C.position.z) > 45) continue; if (p.y < H(p.x, p.z) - 2) continue; const e = .35, w = s.dead ? 1.9 : 1.05, bt = !s.out && mode === 'play' && !G.stage && !DE, sx = bt ? 0 : (H(p.x + e, p.z) - H(p.x - e, p.z)) / (2 * e), sz = bt ? 0 : (H(p.x, p.z + e) - H(p.x, p.z - e)) / (2 * e); if (hypot(sx, sz) > 1.2) continue
  M4.set(w, 0, 0, p.x, sx * w, 1, sz * w, max(p.y, bt ? p.y : H(p.x, p.z)) + .035, 0, 0, w, p.z, 0, 0, 0, 1); BLOB.setMatrixAt(n++, M4) } BLOB.count = n; BLOB.instanceMatrix.needsUpdate = true }

// ── 연기·먼지·불꽃 ──
const PN = 900, PP = new Float32Array(PN * 3), PC = new Float32Array(PN * 4), PZ = new Float32Array(PN), PS = []
for (let i = 0; i < PN; i++) { PS.push({ l: 0 }); PP[i * 3 + 1] = -99 }
const pg = new T3.BufferGeometry(); pg.setAttribute('position', new T3.BufferAttribute(PP, 3)); pg.setAttribute('q', new T3.BufferAttribute(PC, 4)); pg.setAttribute('z', new T3.BufferAttribute(PZ, 1))
const uS = { value: 600 }
const pts = new T3.Points(pg, new T3.ShaderMaterial({ transparent: true, depthWrite: false, uniforms: { s: uS, f: uF }, vertexShader: 'attribute vec4 q;attribute float z;varying vec4 c;varying float D;uniform float s;void main(){vec4 m=modelViewMatrix*vec4(position,1.);c=q;D=-m.z;gl_PointSize=min(z*s/max(D,.4),900.);gl_Position=projectionMatrix*m;}', fragmentShader: GLSL + `varying vec4 c;varying float D;uniform vec3 f;${NOI}void main(){vec2 u=gl_PointCoord-.5;float r=length(u)*2.;float a=smoothstep(1.,.1,r+n(u*7.+c.rg*40.)*.45-.15)*c.a*smoothstep(.3,1.6,D);if(a<.01)discard;gl_FragColor=vec4(mix(c.rgb,f,1.-exp(-D*D*.00003)),a);${TAIL}` })); pts.frustumCulled = false; S.add(pts)
let pi = 0
const puff = (x, y, z, vx, vy, vz, life, s0, s1, c, a, g = 0) => { const p = PS[pi]; Object.assign(p, { x, y, z, vx, vy, vz, l: life, m: life, s0, s1, a, g }); PC[pi * 4] = c[0]; PC[pi * 4 + 1] = c[1]; PC[pi * 4 + 2] = c[2]; pi = (pi + 1) % PN }
const SAND = [.36, .3, .2], SMK = [.12, .12, .115], FIRE = [3, 1.2, .3], WAT = [.6, .64, .64], GRN = [.12, 1.1, .2]
const dust = (x, z, n = 4) => { const y = H(x, z), w = y < 0; for (let i = 0; i < n; i++) puff(x, max(y, 0), z, rr(-.5, .5), rr(1.2, w ? 4 : 3), rr(-.5, .5), rr(.35, .8), .12, w ? .4 : .7, w ? WAT : SAND, .75, 6) }
function boom(x, z, k = 1, y = max(H(x, z), 0)) {
  const w = H(x, z) < 0
  for (let i = 0; i < 6 * k; i++) puff(x, y + .5, z, rr(-3, 3), rr(1, 6), rr(-3, 3), rr(.12, .3), 1.2, 3 * k, FIRE, w ? .3 : .95)
  for (let i = 0; i < 20 * k; i++) puff(x + rr(-1, 1), y, z + rr(-1, 1), rr(-3, 3) * k, rr(4, 13) * k, rr(-3, 3) * k, rr(.8, 1.8), .4, 2.4 * k, w ? WAT : SAND, .8, 9)
  if (!w) for (let i = 0; i < 9 * k; i++) puff(x + rr(-1, 1), y + 1, z + rr(-1, 1), rr(-.6, .6), rr(.8, 2.4), rr(-.6, .6), rr(2, 4.5), 1.2, 4.6 * k, SMK, .5)
  const d = hypot(P.x - x, P.z - z); shake = max(shake, clamp(1.5 * k - d / 26, 0, 1.4)); sfx.boom(d)
}
const FIRES = [[-15, 60, 2.6], [38, 70, 2.4], [-47, 97, 1.5], [27, -37, 5, 9], [-90, -60, 8, 9], [120, -70, 7, 8]]; let ft = 0

// 예광탄
const TN = 48, trM = new T3.InstancedMesh(new T3.BoxGeometry(.035, .035, 1), new T3.MeshBasicMaterial({ color: new T3.Color(3, 2, .9), fog: false }), TN), TR = []; trM.frustumCulled = false; S.add(trM)
const Z0 = new T3.Matrix4().makeScale(0, 0, 0); for (let i = 0; i < TN; i++) { TR.push({ l: 0 }); trM.setMatrixAt(i, Z0) } let ti = 0
const tracer = (a, b) => { const t = TR[ti++ % TN]; t.a = a.clone(); t.d = b.clone().sub(a); t.n = t.d.length(); t.d.normalize(); t.s = 0; t.l = 1 }

// ── 소리: 전부 그 자리에서 만든다 ──
let AC, MG, NB
const sfx = (() => {
  const init = () => { if (AC) { AC.resume(); return } const K = window.AudioContext || window.webkitAudioContext; if (!K) return; AC = new K(); MG = AC.createGain(); MG.gain.value = sound ? .8 : 0; const c = AC.createDynamicsCompressor(); MG.connect(c); c.connect(AC.destination); NB = AC.createBuffer(1, AC.sampleRate * 2, AC.sampleRate); const d = NB.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = random() * 2 - 1
    const s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(), l = AC.createOscillator(), lg = AC.createGain(); s.buffer = NB; s.loop = true; f.type = 'lowpass'; f.frequency.value = 520; g.gain.value = .12; l.frequency.value = .13; lg.gain.value = .06; l.connect(lg); lg.connect(g.gain); s.connect(f); f.connect(g); g.connect(MG); s.start(); l.start() }
  const noise = (v, dur, type, f0, f1, pan = 0, q = .7, at = 0) => { if (!AC || v < .004) return; const t = AC.currentTime + at, s = AC.createBufferSource(), f = AC.createBiquadFilter(), g = AC.createGain(); s.buffer = NB; f.type = type; f.Q.value = q; f.frequency.setValueAtTime(f0, t); f.frequency.exponentialRampToValueAtTime(max(f1, 20), t + dur); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); s.connect(f); f.connect(g); if (AC.createStereoPanner) { const p = AC.createStereoPanner(); p.pan.value = clamp(pan, -1, 1); g.connect(p); p.connect(MG) } else g.connect(MG); s.start(t, random() * 1.5, dur) }
  const tone = (v, dur, f0, f1, type = 'sine', at = 0) => { if (!AC) return; const t = AC.currentTime + at, o = AC.createOscillator(), g = AC.createGain(); o.type = type; o.frequency.setValueAtTime(f0, t); o.frequency.exponentialRampToValueAtTime(f1, t + dur); g.gain.setValueAtTime(v, t); g.gain.exponentialRampToValueAtTime(.0008, t + dur); o.connect(g); g.connect(MG); o.start(t); o.stop(t + dur) }
  const pan = p => { const a = Math.atan2(p.x - P.x, -(p.z - P.z)) + P.yaw; return sin(a) * .8 }
  return { init, vol: () => { if (MG) MG.gain.value = sound ? .8 : 0 },
    shot: () => { noise(.75, .28, 'lowpass', 6500, 260); tone(.6, .12, 170, 45); noise(.16, .9, 'bandpass', 900, 200, 0, .7, .06) }, ping: () => { tone(.15, .5, 3150, 3080, 'triangle', .05); tone(.09, .4, 4720, 4650, 'sine', .05) },
    far: (p, v = 1) => { const d = hypot(p.x - P.x, p.z - P.z); noise(clamp(v * 9 / (d + 9), .02, .45), .16, 'bandpass', 1700, 380, pan(p)) }, mg: p => { const d = hypot(p.x - P.x, p.z - P.z); noise(clamp(15 / (d + 14), .05, .5), .09, 'bandpass', 1250, 420, pan(p), .9) },
    whiz: () => noise(.2, .13, 'bandpass', 4200, 1500, rr(-1, 1), 3), clang: () => { tone(.12, .22, rr(900, 1900), 700, 'triangle'); noise(.14, .06, 'highpass', 3000, 2500) },
    boom: d => { const v = clamp(20 / (d + 12), .05, 1); noise(v, 1.5, 'lowpass', 1300, 45); tone(v * .8, .7, 85, 25) }, hurt: () => { tone(.35, .16, 130, 60); noise(.25, .12, 'lowpass', 900, 200) }, step: w => noise(w ? .13 : .06, w ? .2 : .08, 'bandpass', w ? 900 : 480, 250), click: () => noise(.16, .04, 'highpass', 2600, 2000), bolt: () => { noise(.13, .05, 'bandpass', 2300, 1500, 0, 1.5, .3); noise(.16, .05, 'bandpass', 1700, 900, 0, 1.5, .52) }, engine: () => noise(.2, .3, 'lowpass', 190, 90), clip: () => { noise(.2, .06, 'bandpass', 1800, 900); noise(.24, .07, 'bandpass', 1300, 600, 0, 1, .32) }, flare: () => noise(.4, 1.6, 'bandpass', 700, 3200, 0, 2) }
})()

// ── 사람 ──
const UN = { US: ['#6b6545', '#585338', '#50533a', '#77704f'], GB: ['#75633f', '#625334', '#4f5236', '#6d6a4c'], FR: ['#75633f', '#625334', '#2f5a3c', '#6d6a4c'], DE: ['#5c6456', '#4c5348', '#474d44', '#2a2a24'] }, GEO = {}
let MANS = 0; const CW = V(0, 0, 0)
// ── 사람 몸 (실물사람그래픽) ── 둥근 단면을 이어 만들고 뼈 10개로 움직인다. 한 사람이 그리기 한 번이다
// loft: [x, y, z, 옆 반지름, 앞뒤 반지름, 색, 뼈a, 뼈b, b의 몫] 고리를 이어 만든다. o.sq 네모난 정도, o.f(각도, 고리)로 모양·색을 바꾼다
class Body {
  constructor(n) { this.n = n; this.p = []; this.c = []; this.u = []; this.si = []; this.sw = []; this.ix = []; this.f = [] }
  head(nu, nv, cap) { const b0 = this.p.length / 3, k = col(SKIN); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = lerp(.004, .996, j / nv), d = hDir(u, v), x = u * (HW - 1), y = v * (HW - 1), a = min(floor(x), HW - 2), b = min(floor(y), HW - 2), t = lerp(lerp(HR[b * HW + a], HR[b * HW + a + 1], x - a), lerp(HR[(b + 1) * HW + a], HR[(b + 1) * HW + a + 1], x - a), y - b); const hy = d[1] * t + HC0[1]; this.p.push(d[0] * t, cap && hy > 1.68 ? 1.68 + (hy - 1.68) * .3 : hy, -d[2] * t); this.c.push(k.r, k.g, k.b); this.u.push(.5, .5); this.f.push(u, v, 1); this.si.push(2, 0, 0, 0); this.sw.push(1, 0, 0, 0) }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * (nu + 1) + i, b = a + nu + 1; this.ix.push(a, b, a + 1, a + 1, b, b + 1) } return this }
  loft(R, o = {}) {
    if (this.n < 5) { if (o.lo) return this; if (R.length > 4) R = R.filter((q, i) => i % 2 === 0 || i === R.length - 1) } const N = max(4, Math.round((o.n || 1) * this.n)), b0 = this.p.length / 3, D = V(0, 0, 0), A = V(0, 0, 0), E = V(0, 0, 0), ref = o.ref || V(1, 0, 0), L = [...R]; let len = 0
    const e0 = [...R[0]], e1 = [...R[R.length - 1]]; e0[3] = e0[4] = e1[3] = e1[4] = .0005; L.unshift(e0); L.push(e1)
    L.forEach((r, i) => {
      const a = L[max(i - 1, i < 2 ? 1 : 0)], b = L[min(i + 1, i > L.length - 3 ? L.length - 2 : L.length)] ; D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (o.dir) D.copy(o.dir); D.normalize()
      A.copy(ref).addScaledVector(D, -ref.dot(D)).normalize(); E.crossVectors(D, A); if (i) len += hypot(r[0] - L[i - 1][0], r[1] - L[i - 1][1], r[2] - L[i - 1][2])
      for (let j = 0; j < N; j++) {
        const t = j / N * PI * 2, q = o.sq || 1, cs = cos(t), sn = sin(t), x = Math.sign(cs) * abs(cs) ** q, y = Math.sign(sn) * abs(sn) ** q, m = o.f && i && i < L.length - 1 ? o.f(t, r, i - 1) : null, g = m && m[0] || 1, k = col(m && m[1] || r[5]), h = o.ao ? o.ao(r[1], t) : 1, v = (o.flat ? 1 : 1 + sin(t * 3 + i * 2.1) * .025) * h
        this.p.push(r[0] + A.x * x * r[3] * g + E.x * y * r[4] * g, max(r[1] + A.y * x * r[3] * g + E.y * y * r[4] * g + (m && m[2] || 0), o.min ?? -9), r[2] + A.z * x * r[3] * g + E.z * y * r[4] * g); this.c.push(k.r * v, k.g * v, k.b * v); this.u.push(...o.flat || r[5] === SKIN || r[5] === SKD ? [.5, .5] : [j / N * 1.2, len * 3]); this.f.push(j / N, len, o.k ?? (r[5] === SKIN || r[5] === SKD ? 2 : 0)); this.si.push(r[6] || 0, r[7] || 0, 0, 0); this.sw.push(1 - (r[8] || 0), r[8] || 0, 0, 0)
      }
    })
    for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < N; j++) { const a = b0 + i * N + j, b = b0 + i * N + (j + 1) % N; this.ix.push(a, b, a + N, b, b + N, a + N) } return this
  }
  geo() { const g = new T3.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new T3.Float32BufferAttribute(a, k)); F('position', this.p, 3); F('color', this.c, 3); F('uv', this.u, 2); F('fu', this.f, 3); g.setAttribute('skinIndex', new T3.Uint16BufferAttribute(this.si, 4)); F('skinWeight', this.sw, 4); g.setIndex(this.ix); g.computeVertexNormals(); return g }
}
// ── 머리 조각 ── 뼈·살 덩어리(광대, 눈두덩, 눈꺼풀, 코, 입술, 턱, 귀)를 부드럽게 이어 붙인 모양을 광선으로 더듬어 표면을 찾는다.
// 정밀한 표면의 방향과 그늘은 그림 한 장(HMAP, 노멀맵)에 굽고, 거리마다 다른 굵기의 머리 모형이 그 그림을 함께 쓴다
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25 }, smax = (a, b, k) => -smin(-a, -b, k)
const ell = (x, y, z, a, b, c) => { const k0 = hypot(x / a, y / b, z / c), k1 = hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-9 ? -min(a, b, c) : k0 * (k0 - 1) / k1 }
const cap3 = (x, y, z, ax, ay, az, bx, by, bz, r0, r1) => { const dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - lerp(r0, r1, t) }
const headF = (x, y, f) => { x = abs(x); // f는 앞쪽(+)
  let d = ell(x, y - 1.657, f + .012, .0745, .086, .094)
  d = smin(d, ell(x, y - 1.598, f - .017, .0655, .088, .0655), .04); d = smin(d, ell(x, y - 1.545, f - .02, .052, .044, .0575), .045)
  d = smin(d, hypot(x - .0405, y - 1.553, f + .002) - .013, .055); d = smin(d, ell(x, y - 1.5065, f - .0665, .0185, .0125, .0155), .034)
  d = smin(d, ell(x - .04, y - 1.592, f - .05, .02, .017, .0205), .045) // 광대
  d = smin(d, cap3(x, y, f, .006, 1.6395, .0815, .046, 1.6425, .064, .0072, .0065), .026) // 눈두덩
  d = smax(d, -ell(x - .0325, y - 1.6215, f - .0958, .0185, .0125, .0165), .018)
  const ex = x - .0315, ey = y - 1.6225, ez = f - .0655, er = hypot(ex, ey, ez), op = .0047 * (1 - (ex / .0148) ** 2) + .0002, lid = max(er - .0146 - (ey > 0 ? .0006 : 0), (op - abs(ey + ex * .06)) * .75, abs(ex) - .017)
  d = smin(d, lid, .004); d = min(d, er - .0131)
  d = smin(d, cap3(x, y, f, 0, 1.636, .0815, 0, 1.592, .1025, .0058, .0082), .011); d = smin(d, ell(x, y - 1.5885, f - .103, .0092, .0085, .0095), .01); d = smin(d, ell(x - .0102, y - 1.5845, f - .0885, .0056, .0064, .0095), .012)
  d = smax(d, -ell(x - .0056, y - 1.5775, f - .1005, .0029, .0036, .0052), .002) // 콧구멍
  d = smin(d, ell(x, y - 1.556, f - .062, .029, .021, .0225), .034)
  d = smin(d, cap3(x, y, f, .0, 1.5585, .0872, .0245, 1.5545, .0738, .0038, .0018), .007); d = smin(d, cap3(x, y, f, 0, 1.5485, .0866, .0215, 1.553, .075, .005, .002), .007)
  d = smax(d, -cap3(x, y, f, 0, 1.572, .0972, 0, 1.564, .0945, .0022, .0026), .006)
  // 목: 기둥, 귀 뒤에서 쇄골로 내려오는 힘줄, 울대뼈, 뒷목
  if (y < 1.6) { let n = cap3(x, y, f, 0, 1.4, -.012, 0, 1.56, -.014, .049, .0425); n = smin(n, cap3(x, y, f, .046, 1.555, -.02, .012, 1.42, .03, .0045, .005), .03); n = smin(n, ell(x, y - 1.474, f - .027, .008, .012, .0075), .022); n = smin(n, cap3(x, y, f, .016, 1.42, -.0405, .016, 1.555, -.0505, .0105, .012), .05); d = smin(d, n, .018) }
  // 귀: 바퀴와 오목한 안쪽
  const cx = x - .0785 - (f + .02) * -.32, cy = y - 1.61 + (f + .012) * .15, cf = f + .014; let e = ell(cx, cy, cf, .0065, .0315, .0185); e = smax(e, -ell(cx - .0085, cy - .003, cf - .001, .0075, .0235, .0125), .003); e = smin(e, ell(cx - .001, cy + .004, cf - .0095, .004, .006, .004), .003)
  return smin(d, e, .008) }
const HW = LOW ? 192 : 256, HC0 = [0, 1.597, 0], HR = new Float32Array(HW * HW), hDir = (u, v) => { const a = 2 * u - 1, q = Math.sign(a) * PI * (.42 * abs(a) + .58 * abs(a) ** 2.6), t = 2 * v - 1, l = Math.sign(t) * PI / 2 * (.62 * abs(t) + .38 * abs(t) ** 3); return [sin(q) * cos(l), sin(l), cos(q) * cos(l)] }
const hTrace = (d, r0) => { let t = r0; for (let i = 0; i < 48; i++) { const q = headF(d[0] * t, HC0[1] + d[1] * t, d[2] * t); if (q < .00015) break; t -= q * .85; if (t < .02) break } return t }
const HMAP = (() => { const px = new Uint8Array(HW * HW * 4), N2 = HW / 2, pos = (i, j) => { const d = hDir(i / (HW - 1), j / (HW - 1)), t = HR[j * HW + i]; return [d[0] * t, d[1] * t + HC0[1], d[2] * t] }
  for (let j = 0; j < HW; j++) for (let i = 0; i <= N2; i++) { HR[j * HW + i] = hTrace(hDir(i / (HW - 1), j / (HW - 1)), i && j ? min(.21, max(HR[j * HW + i - 1], HR[(j - 1) * HW + i], HR[(j - 1) * HW + i + 1]) + .014) : .21) } for (let k = 0; k < 5; k++) for (let j = 1; j < HW - 1; j++) for (let i = 1; i < N2; i++) { const q = j * HW + i, a = HR[q - 1], b = HR[q + 1], c = HR[q - HW], d = HR[q + HW]; if (max(a, b, c, d) - min(a, b, c, d) > .0032) HR[q] = HR[q] * .4 + (a + b + c + d) * .15 } // 콧방울·귀 뒤처럼 갑자기 꺾이는 곳은 부드럽게 잇는다
  for (let j = 0; j < HW; j++) for (let i = N2; i < HW; i++) HR[j * HW + i] = HR[j * HW + HW - 1 - i]
  for (let j = 0; j < HW; j++) for (let i = 0; i < N2; i++) { const p = pos(i, j), e = .0005, F = headF; let nx = F(p[0] + e, p[1], p[2]) - F(p[0] - e, p[1], p[2]), ny = F(p[0], p[1] + e, p[2]) - F(p[0], p[1] - e, p[2]), nz = F(p[0], p[1], p[2] + e) - F(p[0], p[1], p[2] - e); const l = hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l
    const a1 = F(p[0] + nx * .004, p[1] + ny * .004, p[2] + nz * .004) / .004, a2 = F(p[0] + nx * .014, p[1] + ny * .014, p[2] + nz * .014) / .014, ao = clamp(.42 + .3 * a1 + .3 * a2, 0, 1)
    for (const [I, m] of [[i, 1], [HW - 1 - i, -1]]) px.set([127.5 + 127 * nx * m, 127.5 + 127 * ny, 127.5 - 127 * nz, 255 * ao], (j * HW + I) * 4) }
  const t = new T3.DataTexture(px, HW, HW, T3.RGBAFormat); t.generateMipmaps = true; t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t })()
// 피부 빛 번짐 표(미리 계산한 곡률별 산란): 가로 N·L, 세로 곡률. 빨강이 가장 깊이 번진다
const SKLUT = (() => { const w = 48, h = 8, px = new Uint8Array(w * h * 4), G = [[.0064, .233, .455, .649], [.0484, .1, .336, .344], [.187, .118, .198, 0], [.567, .113, .007, .007], [1.99, .358, .004, 0], [7.41, .078, 0, 0]]
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const th = Math.acos(i / (w - 1) * 2 - 1), rad = 1 / ((j + .5) / h), S3 = [0, 0, 0], T = [0, 0, 0]; for (let a = -PI; a <= PI; a += PI / 24) { const c = max(0, cos(th + a)), q = abs(2 * rad * sin(a / 2)); for (const g of G) { const e = exp(-q * q / (2 * g[0])) / (2 * PI * g[0]); for (let k = 0; k < 3; k++) { S3[k] += c * e * g[k + 1]; T[k] += e * g[k + 1] } } } px.set([...S3.map((v, k) => 255 * Math.sqrt(clamp(v / T[k], 0, 1))), 255], (j * w + i) * 4) }
  const t = new T3.DataTexture(px, w, h, T3.RGBAFormat); t.minFilter = t.magFilter = T3.LinearFilter; t.needsUpdate = true; return t })()
const JO = [[0, .92, 0, -1], [0, 1.06, 0, 0], [0, 1.46, .01, 1], [0, 1.36, 0, 1], [-.095, .9, 0, 0], [-.095, .49, -.005, 4], [-.095, .1, .02, 5], [.095, .9, 0, 0], [.095, .49, -.005, 7], [.095, .1, .02, 8]] // 골반 가슴 머리 팔 | 왼 허벅지 정강이 발 | 오른
const MH = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0, skinning: true }); if (GFX[1]) rimmed(MH)
// 얼굴(눈·눈썹·코 그늘·입·수염 자국)과 옷감 결은 몸의 원래 자리(vB)를 보고 셰이더로 그린다. 사람마다 uId로 조금씩 다르다
{ const f0 = MH.onBeforeCompile; MH.onBeforeCompile = q => { f0(q); q.uniforms.hm = { value: HMAP }; q.uniforms.sl = { value: SKLUT }
  q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fu;varying vec3 vB,vF,vN0,vN1,vN2;varying float vI;').replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n#ifdef USE_SKINNING\nmat3 bm=normalMatrix*mat3(skinMatrix);vN0=bm[0];vN1=bm[1];vN2=bm[2];\n#endif').replace('#include <begin_vertex>', `#include <begin_vertex>
vB=position;vF=fu;vI=fract(length(modelMatrix[0].xyz)*137.7);
vec4 k=fract(vI*vec4(7.13,13.7,29.3,51.1))*2.-1.,k2=fract(vI*vec4(71.9,97.3,37.7,19.1))*2.-1.;float bd=k2.w;bd=sign(bd)*pow(abs(bd),.65);{vec3 p=transformed;
if(fu.z>.5&&fu.z<1.5||fu.z>3.5){ // 얼굴형: 폭, 턱, 볼살, 코, 이마, 입술, 귀
float fr=smoothstep(.0,-.06,p.z),nk=smoothstep(1.515,1.485,p.y);p.x*=1.+(k.y*.06+bd*.04)*(1.-nk);p.x*=1.+(.05+k.x*.14+bd*.05)*smoothstep(1.6,1.53,p.y)*(1.-nk);
float ck=exp(-pow(length(vec2(abs(p.x)-.047,p.y-1.562))*30.,2.));p.x+=sign(p.x)*ck*(bd*.6+k2.x*.4)*.0095;p.z-=ck*fr*(bd*.6+k2.x*.4)*.003;
p.y+=(p.y-1.62)*k.z*.12*smoothstep(1.625,1.5,p.y)*(1.-nk);p.z-=(k2.y*.008)*exp(-pow((p.y-1.506)*48.,2.))*fr;
float nm=smoothstep(1.565,1.582,p.y)*smoothstep(1.652,1.61,p.y)*fr,ns=exp(-pow(p.x/.018,2.))*nm;p.z-=ns*k.w*.0105;p.x*=1.+exp(-pow(p.x/.024,2.))*smoothstep(1.565,1.578,p.y)*smoothstep(1.615,1.592,p.y)*fr*k2.z*.42;p.y-=ns*max(k.w,0.)*.005;p.z-=exp(-pow(p.x/.009,2.))*exp(-pow((p.y-1.613)*75.,2.))*fr*max(k2.x,0.)*.006;
p.z-=k.x*.005*exp(-pow((p.y-1.644)*62.,2.))*fr;p.y+=(p.y-1.5535)*exp(-pow((p.y-1.5535)*85.,2.))*k2.y*.55*fr*step(abs(p.x),.03);p.x+=sign(p.x)*smoothstep(.068,.082,abs(p.x))*k.y*.006;p.xz*=1.+bd*.14*nk;transformed=p;}
#ifdef USE_SKINNING
else if(fu.z<.5||fu.z>1.5&&fu.z<2.5){ // 체형: 마른 몸 ~ 다부진 몸, 어깨 폭, 배
float wT=0.,wL=0.,wA=0.;for(int i=0;i<2;i++){float b=i==0?skinIndex.x:skinIndex.y,w=i==0?skinWeight.x:skinWeight.y;if(b<1.5)wT+=w;else if(b>2.5&&b<3.5)wA+=w;else if(b>3.5)wL+=w;}
float sh=k2.z*.05*smoothstep(1.15,1.36,p.y);vec3 q=p;q.x*=1.+bd*.19+sh;q.z*=1.+bd*.25;q.z-=max(bd,0.)*.065*exp(-pow((p.y-1.09)*6.5,2.))*smoothstep(.05,-.08,p.z);p=mix(p,q,wT);
float cx=sign(p.x)*.095,tl=smoothstep(.05,.3,p.y);q=p;q.x=cx*(1.+bd*.1)+(p.x-cx)*(1.+bd*.26*tl);q.z*=1.+bd*.24*tl;p=mix(p,q,wL);if(fu.z<.5)p+=normal*bd*.014*wA;transformed=p;}
#endif
}`)
  q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB,vF,vN0,vN1,vN2;varying float vI;uniform sampler2D hm,sl;float gSk=0.,gCv=.3,gOil=0.;').replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>' + BUMP)
  .replace('#include <lights_physical_pars_fragment>', T3.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 irradiance = dotNL * directLight.color;\nvec3 gLt=texture2D(sl,vec2(dot(geometry.normal,directLight.direction)*.5+.5,gCv)).rgb;gLt*=gLt;').replace('reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance *', 'if(gSk>.5){reflectedLight.directSpecular+=irradiance*gOil*BRDF_Specular_GGX(directLight,geometry.viewDir,geometry.normal,vec3(.028),.3);irradiance=gLt*directLight.color;\n#ifndef PHYSICALLY_CORRECT_LIGHTS\nirradiance*=PI;\n#endif\n}\nreflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance *'))
  .replace('#include <color_fragment>', `#include <color_fragment>
float gh=0.,gr=0.,gAO=1.,gD=length(vViewPosition),gf=1.-smoothstep(2.,14.,gD);bool hd=vF.z>.5&&vF.z<1.5;vec4 hN=texture2D(hm,vF.xy);{vec3 c=diffuseColor.rgb;bool sk=vF.z>.5&&vF.z<2.5;vec2 nb=hd?vec2(atan(vB.x,-vB.z)*.075,vB.y)*11.:vec2(vB.x+vB.z*.31,vB.y);float n1=gN(nb*9.),n2=gN(nb*60.),n3=gN(nb*420.);
if(sk){gSk=1.;gOil=.1;gr=-.1;float tk=fract(vI*3.7);vec3 tone=tk<.16?vec3(.3,.165,.095):tk<.45?mix(vec3(.4,.235,.14),vec3(.5,.3,.195),(tk-.16)/.29):mix(vec3(.53,.325,.22),vec3(.63,.425,.32),(tk-.45)/.55);c=tone*(.975+.05*n1)*(.985+.03*n3*gf);
if(hd){gAO=hN.a;float x=abs(vB.x),y=vB.y,F=-vB.z;gCv=mix(.12,.75,smoothstep(.0,.03,abs(F-.1)<.02?.03:.0)+.5*smoothstep(.035,.07,x)*smoothstep(1.57,1.6,y)*step(F,.02));
float front=smoothstep(.02,.055,F);
// 피가 도는 곳: 볼, 코끝, 귀. 이마는 누렇고 턱은 푸르다
float bl=exp(-pow(length(vec2(x-.041,y-1.588))*42.,2.))*front+.9*exp(-pow(length(vec2(x,y-1.588))*75.,2.))*front+.8*smoothstep(.07,.082,x)*step(F,.03);c=mix(c,c*vec3(1.13,.76,.68),bl*.3);c=mix(c,c*vec3(1.05,1.02,.9),smoothstep(1.645,1.67,y)*.6);
vec2 e=vec2(x-.0315,y-1.6225+(x-.0315)*.06);c=mix(c,c*vec3(.84,.72,.72),front*exp(-pow(length(e*vec2(1.,1.35)+vec2(0.,.004))*48.,2.))*.5);
float bd=smoothstep(1.578,1.556,y+abs(x-.03)*.15)*smoothstep(-.012,.012,F)+exp(-pow((y-1.5685)*110.,2.))*smoothstep(.026,.018,x)*front;bd*=.3+.7*fract(vI*11.3);float st=gN(vF.xy*vec2(1500.,900.));c=mix(c,mix(c*vec3(.56,.58,.62),vec3(.05,.036,.028),smoothstep(.66,.95,st)*gf*.6),bd*.42);
float lid=.0047*(1.-pow(abs(e.x)/.0148,2.));float ew=front*step(abs(e.x),.0148)*smoothstep(lid+.0005,lid-.0006,abs(e.y));
vec2 ir=vec2(vB.x>0.?e.x:-e.x,e.y-.0006)+vec2(sin(vI*90.)*.0014,0.);float dI=length(ir);float ik=fract(vI*83.9+.37);vec3 ic=tk<.3||ik<.4?vec3(.075,.034,.015):ik<.62?vec3(.1,.115,.055):ik<.82?vec3(.07,.13,.17):vec3(.12,.135,.14);ic*=.55+1.1*gN(vec2(atan(ir.y,ir.x)*7.,dI*300.))*smoothstep(.001,.005,dI);
vec3 ey=mix(vec3(.44,.4,.36),vec3(.4,.24,.2),smoothstep(.007,.0145,abs(e.x))*.7);ey=mix(ey,ic,smoothstep(.0061,.0054,dI));ey*=mix(1.,.25,smoothstep(.0012,.0,abs(dI-.0058)));ey=mix(ey,vec3(.003),smoothstep(.0027,.0021,dI));ey*=.35+.65*smoothstep(-.0004,.0032,lid-e.y);c=mix(c,ey,ew);gr=mix(gr,-.82,ew);gSk=mix(1.,0.,step(.5,ew));gAO=mix(gAO,max(gAO,.8),ew);
c*=1.-.78*front*step(abs(e.x),.0162)*smoothstep(.0013,.0003,abs(e.y-lid-.0004));c=mix(c,vec3(.36,.17,.14),front*step(abs(e.x),.0145)*smoothstep(.0011,.0003,abs(e.y+lid+.0005))*.6);
float bt=fract(vI*41.7);float by=y-1.6418-.0032*cos((x-.036)*62.)+.001*sin(vI*50.),hs=gN(vec2(x*520.-y*300.,y*900.));float bw=front*smoothstep(.0036+.003*bt,.0012,abs(by+(x-.034)*(bt-.5)*.22)*(1.+max(0.,x-.04)*60.))*smoothstep(.0115,.0165,x)*smoothstep(.055,.046,x);float hk=fract(vI*17.9),ag=smoothstep(.55,.95,fract(vI*23.3));vec3 hr=hk<.3||tk<.2?vec3(.009,.007,.006):hk<.62?vec3(.035,.019,.01):hk<.8?vec3(.07,.038,.017):hk<.93?vec3(.2,.13,.055):vec3(.13,.042,.013);hr=mix(hr,vec3(.12,.115,.11),ag*.45);c=mix(c,hr*(.6+.8*hs),bw*(.7+.3*hs));
float my=1.5538,mw=.0238;float lp=front*smoothstep(mw,mw-.006,x)*smoothstep(.0078-.004*smoothstep(.004,.02,x),.0045-.003*smoothstep(.004,.02,x),abs(y-my+.0006));c=mix(c,c*vec3(.92,.6,.58)*vec3(1.02,.98,.98),lp*.8);gr=mix(gr,-.42,lp);c*=1.-.7*front*smoothstep(mw+.001,mw-.003,x)*smoothstep(.0011,.0003,abs(y-my));
// 나이 든 얼굴의 옅은 주름, 주근깨, 콧수염
float wr=smoothstep(.0018,.0002,abs(abs(y-1.6625)-.0045-.001*cos(x*60.)))*smoothstep(.045,.025,x)+smoothstep(.0028,.0002,abs(x-.0235-(1.578-y)*.42))*smoothstep(1.546,1.556,y)*smoothstep(1.584,1.574,y)*1.3+smoothstep(.0009,.0002,abs(abs(e.y)-(e.x-.0165)*.55))*smoothstep(.0165,.018,e.x)*smoothstep(.028,.022,e.x);c*=1.-.17*ag*min(wr,1.)*front;
float fk=step(.72,fract(vI*31.9))*step(.5,tk);c=mix(c,c*vec3(.72,.55,.45),fk*smoothstep(.7,.8,gN(vF.xy*620.))*exp(-pow(length(vec2(x-.022,y-1.6))*30.,2.))*front*.8);
float mu=step(.86,fract(vI*67.9+.21))*front*smoothstep(.0315,.027,x)*smoothstep(1.5572-x*.09,1.5588-x*.09,y)*smoothstep(1.5682-x*.2,1.5664-x*.2,y)*(1.-.5*smoothstep(.003,.0,x));float ms=gN(vec2(x*700.+y*260.,y*160.));c=mix(c,hr*(.55+.9*ms),mu*(.8+.2*ms));gr=mix(gr,0.,mu);
c=mix(c,vec3(.02,.008,.006),front*smoothstep(.0034,.0016,length(vec2(x-.0056,(y-1.5768)*1.15)))*.85);
gOil+=.14*front*(exp(-pow(x*60.,2.))*smoothstep(1.57,1.6,y)+smoothstep(1.645,1.665,y));
// 머리카락: 옆과 뒤를 짧게 깎은 모양
float hl=max(smoothstep(1.678,1.688,y+.004*n2)*smoothstep(.0,.04,F),smoothstep(.022,.006,F+.05*smoothstep(1.62,1.56,y)-(y-1.66)*.35+.006*n2)*smoothstep(1.545,1.575,y+F*.12));hl*=1.-smoothstep(.0745,.079,x)*step(1.575,y)*step(y,1.645)*step(-.035,F);float hstr=gN(vec2(vB.x*300.+vB.z*340.,y*70.));c=mix(c,hr*(.45+1.*hstr),hl*(.8+.2*n2)*.95);gSk=mix(gSk,0.,step(.5,hl));gr=mix(gr,-.15,hl);gOil*=1.-hl;}
else{gCv=.45;c*=mix(1.,.62,smoothstep(1.47,1.515,vB.y)*step(1.42,vB.y));c=mix(c,c*vec3(1.08,.82,.76),.15*n1);}
c=mix(c,vec3(.1,.072,.047),smoothstep(.45,1.,gN(nb*4.+vI*40.))*.2);}
else if(vB.y>1.655&&vColor.g>vColor.r*1.02&&vColor.g<vColor.r*2.2){float sc=smoothstep(.79,.84,gN(vec2(vB.x*90.+vB.z*40.,vB.y*230.)+vI*30.));c*=.78+.34*n1+.1*n2;c=mix(c,c*1.6,sc*.3*gf);c=mix(c,vec3(.13,.1,.06),smoothstep(.6,.8,gN(vB.xz*13.+vI*50.))*.35);gr=-.12;gh=0.;}
else{float w=sin(vB.x*900.+vB.z*900.)*sin(vB.y*900.);c*=.9+.16*n1+.06*n2+.07*w*smoothstep(1.5,.7,gD);float md=smoothstep(.62,.0,vB.y+(n1-.5)*.35);c=mix(c,vec3(.13,.1,.06)*(.7+.5*n2),md*.6);float fo=gN(vec2(vB.x*8.+vB.z*5.,vB.y*17.)+vI*9.);vec3 el=vec3(abs(vB.x)-.235,vB.y-1.125,vB.z+.09);float jk=exp(-pow((vB.y-.5)*6.5,2.))+exp(-pow((vB.y-.27)*13.,2.))+.8*exp(-pow((vB.y-1.045)*14.,2.))*step(abs(vB.x),.2)+exp(-dot(el,el)*95.)+.7*exp(-pow((vB.y-.86)*11.,2.))+.5*exp(-pow(length(vec2(abs(vB.x)-.16,vB.y-1.33))*11.,2.));jk=min(jk,1.)*step(vF.z,.5);float wq=gN(vB.xy*6.+vI*20.);float fd=1.-abs(2.*gN(vec2((vB.x+vB.z*.8)*6.+wq*1.5,vB.y*24.+wq*4.+abs(vB.x)*14.))-1.);float f2=1.-abs(2.*gN(vec2((vB.x-vB.z)*9.+wq,vB.y*6.+vB.x*8.))-1.);fd=smoothstep(.15,1.,fd);gh=(fo*.0045+fd*.0036*jk+f2*f2*.0008*(1.-jk)+n2*.0003)*gf*smoothstep(1.47,1.4,vB.y);c*=(.93+.1*fo)*(1.-.1*jk*(1.-fd));gAO=1.-.2*jk*(1.-fd);}
diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+gr,.06,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(hd)normal=normalize(mat3(vN0,vN1,vN2)*(hN.xyz*2.-1.));if(gD<14.)normal=gB(normal,gh);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=mix(vec3(gAO),vec3(1.),gSk>.5?vec3(.18,.04,.02):vec3(0.));reflectedLight.directDiffuse*=.82+.18*gAO;reflectedLight.directSpecular*=gAO;reflectedLight.indirectSpecular*=gAO;') }; MH.extensions = { derivatives: true } }
const dk = (q, m) => { const k = new T3.Color(q); return '#' + k.setRGB(min(1, k.r * m), min(1, k.g * m), min(1, k.b * m)).getHexString() }
const SKIN = '#b9876a', SKD = '#96654c'
const armRig = (b, c, wood = '#54371f') => { // 소총을 쥔 두 팔: 어깨는 가슴에, 손과 총은 팔 뼈에 붙는다
  const cd = dk(c, .88), arm = (s, e, h, w) => { const m = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)); const x = Math.sign(s[0]); b.loft([[x * .08, 1.41, .01, .014, .04, c, 1], [x * .1, 1.409, .009, .031, .057, c, 1], [x * .125, 1.405, .008, .045, .066, c, 1], [x * .15, 1.398, .007, .054, .071, c, 1], [x * .173, 1.385, .005, .06, .073, c, 1, 3, .15], [...m(s, e, .14), .064, .068, c, 1, 3, .4], [...m(s, e, .3), .066, .067, c, 1, 3, .7], [...m(s, e, .55), .06, .061, c, 1, 3, .9], [...m(s, e, .8), .053, .055, cd, 3], [...e, .055, .057, c, 3], [...m(e, h, .2), .052, .053, cd, 3], [...m(e, h, .55), .045, .046, c, 3], [...m(e, h, .78), .039, .041, c, 3], [...m(e, h, .82), .041, .043, cd, 3], [...m(e, h, .83), .026, .03, SKIN, 3], [...m(e, h, .95), .03, .034, SKIN, 3], [...h, .04, .043, SKIN, 3], [...w, .03, .035, SKD, 3]], { ref: V(0, .25, 1), n: b.n > 12 ? 1.6 : b.n > 9 ? 1.3 : .75 }) }
  arm([.19, 1.375, .005], [.29, 1.13, -.03], [.125, 1.225, -.27], [.09, 1.25, -.31]); arm([-.19, 1.375, .005], [-.215, 1.12, -.165], [.035, 1.225, -.45], [.075, 1.255, -.48])
  if (b.n > 9) { const fg = (P, w) => b.loft(P.map((p, i) => [...p, w * (i === P.length - 1 ? .8 : i ? 1 : 1.12), w * (i === P.length - 1 ? .8 : 1), i % 2 ? SKD : SKIN, 3]), { ref: V(0, 0, 1), n: .5, k: 2 })
    for (let i = 0; i < 4; i++) { const w = [.0088, .0092, .0088, .0076][i], z = -.421 - i * .0195, y = -.272 - i * .019; fg([[.07, 1.246, z], [.098, 1.2385, z - .003], [.126, 1.249, z - .005], [.1305, 1.273, z - .005], [.122, 1.291, z - .003]], w); fg([[.146, 1.243, y], [.12, 1.24, y - .002], [.093, 1.25, y - .004], [.0875, 1.272, y - .004], [.095, 1.289, y - .002]], w) }
    fg([[.055, 1.25, -.415], [.066, 1.265, -.44], [.0725, 1.286, -.466], [.076, 1.298, -.486]], .0098); fg([[.148, 1.25, -.262], [.153, 1.281, -.276], [.141, 1.307, -.294], [.118, 1.3165, -.308]], .0098) }
  const A = [.15, 1.3, -.02], B = [.02, 1.3, -1.12], g = (t, y, a, h, k) => [lerp(A[0], B[0], t), 1.285 + y, lerp(A[2], B[2], t), a, h, k, 3]
  b.loft([g(0, -.035, .02, .062, '#2b2c2b'), g(.015, -.035, .022, .064, wood), g(.14, -.018, .021, .045, wood), g(.22, -.004, .017, .026, wood), g(.26, 0, .023, .034, wood), g(.42, 0, .024, .034, wood), g(.7, .004, .019, .025, wood), g(.76, .006, .018, .022, '#2b2c2b'), g(.77, .012, .009, .009, '#262726'), g(1, .012, .008, .008, '#262726')], { n: .5, flat: 1, k: 3 })
  b.loft([g(.27, .034, .012, .013, '#2b2c2b'), g(.44, .034, .012, .013, '#2b2c2b')], { n: .4, flat: 1, k: 3 })
}
const soldier = (k, n) => {
  const [c, d, h, gt] = UN[k], en = k === 'DE', b = new Body(n), hi = n > 9, web = en ? '#26261f' : '#7f7650', bt = en ? '#211e19' : '#38281b'
  const ao = (y, t) => y > 1.3 ? 1 : y < 1.02 && y > .96 ? .8 : 1
  // 웃옷: 허리가 잘록하고 밑단이 퍼진다
  const T = [[0, en ? .77 : .86, 0, .17, .135, dk(c, .7), 0], [0, en ? .785 : .872, 0, en ? .2 : .196, .152, c, 0], [0, .9, 0, .19, .146, c, 0], [0, .955, 0, .173, .134, c, 0], [0, 1.0, 0, .152, .116, dk(c, .8), 0, 1, .3], [0, 1.055, 0, .172, .134, c, 0, 1, .6], [0, 1.12, 0, .182, .14, c, 1], [0, 1.24, -.004, .194, .143, c, 1], [0, 1.32, -.002, .2, .136, c, 1], [0, 1.385, .004, .186, .112, c, 1], [0, 1.422, .012, .128, .088, c, 1], [0, 1.445, .012, .074, .07, dk(c, .75), 1], [0, 1.475, .008, .068, .07, dk(c, 1.08), 1, 2, .4], [0, 1.48, .008, .056, .058, dk(c, .5), 1, 2, .5]]
  b.loft(T, { ao, sq: .86, dir: V(0, 1, 0), f: (t, r) => { const f = sin(t); return [1, hi && f > .985 && r[1] < 1.4 && r[1] > .8 ? dk(c, .72) : null, r[1] > 1.44 ? -max(0, f) * .026 : 0] } })
  b.loft([[0, .985, 0, .163, .127, dk(web, .7), 0], [0, .99, 0, .168, .132, web, 0], [0, 1.035, 0, .167, .131, web, 0], [0, 1.04, 0, .16, .125, dk(web, .7), 0]], { sq: .86, dir: V(0, 1, 0), flat: 1 })
  // 목과 머리: 앞은 -z. 눈두덩·볼·턱의 그늘은 색으로 넣는다
  const cap = k === 'FR', hair = '#4a3626'
  b.head(...(n > 9 ? n < 12 ? [26, 30] : LOW ? [40, 44] : [56, 60] : n > 5 ? [18, 20] : [8, 8]), k === 'FR')
  if (hi) {
    if (!cap) for (const x of [-1, 1]) { const Y = [[1.665, .026], [1.62, .031], [1.58, .036], [1.55, .042], [1.525, .052], [1.507, .064]], o = Y.map(([y, f]) => { let w = .1; for (let i = 0; i < 40; i++) w -= headF(w, y, f) * .8; return [x * (w + .0015), y, -f, .0022, .0068, '#3a2f22', 2] }); b.loft([...o, [x * .008, 1.4915, -.0725, .003, .0068, '#3a2f22', 2], [-x * .006, 1.4908, -.073, .003, .0068, '#3a2f22', 2]], { ref: V(1, 0, .4), n: .4, flat: 1, k: 4 }) } }
  // 철모와 베레
  const hd = dk(h, .55), H2 = (R, f) => b.loft(R.map(r => [0, r[0], r[3] || .004, r[1], r[2], r[4] || h, 2]), { dir: V(0, 1, 0), n: hi ? 2 : 1.3, flat: 1, f })
  if (cap) { H2([[1.672, .078, .1, .004, '#1d261e'], [1.676, .081, .103, .004, '#1d261e'], [1.692, .081, .103, .004, '#1d261e'], [1.695, .094, .112, .004], [1.702, .107, .122, .005], [1.714, .115, .13, .006], [1.729, .116, .13, .007], [1.743, .104, .117, .008], [1.754, .08, .092, .008], [1.76, .048, .058, .008], [1.763, .016, .02, .008]], (t, r) => [1 + (r[1] > 1.695 ? cos(t) * .16 : 0), null, r[1] > 1.695 ? -cos(t) * .028 : 0]); if (hi) b.loft([[-.045, 1.706, -.1005, .012, .004, '#b9b08e', 2], [-.045, 1.731, -.1055, .012, .004, '#b9b08e', 2]], { dir: V(0, 1, 0), n: .4, flat: 1 }) }
  else if (k === 'GB') H2([[1.668, .09, .11, .004, hd], [1.662, .15, .165, .004, hd], [1.664, .158, .173, .004], [1.671, .155, .17, .004], [1.688, .112, .132], [1.71, .104, .124], [1.74, .086, .104], [1.765, .052, .064], [1.775, .02, .025]])
  else if (en) H2([[1.64, .085, .106, .006, hd], [1.632, .122, .142, .01, hd], [1.637, .125, .145, .01], [1.668, .105, .127, .006], [1.7, .103, .124], [1.735, .092, .112], [1.765, .06, .075], [1.777, .022, .028]], (t, r) => [1, null, r[1] < 1.66 ? -max(0, .45 - sin(t)) * .036 + .008 : 0])
  else H2([[1.655, .085, .106, .004, hd], [1.646, .112, .136, .004, hd], [1.65, .115, .139, .004], [1.672, .107, .128], [1.705, .105, .125], [1.74, .092, .11], [1.77, .06, .074], [1.782, .022, .028]], (t, r) => [1 + (r[1] < 1.66 && sin(t) > .6 ? .06 : 0)])
  if (hi) { const c2 = dk(c, .9), c3 = dk(c, 1.06)
    for (const x of [-1, 1]) {
      b.loft([[x * .07, 1.468, .03, .006, .02, c3, 1], [x * .073, 1.468, -.015, .006, .021, c3, 1], [x * .06, 1.458, -.055, .007, .023, c3, 1], [x * .042, 1.437, -.088, .008, .024, c3, 1], [x * .034, 1.415, -.106, .006, .017, c3, 1], [x * .034, 1.4, -.113, .003, .006, c3, 1]], { ref: V(1, .35, -.35), n: .6, flat: 1, sq: .8 })
      b.loft([[x * .086, 1.225, -.1415, .042, .006, c2, 1], [x * .086, 1.232, -.144, .043, .008, c, 1], [x * .086, 1.3, -.143, .043, .008, c, 1], [x * .086, 1.306, -.142, .0445, .01, c2, 1], [x * .086, 1.33, -.135, .0445, .009, c3, 1], [x * .086, 1.334, -.131, .04, .005, c2, 1]].map(q => (q[2] += .012, q)), { dir: V(0, 1, 0), sq: .45, flat: 1, n: .8 })
      b.loft([[x * .075, 1.446, .008, .018, .005, c3, 1], [x * .12, 1.431, .008, .02, .006, c3, 1], [x * .165, 1.408, .006, .021, .006, c3, 1], [x * .18, 1.394, .006, .02, .004, c2, 1]], { ref: V(0, 0, 1), sq: .5, flat: 1, n: .6 }) }
    b.loft([[0, 1.045, -.122, .017, .006, c2, 0, 1, .6], [0, 1.14, -.1295, .017, .006, c3, 1], [0, 1.25, -.141, .017, .006, c3, 1], [0, 1.33, -.131, .017, .006, c3, 1], [0, 1.4, -.1, .015, .006, c3, 1], [0, 1.425, -.08, .01, .004, c2, 1]], { n: .5, flat: 1, sq: .5 })
    if (k !== 'GB' && k !== 'FR') for (const [y, z] of [[1.09, -.1325], [1.17, -.139], [1.26, -.1475], [1.34, -.1335]]) b.loft([[0, y - .007, z, .004, .003, '#4a4030', 1], [0, y, z - .001, .0072, .0036, '#5a4e3a', 1], [0, y + .007, z, .004, .003, '#4a4030', 1]], { dir: V(0, 1, 0), n: .5, flat: 1 }) }
  // 멜빵·주머니·배낭
  for (const x of [-1, 1]) {
    b.loft([[x * .075, 1.03, -.125, .02, .006, web, 0, 1, .5], [x * .08, 1.15, -.136, .02, .006, web, 1], [x * .085, 1.28, -.14, .02, .006, web, 1], [x * .088, 1.37, -.112, .02, .006, web, 1], [x * .085, 1.425, -.03, .02, .006, web, 1], [x * .08, 1.42, .06, .02, .006, web, 1], [x * .075, 1.36, .118, .02, .006, web, 1]], { n: .4, flat: 1, sq: .5, lo: 1 })
    if (hi) for (const [px, w] of en ? [[.065, .03], [.125, .028]] : [[.085, .042]]) b.loft([[x * px, .955, -.135 + px * .18, w * .92, .02, dk(web, .75), 0], [x * px, .962, -.14 + px * .18, w, .026, web, 0], [x * px, 1.04, -.142 + px * .18, w, .027, web, 0], [x * px, 1.045, -.142 + px * .18, w * 1.04, .029, dk(web, 1.1), 0], [x * px, 1.07, -.14 + px * .18, w * 1.02, .024, dk(web, 1.1), 0]], { dir: V(0, 1, 0), sq: .45, flat: 1, n: .8 })
  }
  const pk = en ? '#6b6549' : '#75704e'; if (en) { b.loft([[.06, .985, .165, .052, .052, '#4b5248', 0], [.06, .99, .165, .055, .055, '#4b5248', 0], [.06, .84, .17, .055, .055, '#4b5248', 0]].sort((a, b) => a[1] - b[1]), { dir: V(0, 1, 0), flat: 1 }); b.loft([[-.07, .84, .16, .07, .03, dk(pk, .7), 0], [-.07, .85, .16, .075, .035, pk, 0], [-.07, 1.0, .155, .072, .032, pk, 0]], { dir: V(0, 1, 0), sq: .5, flat: 1 }) }
  b.loft([[0, 1.06, .175, .115, .05, dk(pk, .65), 1], [0, 1.075, .18, .128, .062, pk, 1], [0, 1.2, .185, .132, .068, pk, 1], [0, 1.235, .186, .136, .072, dk(pk, .78), 1], [0, 1.245, .186, .138, .074, dk(pk, 1.08), 1], [0, 1.36, .178, .13, .064, dk(pk, 1.08), 1], [0, 1.385, .172, .11, .045, pk, 1]], { dir: V(0, 1, 0), sq: .5 })
  if (!en) b.loft([[-.16, 1.41, .165, .042, .042, dk(pk, .95), 1], [-.155, 1.41, .165, .047, .047, dk(pk, .9), 1], [.155, 1.41, .165, .047, .047, dk(pk, .9), 1], [.16, 1.41, .165, .042, .042, dk(pk, .95), 1]], { ref: V(0, 1, 0), n: .7 })
  armRig(b, c)
  // 다리: 무릎과 밑단에 천이 모인다
  for (const [x, t] of [[-.095, 4], [.095, 7]]) {
    const s = t + 1, f = t + 2, q = [x * .7, .95, 0, .07, .09, dk(d, .7), 0]
    b.loft([q, [x * .9, .89, 0, .086, .108, dk(d, .8), 0, t, .4], [x, .84, 0, .102, .117, d, 0, t, .85], [x, .74, -.004, .1, .112, d, t], [x, .63, -.007, .092, .104, d, t], [x, .555, -.01, .084, .096, d, t, s, .2], [x, .515, -.013, .085, .096, d, t, s, .4], [x, .475, -.01, .081, .091, d, t, s, .65], [x, .43, 0, .084, .091, d, t, s, .9], [x, .35, .01, .085, .094, d, s], [x, .285, .01, .083, .09, d, s], [x, .245, .008, .072, .077, dk(d, .85), s], [x, .238, .01, .057, .064, dk(gt, .8), s], [x, .2, .012, .057, .064, gt, s], [x, .14, .014, .053, .061, gt, s], [x, .095, .008, .056, .07, dk(gt, .85), s, f, .5]].map(r => r).reverse(), { dir: V(0, 1, 0) })
    b.loft([[x, .058, .086, .03, .038, bt, f], [x, .064, .076, .042, .056, bt, f], [x, .07, .03, .046, .068, bt, f], [x, .068, -.02, .048, .064, bt, f], [x, .054, -.075, .054, .05, bt, f], [x, .046, -.13, .055, .042, bt, f], [x, .042, -.165, .047, .036, bt, f], [x, .036, -.185, .03, .026, bt, f]], { dir: V(0, 0, -1), min: .002, flat: 1, sq: .8 }); if (hi) b.loft([[x, .003, -.015, .051, .102, '#15120e', f], [x, .02, -.015, .054, .107, '#15120e', f], [x, .027, -.015, .051, .103, '#1c1712', f]].map(q => [q[0], q[1], q[2] - .036, q[3], q[4] + .03, q[5], q[6]]), { dir: V(0, 1, 0), flat: 1, sq: .75 })
  }
  return b.geo()
}
const gear = k => GEO[k] || (GEO[k] = [soldier(k, 14), soldier(k, 6), soldier(k, 4), soldier(k, 10)])
const man = k => {
  const g = new T3.Group(), [u, v, far, mid] = gear(k), m = new T3.SkinnedMesh(u, MH), J = JO.map(([x, y, z, p]) => { const b = new T3.Bone(), q = JO[p] || [0, 0, 0]; b.position.set(x - q[0], y - q[1], z - q[2]); return b })
  JO.forEach((j, i) => { if (j[3] < 0) m.add(J[i]); else J[j[3]].add(J[i]) }); m.updateMatrixWorld(true); m.bind(new T3.Skeleton(J)); m.castShadow = true; m.frustumCulled = true; g.add(m); S.add(g); const i = MANS++; g.scale.setScalar(.945 + (i * 37 % 11) * .0108 + i * 1.3e-4)
  return { g, m, J, u, v, far, mid, wr: 0, wc: 0, wa: 0, id: i }
}
const suit = (o, k) => { [o.u, o.v, o.far, o.mid] = gear(k); o.m.geometry = o.u }
// 자세: 달리기(엉덩이·무릎·발목, 어깨 반대로 돌기), 무릎쏴, 서기, 쓰러짐. 디딘 발이 땅에 닿게 골반 높이를 맞춘다
const pose = (o, run, crouch, dt, fall = 0, aim = 0) => {
  const J = o.J, k = min(1, dt * 9), far = hypot(o.g.position.x - C.getWorldPosition(CW).x, o.g.position.z - CW.z); o.m.geometry = far < (LOW ? 4.5 : 6) ? o.u : far < (LOW ? 11 : 15) ? o.mid : far < 38 ? o.v : o.far; o.m.castShadow = far < 34
  o.ph = (o.ph ?? o.id * 1.7) + dt * (10.4 + o.id % 5 * .3) * (run || 0) + dt * .9 * (run ? 0 : 1) * 0; o.br = (o.br || o.id) + dt * 1.6; o.wr += ((run && !fall ? 1 : 0) - o.wr) * k; o.wc += ((crouch && !fall ? 1 : 0) - o.wc) * k; o.wa += ((crouch || aim ? 1 : 0) - o.wa) * k
  const r = o.wr, c = o.wc, s = max(0, 1 - r - c), p = o.ph; let up = -9
  for (const [i, a, q] of [[4, 0, 0], [7, PI, 1]]) {
    const w = p + a, S1 = sin(w), sw = max(0, cos(w + .35)), hR = .2 + .74 * S1, kR = -(.24 + 1.45 * sw ** 1.4), fR = -.55 * max(0, -S1) + .12 * max(0, S1)
    const wt = (o.id % 2 ? 1 : -1) * (.6 + .4 * sin(o.br * .23 + o.id)), ld = q ? wt : -wt, hC = q ? -.02 : 1.42, kC = q ? -1.52 : -1.42, fC = q ? -.5 : 0, hS = .05 + .09 * max(0, -ld) + (q ? -.03 : .04), kS = -.07 - .2 * max(0, -ld)
    let H1 = hR * r + hC * c + hS * s, K1 = kR * r + kC * c + kS * s, F1 = fR * r + fC * c + (-(hS + kS)) * s; if (fall) { H1 = lerp(H1, q ? -.12 : .5, fall); K1 = lerp(K1, q ? -.2 : -.95, fall); F1 = lerp(F1, -.7, fall) }
    J[i].rotation.set(H1, (q ? -1 : 1) * (.16 * s + .05 * r), (q ? 1 : -1) * (.012 * r + .085 * s + .1 * c * (q ? 0 : 1) + fall * (.12 + o.id % 3 * .06))); J[i + 1].rotation.x = K1; J[i + 2].rotation.x = F1
    up = max(up, .02 + .41 * cos(H1) + max(.39 * cos(H1 + K1) + .1, .075))
  }
  const sw2 = (o.id % 2 ? 1 : -1) * (.6 + .4 * sin(o.br * .23 + o.id)) * s * (1 - fall), tw = (o.id % 3 - 1) * fall
  J[0].position.y = lerp(up + .045 * abs(cos(p + .3)) * r, .92, fall); J[0].position.x = sw2 * .022; J[0].rotation.set(-.12 * r, sin(p) * .15 * r + .06 * sw2, sin(p) * .035 * r - .045 * sw2 + tw * .3); J[1].rotation.set(-.22 * r - .1 * c - .035 * s + sin(o.br) * .014, -sin(p) * .32 * r - .1 * sw2 + (fall ? .25 * fall + tw * .5 : 0), sin(p) * .03 * r + .06 * sw2)
  J[2].rotation.set(.24 * r + .02 * c - .06 * o.wa + fall * .5, sin(p) * .16 * r + sin(o.br * .37 + o.id) * .3 * (s + r * .25) * (1 - o.wa), fall * .4); const low = 1 - o.wa
  J[3].rotation.set((-.3 + sin(p * 2 - .7) * .075 * r) * low + sin(o.br - .5) * .014 + fall * (1.2 + tw * .3), (.5 * (.6 + .4 * r) + sin(p - .5) * .07 * r) * low, (-.12 + cos(p - .4) * .05 * r) * low + tw * .3); J[3].position.y = .3 + sin(p * 2 - .9) * .012 * r + sin(o.br) * .003
}

const at = H
const rope = x => { const w = new B(); let a = V(x, H(x, 9) + .1, 8.2); for (let z = 7.6; z >= -1.4; z -= .3) { const b = V(x, H(x, z) + .35, z + .35), m = a.clone().add(b).multiplyScalar(.5), l = a.distanceTo(b); w.o.compose(m, new T3.Quaternion().setFromUnitVectors(V(0, 1, 0), b.clone().sub(a).normalize()), V(1, 1, 1)); w.cyl(.04, .04, l * 1.03, '#d8c89c', 0, 0, 0, 0, 0, 0, 5); a = b } return w.mesh() }
// ── 상태 ──
const P = { x: 0, y: 0, z: 0, yaw: 0, pit: 0, vx: 0, vz: 0, eye: 1.65, hp: 100, cr: false, aim: false, mag: NG.mag, gr: 4, rl: 0, cd: 0, hurtT: 9, bob: 0, st: 0, safe: false }
let G = {}, shake = 0, kick = 0, mode = 'title', hold = 0, fireHeld = false, acting = false
const SQ = [], EN = [], NADE = [], SHELL = []
for (let i = 0; i < 29; i++) SQ.push(Object.assign(man('GB'), { i }))
for (let i = 0; i < 19; i++) EN.push(man('DE'))
const BOAT = new T3.Group(), RAMP = new T3.Group(), HULL = [0, 1].map(k => [craft(new B(), 0, k).mesh(MT, BOAT), rampB(new B(), k).mesh(MT, RAMP)]); S.add(BOAT); RAMP.position.set(0, .1, -4.5); BOAT.add(RAMP); const SIDE = [-10, 10].map(x => { const b = BOAT.clone(); b.userData.x = x; S.add(b); return b })
const hull = () => { for (const b of [BOAT, ...SIDE]) for (const q of [b, b.children[2]]) for (const k of [0, 1]) q.children[k].visible = !!k === !US } // 미국은 LCVP, 나머지는 LCA
const TANK = new T3.Group(); tankB(new B()).mesh(MT, TANK); S.add(TANK); const TC = [999, 999, 2.1, 9], TO = [999, 999, 2.4]; COV.push(TC); OB.push(TO)
const tankAt = (x, z, r) => { TC[0] = TO[0] = x; TC[1] = TO[1] = z; const y = H(x, z); TC[3] = y + 2.5; TANK.position.set(x, y - .05, z); TANK.rotation.y = r }
const TUBE = new B().cyl(.05, .05, 1.7, '#5e6340', 0, .06, -.14, 0, 0, PI / 2).cyl(.05, .05, 1.7, '#5e6340', 0, .06, 0, 0, 0, PI / 2).cyl(.05, .05, 1.7, '#5e6340', 0, .16, -.07, 0, 0, PI / 2).mesh(); const TP = [6.5, 3.2]
const nadeG = new B().ball(.07, '#4a5033', 0, 0, 0).geo()
// 손에 든 M1 개런드
const GUN = new T3.Group(); C.add(GUN)
function setGun() {
  if (gunM) { GUN.remove(gunM); gunM.geometry.dispose() } const gunB = new B(), sl = UN[NC][0]; { const w = '#46301c', w2 = '#3a2716', st = new Body(14), hg = new Body(12), rc = new Body(12), A = V(1, 0, 0)
    st.loft([[0, -.112, .462, .019, .064, w2], [0, -.11, .455, .021, .067, w], [0, -.098, .36, .0215, .06, w], [0, -.077, .25, .021, .048, w], [0, -.052, .165, .0195, .031, w], [0, -.04, .115, .02, .026, w], [0, -.034, .07, .0235, .031, w], [0, -.03, -.04, .0245, .032, w], [0, -.028, -.2, .0225, .028, w], [0, -.025, -.34, .02, .025, w], [0, -.02, -.47, .018, .021, w], [0, -.018, -.49, .015, .017, w2]].reverse(), { ref: A, sq: .85, flat: 1 })
    hg.loft([[0, .001, -.12, .017, .017, w], [0, .002, -.3, .0165, .0155, w], [0, .002, -.475, .0145, .0135, w]].reverse(), { ref: A, flat: 1 })
    rc.loft([[0, -.01, .128, .005, .006, '#2b2c2b'], [0, -.006, .118, .011, .011, '#2b2c2b'], [0, 0, .085, .0145, .0145, '#2b2c2b'], [0, .003, .05, .0165, .017, '#2b2c2b'], [0, .003, -.1, .0165, .016, '#2b2c2b'], [0, .003, -.125, .014, .014, '#2b2c2b']].reverse(), { ref: A, flat: 1 })
    gunB.body(st, 1).body(hg, 1).body(rc, 12); for (const z of [-.3, -.468]) gunB.cyl(.0235, .0235, .014, '#262726', 0, -.012, z, PI / 2, 0, 0, 14)
    gunB.add(new T3.TorusGeometry(.024, .003, 6, 14), '#2b2c2b', 0, -.082, .09, 0, PI / 2).cyl(.003, .003, .026, '#1c1c1b', 0, -.078, .088, .3, 0, 0, 6).box(.03, .012, .2, '#2b2c2b', 0, -.114, .455, PI / 2 - .02, 0, 0); if (!US) gunB.box(.024, DE ? .02 : .06, .085, '#2b2c2b', 0, DE ? -.066 : -.085, .015) }
  gunB.cyl(.0095, .0095, .34, '#262726', 0, .006, -.64, PI / 2).cyl(.007, .007, .16, '#2b2c2b', 0, -.012, -.56, PI / 2).box(.0035, .036, .006, '#111', 0, .032, -.77).box(.003, .03, .01, '#1c1c1b', -.012, .038, -.77).box(.003, .03, .01, '#1c1c1b', .012, .038, -.77).box(.026, .01, .012, '#1c1c1b', 0, .02, -.77);
  if (DE) gunB.box(.006, .02, .012, '#1c1c1b', -.008, .036, -.12).box(.006, .02, .012, '#1c1c1b', .008, .036, -.12).box(.024, .02, .07, '#1c1c1b', 0, .022, -.12); else gunB.add(new T3.TorusGeometry(.0088, .0022, 8, 20), '#1c1c1b', 0, .05, .1).box(.012, .024, .012, '#1c1c1b', 0, .029, .1);
  if (NG.bolt) gunB.cyl(.006, .006, .05, '#3a3b3a', .04, .004, .1, 0, 0, PI / 2 - .5).ball(.0085, '#3a3b3a', .062, -.008, .1); gunB.box(.02, .03, .05, '#2b2c2b', .026, .012, .02)
{ // 총을 쥔 손과 소매
  const q = new Body(16), c2 = dk(sl, .87), sk = '#b98c6c', sd = '#a3755a', F = V(0, 1, 0)
  q.loft([[-.2, -.36, .3, .066, .066, sl], [-.15, -.265, .13, .06, .06, sl], [-.12, -.215, .04, .058, .057, c2], [-.095, -.175, -.03, .054, .053, sl], [-.07, -.14, -.095, .049, .048, c2], [-.056, -.12, -.13, .047, .046, sl], [-.05, -.112, -.146, .048, .047, c2], [-.049, -.111, -.148, .034, .033, c2]], { ref: F })
  q.loft([[-.052, -.115, -.14, .026, .03, sd], [-.04, -.098, -.175, .025, .031, sk], [-.026, -.078, -.215, .024, .04, sk], [-.012, -.066, -.255, .022, .044, sk], [-.002, -.062, -.29, .018, .036, sk]], { ref: F, flat: 1 })
  for (let i = 0; i < 4; i++) { const z = -.222 - i * .0225, r = i === 3 ? .0095 : .0112; q.loft([[-.004, -.068, z, r, r, sk], [.02, -.064, z - .003, r, r, sk], [.0315, -.046, z - .005, r, r, sd], [.032, -.026, z - .005, r * .95, r * .95, sk], [.027, -.012, z - .004, r * .8, r * .8, sk]], { ref: V(0, 0, 1), n: .6, flat: 1 }) }
  q.loft([[-.034, -.08, -.215, .0125, .0125, sk], [-.036, -.062, -.245, .0115, .0115, sk], [-.034, -.048, -.278, .0105, .0105, sd], [-.03, -.04, -.302, .008, .008, sk]], { ref: V(0, 0, 1), n: .6, flat: 1 })
  q.loft([[.13, -.36, .62, .07, .07, sl], [.095, -.25, .45, .063, .063, sl], [.075, -.2, .37, .06, .058, c2], [.055, -.155, .3, .054, .053, sl], [.044, -.13, .262, .05, .05, c2], [.04, -.12, .247, .049, .049, sl], [.039, -.118, .245, .034, .034, c2]], { ref: F })
  q.loft([[.041, -.121, .255, .027, .03, sd], [.036, -.1, .225, .026, .032, sk], [.028, -.078, .19, .038, .024, sk], [.02, -.066, .16, .036, .022, sk], [.014, -.06, .14, .026, .018, sk]], { ref: F, flat: 1 })
  for (let i = 0; i < 3; i++) { const y = -.05 - i * .021; q.loft([[.03, y, .165, .0112, .0112, sk], [.034, y - .002, .135, .0112, .0112, sd], [.018, y - .003, .112, .0105, .0105, sk], [-.006, y - .003, .108, .009, .009, sk]], { ref: F, n: .6, flat: 1 }) }
  q.loft([[.034, -.055, .185, .0125, .0125, sk], [.031, -.03, .16, .0115, .0115, sk], [.029, -.018, .132, .0105, .0105, sd], [.028, -.014, .11, .008, .008, sk]], { ref: V(0, 0, 1), n: .6, flat: 1 })
  gunB.body(q, -1)
}
gunM = gunB.mesh(MV, GUN); gunM.castShadow = false; gunM.receiveShadow = false
}
let gunM = null; setGun()
const fl = new T3.Mesh(new T3.PlaneGeometry(.34, .34), new T3.MeshBasicMaterial({ transparent: true, blending: T3.AdditiveBlending, depthWrite: false, fog: false, map: new T3.CanvasTexture(cv(64, g => { const q = g.createRadialGradient(32, 32, 1, 32, 32, 31); q.addColorStop(0, '#fff'); q.addColorStop(.3, '#fc7'); q.addColorStop(1, '#0000'); g.fillStyle = q; g.fillRect(0, 0, 64, 64) })) })); fl.position.set(0, .006, -.86); fl.visible = false; GUN.add(fl)
const fL = new T3.PointLight(0xffb060, 0, 14); C.add(fL); fL.position.set(0, 0, -1)
const mgF = NEST.map(n => { const m = new T3.Mesh(fl.geometry, fl.material); m.scale.setScalar(5); m.position.copy(n.gun); m.visible = false; S.add(m); return m })
W.p = W.n = W.c = null

// 선이 네모(집)에 처음 닿는 곳(0~1, 안 닿으면 9)
function boxHit(x, y, z, dx, dy, dz, q) { let a = 0, b = 1; for (const [o, d, l, h] of [[x, dx, q[0], q[1]], [z, dz, q[2], q[3]], [y, dy, -9, q[4]]]) { if (abs(d) < 1e-6) { if (o < l || o > h) return 9; continue } let u = (l - o) / d, v = (h - o) / d; if (u > v) [u, v] = [v, u]; a = max(a, u); b = min(b, v); if (a > b) return 9 } return a }
// 두 점 사이가 땅이나 엄폐물에 막혔는가
function blocked(a, b, skip) {
  const dx = b.x - a.x, dy = b.y - a.y, dz = b.z - a.z, n = 22
  for (let i = 1; i < n; i++) { const t = i / n; if (at(a.x + dx * t, a.z + dz * t) > a.y + dy * t + .05) return true }
  if (a.z * b.z < 0) { const t = (.5 - a.z) / dz, x = a.x + dx * t; if (t > 0 && t < 1 && abs(x) > 3.6 && x < 62 && a.y + dy * t < at(x, .5) + 1) return true }
  for (const q of BX) if (boxHit(a.x, a.y, a.z, dx, dy, dz, q) < 1) return true
  const l2 = dx * dx + dz * dz
  for (const c of COV) { if (skip && c[0] === skip.x && c[1] === skip.z) continue; const t = ((c[0] - a.x) * dx + (c[1] - a.z) * dz) / l2; if (t <= 0 || t >= 1) continue; if (hypot(a.x + dx * t - c[0], a.z + dz * t - c[1]) < c[2] && a.y + dy * t < c[3]) return true }
  return false
}
const pv = V(0, 0, 0), chest = () => pv.set(P.x, P.y + P.eye - .22, P.z)

const HK = [], SMOKE = [], DPOS = [[-12.2, -16.6], [-9.8, -16.4], [8.8, -16.4], [11.3, -16.6], [-6, -15.4], [-3, -15.2], [3.2, -15.3], [6, -15.6], [-16.4, -15.8], [15.6, -15.8], [-19.5, -16.4], [19, -16.3], [-15.5, -23], [-17, -24.4], [16.5, -24], [-7, -21.5], [7.5, -21.8], [-2.5, -22.5], [2.8, -23]].map(([x, z]) => ({ x, z, y: at(x, z) }))
function reset() {
  const b0 = US ? 130 : 190, b1 = US ? 45 : 104, bx = US ? 92 : 0
  G = { b0, b1, bx, climb: false, guns: [0, 0], stage: 0, t: 0, bt: 0, boat: b0, said: 0, blown: false, fuse: 0, deaths: 0, downs: 0, over: false, cp: null, clock: 0 }
  Object.assign(P, { x: bx + .6, z: b0 + 3, yaw: 0, pit: 0, vx: 0, vz: 0, hp: 100, cr: false, aim: false, mag: NG.mag, gr: 4, rl: 0, cd: 0, hurtT: 9 })
  NEST.forEach((n, i) => Object.assign(n, { t: 3 + i * 2.2, on: false, sup: 0, dead: false, n: 0 })); SHELL.length = 0; for (const n of NADE) S.remove(n.m); NADE.length = 0
  SQ.forEach((s, i) => { const b = i < 11 ? 0 : i < 20 ? 1 : 2, q = b ? (i - 11) % 9 : i, o = [0, -10, 10][b]; Object.assign(s, { bx: bx + o + [-1, 0, 1][q % 3], bz: -3.4 + floor(q / 3) * 1.5, dead: false, gone: false, x: 0, z: 0, tx: 0, tz: 0, w: US ? .05 + floor(q / 3) * .16 : NC === 'GB' ? .2 + q * .42 : .25 + q * .22, run: 0, out: false, fall: 0 }); s.g.visible = true }) // 미국은 한꺼번에, 영국은 줄지어 내린다
  SQ[10].bx = bx - 1; SQ[9].bx = bx - .3; SQ[9].bz = 1.4; SQ[10].bz = 1.6
  EN.forEach((e, i) => { const q = (DE ? DPOS : US ? PITU : FR ? SEN : PIT)[i]; Object.assign(e, { rush: false, gone: false, w: 0 }); if (!q) { e.dead = true; e.fall = 1; e.y = -90; e.g.visible = false; return } Object.assign(e, q); e.dead = false; e.fall = 0; e.up = random() < .5; e.t = rr(1, 3); e.sh = rr(1, 4); e.g.position.set(e.x, DE ? e.y : e.y - .1, e.z); e.g.rotation.set(0, PI, 0); e.g.visible = true })
  for (const h of HK) S.remove(h); HK.length = 0; SMOKE.length = 0; G.sm = 2; G.bc = 0; G.hk = null
  GAPW.visible = true; TUBE.visible = true; TUBE.position.set(TP[0], at(...TP), TP[1]); RAMP.rotation.x = 0; P.y = at(P.x, P.z)
  NEST[0].dead = NEST[1].dead = US || FR; NEST[2].dead = !FR; NEST[3].dead = !US; if (US) TUBE.visible = false; G.fire = false; G.ph = 3; TC[0] = TC[1] = TO[0] = TO[1] = 999; TANK.position.y = -50; FIRES.length = 6; ruin(false); LINE.visible = true; SATCH.visible = false
  hull(); SQ.forEach(s => suit(s, DE ? 'GB' : NC))
  if (DE) { Object.assign(G, { stage: 11, boat: 104, left: 120, br: 0, cp: { stage: 11, x: 0, z: -17 } }); Object.assign(P, { x: 0, z: -17, yaw: PI, pit: -.03 }); P.y = at(0, -17); RAMP.rotation.x = -1.78; TUBE.visible = false; SQ.forEach(spawn) }
  if (FR) { // 새벽, 마을 뒤편에서 세 명과 함께 시작한다
    Object.assign(G, { stage: 31, boat: 104, al: 0, cut: false, rn: 0, rs: 0, tr: [], cp: { stage: 31, x: 35, z: -73.5 } }); Object.assign(P, { x: 35, z: -73.5, yaw: PI / 2, cr: true, eye: .95 }); P.y = at(P.x, P.z); RAMP.rotation.x = -1.78; TUBE.visible = false
    SQ.forEach((s, i) => { if (i > 2) { s.dead = s.gone = true; s.g.visible = false } else Object.assign(s, { out: true, x: 36.6 + i * 1.3, z: -73 - i % 2 * 1.4, sh: 2 }) }); EN.forEach(e => Object.assign(e, { sus: 0, hunt: false, via: null, k: 0, wt: rr(1, 3), face: PI })); btns()
  }
  hud()
}
const spawn = s => { s.x = s.tx = rr(-32, 32); s.z = rr(90, 98); s.tz = rr(76, 86); s.dead = false; s.fall = s.w = 0; s.out = true; s.g.rotation.set(0, 0, 0) }
const say = (k, d = 2.8) => { const e = $('#say'); e.textContent = X.y[k] || k; e.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => { e.style.opacity = 0 }, d * 1000) }
const stage = n => { G.stage = n; if (n === 1 || n === 2 || n === 5 || n === 6 || n > 20 && n !== 35) G.cp = { stage: n, x: P.x, z: n === 1 || n === 21 ? G.b1 - 7 : P.z }; hud() }
// 플레이어를 넣은 인원. 연합군은 SQ 앞쪽 TOT-1명만 분대이고, 나머지는 같은 배를 탄 다른 병력이라 세지 않는다
const TOT = () => DE ? 20 : FR ? 4 : US ? 7 : 11, pool = () => DE ? EN : SQ.slice(0, TOT() - 1), alive = () => pool().filter(s => !s.dead).length
const slowLoss = () => alive() / (TOT() - 1) * (NC === 'GB' ? .7 : 1) // 영국은 시간 압박이 없게 동료가 천천히 쓰러진다
const canS = () => NC === 'GB' && G.sm > 0 && G.stage > 0 && G.stage < 6, canB = () => NC === 'GB' && G.stage > 0 && G.stage < 6 && G.clock > (G.bc || 0) && NEST.some(n => n.i < 2 && !n.dead) && alive() > 0
let hs = ''; const DN = () => NEST.filter(n => n.i < 2 && n.dead).length, ceilL = () => G.stage === 11 ? Math.ceil(G.left) : 0
function hud() {
  const k = [NC, G.guns.join(), ceilL(), G.br, G.downs, G.stage, P.mag, P.rl > 0, P.gr, alive(), L, DN(), canS(), canB(), G.sm].join(); if (k === hs) return; hs = k
  const o = $('#obj'); o.textContent = DE ? X.o[G.stage] + (G.stage === 11 ? ` (${mmss(ceilL())})` : '') : X.o[G.stage] + (G.stage === 5 ? ` (${DN()}/2)` : G.stage === 24 ? ` (${G.guns[0] + G.guns[1]}/2)` : ''); const s = document.createElement('small'); s.textContent = X.s[G.stage]; o.append(s)
  const a = $('#ammo'); a.textContent = P.rl > 0 && !NG.one ? '…' : P.mag; const m = document.createElement('small'); m.textContent = `${P.rl > 0 ? X.reload : P.mag ? NG.gun : X.empty} · ${X.gren} ${P.gr}` + (NC === 'GB' ? ` · ${X.smk} ${G.sm}` : '') + (TOUCH || NC !== 'GB' ? '' : (canS() ? ` [F] ${X.S}` : '') + (canB() ? ` [Q] ${X.B}` : '')); a.append(m); $('#bS').classList.toggle('off', !canS()); $('#bB').classList.toggle('off', !canB())
  $('#life span').textContent = X.hp + ` · ${X.squad} ${alive() + 1}/${TOT()}`
}
// ── 쏘기·던지기 ──
const dir = V(0, 0, 0), eye = V(0, 0, 0), tv = V(0, 0, 0)
function fire() {
  if (NG.one && P.mag) P.rl = 0; if (P.cd > 0 || P.rl > 0 || G.stage < 1 || G.climb) return
  if (!P.mag) { sfx.click(); P.cd = .3; reload(); return }
  P.mag--; P.cd = NG.cd; sfx.shot(); noise(P.x, P.z, 45); if (NG.bolt) sfx.bolt(); else if (!P.mag) sfx.ping()
  const sp = (P.aim ? .002 : .016 + hypot(P.vx, P.vz) * .003) * (NG.sp || 1); C.getWorldDirection(dir); dir.x += rr(-sp, sp); dir.y += rr(-sp, sp); dir.z += rr(-sp, sp); dir.normalize(); C.getWorldPosition(eye)
  kick = 1; P.pit += P.aim ? .009 : .016; fl.visible = true; fl.rotation.z = rr(0, 6); fl.t = .045; fL.intensity = 2.2
  let best = 260, hit = null
  for (let d = 1; d < best; d += .5) if (at(eye.x + dir.x * d, eye.z + dir.z * d) > eye.y + dir.y * d) { best = d; break }
  for (const q of BX) { const t = boxHit(eye.x, eye.y, eye.z, dir.x * 260, dir.y * 260, dir.z * 260, q) * 260; if (t < best) best = t }
  const near = (x, y, z, r) => { tv.set(x - eye.x, y - eye.y, z - eye.z); const d = tv.dot(dir); return d > 0 && d < best + 1 && tv.addScaledVector(dir, -d).length() < r ? d : 0 }
  if (DE) for (const q of SQ) if (!q.dead) { const h = q.g.position.y, k = q.run ? 0 : -.42, d = near(q.x, h + 1.15 + k, q.z, .42) || near(q.x, h + 1.6 + k, q.z, .3); if (d && d < best) { best = d; hit = q } }
  if (!DE) for (const e of EN) if (!e.dead) { const h = e.g.position.y, d = near(e.x, h + 1.25, e.z, .36) || near(e.x, h + 1.6, e.z, .26); if (d && d < best && h + 1.5 > e.y + .5) { best = d; hit = e } }
  if (!DE) for (const n of NEST) if (!n.dead && (n.i !== 2 || FR)) { const d = near(n.gun.x, n.gun.y, n.gun.z, 1); if (d && d < best) { best = d; hit = n } }
  tv.copy(eye).addScaledVector(dir, best)
  if (best < 255) for (let i = 0; i < 4; i++) puff(tv.x, tv.y, tv.z, rr(-.6, .6), rr(.8, 2.4), rr(-.6, .6), rr(.3, .7), .1, .6, tv.y < .1 && tv.z > 86 ? WAT : SAND, .7, 5)
  if (hit && DE) hit.w = 0; if (hit && hit.gun) { if (hit.sup <= 0 && G.stage < 5) say('sup', 1.8); hit.sup = max(hit.sup, 4.5); hit.on = false; mark() } else if (hit) { hit.dead = true; G.downs++; mark() }
}
const mark = () => { $('#x').style.filter = 'invert(1) sepia(1) saturate(9) hue-rotate(-40deg)'; setTimeout(() => { $('#x').style.filter = '' }, 130) }
const reload = () => { if (P.rl > 0 || P.mag === NG.mag || G.stage < 1) return; P.rl = NG.one ? .34 : 1.7; P.aim = false; sfx.clip(); btns() }
function toss() {
  if (P.gr < 1 || P.cd > 0 || G.stage < 1 || G.climb) return; P.gr--; P.cd = .6; C.getWorldDirection(dir); C.getWorldPosition(eye)
  const m = new T3.Mesh(nadeG, MT); m.castShadow = true; S.add(m); NADE.push({ m, p: eye.clone().addScaledVector(dir, .5), v: dir.clone().multiplyScalar(15).add(V(P.vx * .5, 4.2, P.vz * .5)), t: 2.3 }); sfx.clip()
}
function killNest(n) { if (n.dead || n.i === 2) return; if (n.i === 3) { n.dead = true; n.on = false; boom(n.x, n.z, 1.2, n.y + 1); FIRES[7] = [n.x, n.z, 1.6, n.y + 2]; say('mg1'); return } n.dead = true; n.on = false; boom(n.x, n.z + 1, 1.2, n.y + 1); FIRES[6 + n.i] = [n.x, n.z, 1.6, n.y + 2]; const k = DN(); say(k > 1 ? 'n2' : 'n1'); if (k > 1 && G.stage === 5) stage(6); else hud() }
function hurt(d) { if (mode !== 'play' || G.god || G.clock < (G.calm || 0)) return; P.hp -= d; P.hurtT = 0; sfx.hurt(); shake = max(shake, .5); if (navigator.vibrate) navigator.vibrate(40); if (P.hp <= 0) die() }
function die() { G.deaths++; if (!alive()) { win(true); return } mode = 'dead'; $('#dI').textContent = X.left(alive()) + ' ' + (DE ? X.deadD : FR ? X.deadF : X.deadI); release(); show('#mD') }
function revive() { const m = pool().filter(q => !q.dead).sort((a, b) => hypot(b.x - P.x, b.z - P.z) - hypot(a.x - P.x, a.z - P.z)).pop(); if (m) { m.dead = m.gone = true; m.g.visible = false } G.climb = false; G.calm = G.clock + 3.5; const c = G.cp || { stage: 1, x: 0, z: 97 }; Object.assign(P, { x: c.x, z: c.z, hp: 100, vx: 0, vz: 0, mag: NG.mag, gr: max(P.gr, 2), rl: 0, cr: c.stage > 1, hurtT: 9, pit: 0, yaw: DE && c.stage === 11 ? PI : FR ? c.stage > 35 ? PI : PI / 2 : 0 }); if (FR) quietAll(); if (G.stage < 5 && G.stage > c.stage) { G.stage = c.stage; G.fuse = 0; TUBE.visible = true; TUBE.position.set(TP[0], at(...TP), TP[1]) } NEST.forEach((n, i) => { n.on = false; n.t = .3 }); G.fire = false; G.ph = 3; play() }

// ── 화면 넘기기 ──
const show = id => { document.querySelectorAll('.m,#mT').forEach(m => m.classList.toggle('on', '#' + m.id === id)); document.body.classList.toggle('play', !id); if (id) release() }
const release = () => { if (document.pointerLockElement) document.exitPointerLock(); K.clear(); jx = jy = 0; jid = lid = null; fireHeld = acting = false; $('#joy b').style.transform = '' }
const lock = () => { if (!TOUCH && document.body.requestPointerLock) { const p = document.body.requestPointerLock(); if (p && p.catch) p.catch(() => {}) } }
const play = () => { mode = 'play'; show(null); lock(); btns(); hs = ''; hud() }
const pause = () => { if (mode === 'play') { mode = 'pause'; show('#mP') } }
const begin = () => { sfx.init(); if (TOUCH && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); $('#fade').style.opacity = 1; setTimeout(() => { reset(); play(); $('#fade').style.opacity = 0; if (!DE) say(US ? 'u1' : FR ? 'f1' : 'b1', 4) }, 600) }
const mmss = t => `${floor(t / 60)}:${String(floor(t % 60)).padStart(2, '0')}`
function win(lost) { mode = 'end'; G.lost = !!lost; const bk = 'best_' + NC, b = min(+store.get(bk) || 1e9, G.clock); if (!DE && !lost) store.set(bk, b); $('#eT').textContent = lost ? DE ? X.loseD : X.lose : X.win[NC]; $('#eH').textContent = X.hd[NC]; $('#eI').textContent = DE ? X.resD(mmss(G.clock), G.downs, G.deaths) : X.res(mmss(G.clock), lost ? 0 : alive() + 1, TOT(), G.deaths) + ` · ${X.best} ${mmss(b)}`; setTimeout(() => show('#mE'), 3200); document.body.classList.remove('play'); release() }
function paint() {
  X = TX[L] || TX.en; document.documentElement.lang = L
  for (const [q, v] of Object.entries({ '#lg': X.lang, '#sd': sound ? X.son : X.soff, '#pV': VER + ' · Studio Safehouse', '#pT': X.pause, '#pH': TOUCH ? X.tch : X.keys, '#pS': X.sens, '#pG': X.resume, '#pR': X.restart, '#dT': X.dead, '#dI': DE ? X.deadD : FR ? X.deadF : X.deadI, '#dG': X.again, '#eG': X.re, '#bF': X.F, '#bA': X.A, '#bR': X.R, '#bC': X.C, '#bG': X.G, '#bS': X.S, '#bB': X.B })) $(q).textContent = v
  for (const k in NA) { const b = $('#n' + k); b.children[1].textContent = X.n[k][3] || X.n[k][0]; b.setAttribute('aria-label', X.n[k].slice(0, 3).join('. ')) }
  $('#sens').value = sens; hs = ''
}
const btns = () => { $('#bA').classList.toggle('on', P.aim); $('#bC').classList.toggle('on', P.cr) }

// ── 조작 ──
const K = new Set(); let jx = 0, jy = 0, jid = null, lid = null, lx = 0, ly = 0, j0 = [0, 0]
const look = (dx, dy, k) => { const s = k * sens * (P.aim ? .5 : 1); P.yaw -= dx * s; P.pit = clamp(P.pit - dy * s, -1.35, 1.35) }
const tog = k => { P[k] = !P[k]; if (k === 'aim' && P.rl > 0) P.aim = false; btns() }
addEventListener('keydown', e => { if (mode !== 'play') return; if (e.repeat) return; K.add(e.code); if (e.code === 'KeyR') reload(); if (e.code === 'KeyC' || e.code === 'ControlLeft') tog('cr'); if (e.code === 'KeyG') toss(); if (e.code === 'KeyF') smoke(); if (e.code === 'KeyQ') cover(); if (e.code === 'KeyE') acting = true; if (e.code === 'KeyP') pause(); if (/Space|Arrow/.test(e.code)) e.preventDefault() })
addEventListener('keyup', e => { K.delete(e.code); if (e.code === 'KeyE') acting = false })
document.addEventListener('mousemove', e => { if (document.pointerLockElement && mode === 'play') look(e.movementX, e.movementY, .0022) })
document.addEventListener('mousedown', e => { if (TOUCH || mode !== 'play' || e.target.id === 'pau') return; if (!document.pointerLockElement) { lock(); return } if (e.button === 0) fireHeld = true; if (e.button === 2) { P.aim = P.rl <= 0; btns() } })
document.addEventListener('mouseup', e => { if (TOUCH) return; if (e.button === 0) fireHeld = false; if (e.button === 2) { P.aim = false; btns() } })
document.addEventListener('contextmenu', e => e.preventDefault())
document.addEventListener('pointerlockchange', () => { if (!document.pointerLockElement && !TOUCH) pause() })
document.addEventListener('visibilitychange', () => { if (document.hidden) { pause(); if (AC) AC.suspend() } else if (AC) AC.resume() })
const TE = $('#touch')
TE.addEventListener('pointerdown', e => { if (!TOUCH || mode !== 'play') return; TE.setPointerCapture(e.pointerId); const r = $('#joy').getBoundingClientRect(), cx = r.left + r.width / 2, cy = r.top + r.height / 2; if (jid === null && hypot(e.clientX - cx, e.clientY - cy) < r.width * .8) { jid = e.pointerId; j0 = [cx, cy]; stick(e) } else if (lid === null) { lid = e.pointerId; lx = e.clientX; ly = e.clientY } })
const stick = e => { let x = (e.clientX - j0[0]) / 46, y = (e.clientY - j0[1]) / 46; const l = hypot(x, y); if (l > 1) { x /= l; y /= l } jx = x; jy = y; $('#joy b').style.transform = `translate(${x * 34}px,${y * 34}px)` }
const mv = e => { if (e.pointerId === jid) stick(e); else if (e.pointerId === lid) { look(e.clientX - lx, e.clientY - ly, .0052); lx = e.clientX; ly = e.clientY } }
const up = e => { if (e.pointerId === jid) { jid = null; jx = jy = 0; $('#joy b').style.transform = '' } if (e.pointerId === lid) lid = null }
TE.addEventListener('pointermove', mv); TE.addEventListener('pointerup', up); TE.addEventListener('pointercancel', up)
const press = (id, a, b) => { const e = $(id); let q = null, x = 0, y = 0; e.addEventListener('pointerdown', v => { v.preventDefault(); e.setPointerCapture(v.pointerId); q = v.pointerId; x = v.clientX; y = v.clientY; a() }); e.addEventListener('pointermove', v => { if (v.pointerId === q && TOUCH) { look(v.clientX - x, v.clientY - y, .0052); x = v.clientX; y = v.clientY } }); const z = () => { q = null; if (b) b() }; e.addEventListener('pointerup', z); e.addEventListener('pointercancel', z) }
press('#bF', () => { fireHeld = true }, () => { fireHeld = false }); press('#bA', () => tog('aim')); press('#bC', () => tog('cr')); press('#bR', reload); press('#bG', toss); press('#bS', () => smoke()); press('#bB', () => cover()); press('#act', () => { acting = true }, () => { acting = false })
const nation = k => { NC = k; DE = k === 'DE'; FR = k === 'FR'; US = k === 'US'; NG = NA[k]; store.set('nation', k); setGun(); paint() }
const toPick = () => { mode = 'title'; show('#mT') }
$('#eG').onclick = toPick; for (const k in NA) $('#n' + k).onclick = () => { nation(k); begin() }
 $('#pR').onclick = begin; $('#pG').onclick = () => { sfx.init(); play() }; $('#dG').onclick = revive; $('#pau').onclick = pause
$('#lg').onclick = () => { L = L === 'ko' ? 'en' : 'ko'; store.set('lang', L); paint() }; $('#sd').onclick = () => { sound = !sound; store.set('sound', sound ? 1 : 0); sfx.vol(); paint() }; $('#sens').oninput = e => { sens = +e.target.value; store.set('sens', sens) }

// ── 움직이기 ──
function move(dt) {
  let x = jx, y = jy; if (K.has('KeyW') || K.has('ArrowUp')) y -= 1; if (K.has('KeyS') || K.has('ArrowDown')) y += 1; if (K.has('KeyA') || K.has('ArrowLeft')) x -= 1; if (K.has('KeyD') || K.has('ArrowRight')) x += 1
  const l = hypot(x, y); if (l > 1) { x /= l; y /= l }
  if (G.climb) { // 밧줄: 앞으로 밀면 올라가고 뒤로 밀면 내려간다
    const lo = at(P.x, 7.4), hi = at(P.x, .4); G.cy = clamp(G.cy - y * 2.1 * dt, 0, hi - lo); P.y = lo + G.cy; let a = .4, b = 7.4; for (let i = 0; i < 12; i++) { const m = (a + b) / 2; if (at(P.x, m) > P.y) a = m; else b = m } P.z = lerp(P.z, b + .75, .3); P.vx = P.vz = 0; P.eye = lerp(P.eye, 1.5, .1); G.cs = (G.cs || 0) + abs(y) * dt; if (G.cs > .45) { G.cs = 0; sfx.step(0); puff(P.x + rr(-.4, .4), P.y + rr(0, 1.6), P.z - .6, 0, -.5, .3, .7, .05, .25, SAND, .6, 3) }
    if (G.cy >= hi - lo - .05) { G.climb = false; P.z = .3; P.y = at(P.x, .3); stage(23); say('top') } return }
  const g = at(P.x, P.z), wet = g < -.05 && G.stage > 0, sp = (P.cr ? 2.3 : P.aim ? 2.2 : 5.1) * (wet ? .72 : 1) * (P.z < -6 && P.z > -13 ? .86 : 1) * (G.stage ? 1 : .4), c = cos(P.yaw), s = sin(P.yaw), a = 1 - exp(-dt * 11)
  P.vx += ((x * c + y * s) * sp - P.vx) * a; P.vz += ((-x * s + y * c) * sp - P.vz) * a
  let nx = P.x + P.vx * dt, nz = P.z + P.vz * dt, floorY = null
  const bz = G.boat, inB = abs(P.x - G.bx) < 1.55 && P.z < bz + 4.6 && P.z > bz - 4.6
  if (inB) { nx = clamp(nx, G.bx - 1.25, G.bx + 1.25); nz = min(nz, bz + 4.1); if (!G.stage) nz = max(nz, bz + 2.2); floorY = BOAT.position.y + .2 } else if (abs(nx - G.bx) < 1.95 && nz > bz - 4.4 && nz < bz + 5) { nx = P.x; nz = P.z }
  if (!inB) for (const o of OB) { const d = hypot(nx - o[0], nz - o[1]), r = o[2] + .3; if (d < r && d > .001) { nx = o[0] + (nx - o[0]) / d * r; nz = o[1] + (nz - o[1]) / d * r } }
  if (!US && (abs(nx) > 3.3 && (P.z - .5) * (nz - .5) <= 0 || abs(nx) > 3.3 && abs(nz - .5) < .6)) { if (abs(P.x) <= 3.3) nx = P.x; else nz = .5 + (P.z > .5 ? .61 : -.61) } // 방파제
  if (!US && !(G.blown && abs(nx) < 3.4) && abs(nz + 5) < 1) { if (abs(P.z + 5) >= 1) nz = P.z > -5 ? -4 : -6; else nx = clamp(nx, -3.3, 3.3) } // 철조망
  if (G.stage) nz = min(nz, max(G.b1 - 1, P.z)); if (US && G.stage) nz = G.stage > 22 ? min(nz, .6) : max(nz, 7.4); P.x = clamp(nx, US ? 75 : FR ? -80 : -58, US ? 113 : FR ? 41 : 58); P.z = clamp(nz, US ? -77 : FR ? -108 : -57, DE ? -12 : FR ? -30 : 1e3)
  for (const q of BX) { const m = .35, a = P.x - q[0] + m, b = q[1] + m - P.x, c = P.z - q[2] + m, d = q[3] + m - P.z; if (a > 0 && b > 0 && c > 0 && d > 0) { const k = min(a, b, c, d); if (k === a) P.x -= a; else if (k === b) P.x += b; else if (k === c) P.z -= c; else P.z += d } }
  const gy = at(P.x, P.z), ty = floorY === null ? max(gy, -.9) : max(floorY, gy); P.y = lerp(P.y, ty, 1 - exp(-dt * (G.stage ? 14 : 40)))
  P.eye = lerp(P.eye, P.cr ? .95 : 1.65, 1 - exp(-dt * 10))
  const v = hypot(P.vx, P.vz); P.bob += v * dt * 1.75; if (floor(P.bob / PI) !== P.st) { P.st = floor(P.bob / PI); if (v > .8) { sfx.step(wet); if (wet) dust(P.x + rr(-.3, .3), P.z - .4, 2) } }
}

// ── 기관총 ──
function guns(dt) {
  if (G.stage < 1) return
  const pc = chest(); G.ph -= dt; if (G.ph <= 0) { G.fire = !G.fire; G.ph = rr(3, 3.8); if (!G.fire && (G.stage === 1 || G.stage === 21)) say('go', 1.6) }
  NEST.forEach((n, i) => {
    mgF[i].visible = false; if (n.dead) return; if (FR) { if (P.x < -42.5 || P.z < -58 || P.z > -43 || G.clock < (G.calm || 0) || blocked(n.gun, pc, n)) { n.on = false; n.t = .5; return } G.fire = true } if (n.sup > 0) { n.sup -= dt; n.on = false; n.t = max(n.t, .5); return }
    if (n.on !== G.fire && (n.t -= dt) <= 0) { n.on = G.fire; n.t = rr(.05, .4); n.n = 0; if (n.on) { const q = SQ.filter(s => !s.dead && s.out && (n.i < 2 ? s.z > -11 && !(s.z < 5 && s.z > .5) : n.i === 3 ? s.z > 10 : s.z < -44)), ps = !DE && (n.i < 2 ? P.z > -12 && (P.z > 5.5 || P.z < .4 || G.stage > 4) : n.i === 3 ? P.z > 10 : P.z < -44), w = random() < .6 || !q.length && !DE; n.aimP = ps && w; n.who = q.length ? q[floor(random() * q.length)] : null; n.warm = .45; if (n.aimP && !G.mg) { G.mg = 1; say('mg') } } }
    if (!n.on) return; n.warm -= dt; n.n -= dt; if (n.n > 0) return; n.n = .115; sfx.mg(n.gun); mgF[i].visible = true; mgF[i].quaternion.copy(C.quaternion); mgF[i].scale.setScalar(rr(3, 6))
    const s = n.who, tgt = n.aimP ? pc : s && !s.dead ? tv.set(s.x, at(s.x, s.z) + (s.run ? 1.1 : .5), s.z) : tv.set(G.bx + rr(-20, 20), 0, US ? rr(12, 40) : rr(20, 80)), d = n.gun.distanceTo(tgt), sp = n.warm > 0 ? 3.4 : 1.3, end = V(tgt.x + rr(-sp, sp), 0, tgt.z + rr(-sp, sp))
    const shut = blocked(n.gun, tgt, n)
    if (n.aimP) {
      if (!shut && n.warm <= 0) { const v = hypot(P.vx, P.vz), p = (inSmoke(n.gun, pc) ? .12 : 1) * (US ? .4 : NC === 'GB' ? .22 : .2) * (v > 3 ? .62 : 1) * (P.cr ? .75 : 1) * clamp(55 / d, .5, 1.3); if (random() < p) { hurt(13); end.copy(pc) } else if (random() < .4) sfx.whiz() } else if (shut && random() < .22 && P.z > 6) { sfx.clang(); for (let k = 0; k < 3; k++) puff(P.x + rr(-.5, .5), P.y + rr(.7, 1.3), P.z - 1, rr(-2, 2), rr(0, 2), rr(0, 2), .18, .05, .05, FIRE, 1, 5) }
    } else if (s && !s.dead && !shut && n.warm <= 0 && s.run && random() < (DE ? .013 : .05 * slowLoss())) { s.dead = true; hud(); if (!DE && random() < .6) say('man', 1.6) }
    if (end.y === 0) { end.y = max(at(end.x, end.z), 0); dust(end.x, end.z, 3) } if (random() < .6) tracer(n.gun, end)
  })
}
const inSmoke = (a, b) => SMOKE.some(q => { const dx = b.x - a.x, dz = b.z - a.z, t = clamp(((q.x - a.x) * dx + (q.z - a.z) * dz) / (dx * dx + dz * dz || 1), 0, 1); return hypot(a.x + dx * t - q.x, a.z + dz * t - q.z) < 3.6 })
const smoke = () => { if (!canS() || P.cd > 0) return; G.sm--; P.cd = .6; C.getWorldDirection(dir); C.getWorldPosition(eye); const m = new T3.Mesh(nadeG, MT); S.add(m); NADE.push({ m, smoke: 1, p: eye.clone().addScaledVector(dir, .5), v: dir.clone().multiplyScalar(13).add(V(P.vx * .5, 4, P.vz * .5)), t: 1.5 }); sfx.clip(); hud() }
const cover = () => { if (!canB()) return; G.bc = G.clock + 22; G.bt2 = 6; for (const n of NEST) if (n.i < 2 && !n.dead) { n.sup = 6; n.on = false } say('br', 2.4); hud() }
function abilities(dt) { // 연막이 피어오르고 브렌이 쏜다
  for (let i = SMOKE.length; i--;) { const q = SMOKE[i]; q.t -= dt; if (q.t <= 0) { SMOKE.splice(i, 1); continue } if (q.t > 2.5 && (q.e = (q.e || 0) - dt) <= 0) { q.e = .09; puff(q.x + rr(-1.6, 1.6), max(at(q.x, q.z), 0) + rr(.2, 1.4), q.z + rr(-1.2, 1.2), rr(-.7, .7), rr(.2, .8), rr(-.4, .4), rr(2.6, 4), 1.4, rr(5, 7), [.62, .63, .62], .62) } }
  if (G.bt2 > 0) { G.bt2 -= dt; if ((G.be = (G.be || 0) - dt) <= 0) { G.be = .13; const s = SQ.filter(q => !q.dead && q.out).sort((a, b) => hypot(a.x - P.x, a.z - P.z) - hypot(b.x - P.x, b.z - P.z))[0], n = NEST.filter(n => n.i < 2 && !n.dead)[floor(random() * 2)] || NEST.find(n => n.i < 2 && !n.dead); if (s && n) { tv.set(s.x, at(s.x, s.z) + .8, s.z); const a = tv.clone(); sfx.mg(a); tracer(a, V(n.gun.x + rr(-1, 1), n.gun.y + rr(-.4, .6), n.gun.z)) } } }
}
// ── 프랑스: 잠입 ── 초병은 등불 쪽만 본다. 숙이면 조용하고 멀리서 안 보인다. 뛰거나 쏘면 들킨다
const SEN = [[[17, -79], [4, -79]], [[-6.5, -71], [-6.5, -82]], [[-27, -73.6], [-27, -77]], [[-44.5, -70], [-57, -70]], [[-67, -57], [-67, -46]], [[-30, -51], [-34, -51]]].map(p => ({ x: p[0][0], z: p[0][1], y: at(...p[0]) + .1, p }))
const turn = (f, dx, dz) => { const k = Math.atan2(-dx, -dz) - f; return Math.atan2(sin(k), cos(k)) }
const SATCH = (() => { const w = new B(); w.box(.5, .34, .3, '#6b6545', 0, .2, 0).box(.52, .06, .1, '#4b4a34', 0, .38, 0).box(.06, .3, .32, '#4b4a34', .12, .2, 0); const m = w.mesh(); m.visible = false; return m })()
const LAMP = SEN.map(() => { const g = new T3.Group(), a = new T3.Mesh(new T3.SphereGeometry(.07, 8, 6), new T3.MeshBasicMaterial({ color: new T3.Color(2.6, 1.3, .4), fog: false })), b = new T3.Mesh(new T3.PlaneGeometry(6, 9), new T3.MeshBasicMaterial({ map: fl.material.map, color: 0xffc070, transparent: true, opacity: .34, blending: T3.AdditiveBlending, depthWrite: false, fog: false })); a.position.set(.32, 1.05, -.3); b.rotation.x = -PI / 2; b.position.set(0, .22, -4.4); g.add(a, b); g.visible = false; S.add(g); return g })
const shove = o => { let hit = false; for (const q of OB) { const d = hypot(o.x - q[0], o.z - q[1]), m = q[2] + .3; if (d < m && d > .01) { o.x = q[0] + (o.x - q[0]) / d * m; o.z = q[1] + (o.z - q[1]) / d * m; hit = true } } for (const q of BX) { const a = o.x - q[0] + .35, b = q[1] + .35 - o.x, c = o.z - q[2] + .35, d = q[3] + .35 - o.z; if (a > 0 && b > 0 && c > 0 && d > 0) { hit = true; const k = min(a, b, c, d); if (k === a) o.x -= a; else if (k === b) o.x += b; else if (k === c) o.z -= c; else o.z += d } } return hit }
const walk = (o, x, z, v, dt) => { const dx = x - o.x, dz = z - o.z, d = hypot(dx, dz); if (d < .25) return d; const ux = dx / d, uz = dz / d, m = min(d, v * dt), k = o.slip > 0 ? o.sd || 1 : 0; o.slip = (o.slip || 0) - dt; o.x += (ux * (k ? .25 : 1) - uz * k) * m; o.z += (uz * (k ? .25 : 1) + ux * k) * m; const px = o.x, pz = o.z; if (shove(o) && !(o.slip > 0) && hypot(px - o.x, pz - o.z) > m * .6) { o.slip = rr(.8, 1.8); o.sd = -(o.sd || 1) } return d }
function alarm() { G.al = 12; G.rs = 3; say(G.cut ? 'spot2' : 'spot', 3); for (const e of EN) if (!e.dead && hypot(e.x - P.x, e.z - P.z) < (G.cut ? 28 : 40)) { e.hunt = true; e.sh = rr(.7, 1.5) } }
const noise = (x, z, r) => { if (!FR || G.stage < 31 || G.stage > 36) return; for (const e of EN) if (!e.dead && hypot(e.x - x, e.z - z) < r) { if (G.al > 0) { e.hunt = true; G.al = max(G.al, 9) } else e.sus = 2 } }
function quietAll() { G.al = 0; G.tr = []; for (const e of EN) { if (e.dead) continue; Object.assign(e, { hunt: false, sus: 0 }); if (e.rush) { e.dead = true; e.g.visible = false; e.y = -90 } else { e.x = e.p[0][0]; e.z = e.p[0][1]; e.k = 0 } } let k = 0; for (const s of SQ) if (!s.dead) { s.x = P.x + 1.6 + k; s.z = P.z + (k++ % 2 ? 1 : -.6); shove(s) } }
function stealth(dt) {
  const pc = chest().clone(), v = hypot(P.vx, P.vz), calm = G.clock < (G.calm || 0), loud = v > 3 ? 13 : v > 1.2 && !P.cr ? 5 : 0, rng = P.cr ? v < .4 ? 7 : 11 : 24, hot = G.al > 0; let mx = 0, seen = false
  for (const e of EN) {
    if (e.dead) { if (e.y < -50) continue; e.fall = min(1, e.fall + dt * 2.4); e.g.rotation.x = e.fall * 1.5; e.g.position.y = e.y - .1 + .16 * e.fall; pose(e, 0, 0, dt, e.fall); continue }
    const dx = P.x - e.x, dz = P.z - e.z, d = hypot(dx, dz), t = turn(e.face, dx, dz), head = V(e.x, e.y + 1.45, e.z), see = !calm && d < (hot && e.hunt ? 45 : rng) && (hot && e.hunt || abs(t) < .95) && !blocked(head, pc); let go = 0, look = null
    if (hot && e.hunt) {
      seen = seen || see; if (e.via && walk(e, ...e.via, 4, dt) < 1) e.via = null; go = e.via ? 1 : 0; if (!e.via) { if (see && d < (e.stop || 12)) look = t; else if (d > 2) { walk(e, P.x, P.z, 3.6, dt); go = 1 } else look = t }
      if (go) { const w = e.via || [P.x, P.z]; look = turn(e.face, w[0] - e.x, w[1] - e.z) } e.sh -= dt
      if (see && !go && e.sh <= 0) { e.sh = rr(1.3, 2.1); sfx.far(head); const m = SQ.filter(s => !s.dead && hypot(s.x - e.x, s.z - e.z) < 30), s = m.length && random() < .3 ? m[floor(random() * m.length)] : null; if (s) { tracer(head, V(s.x, at(s.x, s.z) + 1, s.z)); if (random() < .1) { s.dead = true; say('man', 1.4) } } else { const h = random() < .36 * (v > 3 ? .55 : 1) * (P.cr ? .8 : 1) * clamp(16 / d, .4, 1); tracer(head, h ? pc : V(pc.x + rr(-1.5, 1.5), pc.y + rr(-.6, .6), pc.z + rr(-1, 1))); if (h) { hurt(13); if (mode !== 'play') return } else sfx.whiz() } }
    } else {
      if (see) e.sus += dt * (.4 + 1.6 * (1 - d / rng)); else if (loud > d && !calm) e.sus += dt * .9; else e.sus = max(0, e.sus - dt * .3)
      if (e.sus > .3 && (see || loud > d)) look = t; else if (e.sus < .3) { if (e.wt > 0) { e.wt -= dt; if (e.wt < 1.2) look = turn(e.face, e.p[e.k][0] - e.x, e.p[e.k][1] - e.z) } else { const w = e.p[e.k]; go = .45; look = turn(e.face, w[0] - e.x, w[1] - e.z); if (walk(e, ...w, 1.15, dt) < .4) { e.k = 1 - e.k; e.wt = rr(3, 5) } } }
      mx = max(mx, e.sus); if (e.sus >= 1 && G.al <= 0) { alarm(); seen = true }
    }
    if (look !== null) e.face += look * min(1, dt * (hot ? 7 : 3.2)); e.y = at(e.x, e.z) + .1; e.g.position.set(e.x, e.y - .1, e.z); e.g.rotation.set(0, e.face, 0); pose(e, go, 0, dt, 0, hot && e.hunt && !go ? 1 : 0)
  }
  if (G.al > 0) {
    if (seen) G.al = max(G.al, 9); if (!EN.some(e => !e.dead && e.hunt) && (G.cut || G.rn > 11)) G.al = min(G.al, 2); G.al -= dt
    if (!G.cut && G.al > 0 && G.rn < 12 && (G.rs -= dt) <= 0) { G.rs = 11; const gap = [0, -15.2, -31, 15.2, -46].filter(x => abs(x - P.x) > 12).sort((a, b) => abs(a - P.x) - abs(b - P.x)); let k = 0; for (const e of EN) if (k < 3 && e.dead && (e.y < -50 || e.rush && e.fall >= 1)) { const x = gap[k++ % 2] + rr(-1, 1), z = -57 + rr(-1, 1); G.rn++; Object.assign(e, { x, z, y: at(x, z) + .1, p: [[x, -71], [x + 4, -71]], k: 0, wt: 0, dead: false, rush: true, hunt: true, via: [x, -70.5], fall: 0, sus: 0, face: 0, sh: 1, stop: rr(8, 15) }); e.g.visible = true } }
    if (G.al <= 0) { for (const e of EN) { e.hunt = false; e.sus = 0; e.via = null } say('lost', 2.4) }
  }
  G.mx = G.al > 0 ? 1 : mx
  // 함께 가는 세 명은 내가 지나온 길을 그대로 따라온다
  const T = G.tr, l = T[T.length - 1]; if (!l || hypot(l[0] - P.x, l[1] - P.z) > .7) { T.push([P.x, P.z]); if (T.length > 40) T.shift() }
  let k = 0; for (const s of SQ) {
    if (s.dead) { if (s.gone) continue; s.fall = min(1, s.fall + dt * 2.2); s.g.rotation.x = -s.fall * 1.5; s.g.position.y = at(s.x, s.z) + .16 * s.fall; pose(s, 0, 0, dt, s.fall); continue }
    const w = T[T.length - 1 - ++k * 3], x0 = s.x, z0 = s.z; let a = null; s.sh -= dt
    if (G.al > 0) { let b = 32; for (const e of EN) if (!e.dead && e.hunt) { const q = hypot(e.x - s.x, e.z - s.z); if (q < b) { b = q; a = e } } if (a && s.sh <= 0) { s.sh = rr(2, 3.4); const p = V(s.x, at(s.x, s.z) + 1.2, s.z), q = V(a.x, a.y + 1.1, a.z); if (!blocked(p, q)) { sfx.far(p); tracer(p, q); if (random() < .22) a.dead = true } } }
    if (w && hypot(w[0] - s.x, w[1] - s.z) > .5) walk(s, w[0], w[1], P.cr ? 2.7 : 5.4, dt); const m = hypot(s.x - x0, s.z - z0) / max(dt, .001), f = m > .4 ? Math.atan2(-(s.x - x0), -(s.z - z0)) : a ? Math.atan2(-(a.x - s.x), -(a.z - s.z)) : s.g.rotation.y, q = f - s.g.rotation.y
    s.g.rotation.x = 0; s.g.rotation.y += Math.atan2(sin(q), cos(q)) * min(1, dt * 8); s.g.position.set(s.x, at(s.x, s.z), s.z); pose(s, m > 3.4 ? 1 : m > .4 ? .55 : 0, m < .4 && (P.cr || a) ? 1 : 0, dt, 0, a ? 1 : 0)
  }
}
// 새벽빛: 프랑스 편만 어둡게 시작해 차츰 밝아진다
const HEM = S.children.find(o => o.isHemisphereLight), DAY = FOG.clone(), DAWN = new T3.Color('#6f7f92').convertSRGBToLinear(), HC = [new T3.Color(0xc3ccd2), new T3.Color(0x8fa9cf)], SC = [new T3.Color(0xffdfb4), new T3.Color(0xa9bfe6)]; let dk0 = 0
function dawn() { const n = FR && mode !== 'title' ? G.stage < 34 ? 1 : G.stage < 36 ? .8 : .5 : 0; dk0 = n && dk0 ? lerp(dk0, n, .02) : n; S.fog.color.lerpColors(DAY, DAWN, dk0); HEM.color.lerpColors(HC[0], HC[1], dk0); sun.color.lerpColors(SC[0], SC[1], dk0); sun.intensity = lerp(1.35, .55, dk0); R.toneMappingExposure = lerp(1.02, .56, dk0); LAMP.forEach((g, i) => { const e = EN[i]; g.visible = FR && mode !== 'title' && !e.dead; if (g.visible) { g.position.set(e.x, e.y - .1, e.z); g.rotation.y = e.face } }) }
// ── 분대 ──
const foe = s => { let b = P, d = hypot(P.x - s.x, P.z - s.z); for (const e of EN) if (!e.dead) { const q = hypot(e.x - s.x, e.z - s.z); if (q < d) { d = q; b = e } } return b }
function squad(dt) {
  const quiet = NEST.every(n => !n.on), press = DE ? clamp((SQ.filter(s => !s.dead && s.z < -7).length / (8 + min(G.downs, 10) * 1.2)) ** 2, G.downs < 4 && G.left < 80 ? 1.3 : .5, 3) : 1 // 참호 안에 많이 들어올수록 동료가 빨리 쓰러진다
  for (const s of SQ) {
    if (s.dead) { if (s.gone && !DE) continue; s.fall = min(1, s.fall + dt * 2.2); s.g.rotation.x = -s.fall * 1.5; s.g.position.y = max(at(s.x, s.z), -.35) + .16 * s.fall; pose(s, 0, 0, dt, s.fall); if (DE && G.stage === 11 && (s.w += dt) > 4) spawn(s); continue }
    if (!s.out) {
      s.x = s.bx; const z = G.boat + s.bz; if (G.stage > 0) { s.w -= dt; if (s.w < 0) { s.out = true; s.z = z; s.tx = US ? clamp(s.bx + rr(-4, 4), 78, 110) : clamp(G.bx + (s.bx - G.bx) * 2.4 + rr(-9, 9), -40, 40); s.tz = US ? rr(24, 31) : rr(76, 84); s.w = 0 } }
      if (!s.out) { s.g.position.set(s.bx, BOAT.position.y + .2, z); s.g.rotation.set(0, sin(s.i * 3) * .2, 0); pose(s, 0, G.stage === 0 && G.bt > 7 && random() < .98, dt); continue }
    }
    const dx = s.tx - s.x, dz = s.tz - s.z, d = hypot(dx, dz)
    if (d > .4) { const wet = at(s.x, s.z) < 0, v = (wet ? 3 : US && s.z < 6.6 && s.z > 1 ? .75 : 4.4) * dt; let vx = dx / d * v, vz = dz / d * v; if (s.z > G.boat - 5) { vx = 0; vz = -v } s.x += vx; s.z += vz; s.run = 1; s.g.rotation.y = Math.atan2(-vx, -vz); if (wet && random() < .15) dust(s.x, s.z, 1)
      for (const o of OB) { const q = hypot(s.x - o[0], s.z - o[1]); if (q < o[2] + .2 && q > .01 && s.z < G.boat - 5) { s.x += (s.x - o[0]) / q * .1; s.z += (s.z - o[1]) / q * .1 } } } else {
      if (DE && random() < dt * (s.z < -7 ? 1 : .3) && s.z < 70) { tv.set(s.x, at(s.x, s.z) + 1.1, s.z); const a = tv.clone(), f = random() < .35 ? P : foe(s), me = f === P, c = me ? chest().clone() : V(f.x, f.y + (f.up ? 1.2 : .7), f.z), d = a.distanceTo(c), h = !blocked(a, c) && random() < (me ? clamp(9 / d, .1, .5) : clamp(6 / d, .05, .6) * press); sfx.far(a); tracer(a, h ? c : V(c.x + rr(-2, 2), c.y + rr(-.4, 1.2), c.z + rr(-1, 1))); if (h && !me) { f.dead = true; hud(); if (random() < .5) say('man', 1.4) } else if (h) { hurt(12); if (mode !== 'play') return } else if (me && random() < .5) sfx.whiz() }
      if (s.run) { s.run = 0; s.w = rr(1.2, 5) } s.w -= dt * (quiet ? 2.6 : .5); s.g.rotation.y = lerp(s.g.rotation.y, 0, .1)
      if (random() < dt * .28 && s.z < 60) { const e = EN.find(q => !q.dead && q.up && random() < .4); tv.set(s.x, at(s.x, s.z) + 1, s.z); sfx.far(tv, .8); if (e) tracer(tv, V(e.x + rr(-1, 1), e.y + 1, e.z)) ; if (random() < .12) { const n = NEST[US ? 3 : floor(random() * 2)]; if (!n.dead && s.z < 45) { n.sup = max(n.sup, 1.4); n.on = false } } }
      if (s.w <= 0) {
        if (US && s.z < 11) { const T = G.stage, team = s.i < 6; if (!team || T < 22 || T === 22 && !G.climb) { s.w = 1.5; if (s.z > 8.4) { s.tz = rr(7.4, 8.2); s.tx = clamp(s.x, 82, 104) } } else if (s.z > 7) { const x = G.hk !== null ? G.hk : ROPE[s.i % 3]; if (abs(s.x - x) > .5) { s.tx = x; s.tz = 7.4 } else { s.tx = x; s.tz = -2.5 } s.w = rr(0, 1.5) } else { const lim = T === 24 ? -54 : -19; if (s.z > lim) { const e = s.x < 92 ? 80 : 104; s.tz = max(lim - rr(0, 3), s.z - rr(6, 11)); s.tx = e + rr(-3, 3) } else s.w = 2 } }
        else if (s.z > 6) { const z = s.z - rr(8, 15); if (US && z < 11) { s.tz = rr(7.5, 9); s.tx = clamp(s.x + rr(-3, 3), 82, 104) } else if (z < 7) { s.tz = rr(1.9, 3.6); s.tx = clamp(s.x + rr(-4, 4), -30, 30); if (abs(s.tx) < 4) s.tx = 4 + rr(0, 3) } else { let b = null, bd = 9; for (const c of COV) { const q = hypot(c[0] - s.x, (c[1] - z) * .8); if (q < bd && c[1] < s.z - 3 && !SQ.some(o => o !== s && !o.dead && hypot(o.tx - c[0], o.tz - c[1] - 1.2) < 1)) { bd = q; b = c } } s.tx = b ? b[0] + rr(-.3, .3) : s.x + rr(-5, 5); s.tz = b ? b[1] + (b[2] > 1.5 ? b[2] + 1.6 : b[2] + .5) : z } }
        else if (G.blown && G.stage >= 5 && (DE || s.i < 10)) { if (s.z > .5) { if (abs(s.x) > 2.5) { s.tx = rr(-2, 2); s.tz = 2.4 } else { s.tx = rr(-2, 2); s.tz = -7 } s.w = 0 } else if (DE) { if (s.z > -8) { s.tz = rr(-8, -10); s.tx = clamp(s.x + rr(-9, 9), -15, 15) } else { if (!G.inn) { G.inn = 1; say('d4', 2) } const f = foe(s), d = hypot(f.x - s.x, f.z - s.z); if (d > 5) { const k = (d - 3.5) / d; s.tx = s.x + (f.x - s.x) * k + rr(-4, 4); s.tz = max(-27, s.z + (f.z - s.z) * k); s.w = 0 } else s.w = rr(1, 2.5) } } else if (G.stage === 5) { s.tz = rr(-8, -12); s.tx = clamp(s.x + rr(-9, 9), -16, 16) } else if (s.z > -20) { s.tx = rr(-4, 4); s.tz = rr(-22, -27) } else if (s.z > -44) { s.tx = rr(-3, 3); s.tz = -49 } else { s.tx = rr(-4, 8); s.tz = rr(-47.5, -54.5) } }
        else s.w = 1
      }
    }
    s.g.position.set(s.x, max(at(s.x, s.z), -.75), s.z); s.g.rotation.x = 0; pose(s, s.run, !s.run, dt)
  }
}
// ── 참호의 소총수 ──
function rifles(dt) {
  const pc = chest().clone()
  for (const e of EN) {
    if (DE) { // 참호의 동료: 쪼그렸다 일어나 가장 가까운 상륙군을 쏜다
      if (e.gone) continue; if (e.dead) { e.fall = min(1, e.fall + dt * 2.2); e.g.rotation.x = -e.fall * 1.5; e.g.position.y = e.y + .16 * e.fall; pose(e, 0, 0, dt, e.fall); continue }
      e.t -= dt; if (e.t < 0) { e.up = !e.up; e.t = e.up ? rr(2, 3.6) : rr(1.5, 3) } let b = null, d = 75; for (const q of SQ) if (!q.dead) { const k = hypot(q.x - e.x, q.z - e.z); if (k < d) { d = k; b = q } }
      if (b) { const w = Math.atan2(-(b.x - e.x), -(b.z - e.z)), k = w - e.g.rotation.y; e.g.rotation.y += Math.atan2(sin(k), cos(k)) * min(1, dt * 5) } pose(e, 0, !e.up, dt, 0, 1); if (!e.up || !b || (e.sh -= dt) > 0) continue
      e.sh = rr(1.6, 2.8); const a = V(e.x, e.y + 1.25, e.z), c = V(b.x, at(b.x, b.z) + (b.run ? 1.1 : .6), b.z); sfx.far(a); tracer(a, c); if (random() < clamp(1.25 / d, .016, .17) && !blocked(a, c)) { b.dead = true; b.w = 0 } continue
    }
    if (e.rush && !e.dead) { // 몰려오는 증원
      const dx = P.x - e.x, dz = P.z - e.z, d = hypot(dx, dz), go = d > e.stop; if (go) { e.x += dx / d * 4 * dt; e.z += dz / d * 4 * dt; for (const o of OB) { const q = hypot(e.x - o[0], e.z - o[1]); if (q < o[2] + .3 && q > .01) { e.x += (e.x - o[0]) / q * .12; e.z += (e.z - o[1]) / q * .12 } } } e.y = at(e.x, e.z) + .1; e.g.position.set(e.x, e.y - .1, e.z); e.g.rotation.y = Math.atan2(-dx, -dz); e.up = true; e.t = 9; pose(e, go ? 1 : 0, 0, dt, 0, go ? 0 : 1); if (go) { e.sh = max(e.sh, .7); continue }
    }
    if (e.dead) { if (e.y < -50) continue; e.fall = min(1, e.fall + dt * 3); pose(e, 0, 0, dt, e.fall); e.g.position.y = e.y - .1 - e.fall * .9; e.g.rotation.x = e.fall * 1.2; if (e.fall >= 1) e.g.visible = false; continue }
    e.t -= dt; if (e.t < 0) { e.up = !e.up; e.t = e.up ? rr(2.6, 4.2) : rr(1.2, 2.6); e.sh = rr(.9, 1.6) } e.g.position.y = lerp(e.g.position.y, e.y - (e.up ? .1 : 1.25), .15)
    const d = hypot(P.x - e.x, P.z - e.z), on = !DE && G.stage >= 5 && d < 48 && !G.climb; if (on) e.g.rotation.y = Math.atan2(-(P.x - e.x), -(P.z - e.z)); if (!e.rush) pose(e, 0, 0, dt, 0, 1)
    if (!e.up) continue; e.sh -= dt; if (e.sh > 0) continue; e.sh = US ? rr(1, 1.7) : rr(1.5, 2.4); const a = tv.set(e.x, e.y + 1.25, e.z).clone(); sfx.far(a)
    if (on) { const s = blocked(a, pc), v = hypot(P.vx, P.vz), h = !s && random() < (inSmoke(a, pc) ? .15 : 1) * (US && P.x > 104 && P.z > -12 ? .3 : 1) * (G.stage === 21 ? .22 : e.rush ? .3 : US ? .3 : .27) * (v > 3 ? .5 : 1) * (P.cr ? .7 : 1); tracer(a, h ? pc : V(pc.x + rr(-1.5, 1.5), pc.y + rr(-.6, .6), pc.z + rr(-1, 1))); if (h) hurt(US ? 13 : 12); else sfx.whiz() } else if (DE) { const q = SQ[floor(random() * SQ.length)]; if (!q.dead) { const b = V(q.x, at(q.x, q.z) + .9, q.z); if (random() < .1 && q.run && !blocked(a, b)) { q.dead = true; q.w = 0 } tracer(a, b) } } else tracer(a, V(G.bx + rr(-15, 15), 1, US ? rr(12, 40) : rr(10, 60)))
    if (G.stage > 0 && random() < .035 * slowLoss()) { const q = SQ.filter(q => !q.dead && q.out && hypot(q.x - e.x, q.z - e.z) < 62), t = q[floor(random() * q.length)]; if (t && !inSmoke(a, V(t.x, 0, t.z))) { t.dead = true; tracer(a, V(t.x, at(t.x, t.z) + 1, t.z)); hud(); if (random() < .4) say('man', 1.4) } } // 동료도 쓰러진다
  }
}
// ── 목표 ──
function goal(dt) {
  let act = null, mk = null, need = 0; const dist = (x, z) => hypot(P.x - x, P.z - z)
  if (G.stage === 0) {
    G.bt += dt; const t = clamp(G.bt / 15, 0, 1); G.boat = lerp(G.b0, G.b1, t < .85 ? t : t - (t - .85) ** 2 * 1.2); P.z += G.boat - (G.pb ?? G.b0); G.pb = G.boat
    if (G.said === 0 && t > .35) { G.said = 1; say('b2', 3.4) } if (G.said === 1 && t > .68) { G.said = 2; say(US ? 'u3' : 'b3', 3) } if (random() < dt * .9) { const x = rr(-20, 20); boom(G.bx + x + (x < 0 ? -9 : 9), G.boat - rr(5, US ? 14 : 40), .9) } if (t > .8 && random() < dt * 9) sfx.clang()
    if (t >= 1) { stage(US ? 21 : 1); if (US) { G.fire = false; G.ph = 1.2 } G.cp.x = G.bx; say('ramp', 3); sfx.boom(14); shake = .7 }
  } else RAMP.rotation.x = max(RAMP.rotation.x - dt * 3.4 * (RAMP.rotation.x > -.3 ? .6 : 1), -1.78)
  BOAT.position.set(G.bx, G.stage ? -.16 : sin(G.t * 1.7) * .14 + .2, G.boat); BOAT.rotation.set(G.stage ? 0 : sin(G.t * 1.3) * .025, 0, G.stage ? 0 : sin(G.t) * .02)
  if (G.stage === 11) { G.left -= dt; if (!G.said) { G.said = 1; say('d1', 3.4) } if (!G.blown && G.left < 88 && SQ.some(q => !q.dead && q.z < 5)) { G.blown = true; GAPW.visible = false; boom(0, -5, 1.6); say('d2') } if (G.left <= 0) { say('d3', 3.4); win(); return } }
  if (G.stage === 21) { mk = [92, 8]; if (P.z < 9.6) { P.gr = 4; stage(22); say('base', 3.2) } }
  if (G.stage === 22 && !G.climb) { if (G.hk === null) { mk = P.x > 101 ? [109, 7.8] : [92, 7.8]; if (P.z < 10) { act = 'hook'; need = .5 } } else { mk = [G.hk, 7.6]; if (dist(G.hk, 7.6) < 1.7) { act = 'rope'; G.rx = G.hk } } }
  if (G.climb && P.x < 104 && random() < dt * .3) { const e = EN.find(e => !e.dead && e.z > -6 && abs(e.x - P.x) < 12); if (e) { const a = V(e.x, e.y + 1.2, e.z), h = random() < .5; sfx.far(a); tracer(a, h ? chest().clone() : V(P.x + rr(-1, 1), P.y + 1, P.z + 1)); if (h) { hurt(11); if (mode !== 'play') return } } }
  if (G.stage === 24 && G.guns[0] + G.guns[1] === 1 && (G.rs = (G.rs ?? 0) - dt) <= 0) { const n = G.rs0 ? 1 : 5; if (!G.rs0) { G.rs0 = 1; say('rush', 3.4) } G.rs = 13; let k = 0; for (const e of EN) if (k < n && e.dead && (e.y < -50 || !e.g.visible)) { const x = (k++ % 2 ? 111 : 77) + rr(-2, 2), z = rr(-75, -71); Object.assign(e, { x, z, y: at(x, z), dead: false, rush: true, fall: 0, sh: rr(.8, 2), stop: rr(11, 20) }); e.g.rotation.set(0, 0, 0); e.g.visible = true } }
  if (G.climb) mk = [P.x, -.5, at(P.x, 0) + 1.4]
  if (G.stage === 23) { mk = [92, -26.5]; if (abs(P.x - 92) < 4.6 && P.z < -26 && P.z > -36) { stage(24); say('empty', 4) } }
  if (G.stage === 24) { const k = HG.map((q, i) => i).filter(i => !G.guns[i]).sort((a, b) => dist(HG[a].x, HG[a].z) - dist(HG[b].x, HG[b].z))[0], q = HG[k]; mk = [q.x, q.z, q.y + 2.8]; if (dist(q.x, q.z) < 3.4) { act = 'therm'; need = 2; G.q = k } }
  if (G.stage === 25) { mk = [92, -26.5]; if (dist(92, -26.5) < 3.5) { act = 'flare'; need = 1.4 } }
  if (G.stage > 22 && !DE && !act && !NEST[3].dead && dist(NEST[3].x, NEST[3].z - 2.6) < 2.6) { act = 'nest'; need = 1.4; G.q = NEST[3] }
  if (G.stage === 1) { mk = [0, 2.6]; if (P.z < 5 && P.z > .5) { P.gr = 4; stage(2); say('wall') } }
  if (G.stage === 2) { mk = TP; if (dist(...TP) < 2) act = 'tube' }
  if (G.stage === 3) { mk = [0, -3.6]; if (dist(0, -3.6) < 1.9) { act = 'set'; need = 2.4 } }
  if (G.stage === 4) { G.fuse -= dt; mk = [6, 3]; if (random() < .5) puff(0, at(0, -5) + .2, -5, rr(-.4, .4), rr(.5, 1.6), rr(-.4, .4), .4, .06, .2, FIRE, .9); if (G.fuse <= 0) { G.blown = true; GAPW.visible = TUBE.visible = false; boom(-1.5, -5, 1.4); boom(1.5, -5, 1.4); const d = dist(0, -5); if (d < 7) hurt((7 - d) * 22); if (mode === 'play') { stage(5); say('gap') } } }
  if (G.stage === 5) { const n = NEST.filter(q => !q.dead && q.i < 2).sort((a, b) => dist(a.x, a.z) - dist(b.x, b.z))[0]; if (P.z > -4) mk = [0, -6]; else if (n) mk = [n.x, n.z, n.y + 2.8]; const q = NEST.find(q => !q.dead && q.i < 2 && dist(q.x, q.z - 2.4) < 3 && P.z < q.z - .5); if (q) { act = 'nest'; need = 1.4; G.q = q } if (P.z > 1 && P.z < 5 && P.gr < 2) P.gr = 4 }
  if (G.stage === 11 && P.gr < 1 && (G.gt = (G.gt || 0) + dt) > 15) { P.gr = 2; G.gt = 0 }
  if (G.stage === 6) { mk = [0, -51]; if (dist(0, -51) < 4) { act = 'flare'; need = 1.4 } }
  if (FR) {
    if (G.stage === 31) { mk = [-15, -76]; if (P.x < -12) { stage(32); say('f2', 3.4) } }
    if (G.stage === 32) { const e = EN[2]; mk = [e.x, e.z, e.y + 2.3]; if (e.dead) stage(33) }
    if (G.stage === 33) { mk = [PH[0], PH[1], at(...PH) + 1.9]; if (dist(...PH) < 2) { act = 'cut'; need = 1.6 } }
    if (G.stage === 34) { mk = P.x > -57 && P.z > -70 && P.z < -58 || P.x < -57 ? [SAT[0], SAT[1], at(...SAT) + 1.9] : [-58, -70]; if (dist(...SAT) < 2) { act = 'sat'; need = 2 } }
    if (G.stage === 35) { G.fuse -= dt; mk = [-60, -69]; if (random() < .5) puff(SAT[0], at(...SAT) + .5, SAT[1], rr(-.4, .4), rr(.5, 1.6), rr(-.4, .4), .4, .06, .2, FIRE, .9)
      if (G.fuse <= 0) { ruin(true); SATCH.visible = false; NEST[2].dead = true; NEST[2].on = false; for (let i = 0; i < 6; i++) boom(-52 + rr(-6, 7), -51 + rr(-6, 6), 1.5, at(-52, -51) + rr(.5, 4)); FIRES[6] = [-55, -54, 2.4, at(-55, -54) + 1.4]; for (const e of EN) if (!e.dead && hypot(e.x + 52, e.z + 51) < 13) e.dead = true; stage(36); say('cas', 3.4); noise(-52, -51, 60); const d = dist(...SAT); if (d < 10) hurt((10 - d) * 20); if (mode !== 'play') return } }
    if (G.stage === 36) { mk = [-58, -68]; if (dist(-58, -68) < 4) { act = 'flare'; need = 1.4 } }
    if (G.stage === 37) { mk = [TC[0], TC[1], TC[3] + .6]; const x = TC[0] - 6 * dt, k = exp(-(((x + 52) / 8) ** 2)); tankAt(x, -51, PI / 2); TANK.position.y += k * .85; TANK.rotation.z = 0; TANK.rotation.x = -.16 * clamp((x + 52) / 6, -1, 1) * k * 1.6; TC[3] += k * .85; if (random() < dt * 9) { puff(x + 3, TC[3] - 1.6, -51 + rr(-1.5, 1.5), rr(.4, 1.5), rr(.4, 1.2), rr(-.5, .5), 1.4, .4, 1.8, SMK, .4); sfx.engine() } for (const e of EN) if (!e.dead && hypot(e.x - x, e.z + 51) < 5) e.dead = true; if (k > .3 && !G.cr) { G.cr = 1; shake = .5; sfx.clang() } if (x < -61) { win(); return } }
    if (!act && G.stage < 37 && G.al <= 0) { const e = EN.find(e => !e.dead && hypot(e.x - P.x, e.z - P.z) < 2.2 && abs(turn(e.face, P.x - e.x, P.z - e.z)) > 1.45); if (e) { act = 'knife'; need = .2; G.q = e } }
  }
  const b = $('#act'); b.style.display = act ? 'block' : 'none'; if (act) b.textContent = X.a[act] + (TOUCH ? '' : ' [E]')
  if (act && acting) { hold += dt; if (hold >= need) { hold = 0; acting = false; if (act === 'tube') { TUBE.visible = false; stage(3); say('tube') } if (act === 'set') { TUBE.visible = true; TUBE.rotation.y = PI / 2; TUBE.position.set(0, at(0, -4.6), -4.6); G.fuse = 6; stage(4); say('fuse') } if (act === 'nest') killNest(G.q); if (act === 'hook') { G.hk = clamp(P.x, 84.5, 111); HK.push(rope(G.hk)); sfx.clang(); say(G.hk > 104 ? 'side' : 'hook', 2.6); P.yaw = 0 } if (act === 'rope') { G.climb = true; G.cy = 0; P.x = G.rx; P.yaw = 0; P.pit = .5; P.aim = P.cr = false; btns() } if (act === 'therm') { const q = HG[G.q]; G.guns[G.q] = 1; boom(q.x, q.z, .8, q.y + 1.4); FIRES[8 + G.q] = [q.x, q.z, 1.4, q.y + 1.6]; if (G.guns[0] && G.guns[1]) { stage(25); say('g2', 3.4) } else { G.rs = 2.5; hud() } } if (act === 'knife') { G.q.dead = true; G.q.sus = 0; G.downs++; sfx.clip(); say('fk', 1.8) } if (act === 'cut') { G.cut = true; LINE.visible = false; sfx.click(); stage(34); say('fc', 3) } if (act === 'sat') { SATCH.visible = true; SATCH.position.set(SAT[0] + .5, at(...SAT), SAT[1]); G.fuse = 9; stage(35); say('fs') } if (act === 'flare') { sfx.flare(); G.fl = { x: P.x, y: P.y + 2, z: P.z - 1, v: 30 }; if (FR) { stage(37); tankAt(-6, -51, PI / 2); say('tk1', 3.4) } else win() } } } else hold = 0
  if (G.stage === 2) TUBE.rotation.y = 0
  $('#bar').style.display = act && hold > 0 ? 'block' : 'none'; if (need) $('#bar b').style.width = hold / need * 100 + '%'
  const e = $('#mk'); if (mk) { const p = tv.set(mk[0], mk[2] ?? at(mk[0], mk[1]) + 1.7, mk[1]), d = dist(mk[0], mk[1]); p.project(C); let x = p.x, y = p.y; if (p.z > 1) { x = -x * 9; y = -.6 } x = clamp(x, -.86, .86); y = clamp(y, -.35, .66); e.style.display = d < 1.5 ? 'none' : 'block'; e.style.transform = `translate(${(x + 1) / 2 * innerWidth}px,${(1 - y) / 2 * innerHeight}px) translate(-50%,-50%)`; e.lastChild.textContent = floor(d) + 'm' } else e.style.display = 'none'
}

// ── 먼 배경 병력 120명: 옆 해변에 오르내린다. 승패와 남은 인원에는 세지 않는다 ──
const BGN = 120, BG = [], BK = {}; let bgT = 0, bgM = null, bgK = ''
const bake = k => BK[k] || (BK[k] = [0, PI, -1].map(ph => { const o = man(k); o.g.scale.setScalar(1); o.g.position.set(0, 0, 0); o.g.rotation.set(0, 0, 0); for (let i = 0; i < 40; i++) pose(o, ph < 0 ? 0 : 1, ph < 0, .05); if (ph >= 0) { o.ph = ph + .9; pose(o, 1, 0, .0001) } o.m.geometry = o.far; o.g.updateMatrixWorld(true); const src = o.far, g = src.clone(), p = g.attributes.position, v = V(0, 0, 0); for (let i = 0; i < p.count; i++) { o.m.boneTransform(i, v); p.setXYZ(i, v.x, v.y, v.z) } g.deleteAttribute('skinIndex'); g.deleteAttribute('skinWeight'); g.computeVertexNormals(); S.remove(o.g); return g }))
for (let i = 0; i < BGN; i++) BG.push({ x: 0, z: 0, w: 0, run: 1, v: 0 })
function crowd(dt) {
  const k = DE ? 'GB' : NC; if (bgK !== k) { bgK = k; if (bgM) bgM.forEach(m => S.remove(m)); bgM = bake(k).map(g => { const m = new T3.InstancedMesh(g, MT, BGN); m.frustumCulled = false; m.instanceMatrix.setUsage(T3.DynamicDrawUsage); S.add(m); return m }); BG.forEach((b, i) => { b.x = US && i % 2 ? rr(-52, 52) : (i % 5 ? -rr(48, 135) : US ? -rr(60, 90) : rr(48, 62)); b.z = rr(12, 92); b.v = rr(3, 4.4); b.run = random() < .6; b.w = rr(.5, 4) }) }
  if (FR && mode !== 'title') { bgM.forEach(m => { m.count = 0 }); return } bgT += dt; if (bgT < .083) return; const d = bgT; bgT = 0; const n = [0, 0, 0]
  for (const [i, b] of BG.entries()) { b.w -= d; if (b.w < 0) { b.run = !b.run; b.w = b.run ? rr(1.5, 4) : rr(1.5, 6) } if (b.run) { b.z -= b.v * d; if (b.z < 8) { b.z = rr(88, 96); b.x = US && i % 2 ? rr(-52, 52) : (i % 5 ? -rr(48, 135) : US ? -rr(60, 90) : rr(48, 62)) } } const q = b.run ? floor(uT.value * 3.4 + i * .37) % 2 : 2; M4.compose(tv.set(b.x, max(at(b.x, b.z), -.75), b.z), Q.setFromAxisAngle(V(0, 1, 0), sin(i * 5) * .3), V(1, 1, 1)); bgM[q].setMatrixAt(n[q]++, M4) }
  bgM.forEach((m, i) => { m.count = n[i]; m.instanceMatrix.needsUpdate = true })
}
// ── 한 장면 ──
let ct = 0, last = 0, slow = 0
function world(dt) {
  uT.value += dt; ft -= dt; crowd(dt); for (const b of SIDE) { b.position.set(BOAT.position.x + b.userData.x, BOAT.position.y, BOAT.position.z); b.children[2].rotation.x = RAMP.rotation.x }
  if (ft < 0) { ft = .16; for (const f of FIRES) { if (f && random() < .5) puff(f[0] + rr(-.5, .5), (f[3] ?? max(at(f[0], f[1]), 0) + 1.8), f[1] + rr(-.5, .5), rr(.5, 1.3), rr(1.6, 3), rr(-.3, .3), rr(4, 7), f[2] * .6, f[2] * 3, SMK, .42); if (f && f[2] < 3 && random() < .5) puff(f[0] + rr(-.6, .6), (f[3] ?? max(at(f[0], f[1]), 0) + 1.6), f[1] + rr(-.6, .6), 0, rr(1, 2.4), 0, .4, .7, .2, FIRE, .7) } }
  for (let i = 0; i < PN; i++) { const p = PS[i]; if (p.l <= 0) { PZ[i] = 0; continue } p.l -= dt; p.vy -= p.g * dt; const k = 1 - dt * 1.1; p.vx *= k; p.vz *= k; if (!p.g) p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const t = 1 - max(p.l, 0) / p.m; PP[i * 3] = p.x; PP[i * 3 + 1] = p.y; PP[i * 3 + 2] = p.z; PZ[i] = lerp(p.s0, p.s1, Math.sqrt(t)); PC[i * 4 + 3] = p.a * min(1, t * 9) * (1 - t) }
  pg.attributes.position.needsUpdate = pg.attributes.q.needsUpdate = pg.attributes.z.needsUpdate = true
  for (let i = 0; i < TN; i++) { const t = TR[i]; if (t.l <= 0) continue; t.s += dt * 330; if (t.s > t.n) { t.l = 0; trM.setMatrixAt(i, Z0); continue } const n = min(5, t.n - t.s); M4.compose(tv.copy(t.a).addScaledVector(t.d, t.s), Q.setFromUnitVectors(V(0, 0, 1), t.d), V(1, 1, max(n, .1))); trM.setMatrixAt(i, M4) } trM.instanceMatrix.needsUpdate = true
  for (let i = NADE.length; i--;) { const n = NADE[i]; n.t -= dt; n.v.y -= 9.8 * dt; n.p.addScaledVector(n.v, dt); const g = at(n.p.x, n.p.z) + .07; if (n.p.y < g) { n.p.y = g; n.v.y *= -.3; n.v.x *= .55; n.v.z *= .55 } for (const q of NEST) if (hypot(n.p.x - q.x, n.p.z - q.z) < 2.7 && n.p.y < q.y + 2.3) { n.v.x *= .1; n.v.z *= .1 } n.m.position.copy(n.p); n.m.rotation.x += dt * 9
    if (n.t <= 0 && n.smoke) { S.remove(n.m); NADE.splice(i, 1); SMOKE.push({ x: n.p.x, z: n.p.z, t: 17 }); say('sm', 2) } else if (n.t <= 0) { S.remove(n.m); NADE.splice(i, 1); boom(n.p.x, n.p.z, .8, n.p.y); noise(n.p.x, n.p.z, 50); if (DE) { for (const e of SQ) if (!e.dead && hypot(n.p.x - e.x, n.p.z - e.z) < 5) { e.dead = true; G.downs++ } } else for (const q of NEST) if (hypot(n.p.x - q.x, n.p.z - q.z) < 5) killNest(q); for (const e of EN) if (!DE && !e.dead && hypot(n.p.x - e.x, n.p.z - e.z) < 4.5) e.dead = true; const d = hypot(n.p.x - P.x, n.p.z - P.z); if (d < 4.5) hurt((4.5 - d) * 22) } }
  if (G.fl) { const f = G.fl; f.v -= 13 * dt; f.y += max(f.v, -1.2) * dt; for (let i = 0; i < 2; i++) puff(f.x + rr(-.2, .2), f.y, f.z, rr(-.3, .3), rr(-.5, .5), rr(-.3, .3), rr(1, 2.4), .5, 2.2, GRN, .8) }
}
function tick(dt) {
  G.t += dt; G.clock += dt; P.cd -= dt; P.hurtT += dt; if (P.rl > 0) { P.rl -= dt; if (P.rl <= 0) { if (NG.one) { P.mag++; if (P.mag < NG.mag) { P.rl = .34; sfx.click() } } else P.mag = NG.mag; hud() } }
  if (P.hurtT > 4) P.hp = min(100, P.hp + dt * 16); if (fireHeld && P.cd <= 0) { fire(); if (P.mag < 1) fireHeld = false }
  move(dt); goal(dt); if (mode !== 'play') return; guns(dt); if (mode !== 'play') return; if (FR) { stealth(dt); if (mode !== 'play') return } else { squad(dt); if (mode !== 'play') return; rifles(dt) } abilities(dt)
  if (G.stage && random() < dt * (DE ? .15 : G.stage > 4 ? .12 : .3)) { const x = G.bx + (US ? rr(-17, 20) : rr(-45, 45)), z = US ? (G.stage > 22 ? rr(-70, -5) : rr(10, 42)) : rr(12, 95); if (hypot(x - P.x, z - P.z) > 11) SHELL.push([x, z, .1]); if (!DE && hypot(x - P.x, z - P.z) > 11) for (const q of SQ) if (!q.dead && q.out && hypot(q.x - x, q.z - z) < 2.6 && (US || random() < .4)) q.dead = true } while (SHELL.length) { const s = SHELL.pop(); boom(s[0], s[1], 1) }
  ct -= dt; if (ct < 0 && G.stage) { ct = .18; const c = chest(), g = NEST.filter(n => !n.dead && (n.i < 2 ? P.z > -12 : n.i === 3 ? P.z > 7 : P.z < -44)), un = y => g.every(n => blocked(n.gun, tv.set(c.x, P.y + y, c.z).clone(), n)); P.safe = un(P.eye - .22) || (US ? P.z < 10 : P.z > .4 && P.z < 5.5); if (DE) P.safe = blocked(V(P.x * .5, 3, 42), c.clone()); const e = $('#cov'); if (FR) { e.textContent = G.al > 0 ? X.al : G.mx > .12 ? X.sus : X.hid; e.style.color = G.al > 0 ? '#f0a07a' : G.mx > .12 ? '#f0d27a' : '#b9d08b' } else if (DE) { e.textContent = P.safe ? X.cover : X.exp; e.style.color = P.safe ? '#b9d08b' : '#f0a07a' } else if (!g.length) e.textContent = ''; else { e.textContent = P.safe ? X.cover : !P.cr && un(.73) ? X.crouchtip : X.exp; e.style.color = P.safe ? '#b9d08b' : '#f0a07a' } } if (!G.stage) $('#cov').textContent = ''
  hud()
}
function camera(dt) {
  dawn()
  shake = max(0, shake - dt * 1.7); kick = max(0, kick - dt * 7)
  if (mode === 'title') { const t = uT.value * .045; C.position.set(sin(t) * 9 - 2, 3.2 + sin(t * 1.7) * .3, 77 - sin(t * .6) * 5); C.rotation.set(-.015, sin(t * .8) * .24 - .16, 0); GUN.visible = false }
  else { const v = hypot(P.vx, P.vz), b = min(v / 5, 1), s = shake * shake * .06; C.position.set(P.x + cos(P.yaw) * sin(P.bob) * .03 * b, P.y + P.eye + abs(cos(P.bob)) * .05 * b, P.z); C.rotation.set(P.pit + rr(-s, s), P.yaw + rr(-s, s), rr(-s, s) + (mode === 'dead' ? .5 : sin(P.bob) * .004 * b)); if (mode === 'dead') C.position.y = P.y + .45
    GUN.visible = mode !== 'dead' && !G.climb; const a = GUN.a = lerp(GUN.a || 0, P.aim ? 1 : 0, 1 - exp(-dt * 14)), r = P.rl > 0 ? NG.one ? .5 + .2 * sin(P.rl / .34 * PI) : sin(clamp((1.7 - P.rl) / 1.7, 0, 1) * PI) : 0, low = G.stage ? 0 : 1, pt = C.aspect < 1 ? .55 : 1
    GUN.position.set(lerp(.15 * pt + sin(P.bob) * .012 * b, 0, a), lerp(-.15 + abs(cos(P.bob)) * .012 * b - r * .1 - low * .12, -.05, a), lerp(-.38, -.36, a) + kick * .045); GUN.rotation.set(kick * .05 + r * .5 - low * .25, lerp(.045, 0, a) + low * .3, lerp(.02, 0, a) - r * .5)
    const f = lerp(70, 40, a); if (abs(C.fov - f) > .05) { C.fov = f; C.updateProjectionMatrix() } $('#x').style.opacity = 1 - a }
  if (fl.t > 0) { fl.t -= dt; if (fl.t <= 0) fl.visible = false } fL.intensity *= .7
  sky.position.set(C.position.x, 0, C.position.z); C.getWorldDirection(dir); const fx = C.position.x + dir.x * 14, fz = C.position.z + dir.z * 14; sun.target.position.set(fx, at(fx, fz), fz); sun.position.copy(sun.target.position).add(SO)
  uS.value = innerHeight * PR / (2 * Math.tan(C.fov * PI / 360)); $('#hurt').style.opacity = mode === 'title' ? 0 : clamp(1 - P.hp / 100, 0, 1) * .85 + (P.hurtT < .25 ? .3 : 0); $('#life b').style.width = max(P.hp, 0) + '%'
}
function step(dt) { if (mode === 'play') tick(dt); if (mode !== 'pause') world(dt); camera(dt); blobs() }
let man0 = false
function loop(t) {
  requestAnimationFrame(loop); if (man0) return; const raw = (t - last) / 1000; last = t; step(clamp(raw, .001, .05)); R.render(S, C)
  if (raw < .2) { slow = lerp(slow, raw, .03); if (slow > .027 && PR > .8) { PR *= .85; R.setPixelRatio(PR); size(); slow = .016 } } // 느리면 화면을 덜 촘촘하게
}
paint(); reset(); G.bx = 0; BOAT.position.set(0, -.16, 104); G.boat = 104; RAMP.rotation.x = -1.78
SQ.forEach((s, i) => { s.g.position.set(-8 + i * 1.7 + sin(i * 9) * 2, 0, 66 - (i * 7) % 19); s.g.position.y = at(s.g.position.x, s.g.position.z); for (let k = 0; k < 30; k++) pose(s, i % 3 ? 1 : 0, !(i % 3), .02 + i * .003) })
window.G = { blocked, V, at, NEST, EN, HG, TC, BX, COV, nation, P, NEST, EN, SQ, K, get G() { return G }, get mode() { return mode }, begin, revive, smoke, cover, canS, canB, alive, PH, SAT, turn, step, stage, hurt, act: v => { acting = v }, fire, toss, H, blocked, draw: () => R.render(S, C), manual: v => { man0 = v }, info: () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, PR }) }
requestAnimationFrame(loop)
})()
