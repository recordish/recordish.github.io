// NORMANDY D-DAY — 모래언덕과 절벽이 이어진 해안의 1인칭 상륙전(미국·영국·프랑스·독일). 구조와 규칙은 docs/NormandyHandoff.md
(() => {
'use strict'
const VER = 'BETA 0.8.1', $ = s => document.querySelector(s), T3 = THREE, V = (x, y, z) => new T3.Vector3(x, y, z)
const { sin, cos, min, max, abs, hypot, random, PI, floor, exp } = Math
const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t, rr = (a, b) => a + random() * (b - a)
const sm = (a, b, v) => { v = clamp((v - a) / (b - a), 0, 1); return v * v * (3 - 2 * v) }
let seed = 1944; const sr = (a = 0, b = 1) => { seed = (seed * 16807) % 2147483647; return a + seed / 2147483647 * (b - a) }
const store = { get: k => { try { return localStorage.getItem('normandy_' + k) } catch { return null } }, set: (k, v) => { try { localStorage.setItem('normandy_' + k, v) } catch { /* 저장이 막힌 브라우저 */ } } }

// ── 글 ──
const TX = {
ko: { go: '참전국 고르기', son: '소리 켜짐', soff: '소리 꺼짐', pick: '참전국 선택', back: '뒤로',
  intro: '1944년 6월 6일 아침, 노르망디 해안. 나라를 고르고 그날의 한 병사가 되어 끝까지 살아남으세요.',
  keys: 'WASD 이동 · 마우스 조준·사격 · 우클릭 정조준 · C 숙이기 · R 장전 · G 수류탄 · E 행동', tch: '왼쪽 원으로 이동, 화면을 밀어 둘러보기. 이어폰을 끼면 더 좋습니다.',
  F: '사격', A: '조준', R: '장전', C: '숙이기', G: '수류탄', hp: '체력', gren: '수류탄', squad: '분대', pause: '일시정지', resume: '계속하기', restart: '처음부터', sens: '시야 속도',
  dead: '쓰러졌습니다', again: '이어서 다시', cover: '엄폐 중', exp: '노출됨', crouchtip: '숙이면 엄폐됩니다', reload: '장전 중', empty: '장전하세요', best: '최고 기록', re: '다시 고르기',
  deadI: '기관총이 쏠 때는 장애물 뒤에서 숙이고, 멈췄을 때 달리세요. 총구를 쏘면 잠시 조용해집니다.', deadD: '모래주머니 뒤에서 숙이면 총알이 막힙니다. 쏠 때만 일어나고, 맞으면 숙여서 회복하세요.',
  o: { 0: '상륙정이 해안에 닿을 때까지 대기', 1: '해변을 건너 방파제까지 가기', 2: '방파제 뒤에서 폭약통 챙기기', 3: '폭약통을 철조망에 설치하기', 4: '물러서기! 곧 터집니다', 5: '모래언덕의 기관총 진지 두 곳 제압하기', 6: '마을 안길로 들어가 신호탄 쏘기', 7: '바닷가 길의 전차에 지원 요청하기', 8: '전차와 함께 카지노 진지로 가기', 9: '무너진 카지노를 확보하고 신호탄 쏘기', 11: '방어선을 끝까지 지키기', 21: '자갈 해변을 건너 절벽 밑까지 가기', 22: '밧줄을 타고 절벽 오르기', 23: '절벽 위 포대 확인하기', 24: '안쪽에 숨긴 대포 두 문 파괴하기', 25: '포대로 돌아와 신호탄 쏘기' },
  s: { 0: '', 1: '기관총이 멈출 때 장애물에서 장애물로 달리세요', 2: '방파제 뒤는 안전합니다', 3: '설치하는 동안 분대가 엄호합니다', 4: '7미터 넘게 떨어지세요', 5: '수류탄을 던지거나 뒷문으로 들어가세요', 6: '집 사이 가운데 길로 가세요', 7: '카지노 벽은 소총과 수류탄으로 못 뚫습니다', 8: '전차 뒤에 붙으면 총알이 막힙니다. 멀어지면 전차가 멈춥니다', 9: '남은 적을 조심하세요', 11: '다섯 명이 참호를 지나가면 집니다. 가까운 병사부터 막으세요', 21: '바위와 구덩이 뒤에 숨으며 달리세요', 22: '밧줄을 잡은 뒤 앞으로 밀면 올라갑니다', 23: '구덩이가 많습니다. 숙이면 숨을 수 있습니다', 24: '나무 울타리 사이를 찾아보세요', 25: '남은 적을 조심하세요' },
  a: { tube: '폭약통 챙기기', set: '누르고 있기: 설치', nest: '누르고 있기: 제압', flare: '누르고 있기: 신호탄', tank: '누르고 있기: 지원 요청', rope: '밧줄 잡기', therm: '누르고 있기: 대포 파괴' },
  y: { b1: '30초 전! 장비 확인해!', b2: '문이 열리면 멈추지 말고 달려!', b3: '행운을 빈다. 해변에서 보자!', f1: '드디어 집으로 돌아간다. 준비해!', f3: '프랑스 땅이다. 우리가 먼저 간다!', ramp: '문 열렸다! 나가! 나가!', mg: '기관총이다! 장애물 뒤로!', go: '쏘는 게 멈췄다! 지금 뛰어!', sup: '기관총이 조용해졌다! 전진!', wall: '방파제다! 여기 붙어!', tube: '폭약통 확보! 철조망으로!', fuse: '터진다! 엎드려!', gap: '길이 열렸다! 모래언덕으로!', n1: '진지 하나 제압! 하나 남았다!', n2: '기관총 전부 제압! 마을로!', man: '한 명 쓰러졌다!', fgap: '영국군이 철조망을 뚫었다! 전차를 찾아!', tk1: '전차가 움직인다! 뒤에 붙어!', tk2: '카지노가 보인다! 쏴!', cas: '카지노가 무너졌다! 전진!', u1: '저 절벽이 우리 목표다! 밧줄 준비해!', u3: '레인저가 길을 연다! 준비!', base: '절벽 밑이다! 밧줄 걸렸다, 올라가!', top: '올라왔다! 포대로!', empty: '대포가 없다! 전신주뿐이야! 안쪽을 찾아!', g1: '대포 하나 파괴! 하나 더 있다!', g2: '대포 두 문 다 부쉈다! 포대로 돌아가!', mg1: '기관총 진지 제압!', d1: '상륙정이다! 자리를 지켜!', d2: '철조망이 뚫렸다! 올라온다!', d3: '멈췄다! 방어선을 지켰다!', d4: '참호를 지나갔다! 막아!' },
  win: { US: '포대를 침묵시켰습니다', GB: '해변이 열렸습니다', FR: '카지노를 되찾았습니다', DE: '방어선을 지켰습니다' }, lose: '방어선이 뚫렸습니다', thru: '뚫림',
  n: { US: ['미국', '제2레인저대대 · 절벽 상륙', '밧줄로 절벽을 올라 숨긴 대포 파괴'], GB: ['영국', '제3보병사단 · 07:25 상륙', '철조망을 폭파하고 해안 진지 제압'], FR: ['프랑스', '키페르 코만도 · 07:31 상륙', '전차를 불러 위스트르앙 카지노 탈환'], DE: ['독일', '제716사단 · 해안 방어', '상륙군을 막아 방어선 지키기'] },
  res: (t, a, n, d) => `걸린 시간 ${t} · 분대 생존 ${a}/${n} · 다시 일어선 횟수 ${d}`, resD: (t, k, d) => `걸린 시간 ${t} · 멈춰 세운 병사 ${k} · 다시 일어선 횟수 ${d}`,
  hd: { US: '실제 푸앵트 뒤 오크에서는 레인저 225명이 약 30미터 절벽을 밧줄로 올랐습니다. 포대에는 대포 대신 전신주가 놓여 있었고, 진짜 대포는 안쪽에서 찾아 부쉈습니다. 이틀 뒤 싸울 수 있는 사람은 약 90명이었습니다. 이 게임은 여러 해변을 한 해안으로 이어 붙였고, 지형과 분대는 지어낸 것입니다.', GB: '실제 소드 해변에는 이날 약 29,000명이 상륙했고, 사상자는 약 630명으로 전해집니다. 해변은 열렸지만 그날 목표였던 캉에는 닿지 못했습니다. 이 게임의 지형과 분대는 단순하게 지어낸 것입니다.', FR: '필리프 키페르가 이끈 프랑스인 코만도 177명은 이날 소드 해변에 내려 위스트르앙의 카지노 진지를 빼앗았습니다. 약 40명이 죽거나 다친 것으로 전해집니다. 이 게임의 지형과 분대는 단순하게 지어낸 것입니다.', DE: '이 게임의 결말은 실제와 다를 수 있습니다. 실제로는 나치 독일이 점령한 해안이 이날 뚫렸고, 프랑스 해방이 시작됐습니다. 오후에 제21기갑사단이 바다까지 반격했지만 해변을 되찾지 못했습니다. 이 게임의 지형과 인물은 지어낸 것입니다.' } },
en: { go: 'Choose your country', son: 'Sound on', soff: 'Sound off', pick: 'Choose your country', back: 'Back',
  intro: 'The morning of June 6, 1944, on the Normandy coast. Choose a country and live through the day as one soldier.',
  keys: 'WASD move · Mouse aim and fire · Right click sights · C crouch · R reload · G grenade · E action', tch: 'Move with the left circle, drag anywhere to look. Best with headphones.',
  F: 'Fire', A: 'Aim', R: 'Reload', C: 'Crouch', G: 'Grenade', hp: 'Health', gren: 'Grenades', squad: 'Squad', pause: 'Paused', resume: 'Resume', restart: 'Start over', sens: 'Look speed',
  dead: 'You are down', again: 'Try again from here', cover: 'In cover', exp: 'Exposed', crouchtip: 'Crouch to take cover', reload: 'Reloading', empty: 'Reload', best: 'Best time', re: 'Choose again',
  deadI: 'Crouch behind obstacles while the guns fire and run when they stop. Shooting at a muzzle keeps it quiet for a moment.', deadD: 'Crouching behind sandbags stops bullets. Stand only to fire, and duck to recover when hit.',
  o: { 0: 'Wait until the craft reaches the shore', 1: 'Cross the beach to the seawall', 2: 'Pick up the bangalore behind the seawall', 3: 'Set the bangalore under the wire', 4: 'Get back! It is about to blow', 5: 'Silence both machine gun nests on the dunes', 6: 'Enter the village lane and fire a flare', 7: 'Ask the tank on the beach road for support', 8: 'Advance on the casino with the tank', 9: 'Secure the ruined casino and fire a flare', 11: 'Hold the line to the end', 21: 'Cross the shingle to the foot of the cliff', 22: 'Climb the cliff by rope', 23: 'Check the gun battery on the cliff', 24: 'Destroy the two guns hidden inland', 25: 'Return to the battery and fire a flare' },
  s: { 0: '', 1: 'Run from obstacle to obstacle when the guns pause', 2: 'You are safe behind the wall', 3: 'Your squad will cover you', 4: 'Stay more than 7 metres away', 5: 'Throw a grenade, or go in by the back door', 6: 'Take the lane between the houses', 7: 'Rifles and grenades cannot break the casino walls', 8: 'Stay behind the tank for cover. It stops if you fall back', 9: 'Watch for anyone left', 11: 'You lose if five get past the trench. Stop the nearest first', 21: 'Run between the rocks and craters', 22: 'Take the rope, then push forward to climb', 23: 'Craters are everywhere. Crouch in one to hide', 24: 'Look among the hedgerow trees', 25: 'Watch for anyone left' },
  a: { tube: 'Pick up bangalore', set: 'Hold: set charge', nest: 'Hold: clear nest', flare: 'Hold: fire flare', tank: 'Hold: ask for support', rope: 'Take the rope', therm: 'Hold: destroy gun' },
  y: { b1: 'Thirty seconds! Check your gear!', b2: 'When the ramp drops, keep moving!', b3: 'Good luck. See you on the beach!', f1: 'We are going home. Get ready!', f3: 'That is France. We go first!', ramp: 'Ramp down! Go! Go!', mg: 'Machine gun! Get behind something!', go: 'They stopped firing! Run!', sup: 'That gun is quiet! Move up!', wall: 'Seawall! Get tight against it!', tube: 'Got the bangalore! To the wire!', fuse: 'Fire in the hole!', gap: 'We have a gap! Up the dunes!', n1: 'One nest down! One to go!', n2: 'Both guns are out! Into the village!', man: 'Man down!', fgap: 'The British cut the wire! Find that tank!', tk1: 'Tank is moving! Get behind it!', tk2: 'There is the casino! Fire!', cas: 'The casino is down! Forward!', u1: 'That cliff is ours! Get the ropes ready!', u3: 'Rangers lead the way! Stand by!', base: 'We are at the cliff! Ropes are up, climb!', top: 'We are up! To the battery!', empty: 'No guns here! Just telephone poles! Search inland!', g1: 'One gun gone! There is another!', g2: 'Both guns destroyed! Back to the battery!', mg1: 'Machine gun nest is out!', d1: 'Landing craft! Hold your position!', d2: 'They are through the wire!', d3: 'They have stopped! The line held!', d4: 'One got past! Stop them!' },
  win: { US: 'The battery is silent', GB: 'The beach is open', FR: 'The casino is taken back', DE: 'The line held' }, lose: 'The line was broken', thru: 'Past',
  n: { US: ['United States', '2nd Ranger Battalion · Cliff assault', 'Climb by rope, destroy the hidden guns'], GB: ['United Kingdom', '3rd Infantry Division · 07:25', 'Blow the wire, silence the strongpoint'], FR: ['France', 'Kieffer commando · 07:31', 'Bring a tank to the Ouistreham casino'], DE: ['Germany', '716th Division · Coastal defence', 'Stop the landing and hold the line'] },
  res: (t, a, n, d) => `Time ${t} · Squad alive ${a}/${n} · Got back up ${d}`, resD: (t, k, d) => `Time ${t} · Soldiers stopped ${k} · Got back up ${d}`,
  hd: { US: 'At the real Pointe du Hoc, 225 Rangers climbed cliffs of about 100 feet by rope. The battery held telephone poles instead of guns; the real guns were found and destroyed inland. Two days later about 90 men could still fight. This game joins several beaches into one coast, and its terrain and squad are invented.', GB: 'About 29,000 men landed on the real Sword Beach that day, with roughly 630 casualties. The beach was opened, but Caen, the goal for the day, was not reached. The terrain and squad here are simplified and invented.', FR: 'The 177 French commandos led by Philippe Kieffer landed on Sword Beach that day and took the casino strongpoint in Ouistreham. About 40 are reported killed or wounded. The terrain and squad here are simplified and invented.', DE: 'The ending here can differ from history. In reality, the coast occupied by Nazi Germany was broken open that day and the liberation of France began. The 21st Panzer Division counterattacked as far as the sea that afternoon but could not retake the beaches. The terrain and people here are invented.' } },
ja: { son: 'サウンド オン', soff: 'サウンド オフ', go: '国を選ぶ', pick: '国を選ぶ', back: '戻る',
  intro: '1944年6月6日の朝、ノルマンディーの海岸。国を選び、その日の一人の兵士として最後まで生き延びてください。',
  keys: 'WASD 移動 · マウス 照準・射撃 · 右クリック 精密照準 · C しゃがむ · R 装填 · G 手榴弾 · E 行動', tch: '左の円で移動し、画面をドラッグして見回します。イヤホンの使用がおすすめです。',
  F: '射撃', A: '照準', R: '装填', C: 'しゃがむ', G: '手榴弾', hp: '体力', gren: '手榴弾', squad: '分隊', pause: '一時停止', resume: '続ける', restart: '最初から', sens: '視点の速さ',
  dead: '倒れました', again: 'ここからやり直す', cover: '遮蔽中', exp: '無防備', crouchtip: 'しゃがむと隠れられます', reload: '装填中', empty: '装填してください', best: '最高記録', re: '選び直す',
  deadI: '機関銃が撃っている間は障害物の後ろでしゃがみ、止まったら走りましょう。銃口を撃つと少しの間静かになります。', deadD: '土のうの後ろでしゃがめば弾を防げます。撃つときだけ立ち、撃たれたらしゃがんで回復しましょう。',
  o: { 0: '上陸用舟艇が岸に着くまで待つ', 1: '浜辺を渡って防波堤まで行く', 2: '防波堤の裏で爆薬筒を取る', 3: '爆薬筒を鉄条網に仕掛ける', 4: '離れろ! もうすぐ爆発する', 5: '砂丘の機関銃陣地を2か所制圧する', 6: '村の小道に入り、信号弾を撃つ', 7: '海沿いの道の戦車に支援を頼む', 8: '戦車とともにカジノの陣地へ進む', 9: '崩れたカジノを確保し、信号弾を撃つ', 11: '防衛線を最後まで守る', 21: '砂利浜を渡って崖の下まで行く', 22: 'ロープで崖を登る', 23: '崖の上の砲台を確かめる', 24: '内陸に隠された大砲2門を破壊する', 25: '砲台に戻って信号弾を撃つ' },
  s: { 0: '', 1: '機関銃が止まったら障害物から障害物へ走りましょう', 2: '防波堤の裏は安全です', 3: '仕掛ける間は分隊が援護します', 4: '7メートル以上離れてください', 5: '手榴弾を投げるか、裏口から入りましょう', 6: '家と家の間の道を進みましょう', 7: 'カジノの壁は小銃や手榴弾では破れません', 8: '戦車の後ろにいれば弾を防げます。離れると戦車は止まります', 9: '残った敵に注意してください', 11: '5人が塹壕を越えると負けです。近い兵士から止めましょう', 21: '岩や穴に隠れながら走りましょう', 22: 'ロープをつかみ、前に進むと登れます', 23: '穴がたくさんあります。しゃがむと隠れられます', 24: '生け垣の木の間を探しましょう', 25: '残った敵に注意してください' },
  a: { tube: '爆薬筒を取る', set: '長押し: 仕掛ける', nest: '長押し: 制圧', flare: '長押し: 信号弾', tank: '長押し: 支援を頼む', rope: 'ロープをつかむ', therm: '長押し: 大砲を破壊' },
  y: { b1: '30秒前! 装備を確認しろ!', b2: '扉が開いたら止まらずに走れ!', b3: '幸運を祈る。浜で会おう!', f1: 'ついに故郷へ帰るぞ。準備しろ!', f3: 'フランスの地だ。我々が先に行く!', ramp: '扉が開いた! 行け! 行け!', mg: '機関銃だ! 物陰に隠れろ!', go: '射撃が止まった! 今だ、走れ!', sup: '機関銃が黙った! 前進!', wall: '防波堤だ! ここに張りつけ!', tube: '爆薬筒を確保! 鉄条網へ!', fuse: '爆発するぞ! 伏せろ!', gap: '道が開いた! 砂丘へ!', n1: '陣地を1つ制圧! 残り1つ!', n2: '機関銃はすべて制圧! 村へ!', man: '1人やられた!', fgap: 'イギリス軍が鉄条網を破った! 戦車を探せ!', tk1: '戦車が動くぞ! 後ろにつけ!', tk2: 'カジノが見えた! 撃て!', cas: 'カジノが崩れた! 前進!', u1: 'あの崖が目標だ! ロープを用意しろ!', u3: 'レンジャーが道を開く! 用意!', base: '崖の下だ! ロープがかかった、登れ!', top: '登りきった! 砲台へ!', empty: '大砲がない! 電柱だけだ! 内陸を探せ!', g1: '大砲を1門破壊! もう1門ある!', g2: '大砲は2門とも破壊した! 砲台へ戻れ!', mg1: '機関銃陣地を制圧!', d1: '上陸用舟艇だ! 持ち場を守れ!', d2: '鉄条網が破られた! 上がってくるぞ!', d3: '止まった! 防衛線を守りきった!', d4: '塹壕を越えられた! 止めろ!' },
  win: { US: '砲台を沈黙させました', GB: '浜辺が開かれました', FR: 'カジノを取り戻しました', DE: '防衛線を守りました' }, lose: '防衛線が破られました', thru: '突破',
  n: { US: ['アメリカ', '第2レンジャー大隊 · 崖への上陸', 'ロープで崖を登り、隠された大砲を破壊'], GB: ['イギリス', '第3歩兵師団 · 07:25 上陸', '鉄条網を爆破し、海岸の陣地を制圧'], FR: ['フランス', 'キーフェル・コマンド · 07:31 上陸', '戦車を呼び、ウイストルアムのカジノを奪還'], DE: ['ドイツ', '第716師団 · 海岸防衛', '上陸軍を食い止め、防衛線を守る'] },
  res: (t, a, n, d) => `かかった時間 ${t} · 分隊の生存 ${a}/${n} · 立ち直った回数 ${d}`, resD: (t, k, d) => `かかった時間 ${t} · 食い止めた兵士 ${k} · 立ち直った回数 ${d}`,
  hd: { US: '実際のオック岬では、225人のレンジャーが約30メートルの崖をロープで登りました。砲台には大砲の代わりに電柱が置かれ、本物の大砲は内陸で見つかり破壊されました。2日後に戦える兵士は約90人でした。このゲームは複数の海岸を1つにつなげており、地形と分隊は創作です。', GB: '実際のソード・ビーチには、この日約29,000人が上陸し、死傷者は約630人と伝えられています。海岸は開かれましたが、その日の目標だったカーンには届きませんでした。このゲームの地形と分隊は簡略化した創作です。', FR: 'フィリップ・キーフェルが率いた177人のフランス人コマンドは、この日ソード・ビーチに上陸し、ウイストルアムのカジノ陣地を奪いました。約40人が死傷したと伝えられています。このゲームの地形と分隊は簡略化した創作です。', DE: 'このゲームの結末は史実と異なることがあります。実際には、ナチス・ドイツが占領していた海岸はこの日に突破され、フランスの解放が始まりました。午後に第21装甲師団が海まで反撃しましたが、海岸を取り戻せませんでした。このゲームの地形と人物は創作です。' } },
es: { son: 'Sonido activado', soff: 'Sonido desactivado', go: 'Elige tu país', pick: 'Elige tu país', back: 'Volver',
  intro: 'La mañana del 6 de junio de 1944, en la costa de Normandía. Elige un país y sobrevive a ese día en la piel de un soldado.',
  keys: 'WASD mover · Ratón apuntar y disparar · Clic derecho mira · C agacharse · R recargar · G granada · E acción', tch: 'Muévete con el círculo izquierdo y arrastra la pantalla para mirar. Mejor con auriculares.',
  F: 'Fuego', A: 'Apuntar', R: 'Recarga', C: 'Agachar', G: 'Granada', hp: 'Salud', gren: 'Granadas', squad: 'Pelotón', pause: 'En pausa', resume: 'Continuar', restart: 'Empezar de nuevo', sens: 'Velocidad de la vista',
  dead: 'Has caído', again: 'Reintentar desde aquí', cover: 'A cubierto', exp: 'Al descubierto', crouchtip: 'Agáchate para cubrirte', reload: 'Recargando', empty: 'Recarga', best: 'Mejor tiempo', re: 'Elegir de nuevo',
  deadI: 'Agáchate tras los obstáculos mientras disparan las ametralladoras y corre cuando paren. Si disparas a la boca del arma, callará un momento.', deadD: 'Agacharte tras los sacos de arena detiene las balas. Levántate solo para disparar y agáchate para recuperarte si te dan.',
  o: { 0: 'Espera a que la lancha llegue a la orilla', 1: 'Cruza la playa hasta el malecón', 2: 'Recoge el tubo explosivo tras el malecón', 3: 'Coloca el tubo explosivo en la alambrada', 4: '¡Atrás! Está a punto de estallar', 5: 'Silencia los dos nidos de ametralladora de las dunas', 6: 'Entra en la calle del pueblo y lanza una bengala', 7: 'Pide apoyo al tanque de la carretera de la playa', 8: 'Avanza hacia el casino con el tanque', 9: 'Asegura el casino en ruinas y lanza una bengala', 11: 'Defiende la línea hasta el final', 21: 'Cruza la playa de guijarros hasta el pie del acantilado', 22: 'Trepa el acantilado con la cuerda', 23: 'Comprueba la batería del acantilado', 24: 'Destruye los dos cañones ocultos tierra adentro', 25: 'Vuelve a la batería y lanza una bengala' },
  s: { 0: '', 1: 'Corre de obstáculo en obstáculo cuando paren las ametralladoras', 2: 'Tras el malecón no hay peligro', 3: 'Tu pelotón te cubre mientras lo colocas', 4: 'Aléjate más de 7 metros', 5: 'Lanza una granada o entra por la puerta trasera', 6: 'Ve por la calle entre las casas', 7: 'Los fusiles y las granadas no rompen los muros del casino', 8: 'Quédate tras el tanque para cubrirte. Si te alejas, se detiene', 9: 'Cuidado con los que queden', 11: 'Pierdes si cinco pasan la trinchera. Detén primero a los más cercanos', 21: 'Corre entre las rocas y los cráteres', 22: 'Agarra la cuerda y avanza para trepar', 23: 'Hay cráteres por todas partes. Agáchate en uno para esconderte', 24: 'Busca entre los árboles del seto', 25: 'Cuidado con los que queden' },
  a: { tube: 'Recoger el tubo explosivo', set: 'Mantén: colocar', nest: 'Mantén: despejar', flare: 'Mantén: bengala', tank: 'Mantén: pedir apoyo', rope: 'Agarrar la cuerda', therm: 'Mantén: destruir cañón' },
  y: { b1: '¡Treinta segundos! ¡Revisad el equipo!', b2: '¡Cuando baje la rampa, no paréis!', b3: 'Buena suerte. ¡Nos vemos en la playa!', f1: 'Por fin volvemos a casa. ¡Preparaos!', f3: 'Eso es Francia. ¡Nosotros primero!', ramp: '¡Rampa abajo! ¡Vamos! ¡Vamos!', mg: '¡Ametralladora! ¡A cubierto!', go: '¡Han dejado de disparar! ¡Corred!', sup: '¡Esa ametralladora calla! ¡Avanzad!', wall: '¡El malecón! ¡Pegaos a él!', tube: '¡Tengo el tubo! ¡A la alambrada!', fuse: '¡Va a estallar! ¡Al suelo!', gap: '¡Hay paso! ¡A las dunas!', n1: '¡Un nido menos! ¡Queda uno!', n2: '¡Las dos ametralladoras fuera! ¡Al pueblo!', man: '¡Hombre caído!', fgap: '¡Los británicos han cortado la alambrada! ¡Buscad el tanque!', tk1: '¡El tanque se mueve! ¡Poneos detrás!', tk2: '¡Ahí está el casino! ¡Fuego!', cas: '¡El casino ha caído! ¡Adelante!', u1: '¡Ese acantilado es nuestro objetivo! ¡Preparad las cuerdas!', u3: '¡Los Rangers abren el camino! ¡Listos!', base: '¡Al pie del acantilado! ¡Cuerdas listas, trepad!', top: '¡Estamos arriba! ¡A la batería!', empty: '¡No hay cañones! ¡Solo postes de teléfono! ¡Buscad tierra adentro!', g1: '¡Un cañón destruido! ¡Hay otro!', g2: '¡Los dos cañones destruidos! ¡Volved a la batería!', mg1: '¡Nido de ametralladora eliminado!', d1: '¡Lanchas de desembarco! ¡Mantened la posición!', d2: '¡Han pasado la alambrada!', d3: '¡Se han detenido! ¡La línea resistió!', d4: '¡Uno ha pasado! ¡Detenedlos!' },
  win: { US: 'La batería guarda silencio', GB: 'La playa está abierta', FR: 'El casino ha sido recuperado', DE: 'La línea resistió' }, lose: 'La línea se rompió', thru: 'Han pasado',
  n: { US: ['Estados Unidos', '2.º Batallón Ranger · Acantilado', 'Trepa con cuerdas y destruye los cañones ocultos'], GB: ['Reino Unido', '3.ª División de Infantería · 07:25', 'Vuela la alambrada y toma las posiciones'], FR: ['Francia', 'Comando Kieffer · 07:31', 'Lleva un tanque al casino de Ouistreham'], DE: ['Alemania', '716.ª División · Defensa costera', 'Frena el desembarco y mantén la línea'] },
  res: (t, a, n, d) => `Tiempo ${t} · Pelotón con vida ${a}/${n} · Veces que te levantaste ${d}`, resD: (t, k, d) => `Tiempo ${t} · Soldados detenidos ${k} · Veces que te levantaste ${d}`,
  hd: { US: 'En la verdadera Pointe du Hoc, 225 Rangers treparon con cuerdas acantilados de unos 30 metros. En la batería había postes de teléfono en lugar de cañones; los auténticos se encontraron y destruyeron tierra adentro. Dos días después, unos 90 hombres podían seguir luchando. Este juego une varias playas en una sola costa, y el terreno y el pelotón son inventados.', GB: 'Unos 29 000 hombres desembarcaron ese día en la verdadera playa Sword, con unas 630 bajas. La playa quedó abierta, pero no se alcanzó Caen, el objetivo del día. El terreno y el pelotón de este juego son inventados y simplificados.', FR: 'Los 177 comandos franceses dirigidos por Philippe Kieffer desembarcaron ese día en la playa Sword y tomaron la posición del casino de Ouistreham. Se calcula que unos 40 murieron o resultaron heridos. El terreno y el pelotón de este juego son inventados y simplificados.', DE: 'El final de este juego puede diferir de la historia. En realidad, la costa ocupada por la Alemania nazi se rompió ese día y comenzó la liberación de Francia. La 21.ª División Panzer contraatacó hasta el mar por la tarde, pero no recuperó las playas. El terreno y las personas de este juego son inventados.' } },
pt: { son: 'Som ligado', soff: 'Som desligado', go: 'Escolhe o teu país', pick: 'Escolhe o teu país', back: 'Voltar',
  intro: 'A manhã de 6 de junho de 1944, na costa da Normandia. Escolhe um país e sobrevive a esse dia na pele de um soldado.',
  keys: 'WASD mover · Rato apontar e disparar · Botão direito mira · C agachar · R recarregar · G granada · E ação', tch: 'Move-te com o círculo da esquerda e arrasta o ecrã para olhar. Melhor com auscultadores.',
  F: 'Fogo', A: 'Mirar', R: 'Recarga', C: 'Agachar', G: 'Granada', hp: 'Vida', gren: 'Granadas', squad: 'Pelotão', pause: 'Em pausa', resume: 'Continuar', restart: 'Recomeçar', sens: 'Velocidade da vista',
  dead: 'Caíste', again: 'Tentar de novo daqui', cover: 'Abrigado', exp: 'Exposto', crouchtip: 'Agacha-te para te abrigares', reload: 'A recarregar', empty: 'Recarrega', best: 'Melhor tempo', re: 'Escolher de novo',
  deadI: 'Agacha-te atrás dos obstáculos enquanto as metralhadoras disparam e corre quando pararem. Disparar contra o cano cala-as por um momento.', deadD: 'Agachar atrás dos sacos de areia trava as balas. Levanta-te só para disparar e baixa-te para recuperar quando fores atingido.',
  o: { 0: 'Espera que a lancha chegue à costa', 1: 'Atravessa a praia até ao paredão', 2: 'Apanha o tubo explosivo atrás do paredão', 3: 'Coloca o tubo explosivo no arame farpado', 4: 'Para trás! Está quase a explodir', 5: 'Silencia os dois ninhos de metralhadora nas dunas', 6: 'Entra na rua da aldeia e lança um sinal luminoso', 7: 'Pede apoio ao tanque na estrada da praia', 8: 'Avança até ao casino com o tanque', 9: 'Toma o casino em ruínas e lança um sinal luminoso', 11: 'Defende a linha até ao fim', 21: 'Atravessa a praia de seixos até à base da falésia', 22: 'Sobe a falésia pela corda', 23: 'Verifica a bateria na falésia', 24: 'Destrói os dois canhões escondidos no interior', 25: 'Volta à bateria e lança um sinal luminoso' },
  s: { 0: '', 1: 'Corre de obstáculo em obstáculo quando as metralhadoras param', 2: 'Atrás do paredão não há perigo', 3: 'O teu pelotão dá-te cobertura enquanto o colocas', 4: 'Afasta-te mais de 7 metros', 5: 'Lança uma granada ou entra pela porta das traseiras', 6: 'Segue pela rua entre as casas', 7: 'Espingardas e granadas não furam as paredes do casino', 8: 'Fica atrás do tanque para te abrigares. Se te afastares, ele para', 9: 'Cuidado com quem ainda resta', 11: 'Perdes se cinco passarem a trincheira. Trava primeiro os mais próximos', 21: 'Corre entre as rochas e as crateras', 22: 'Agarra a corda e avança para subir', 23: 'Há crateras por todo o lado. Agacha-te numa para te esconderes', 24: 'Procura entre as árvores da sebe', 25: 'Cuidado com quem ainda resta' },
  a: { tube: 'Apanhar o tubo explosivo', set: 'Mantém: colocar', nest: 'Mantém: neutralizar', flare: 'Mantém: sinal luminoso', tank: 'Mantém: pedir apoio', rope: 'Agarrar a corda', therm: 'Mantém: destruir canhão' },
  y: { b1: 'Trinta segundos! Verifiquem o equipamento!', b2: 'Quando a rampa descer, não parem!', b3: 'Boa sorte. Vemo-nos na praia!', f1: 'Vamos finalmente para casa. Preparem-se!', f3: 'Aquilo é França. Nós vamos primeiro!', ramp: 'Rampa em baixo! Vão! Vão!', mg: 'Metralhadora! Abriguem-se!', go: 'Pararam de disparar! Corram!', sup: 'Aquela metralhadora calou-se! Avancem!', wall: 'O paredão! Encostem-se bem!', tube: 'Tenho o tubo! Ao arame!', fuse: 'Vai explodir! Para o chão!', gap: 'Temos passagem! Às dunas!', n1: 'Um ninho a menos! Falta um!', n2: 'As duas metralhadoras calaram-se! Para a aldeia!', man: 'Homem ferido!', fgap: 'Os britânicos cortaram o arame! Procurem o tanque!', tk1: 'O tanque está a andar! Vão para trás dele!', tk2: 'Ali está o casino! Fogo!', cas: 'O casino caiu! Em frente!', u1: 'Aquela falésia é o nosso alvo! Preparem as cordas!', u3: 'Os Rangers abrem caminho! Preparados!', base: 'Estamos na falésia! Cordas prontas, subam!', top: 'Chegámos ao topo! À bateria!', empty: 'Não há canhões! Só postes de telefone! Procurem no interior!', g1: 'Um canhão destruído! Há outro!', g2: 'Os dois canhões destruídos! De volta à bateria!', mg1: 'Ninho de metralhadora neutralizado!', d1: 'Lanchas de desembarque! Mantenham a posição!', d2: 'Passaram o arame farpado!', d3: 'Pararam! A linha aguentou!', d4: 'Um passou! Travem-nos!' },
  win: { US: 'A bateria está em silêncio', GB: 'A praia está aberta', FR: 'O casino foi reconquistado', DE: 'A linha aguentou' }, lose: 'A linha foi quebrada', thru: 'Passaram',
  n: { US: ['Estados Unidos', '2.º Batalhão Ranger · Falésia', 'Sobe pela corda e destrói os canhões escondidos'], GB: ['Reino Unido', '3.ª Divisão de Infantaria · 07:25', 'Rebenta o arame e silencia as posições'], FR: ['França', 'Comando Kieffer · 07:31', 'Leva um tanque ao casino de Ouistreham'], DE: ['Alemanha', '716.ª Divisão · Defesa costeira', 'Trava o desembarque e mantém a linha'] },
  res: (t, a, n, d) => `Tempo ${t} · Pelotão vivo ${a}/${n} · Vezes que te levantaste ${d}`, resD: (t, k, d) => `Tempo ${t} · Soldados travados ${k} · Vezes que te levantaste ${d}`,
  hd: { US: 'Na verdadeira Pointe du Hoc, 225 Rangers subiram por cordas falésias de cerca de 30 metros. Na bateria havia postes de telefone em vez de canhões; os verdadeiros foram encontrados e destruídos no interior. Dois dias depois, cerca de 90 homens ainda podiam combater. Este jogo junta várias praias numa só costa, e o terreno e o pelotão são inventados.', GB: 'Cerca de 29 000 homens desembarcaram nesse dia na verdadeira praia Sword, com cerca de 630 baixas. A praia foi aberta, mas Caen, o objetivo do dia, não foi alcançada. O terreno e o pelotão deste jogo são inventados e simplificados.', FR: 'Os 177 comandos franceses liderados por Philippe Kieffer desembarcaram nesse dia na praia Sword e tomaram a posição do casino de Ouistreham. Estima-se que cerca de 40 tenham morrido ou ficado feridos. O terreno e o pelotão deste jogo são inventados e simplificados.', DE: 'O final deste jogo pode ser diferente da história. Na realidade, a costa ocupada pela Alemanha nazi foi rompida nesse dia e começou a libertação de França. À tarde, a 21.ª Divisão Panzer contra-atacou até ao mar, mas não conseguiu reconquistar as praias. O terreno e as pessoas deste jogo são inventados.' } },
id: { son: 'Suara nyala', soff: 'Suara mati', go: 'Pilih negaramu', pick: 'Pilih negaramu', back: 'Kembali',
  intro: 'Pagi hari 6 Juni 1944 di pantai Normandia. Pilih negara dan bertahanlah melewati hari itu sebagai seorang prajurit.',
  keys: 'WASD bergerak · Tetikus bidik dan tembak · Klik kanan bidikan · C jongkok · R isi peluru · G granat · E aksi', tch: 'Bergerak dengan lingkaran kiri, geser layar untuk melihat sekeliling. Lebih seru dengan earphone.',
  F: 'Tembak', A: 'Bidik', R: 'Isi', C: 'Jongkok', G: 'Granat', hp: 'Nyawa', gren: 'Granat', squad: 'Regu', pause: 'Dijeda', resume: 'Lanjutkan', restart: 'Mulai dari awal', sens: 'Kecepatan pandangan',
  dead: 'Kamu tumbang', again: 'Coba lagi dari sini', cover: 'Terlindung', exp: 'Terbuka', crouchtip: 'Jongkok untuk berlindung', reload: 'Mengisi peluru', empty: 'Isi peluru', best: 'Waktu terbaik', re: 'Pilih lagi',
  deadI: 'Jongkok di balik rintangan saat senapan mesin menembak dan lari saat berhenti. Menembak moncongnya membuatnya diam sejenak.', deadD: 'Jongkok di balik karung pasir menahan peluru. Berdiri hanya untuk menembak, dan jongkok untuk pulih saat tertembak.',
  o: { 0: 'Tunggu sampai kapal pendarat tiba di pantai', 1: 'Seberangi pantai menuju tembok laut', 2: 'Ambil tabung peledak di balik tembok laut', 3: 'Pasang tabung peledak di kawat berduri', 4: 'Mundur! Sebentar lagi meledak', 5: 'Bungkam dua sarang senapan mesin di bukit pasir', 6: 'Masuk ke jalan desa dan tembakkan suar', 7: 'Minta bantuan tank di jalan pantai', 8: 'Maju ke kasino bersama tank', 9: 'Amankan kasino yang runtuh dan tembakkan suar', 11: 'Pertahankan garis sampai akhir', 21: 'Seberangi pantai kerikil ke kaki tebing', 22: 'Panjat tebing dengan tali', 23: 'Periksa baterai meriam di atas tebing', 24: 'Hancurkan dua meriam yang disembunyikan di pedalaman', 25: 'Kembali ke baterai dan tembakkan suar' },
  s: { 0: '', 1: 'Lari dari satu rintangan ke rintangan lain saat tembakan berhenti', 2: 'Di balik tembok laut kamu aman', 3: 'Regumu melindungimu selama pemasangan', 4: 'Menjauh lebih dari 7 meter', 5: 'Lempar granat atau masuk lewat pintu belakang', 6: 'Lewati jalan di antara rumah-rumah', 7: 'Senapan dan granat tidak bisa menembus dinding kasino', 8: 'Tetap di belakang tank agar terlindung. Tank berhenti jika kamu menjauh', 9: 'Waspadai musuh yang tersisa', 11: 'Kamu kalah jika lima orang melewati parit. Hentikan yang terdekat dulu', 21: 'Lari di antara batu dan kawah', 22: 'Pegang tali, lalu maju untuk memanjat', 23: 'Kawah ada di mana-mana. Jongkok di dalamnya untuk bersembunyi', 24: 'Cari di antara pepohonan pagar', 25: 'Waspadai musuh yang tersisa' },
  a: { tube: 'Ambil tabung peledak', set: 'Tahan: pasang', nest: 'Tahan: bersihkan', flare: 'Tahan: tembakkan suar', tank: 'Tahan: minta bantuan', rope: 'Pegang tali', therm: 'Tahan: hancurkan meriam' },
  y: { b1: 'Tiga puluh detik! Periksa perlengkapan!', b2: 'Begitu pintu turun, terus lari!', b3: 'Semoga beruntung. Sampai jumpa di pantai!', f1: 'Akhirnya kita pulang. Bersiap!', f3: 'Itu tanah Prancis. Kita duluan!', ramp: 'Pintu turun! Maju! Maju!', mg: 'Senapan mesin! Berlindung!', go: 'Tembakan berhenti! Lari!', sup: 'Senapan mesin itu diam! Maju!', wall: 'Tembok laut! Merapat ke sini!', tube: 'Tabung peledak didapat! Ke kawat berduri!', fuse: 'Akan meledak! Tiarap!', gap: 'Jalan terbuka! Ke bukit pasir!', n1: 'Satu sarang lumpuh! Tinggal satu!', n2: 'Semua senapan mesin lumpuh! Ke desa!', man: 'Satu orang tumbang!', fgap: 'Pasukan Inggris menembus kawat! Cari tank itu!', tk1: 'Tank bergerak! Ikuti dari belakang!', tk2: 'Itu kasinonya! Tembak!', cas: 'Kasino runtuh! Maju!', u1: 'Tebing itu sasaran kita! Siapkan tali!', u3: 'Ranger membuka jalan! Bersiap!', base: 'Kita di kaki tebing! Tali terpasang, panjat!', top: 'Kita sudah di atas! Ke baterai!', empty: 'Tidak ada meriam! Hanya tiang telepon! Cari ke pedalaman!', g1: 'Satu meriam hancur! Masih ada satu!', g2: 'Kedua meriam hancur! Kembali ke baterai!', mg1: 'Sarang senapan mesin lumpuh!', d1: 'Kapal pendarat! Pertahankan posisi!', d2: 'Mereka menembus kawat berduri!', d3: 'Mereka berhenti! Garis bertahan!', d4: 'Ada yang lolos! Hentikan mereka!' },
  win: { US: 'Baterai sudah bungkam', GB: 'Pantai sudah terbuka', FR: 'Kasino berhasil direbut kembali', DE: 'Garis pertahanan bertahan' }, lose: 'Garis pertahanan jebol', thru: 'Lolos',
  n: { US: ['Amerika Serikat', 'Batalion Ranger ke-2 · Serbuan tebing', 'Panjat dengan tali, hancurkan meriam tersembunyi'], GB: ['Inggris', 'Divisi Infanteri ke-3 · 07:25', 'Ledakkan kawat, bungkam pos pantai'], FR: ['Prancis', 'Komando Kieffer · 07:31', 'Bawa tank ke kasino Ouistreham'], DE: ['Jerman', 'Divisi ke-716 · Pertahanan pantai', 'Hentikan pendaratan dan pertahankan garis'] },
  res: (t, a, n, d) => `Waktu ${t} · Regu selamat ${a}/${n} · Bangkit kembali ${d}`, resD: (t, k, d) => `Waktu ${t} · Prajurit dihentikan ${k} · Bangkit kembali ${d}`,
  hd: { US: 'Di Pointe du Hoc yang sebenarnya, 225 Ranger memanjat tebing setinggi sekitar 30 meter dengan tali. Baterai itu berisi tiang telepon, bukan meriam; meriam aslinya ditemukan dan dihancurkan di pedalaman. Dua hari kemudian sekitar 90 orang masih bisa bertempur. Permainan ini menyatukan beberapa pantai menjadi satu, dan medan serta regunya rekaan.', GB: 'Sekitar 29.000 orang mendarat di Pantai Sword yang sebenarnya pada hari itu, dengan sekitar 630 korban. Pantai berhasil dibuka, tetapi Caen, sasaran hari itu, tidak tercapai. Medan dan regu di sini rekaan yang disederhanakan.', FR: 'Sebanyak 177 komando Prancis pimpinan Philippe Kieffer mendarat di Pantai Sword hari itu dan merebut pos kasino di Ouistreham. Sekitar 40 orang dilaporkan tewas atau terluka. Medan dan regu di sini rekaan yang disederhanakan.', DE: 'Akhir permainan ini bisa berbeda dari sejarah. Kenyataannya, pantai yang diduduki Jerman Nazi ditembus pada hari itu dan pembebasan Prancis dimulai. Sore harinya Divisi Panzer ke-21 menyerang balik hingga ke laut, tetapi tidak berhasil merebut kembali pantai. Medan dan tokoh di sini rekaan.' } },
de: { son: 'Ton an', soff: 'Ton aus', go: 'Wähle dein Land', pick: 'Wähle dein Land', back: 'Zurück',
  intro: 'Der Morgen des 6. Juni 1944 an der Küste der Normandie. Wähle ein Land und überstehe diesen Tag als einzelner Soldat.',
  keys: 'WASD bewegen · Maus zielen und schießen · Rechtsklick Visier · C ducken · R nachladen · G Granate · E Aktion', tch: 'Mit dem linken Kreis bewegen, über den Bildschirm ziehen, um dich umzusehen. Am besten mit Kopfhörern.',
  F: 'Feuer', A: 'Zielen', R: 'Laden', C: 'Ducken', G: 'Granate', hp: 'Leben', gren: 'Granaten', squad: 'Trupp', pause: 'Pause', resume: 'Weiter', restart: 'Neu beginnen', sens: 'Blicktempo',
  dead: 'Du bist gefallen', again: 'Von hier weiterversuchen', cover: 'In Deckung', exp: 'Ungeschützt', crouchtip: 'Ducken gibt Deckung', reload: 'Lädt nach', empty: 'Nachladen', best: 'Bestzeit', re: 'Neu wählen',
  deadI: 'Duck dich hinter Hindernisse, solange die Maschinengewehre feuern, und lauf, wenn sie schweigen. Schüsse auf die Mündung bringen sie kurz zum Schweigen.', deadD: 'Geduckt hinter den Sandsäcken bist du vor Kugeln sicher. Steh nur zum Schießen auf und duck dich nach einem Treffer, um dich zu erholen.',
  o: { 0: 'Warte, bis das Boot das Ufer erreicht', 1: 'Über den Strand zur Ufermauer', 2: 'Nimm das Sprengrohr hinter der Ufermauer', 3: 'Bring das Sprengrohr am Stacheldraht an', 4: 'Zurück! Gleich explodiert es', 5: 'Schalte beide MG-Nester in den Dünen aus', 6: 'Geh in die Dorfgasse und schieß eine Leuchtkugel ab', 7: 'Bitte den Panzer an der Strandstraße um Hilfe', 8: 'Rücke mit dem Panzer zum Kasino vor', 9: 'Sichere das zerstörte Kasino und schieß eine Leuchtkugel ab', 11: 'Halte die Linie bis zum Schluss', 21: 'Über den Kiesstrand zum Fuß der Klippe', 22: 'Klettere am Seil die Klippe hinauf', 23: 'Überprüfe die Batterie auf der Klippe', 24: 'Zerstöre die zwei Geschütze im Hinterland', 25: 'Zurück zur Batterie und Leuchtkugel abschießen' },
  s: { 0: '', 1: 'Lauf von Hindernis zu Hindernis, wenn die MGs schweigen', 2: 'Hinter der Mauer bist du sicher', 3: 'Dein Trupp gibt dir dabei Deckung', 4: 'Halte mehr als 7 Meter Abstand', 5: 'Wirf eine Granate oder geh durch die Hintertür', 6: 'Nimm die Gasse zwischen den Häusern', 7: 'Gewehre und Granaten durchbrechen die Kasinomauern nicht', 8: 'Bleib hinter dem Panzer in Deckung. Fällst du zurück, hält er an', 9: 'Achte auf verbliebene Gegner', 11: 'Kommen fünf am Graben vorbei, hast du verloren. Stoppe zuerst die nächsten', 21: 'Lauf zwischen Felsen und Kratern', 22: 'Greif das Seil und geh vorwärts, um zu klettern', 23: 'Überall sind Krater. Duck dich hinein, um dich zu verstecken', 24: 'Such zwischen den Bäumen der Hecke', 25: 'Achte auf verbliebene Gegner' },
  a: { tube: 'Sprengrohr nehmen', set: 'Halten: anbringen', nest: 'Halten: ausschalten', flare: 'Halten: Leuchtkugel', tank: 'Halten: Hilfe anfordern', rope: 'Seil greifen', therm: 'Halten: Geschütz zerstören' },
  y: { b1: 'Dreißig Sekunden! Ausrüstung prüfen!', b2: 'Wenn die Rampe fällt, nicht stehen bleiben!', b3: 'Viel Glück. Wir sehen uns am Strand!', f1: 'Endlich geht es nach Hause. Macht euch bereit!', f3: 'Das ist Frankreich. Wir gehen zuerst!', ramp: 'Rampe unten! Los! Los!', mg: 'Maschinengewehr! In Deckung!', go: 'Sie feuern nicht mehr! Lauft!', sup: 'Das MG schweigt! Vorrücken!', wall: 'Die Ufermauer! Dicht ran!', tube: 'Sprengrohr gesichert! Zum Draht!', fuse: 'Gleich knallt es! Runter!', gap: 'Der Weg ist frei! In die Dünen!', n1: 'Ein Nest erledigt! Noch eins!', n2: 'Beide MGs sind aus! Ins Dorf!', man: 'Mann getroffen!', fgap: 'Die Briten sind durch den Draht! Sucht den Panzer!', tk1: 'Der Panzer rollt! Dahinter bleiben!', tk2: 'Da ist das Kasino! Feuer!', cas: 'Das Kasino ist gefallen! Vorwärts!', u1: 'Die Klippe ist unser Ziel! Seile bereit machen!', u3: 'Die Ranger gehen voran! Bereithalten!', base: 'Wir sind an der Klippe! Seile hängen, klettert!', top: 'Wir sind oben! Zur Batterie!', empty: 'Keine Geschütze! Nur Telefonmasten! Sucht im Hinterland!', g1: 'Ein Geschütz zerstört! Es gibt noch eins!', g2: 'Beide Geschütze zerstört! Zurück zur Batterie!', mg1: 'MG-Nest ausgeschaltet!', d1: 'Landungsboote! Stellung halten!', d2: 'Sie sind durch den Draht!', d3: 'Sie stehen! Die Linie hat gehalten!', d4: 'Einer ist durch! Haltet sie auf!' },
  win: { US: 'Die Batterie schweigt', GB: 'Der Strand ist offen', FR: 'Das Kasino ist zurückerobert', DE: 'Die Linie hat gehalten' }, lose: 'Die Linie ist durchbrochen', thru: 'Durch',
  n: { US: ['USA', '2. Ranger-Bataillon · Klippensturm', 'Am Seil hinauf, versteckte Geschütze zerstören'], GB: ['Großbritannien', '3. Infanteriedivision · 07:25', 'Draht sprengen, Stützpunkte ausschalten'], FR: ['Frankreich', 'Kommando Kieffer · 07:31', 'Einen Panzer zum Kasino von Ouistreham bringen'], DE: ['Deutschland', '716. Division · Küstenverteidigung', 'Die Landung aufhalten und die Linie halten'] },
  res: (t, a, n, d) => `Zeit ${t} · Trupp am Leben ${a}/${n} · Wieder aufgestanden ${d}`, resD: (t, k, d) => `Zeit ${t} · Aufgehaltene Soldaten ${k} · Wieder aufgestanden ${d}`,
  hd: { US: 'Am echten Pointe du Hoc kletterten 225 Ranger an Seilen rund 30 Meter hohe Klippen hinauf. In der Batterie lagen Telefonmasten statt Geschütze; die echten wurden im Hinterland gefunden und zerstört. Zwei Tage später waren noch etwa 90 Mann kampffähig. Dieses Spiel fügt mehrere Strände zu einer Küste zusammen; Gelände und Trupp sind erfunden.', GB: 'Am echten Sword Beach landeten an diesem Tag etwa 29.000 Mann, rund 630 wurden getötet, verwundet oder vermisst. Der Strand wurde geöffnet, doch Caen, das Tagesziel, wurde nicht erreicht. Gelände und Trupp sind hier vereinfacht und erfunden.', FR: 'Die 177 französischen Kommandosoldaten unter Philippe Kieffer landeten an diesem Tag am Sword Beach und nahmen den Stützpunkt im Kasino von Ouistreham ein. Etwa 40 sollen getötet oder verwundet worden sein. Gelände und Trupp sind hier vereinfacht und erfunden.', DE: 'Das Ende dieses Spiels kann von der Geschichte abweichen. Tatsächlich wurde die vom nationalsozialistischen Deutschland besetzte Küste an diesem Tag durchbrochen, und die Befreiung Frankreichs begann. Am Nachmittag stieß die 21. Panzerdivision bis zum Meer vor, konnte die Strände aber nicht zurückerobern. Gelände und Personen sind hier erfunden.' } },
it: { son: 'Audio attivo', soff: 'Audio disattivato', go: 'Scegli il tuo paese', pick: 'Scegli il tuo paese', back: 'Indietro',
  intro: 'La mattina del 6 giugno 1944, sulla costa della Normandia. Scegli un paese e sopravvivi a quella giornata nei panni di un soldato.',
  keys: 'WASD muoversi · Mouse mirare e sparare · Clic destro mirino · C abbassarsi · R ricaricare · G granata · E azione', tch: 'Muoviti con il cerchio a sinistra, trascina lo schermo per guardarti intorno. Meglio con le cuffie.',
  F: 'Fuoco', A: 'Mira', R: 'Ricarica', C: 'Giù', G: 'Granata', hp: 'Salute', gren: 'Granate', squad: 'Squadra', pause: 'In pausa', resume: 'Continua', restart: 'Ricomincia', sens: 'Velocità visuale',
  dead: 'Sei a terra', again: 'Riprova da qui', cover: 'Al riparo', exp: 'Allo scoperto', crouchtip: 'Abbassati per ripararti', reload: 'Ricarica in corso', empty: 'Ricarica', best: 'Miglior tempo', re: 'Scegli di nuovo',
  deadI: 'Abbassati dietro gli ostacoli mentre le mitragliatrici sparano e corri quando si fermano. Sparare alla bocca da fuoco le zittisce per un attimo.', deadD: 'Abbassarsi dietro i sacchi di sabbia ferma i proiettili. Alzati solo per sparare e abbassati per riprenderti se ti colpiscono.',
  o: { 0: 'Aspetta che il mezzo da sbarco tocchi la riva', 1: 'Attraversa la spiaggia fino al muro costiero', 2: 'Prendi il tubo esplosivo dietro il muro', 3: 'Piazza il tubo esplosivo sotto il filo spinato', 4: 'Indietro! Sta per esplodere', 5: 'Neutralizza i due nidi di mitragliatrice sulle dune', 6: 'Entra nella via del villaggio e lancia un razzo', 7: 'Chiedi supporto al carro armato sulla strada costiera', 8: 'Avanza verso il casinò con il carro armato', 9: 'Occupa il casinò in rovina e lancia un razzo', 11: 'Difendi la linea fino alla fine', 21: 'Attraversa i ciottoli fino ai piedi della scogliera', 22: 'Scala la scogliera con la corda', 23: 'Controlla la batteria sulla scogliera', 24: 'Distruggi i due cannoni nascosti nell’entroterra', 25: 'Torna alla batteria e lancia un razzo' },
  s: { 0: '', 1: 'Corri da un ostacolo all’altro quando le mitragliatrici si fermano', 2: 'Dietro il muro non corri pericoli', 3: 'La squadra ti copre mentre lo piazzi', 4: 'Allontanati di oltre 7 metri', 5: 'Lancia una granata o entra dalla porta sul retro', 6: 'Prendi la via tra le case', 7: 'Fucili e granate non sfondano i muri del casinò', 8: 'Resta dietro il carro per ripararti. Se ti allontani, si ferma', 9: 'Attenzione a chi è rimasto', 11: 'Perdi se in cinque superano la trincea. Ferma prima i più vicini', 21: 'Corri tra le rocce e i crateri', 22: 'Afferra la corda e vai avanti per salire', 23: 'Ci sono crateri ovunque. Abbassati in uno per nasconderti', 24: 'Cerca tra gli alberi della siepe', 25: 'Attenzione a chi è rimasto' },
  a: { tube: 'Prendi il tubo esplosivo', set: 'Tieni premuto: piazza', nest: 'Tieni premuto: neutralizza', flare: 'Tieni premuto: razzo', tank: 'Tieni premuto: supporto', rope: 'Afferra la corda', therm: 'Tieni premuto: distruggi' },
  y: { b1: 'Trenta secondi! Controllate l’equipaggiamento!', b2: 'Quando la rampa scende, non fermatevi!', b3: 'Buona fortuna. Ci vediamo sulla spiaggia!', f1: 'Finalmente torniamo a casa. Preparatevi!', f3: 'Quella è la Francia. Andiamo prima noi!', ramp: 'Rampa giù! Via! Via!', mg: 'Mitragliatrice! Al riparo!', go: 'Hanno smesso di sparare! Correte!', sup: 'Quella mitragliatrice tace! Avanti!', wall: 'Il muro! State attaccati!', tube: 'Ho il tubo! Al filo spinato!', fuse: 'Esplode! A terra!', gap: 'Il varco è aperto! Sulle dune!', n1: 'Un nido in meno! Ne resta uno!', n2: 'Mitragliatrici fuori uso! Al villaggio!', man: 'Uomo a terra!', fgap: 'I britannici hanno aperto il filo! Trovate il carro!', tk1: 'Il carro si muove! Stategli dietro!', tk2: 'Ecco il casinò! Fuoco!', cas: 'Il casinò è crollato! Avanti!', u1: 'Quella scogliera è il nostro obiettivo! Preparate le corde!', u3: 'I Ranger aprono la strada! Pronti!', base: 'Siamo alla scogliera! Corde pronte, salite!', top: 'Siamo in cima! Alla batteria!', empty: 'Niente cannoni! Solo pali del telefono! Cercate nell’entroterra!', g1: 'Un cannone distrutto! Ce n’è un altro!', g2: 'Cannoni distrutti! Tornate alla batteria!', mg1: 'Nido di mitragliatrice neutralizzato!', d1: 'Mezzi da sbarco! Tenete la posizione!', d2: 'Hanno superato il filo spinato!', d3: 'Si sono fermati! La linea ha retto!', d4: 'Uno è passato! Fermateli!' },
  win: { US: 'La batteria tace', GB: 'La spiaggia è aperta', FR: 'Il casinò è stato ripreso', DE: 'La linea ha retto' }, lose: 'La linea è stata sfondata', thru: 'Passati',
  n: { US: ['Stati Uniti', '2º Battaglione Ranger · Scogliera', 'Sali con la corda e distruggi i cannoni nascosti'], GB: ['Regno Unito', '3ª Divisione di fanteria · 07:25', 'Fai saltare il filo e neutralizza le postazioni'], FR: ['Francia', 'Commando Kieffer · 07:31', 'Porta un carro armato al casinò di Ouistreham'], DE: ['Germania', '716ª Divisione · Difesa costiera', 'Ferma lo sbarco e tieni la linea'] },
  res: (t, a, n, d) => `Tempo ${t} · Squadra in vita ${a}/${n} · Volte che ti sei rialzato ${d}`, resD: (t, k, d) => `Tempo ${t} · Soldati fermati ${k} · Volte che ti sei rialzato ${d}`,
  hd: { US: 'Alla vera Pointe du Hoc 225 Ranger scalarono con le corde scogliere di circa 30 metri. Nella batteria c’erano pali del telefono al posto dei cannoni; quelli veri furono trovati e distrutti nell’entroterra. Due giorni dopo circa 90 uomini potevano ancora combattere. Questo gioco unisce più spiagge in un’unica costa; il terreno e la squadra sono inventati.', GB: 'Quel giorno circa 29.000 uomini sbarcarono nella vera Sword Beach, con circa 630 perdite. La spiaggia fu aperta, ma Caen, l’obiettivo del giorno, non fu raggiunta. Il terreno e la squadra di questo gioco sono semplificati e inventati.', FR: 'I 177 commando francesi guidati da Philippe Kieffer sbarcarono quel giorno a Sword Beach e presero la postazione del casinò di Ouistreham. Si stima che circa 40 siano morti o rimasti feriti. Il terreno e la squadra di questo gioco sono semplificati e inventati.', DE: 'Il finale di questo gioco può essere diverso dalla storia. In realtà la costa occupata dalla Germania nazista fu sfondata quel giorno e iniziò la liberazione della Francia. Nel pomeriggio la 21ª Divisione Panzer contrattaccò fino al mare, ma non riuscì a riprendere le spiagge. Il terreno e le persone di questo gioco sono inventati.' } },
th: { son: 'เปิดเสียงอยู่', soff: 'ปิดเสียงอยู่', go: 'เลือกประเทศ', pick: 'เลือกประเทศ', back: 'กลับ',
  intro: 'เช้าวันที่ 6 มิถุนายน 1944 ณ ชายฝั่งนอร์มังดี เลือกประเทศ แล้วเอาชีวิตรอดให้ผ่านวันนั้นในฐานะทหารคนหนึ่ง',
  keys: 'WASD เคลื่อนที่ · เมาส์ เล็งและยิง · คลิกขวา เล็งละเอียด · C ย่อตัว · R บรรจุกระสุน · G ระเบิดมือ · E ทำสิ่งต่าง ๆ', tch: 'เคลื่อนที่ด้วยวงกลมด้านซ้าย ลากหน้าจอเพื่อมองรอบ ๆ ใส่หูฟังจะสนุกยิ่งขึ้น',
  F: 'ยิง', A: 'เล็ง', R: 'บรรจุ', C: 'ย่อตัว', G: 'ระเบิด', hp: 'พลังชีวิต', gren: 'ระเบิดมือ', squad: 'หมู่', pause: 'หยุดชั่วคราว', resume: 'เล่นต่อ', restart: 'เริ่มใหม่ตั้งแต่ต้น', sens: 'ความเร็วมุมมอง',
  dead: 'คุณล้มลงแล้ว', again: 'ลองใหม่จากตรงนี้', cover: 'อยู่ในที่กำบัง', exp: 'ไม่มีที่กำบัง', crouchtip: 'ย่อตัวเพื่อหลบในที่กำบัง', reload: 'กำลังบรรจุกระสุน', empty: 'บรรจุกระสุน', best: 'เวลาดีที่สุด', re: 'เลือกใหม่',
  deadI: 'ย่อตัวหลังสิ่งกีดขวางขณะที่ปืนกลยิง แล้ววิ่งเมื่อปืนหยุด ถ้ายิงไปที่ปากกระบอกปืน ปืนจะเงียบไปครู่หนึ่ง', deadD: 'ย่อตัวหลังกระสอบทรายจะกันกระสุนได้ ลุกขึ้นเฉพาะตอนยิง และย่อตัวเพื่อฟื้นตัวเมื่อถูกยิง',
  o: { 0: 'รอจนกว่าเรือยกพลจะถึงฝั่ง', 1: 'ข้ามชายหาดไปยังกำแพงกันคลื่น', 2: 'หยิบท่อระเบิดหลังกำแพงกันคลื่น', 3: 'วางท่อระเบิดใต้ลวดหนาม', 4: 'ถอยไป! ใกล้จะระเบิดแล้ว', 5: 'กำจัดรังปืนกลสองแห่งบนเนินทราย', 6: 'เข้าไปในตรอกหมู่บ้านแล้วยิงพลุสัญญาณ', 7: 'ขอกำลังสนับสนุนจากรถถังบนถนนเลียบหาด', 8: 'รุกไปยังคาสิโนพร้อมรถถัง', 9: 'ยึดคาสิโนที่พังแล้วยิงพลุสัญญาณ', 11: 'รักษาแนวป้องกันจนถึงที่สุด', 21: 'ข้ามหาดกรวดไปยังตีนผา', 22: 'ไต่เชือกขึ้นหน้าผา', 23: 'ตรวจดูฐานปืนใหญ่บนหน้าผา', 24: 'ทำลายปืนใหญ่สองกระบอกที่ซ่อนอยู่ด้านใน', 25: 'กลับไปที่ฐานปืนใหญ่แล้วยิงพลุสัญญาณ' },
  s: { 0: '', 1: 'วิ่งจากสิ่งกีดขวางหนึ่งไปอีกอันเมื่อปืนกลหยุดยิง', 2: 'หลังกำแพงกันคลื่นปลอดภัย', 3: 'หมู่ของคุณจะคอยยิงคุ้มกันขณะวาง', 4: 'ถอยห่างเกิน 7 เมตร', 5: 'ขว้างระเบิดมือหรือเข้าทางประตูหลัง', 6: 'ไปตามตรอกระหว่างบ้าน', 7: 'ปืนไรเฟิลและระเบิดมือเจาะกำแพงคาสิโนไม่ได้', 8: 'อยู่หลังรถถังเพื่อกันกระสุน ถ้าคุณห่างไป รถถังจะหยุด', 9: 'ระวังศัตรูที่เหลืออยู่', 11: 'ถ้ามีห้าคนผ่านสนามเพลาะไปได้คุณจะแพ้ หยุดคนที่ใกล้ที่สุดก่อน', 21: 'วิ่งหลบระหว่างโขดหินและหลุมระเบิด', 22: 'จับเชือกแล้วเดินหน้าเพื่อไต่ขึ้น', 23: 'มีหลุมระเบิดอยู่ทั่ว ย่อตัวในหลุมเพื่อซ่อนได้', 24: 'ลองหาระหว่างแนวต้นไม้', 25: 'ระวังศัตรูที่เหลืออยู่' },
  a: { tube: 'หยิบท่อระเบิด', set: 'กดค้าง: วางระเบิด', nest: 'กดค้าง: กำจัด', flare: 'กดค้าง: ยิงพลุสัญญาณ', tank: 'กดค้าง: ขอสนับสนุน', rope: 'จับเชือก', therm: 'กดค้าง: ทำลายปืนใหญ่' },
  y: { b1: 'อีกสามสิบวินาที! ตรวจอุปกรณ์!', b2: 'พอประตูเปิด อย่าหยุดวิ่ง!', b3: 'โชคดี เจอกันที่ชายหาด!', f1: 'ในที่สุดเราก็ได้กลับบ้าน เตรียมตัว!', f3: 'นั่นคือแผ่นดินฝรั่งเศส เราไปก่อน!', ramp: 'ประตูเปิดแล้ว! ไป! ไป!', mg: 'ปืนกล! หาที่กำบัง!', go: 'หยุดยิงแล้ว! วิ่งเลย!', sup: 'ปืนกลเงียบแล้ว! รุกหน้า!', wall: 'กำแพงกันคลื่น! ชิดเข้ามา!', tube: 'ได้ท่อระเบิดแล้ว! ไปที่ลวดหนาม!', fuse: 'จะระเบิดแล้ว! หมอบลง!', gap: 'ทางเปิดแล้ว! ขึ้นเนินทราย!', n1: 'กำจัดรังปืนได้หนึ่ง! เหลืออีกหนึ่ง!', n2: 'ปืนกลหมดแล้ว! เข้าหมู่บ้าน!', man: 'มีคนล้ม!', fgap: 'ทหารอังกฤษเจาะลวดหนามแล้ว! หารถถังให้เจอ!', tk1: 'รถถังเคลื่อนแล้ว! ตามหลังไป!', tk2: 'เห็นคาสิโนแล้ว! ยิง!', cas: 'คาสิโนพังแล้ว! รุกหน้า!', u1: 'หน้าผานั่นคือเป้าหมายของเรา! เตรียมเชือก!', u3: 'เรนเจอร์จะเปิดทาง! เตรียมพร้อม!', base: 'ถึงตีนผาแล้ว! เชือกพร้อม ปีนขึ้นไป!', top: 'ขึ้นมาได้แล้ว! ไปที่ฐานปืน!', empty: 'ไม่มีปืนใหญ่! มีแต่เสาโทรศัพท์! ไปหาด้านใน!', g1: 'ทำลายปืนใหญ่ได้หนึ่ง! ยังมีอีก!', g2: 'ทำลายปืนใหญ่ครบแล้ว! กลับไปที่ฐานปืน!', mg1: 'กำจัดรังปืนกลแล้ว!', d1: 'เรือยกพลมาแล้ว! รักษาที่มั่นไว้!', d2: 'พวกเขาผ่านลวดหนามแล้ว!', d3: 'พวกเขาหยุดแล้ว! แนวป้องกันยังอยู่!', d4: 'หลุดไปคนหนึ่ง! หยุดพวกเขา!' },
  win: { US: 'ฐานปืนใหญ่เงียบลงแล้ว', GB: 'ชายหาดเปิดแล้ว', FR: 'ยึดคาสิโนคืนได้แล้ว', DE: 'รักษาแนวป้องกันไว้ได้' }, lose: 'แนวป้องกันถูกตีแตก', thru: 'ผ่านไป',
  n: { US: ['สหรัฐอเมริกา', 'กองพันเรนเจอร์ที่ 2 · บุกหน้าผา', 'ไต่เชือกขึ้นไปทำลายปืนใหญ่ที่ซ่อนอยู่'], GB: ['สหราชอาณาจักร', 'กองพลทหารราบที่ 3 · 07:25', 'ระเบิดลวดหนามและกำจัดที่มั่นชายฝั่ง'], FR: ['ฝรั่งเศส', 'คอมมานโดคีฟแฟร์ · 07:31', 'นำรถถังไปยังคาสิโนที่อุยส์เทรอัม'], DE: ['เยอรมนี', 'กองพลที่ 716 · ป้องกันชายฝั่ง', 'หยุดการยกพลและรักษาแนวไว้'] },
  res: (t, a, n, d) => `เวลา ${t} · หมู่ที่รอด ${a}/${n} · ลุกขึ้นใหม่ ${d} ครั้ง`, resD: (t, k, d) => `เวลา ${t} · ทหารที่หยุดไว้ได้ ${k} · ลุกขึ้นใหม่ ${d} ครั้ง`,
  hd: { US: 'ที่ปวงต์ดูอ็อกของจริง เรนเจอร์ 225 นายไต่เชือกขึ้นหน้าผาสูงราว 30 เมตร ในฐานปืนมีเสาโทรศัพท์วางแทนปืนใหญ่ ส่วนปืนจริงถูกพบและทำลายที่ด้านใน สองวันต่อมาเหลือผู้ที่ยังสู้ได้ราว 90 นาย เกมนี้รวมหลายชายหาดเป็นชายฝั่งเดียว ภูมิประเทศและหมู่ทหารเป็นเรื่องแต่ง', GB: 'วันนั้นมีทหารราว 29,000 นายขึ้นฝั่งที่หาดซอร์ดของจริง โดยมีผู้เสียชีวิตและบาดเจ็บราว 630 นาย ชายหาดเปิดได้ แต่ไปไม่ถึงเมืองก็อง ซึ่งเป็นเป้าหมายของวันนั้น ภูมิประเทศและหมู่ทหารในเกมนี้เป็นเรื่องแต่งแบบย่อ', FR: 'คอมมานโดชาวฝรั่งเศส 177 นายที่นำโดยฟิลิป คีฟแฟร์ ขึ้นฝั่งที่หาดซอร์ดในวันนั้นและยึดที่มั่นคาสิโนในอุยส์เทรอัม มีรายงานว่าเสียชีวิตหรือบาดเจ็บราว 40 นาย ภูมิประเทศและหมู่ทหารในเกมนี้เป็นเรื่องแต่งแบบย่อ', DE: 'ตอนจบของเกมนี้อาจต่างจากประวัติศาสตร์ ในความเป็นจริง ชายฝั่งที่นาซีเยอรมนียึดครองถูกเจาะผ่านในวันนั้น และการปลดปล่อยฝรั่งเศสก็เริ่มขึ้น ช่วงบ่ายกองพลยานเกราะที่ 21 โต้กลับไปจนถึงทะเล แต่ยึดชายหาดคืนไม่ได้ ภูมิประเทศและผู้คนในเกมนี้เป็นเรื่องแต่ง' } },
sv: { son: 'Ljud på', soff: 'Ljud av', go: 'Välj ditt land', pick: 'Välj ditt land', back: 'Tillbaka',
  intro: 'Morgonen den 6 juni 1944 vid Normandies kust. Välj ett land och överlev dagen som en enda soldat.',
  keys: 'WASD gå · Mus sikta och skjut · Högerklick sikte · C huka · R ladda om · G granat · E handling', tch: 'Gå med den vänstra cirkeln och dra på skärmen för att se dig omkring. Bäst med hörlurar.',
  F: 'Skjut', A: 'Sikta', R: 'Ladda', C: 'Huka', G: 'Granat', hp: 'Hälsa', gren: 'Granater', squad: 'Grupp', pause: 'Pausat', resume: 'Fortsätt', restart: 'Börja om', sens: 'Blickhastighet',
  dead: 'Du har fallit', again: 'Försök igen härifrån', cover: 'I skydd', exp: 'Oskyddad', crouchtip: 'Huka dig för att ta skydd', reload: 'Laddar om', empty: 'Ladda om', best: 'Bästa tid', re: 'Välj igen',
  deadI: 'Huka dig bakom hinder medan kulsprutorna skjuter och spring när de slutar. Skott mot mynningen tystar dem en stund.', deadD: 'Att huka sig bakom sandsäckarna stoppar kulorna. Res dig bara för att skjuta och huka dig för att återhämta dig när du träffas.',
  o: { 0: 'Vänta tills båten når stranden', 1: 'Ta dig över stranden till strandmuren', 2: 'Hämta sprängröret bakom muren', 3: 'Placera sprängröret under taggtråden', 4: 'Backa! Det smäller snart', 5: 'Tysta de två kulsprutenästena på sanddynerna', 6: 'Gå in på bygatan och skjut en signalraket', 7: 'Be stridsvagnen på strandvägen om stöd', 8: 'Ryck fram mot kasinot med stridsvagnen', 9: 'Säkra det raserade kasinot och skjut en signalraket', 11: 'Håll linjen till slutet', 21: 'Ta dig över stenstranden till klippans fot', 22: 'Klättra uppför klippan med repet', 23: 'Undersök batteriet på klippan', 24: 'Förstör de två kanonerna som gömts inåt land', 25: 'Återvänd till batteriet och skjut en signalraket' },
  s: { 0: '', 1: 'Spring från hinder till hinder när kulsprutorna tystnar', 2: 'Bakom muren är du säker', 3: 'Din grupp skyddar dig under tiden', 4: 'Håll dig mer än 7 meter bort', 5: 'Kasta en granat eller gå in bakvägen', 6: 'Ta gatan mellan husen', 7: 'Gevär och granater biter inte på kasinots väggar', 8: 'Håll dig bakom stridsvagnen för skydd. Den stannar om du hamnar efter', 9: 'Se upp för dem som är kvar', 11: 'Du förlorar om fem tar sig förbi skyttegraven. Stoppa de närmaste först', 21: 'Spring mellan klipporna och kratrarna', 22: 'Ta repet och gå framåt för att klättra', 23: 'Det finns kratrar överallt. Huka dig i en för att gömma dig', 24: 'Leta bland träden i häcken', 25: 'Se upp för dem som är kvar' },
  a: { tube: 'Ta sprängröret', set: 'Håll in: placera', nest: 'Håll in: slå ut', flare: 'Håll in: signalraket', tank: 'Håll in: be om stöd', rope: 'Ta repet', therm: 'Håll in: förstör kanonen' },
  y: { b1: 'Trettio sekunder! Kontrollera utrustningen!', b2: 'När rampen fälls, stanna inte!', b3: 'Lycka till. Vi ses på stranden!', f1: 'Äntligen ska vi hem. Gör er redo!', f3: 'Det där är Frankrike. Vi går först!', ramp: 'Rampen är nere! Spring! Spring!', mg: 'Kulspruta! Ta skydd!', go: 'De har slutat skjuta! Spring!', sup: 'Den kulsprutan är tyst! Framåt!', wall: 'Strandmuren! Tryck er mot den!', tube: 'Jag har sprängröret! Till taggtråden!', fuse: 'Det smäller! Ner!', gap: 'Vägen är öppen! Upp på dynerna!', n1: 'Ett näste borta! Ett kvar!', n2: 'Båda kulsprutorna är tystade! In i byn!', man: 'Man nere!', fgap: 'Britterna är genom taggtråden! Hitta stridsvagnen!', tk1: 'Stridsvagnen rullar! Håll er bakom den!', tk2: 'Där är kasinot! Eld!', cas: 'Kasinot har rasat! Framåt!', u1: 'Den klippan är vårt mål! Gör repen redo!', u3: 'Rangers går först! Håll er redo!', base: 'Vi är vid klippan! Repen sitter, klättra!', top: 'Vi är uppe! Till batteriet!', empty: 'Inga kanoner! Bara telefonstolpar! Leta inåt land!', g1: 'En kanon förstörd! Det finns en till!', g2: 'Båda kanonerna förstörda! Tillbaka till batteriet!', mg1: 'Kulsprutenästet är utslaget!', d1: 'Landstigningsbåtar! Håll ställningen!', d2: 'De är genom taggtråden!', d3: 'De har stannat! Linjen höll!', d4: 'En kom förbi! Stoppa dem!' },
  win: { US: 'Batteriet är tystat', GB: 'Stranden är öppen', FR: 'Kasinot är återtaget', DE: 'Linjen höll' }, lose: 'Linjen bröts', thru: 'Förbi',
  n: { US: ['USA', '2:a Rangerbataljonen · Klippan', 'Klättra med rep och förstör de gömda kanonerna'], GB: ['Storbritannien', '3:e infanteridivisionen · 07:25', 'Spräng taggtråden och tysta ställningarna'], FR: ['Frankrike', 'Kieffers kommando · 07:31', 'Ta en stridsvagn till kasinot i Ouistreham'], DE: ['Tyskland', '716:e divisionen · Kustförsvar', 'Stoppa landstigningen och håll linjen'] },
  res: (t, a, n, d) => `Tid ${t} · Gruppen vid liv ${a}/${n} · Reste dig igen ${d}`, resD: (t, k, d) => `Tid ${t} · Stoppade soldater ${k} · Reste dig igen ${d}`,
  hd: { US: 'Vid det verkliga Pointe du Hoc klättrade 225 Rangers med rep uppför omkring 30 meter höga klippor. I batteriet låg telefonstolpar i stället för kanoner; de riktiga hittades och förstördes inåt land. Två dagar senare kunde omkring 90 man fortfarande strida. Spelet fogar ihop flera stränder till en kust, och terrängen och gruppen är påhittade.', GB: 'Omkring 29 000 man landsteg den dagen på den verkliga Sword Beach, med ungefär 630 döda, sårade och saknade. Stranden öppnades, men Caen, dagens mål, nåddes inte. Terrängen och gruppen i spelet är förenklade och påhittade.', FR: 'De 177 franska kommandosoldaterna under Philippe Kieffer landsteg den dagen på Sword Beach och intog ställningen vid kasinot i Ouistreham. Omkring 40 uppges ha dödats eller sårats. Terrängen och gruppen i spelet är förenklade och påhittade.', DE: 'Slutet i spelet kan skilja sig från historien. I verkligheten bröts kusten som ockuperades av Nazityskland igenom den dagen, och befrielsen av Frankrike började. På eftermiddagen gick 21:a pansardivisionen till motanfall ända till havet men kunde inte återta stränderna. Terrängen och personerna i spelet är påhittade.' } } }
// 나라: 총(탄창·연사 간격). DE는 참호에서 버티는 다른 임무
const NA = { US: { mag: 8, cd: .2, gun: 'M1 Garand' }, GB: { mag: 10, cd: .82, bolt: 1, gun: 'Lee-Enfield No.4' }, FR: { mag: 10, cd: .82, bolt: 1, gun: 'Lee-Enfield No.4' }, DE: { mag: 5, cd: .95, bolt: 1, gun: 'Kar98k' } }
let NC = NA[store.get('nation')] ? store.get('nation') : 'GB', DE = NC === 'DE', FR = NC === 'FR', US = NC === 'US', NG = NA[NC]
// 화면 언어: 레코디시와 같은 10개. 고른 언어 → 기기 언어 → 영어. [이름, 창 제목, 기기 언어 따르기, 취소]
const LANGS = { en: ['English', 'Language', 'Use device language', 'Cancel'], ko: ['한국어', '화면 언어', '기기 언어 따르기', '취소'], ja: ['日本語', '表示言語', '端末の言語に合わせる', 'キャンセル'], es: ['Español', 'Idioma', 'Usar el idioma del dispositivo', 'Cancelar'], pt: ['Português', 'Idioma', 'Usar o idioma do dispositivo', 'Cancelar'], id: ['Bahasa Indonesia', 'Bahasa', 'Ikuti bahasa perangkat', 'Batal'], de: ['Deutsch', 'Sprache', 'Gerätesprache verwenden', 'Abbrechen'], it: ['Italiano', 'Lingua', 'Usa la lingua del dispositivo', 'Annulla'], th: ['ไทย', 'ภาษา', 'ใช้ภาษาของอุปกรณ์', 'ยกเลิก'], sv: ['Svenska', 'Språk', 'Använd enhetens språk', 'Avbryt'] }
// 국기 그림은 레코디시 src/assets/flags 와 같다(country-flag-icons, MIT)
const FLAG = { en: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><g fill="#D80027"><path d="M0 0h513v26.3H0zM0 52.6h513v26.3H0zM0 105.2h513v26.3H0zM0 157.8h513v26.3H0zM0 210.5h513v26.3H0zM0 263.1h513v26.3H0zM0 315.7h513V342H0z"/></g><path fill="#2E52B2" d="M0 0h256.5v184.1H0z"/><g fill="#FFF"><path d="m47.8 138.9-4-12.8-4.4 12.8H26.2l10.7 7.7-4 12.8 10.9-7.9 10.6 7.9-4.1-12.8 10.9-7.7zM104.1 138.9l-4.1-12.8-4.2 12.8H82.6l10.7 7.7-4 12.8 10.7-7.9 10.8 7.9-4-12.8 10.7-7.7zM160.6 138.9l-4.3-12.8-4 12.8h-13.5l11 7.7-4.2 12.8 10.7-7.9 11 7.9-4.2-12.8 10.7-7.7zM216.8 138.9l-4-12.8-4.2 12.8h-13.3l10.8 7.7-4 12.8 10.7-7.9 10.8 7.9-4.3-12.8 11-7.7zM100 75.3l-4.2 12.8H82.6L93.3 96l-4 12.6 10.7-7.8 10.8 7.8-4-12.6 10.7-7.9h-13.4zM43.8 75.3l-4.4 12.8H26.2L36.9 96l-4 12.6 10.9-7.8 10.6 7.8L50.3 96l10.9-7.9H47.8zM156.3 75.3l-4 12.8h-13.5l11 7.9-4.2 12.6 10.7-7.8 11 7.8-4.2-12.6 10.7-7.9h-13.2zM212.8 75.3l-4.2 12.8h-13.3l10.8 7.9-4 12.6 10.7-7.8 10.8 7.8-4.3-12.6 11-7.9h-13.5zM43.8 24.7l-4.4 12.6H26.2l10.7 7.9-4 12.7L43.8 50l10.6 7.9-4.1-12.7 10.9-7.9H47.8zM100 24.7l-4.2 12.6H82.6l10.7 7.9-4 12.7L100 50l10.8 7.9-4-12.7 10.7-7.9h-13.4zM156.3 24.7l-4 12.6h-13.5l11 7.9-4.2 12.7 10.7-7.9 11 7.9-4.2-12.7 10.7-7.9h-13.2zM212.8 24.7l-4.2 12.6h-13.3l10.8 7.9-4 12.7 10.7-7.9 10.8 7.9-4.3-12.7 11-7.9h-13.5z"/></g></svg>',
 ko: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><g stroke="#000" stroke-width="14.25"><path d="M84.6 107.8 132 36.6m-29.7 83 47.4-71.1m-29.6 83 47.4-71.1M345.4 281.7l47.4-71.1m-29.6 82.9 47.4-71.1m-29.6 83 47.4-71.1M132 305.4l-47.4-71.1m65.2 59.2-47.4-71.1m65.2 59.3-47.4-71.1M392.8 131.5l-47.4-71.1m65.2 59.2-47.4-71.1m65.2 59.3L381 36.6"/></g><g stroke="#FFF" stroke-width="12.5"><path d="m357.3 238.2 59.3 39.5M117.2 263.9 135 252m222.3-148.2L378 90m17.8-11.9 17.8-11.9"/></g><circle fill="#CA163A" cx="256.5" cy="171" r="85.5"/><path fill="#0E4896" d="M185.3 123.6c-13.1 19.6-7.8 46.2 11.9 59.3s46.2 7.8 59.3-11.9 39.6-24.9 59.3-11.9c19.6 13.1 24.9 39.6 11.9 59.3-26.2 39.3-79.3 49.9-118.6 23.7s-49.9-79.3-23.8-118.5z"/></svg>',
 ja: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h512v342H0z"/><circle fill="#D80027" cx="256.5" cy="171" r="96"/></svg>',
 es: '<svg class="language-flag" viewBox="0 0 22.5 15"><path fill="#FFF" d="M0 0h22.5v15H0V0z"/><path fill="#D03433" d="M0 0h22.5v4H0V0zm0 11h22.5v4H0v-4z"/><path fill="#FBCA46" d="M0 4h22.5v7H0V4z"/><path fill="#FFF" d="M7.8 7h1v.5h-1V7z"/><path fill="#A41517" d="M7.2 8.5c0 .3.3.5.6.5s.6-.2.6-.5L8.5 7H7.1l.1 1.5zM6.6 7c0-.3.2-.5.4-.5h1.5c.3 0 .5.2.5.4V7l-.1 1.5c-.1.6-.5 1-1.1 1-.6 0-1-.4-1.1-1L6.6 7z"/><path fill="#A41517" d="M6.8 7.5h2V8h-.5l-.5 1-.5-1h-.5v-.5zM5.3 6h1v3.5h-1V6zm4 0h1v3.5h-1V6zm-2.5-.5c0-.3.2-.5.5-.5h1c.3 0 .5.2.5.5v.2c0 .2-.1.3-.3.3H7c-.1 0-.2-.1-.2-.2v-.3z"/></svg>',
 pt: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="red" d="M0 0h513v342H0z"/><path fill="#060" d="M197 0v342H0V0z"/><circle fill="#FF0" cx="197.1" cy="171" r="64"/><path fill="red" d="M161.1 139v40c0 19.9 16.1 36 36 36s36-16.1 36-36v-40h-72z"/><path fill="#FFF" d="M197.1 191c-6.6 0-12-5.4-12-12v-16h24v16c0 6.6-5.3 12-12 12z"/></svg>',
 id: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#FFF" d="M0 0h513v342H0z"/><path fill="#E00" d="M0 0h513v171H0z"/></svg>',
 de: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#D80027" d="M0 0h513v342H0z"/><path d="M0 0h513v114H0z"/><path fill="#FFDA44" d="M0 228h513v114H0z"/></svg>',
 it: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#F4F5F0" d="M342 0H0v341.3h512V0z"/><path fill="#008C45" d="M0 0h171v342H0z"/><path fill="#CD212A" d="M342 0h171v342H342z"/></svg>',
 th: '<svg class="language-flag" viewBox="0 85.333 512 341.333"><path fill="#FFF" d="M0 85.334h512V426.66H0z"/><path fill="#0052B4" d="M0 194.056h512v123.882H0z"/><g fill="#D80027"><path d="M0 85.334h512v54.522H0zM0 372.143h512v54.522H0z"/></g></svg>',
 sv: '<svg class="language-flag" viewBox="0 0 513 342"><path fill="#004F8E" d="M0 0h513v342H0z"/><path fill="#F6C500" d="M192.4.3h-64.2v138.8H0v64.1h128.2V342h64.2V203.2H513v-64.1H192.4z"/></svg>' }
const lSaved = () => { const c = store.get('lang'); return LANGS[c] ? c : '' }
const lPick = () => lSaved() || (navigator.languages && navigator.languages.length ? [...navigator.languages] : [navigator.language || 'en']).map(c => c.toLowerCase().split('-')[0]).find(c => LANGS[c]) || 'en'
// 번역이 빠진 글은 영어로 나온다
const mix = (a, b) => { const o = { ...a }; for (const k in b) o[k] = b[k] && typeof b[k] === 'object' && !Array.isArray(b[k]) ? mix(a[k], b[k]) : b[k]; return o }
let L = lPick(), X = mix(TX.en, TX[L])
const TOUCH = matchMedia('(pointer:coarse)').matches || /[?&]touch/.test(location.search)
document.body.classList.toggle('touch', TOUCH)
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
const wetten = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
vec3 gw=gW();float gz=gw.z+56.*smoothstep(62.,74.,gw.x),gp=gN(gw.xz*vec2(.16,.34))*.65+gN(gw.xz*vec2(.5,.9)+9.)*.35;
float gwet=max(smoothstep(66.,86.,gz+(gp-.5)*22.),smoothstep(.56,.66,gp)*smoothstep(26.,60.,gz)*.95)*step(gw.y,1.7);gwet=max(gwet,smoothstep(.62,.7,gp)*smoothstep(-20.,-22.,gw.z)*smoothstep(-58.,-56.,gw.z)*smoothstep(66.,60.,gw.x)*.8);
diffuseColor.rgb*=1.-gwet*${F(.5 * min(GFX[0], 1.2))};`).replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
{vec3 V=normalize(cameraPosition-gw),N=normalize(vec3((gN(gw.xz*3.)-.5)*.05,1.,(gN(gw.xz*3.+5.)-.5)*.05)),L=reflect(-V,N);float fr=.05+.95*pow(1.-max(dot(N,V),0.),3.2);vec2 c=L.xz/(L.y+.16);float cl=gN(c*1.3)*.6+gN(c*2.9)*.4;vec3 sk=mix(vec3(.2,.235,.28),vec3(.6,.59,.56),smoothstep(.25,.72,cl));sk=mix(gHaze(fogColor,L),sk,smoothstep(0.,.35,L.y));sk+=vec3(1.,.66,.34)*pow(max(dot(L,normalize(vec3(-.8,.16,.3))),0.),40.)*1.3;outgoingLight=mix(outgoingLight,sk,clamp(gwet*fr*${F(GFX[0] * 1.05)},0.,.92));}
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`) }; return m }
// 역광: 해 쪽 윤곽에 빛 테두리
const rimmed = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
{vec3 V=normalize(vViewPosition),L=normalize((viewMatrix*vec4(${SUNL},0.)).xyz);float e=pow(1.-max(dot(normal,V),0.),2.6),b=smoothstep(-.35,.7,dot(normal,L)),k=.35+.65*smoothstep(.2,-.9,dot(L,V));outgoingLight+=vec3(1.,.72,.42)*e*b*k*${F(GFX[1] * 1.5)};}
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
    p.push(x, y, z); c.push(k.r, k.g, k.b); uv.push(x / 5, z / 5)
  }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1; id.push(a, d, b, b, d, d + 1) }
  const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(p, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(c, 3)); g.setAttribute('uv', new T3.Float32BufferAttribute(uv, 2)); g.setIndex(id); g.computeVertexNormals()
  const m = new T3.Mesh(g, gm); m.receiveShadow = true; S.add(m)
}
ground(-64, 64, -84, 126, 128, 210); ground(64, 124, -84, 126, 66, 230); ground(-420, -64, -84, 126, 50, 105); ground(124, 420, -84, 126, 60, 140); ground(-420, 420, -300, -84, 60, 18)

// ── 덩어리 만들기: 상자·원통을 한 덩어리로 합친다 ──
const M4 = new T3.Matrix4(), Q = new T3.Quaternion(), EU = new T3.Euler()
class B {
  constructor() { this.p = []; this.n = []; this.c = []; this.o = new T3.Matrix4() }
  at(x, y, z, ry = 0, rx = 0, rz = 0, s = 1) { this.o.compose(V(x, y, z), new T3.Quaternion().setFromEuler(new T3.Euler(rx, ry, rz, 'YXZ')), V(s, s, s)); return this }
  add(g, color, x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0) {
    g = g.index ? g.toNonIndexed() : g; M4.compose(V(x, y, z), Q.setFromEuler(EU.set(rx, ry, rz)), V(1, 1, 1)).premultiply(this.o); g.applyMatrix4(M4)
    const k = col(color), a = g.attributes, f = sr(.9, 1.06)
    for (let i = 0; i < a.position.count; i++) { this.p.push(a.position.getX(i), a.position.getY(i), a.position.getZ(i)); this.n.push(a.normal.getX(i), a.normal.getY(i), a.normal.getZ(i)); this.c.push(k.r * f, k.g * f, k.b * f) }
    return this
  }
  box(w, h, d, c, ...r) { return this.add(new T3.BoxGeometry(w, h, d), c, ...r) }
  cyl(a, b, h, c, x, y, z, rx, ry, rz, s = 8) { return this.add(new T3.CylinderGeometry(a, b, h, s), c, x, y, z, rx, ry, rz) }
  ball(r, c, x, y, z, half) { return this.add(new T3.SphereGeometry(r, 12, 8, 0, PI * 2, 0, half ? PI / 2 : PI), c, x, y, z) }
  geo() { const g = new T3.BufferGeometry(); g.setAttribute('position', new T3.Float32BufferAttribute(this.p, 3)); g.setAttribute('normal', new T3.Float32BufferAttribute(this.n, 3)); g.setAttribute('color', new T3.Float32BufferAttribute(this.c, 3)); return g }
  mesh(m = MT, par = S) { const q = new T3.Mesh(this.geo(), m); q.castShadow = q.receiveShadow = true; par.add(q); return q }
}
const MT = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .85, metalness: .05 }), MV = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .55, metalness: .15, fog: false }); if (GFX[1]) rimmed(MT)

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
const craft = (b, ramp) => { b.box(3.2, .2, 9, '#5b5f55', 0, .1, 0).box(.14, 1.75, 9, '#6a6f66', -1.6, 1, 0).box(.14, 1.75, 9, '#6a6f66', 1.6, 1, 0).box(3.3, 1.9, .16, '#646960', 0, 1, 4.5).box(3.3, .12, .3, '#4b4f48', 0, 1.95, 4.4).box(1, 1.1, .8, '#565b52', 1, 2, 3.8); for (let i = 0; i < 6; i++) b.box(.08, 1.6, .1, '#4f544b', -1.5, 1, -3.8 + i * 1.5).box(.08, 1.6, .1, '#4f544b', 1.5, 1, -3.8 + i * 1.5); if (ramp) b.box(3, .12, 2.3, '#666b62', 0, -.3, -5.5, -.35); return b }
for (const [x, z, r] of [[-26, 100, .08], [-47, 97, -.1], [21, 98, -.06], [43, 101, .12], [-90, 100, 0], [66, 103, .1], [150, 60, 0], [178, 66, -.1]]) { W.at(x, -.35, z, r); craft(W, 1); COV.push([x, z, 2, 1.8]); OB.push([x, z, 3]) }
// 진지: 0·1은 모래언덕(바다 쪽), 2는 카지노(안길 끝, 서쪽을 봄). r은 방향
const NEST = [[-24, -14, 0], [25, -14, 0], [-46, -51, PI / 2], [81, -1.6, 0]].map(([x, z, r], i) => { const y = i === 2 ? H(x, z) - .1 : i === 3 ? H(x, z - 1) - .1 : H(x, z + 2) - .5, k = i === 2 ? .1 : 0; W.at(x, y, z, r); W.box(5.6, 2.4, .6, '#8b897e', 0, -.5, 2).box(5.6, .5, 4.6, '#7d7b70', 0, 2, 0).box(2, 1, .7, '#8b897e', -1.8, 1.2, 2).box(2, 1, .7, '#8b897e', 1.8, 1.2, 2).box(.6, 3.4, 4.4, '#87857a', -2.6, .4, 0).box(.6, 3.4, 4.4, '#87857a', 2.6, .4, 0).box(1.7, 3, .5, '#87857a', -1.7, .4, -2.1).box(1.7, 3, .5, '#87857a', 1.7, .4, -2.1).box(2.2, .9, .3, '#1b1c1a', 0, 1.2, 1.4).box(5.8, .2, 4.8, i === 2 ? '#77756b' : '#8f8a5c', 0, 2.33, 0); for (let q = 0; q < 9; q++) W.box(.75, .24, .4, '#8d8260', -3 + q * .75, .62 + (q % 2) * .05, 2.5, 0, sr(-.2, .2)); OB.push([x, z, 3.1]); COV.push([x, z, 2.4, y + 2.2]); return { i, x, z, y, gun: V(x + sin(r) * 2.75, y + 1.15 + k, z + cos(r) * 2.75), t: 1, on: false, sup: 0, dead: false, n: 0 } })
const PIT = [[-11, -16], [10, -16], [-16, -24], [17, -25], [7, -48], [-19, -54], [-30, -48]].map(([x, z]) => { const y = H(x, z); W.at(x, y, z); for (let k = 0; k < 14; k++) { const a = -.4 + k % 7 * .6; W.box(.75, .25, .42, k % 2 ? '#8d8260' : '#7c7356', cos(a) * 1.3, .15 + floor(k / 7) * .24, sin(a) * 1.3, 0, -a + PI / 2) } COV.push([x, z + 1.1, .9, y + .55]); return { x, z, y } })
const PITU = [[88, .4], [99, .6], [107, -.4], [85, -20], [101, -23], [80, -44], [107, -38], [93, -53]].map(([x, z]) => { const y = H(x, z); W.at(x, y, z); for (let k = 0; k < 14; k++) { const a = -.4 + k % 7 * .6; W.box(.75, .25, .42, k % 2 ? '#8d8260' : '#7c7356', cos(a) * 1.3, .15 + floor(k / 7) * .24, sin(a) * 1.3, 0, -a + PI / 2) } COV.push([x, z + 1.1, .9, y + .55]); return { x, z, y } })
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
{ const y = H(-53, -51); W.at(-54, y, -51); W.box(9, 3.6, 13, '#a39c8b', 0, 1.5, 0).box(9.4, .4, 13.4, '#6f6b60', 0, 3.4, 0).box(3, 1.4, 5, '#8f897b', -.6, 4.2, 0); for (let i = 0; i < 4; i++) W.box(.1, .7, 1.6, '#1f2325', 4.52, 2.2, -4.8 + i * 3.2); BX.push([-58.6, -49.4, -57.6, -44.4, y + 3.6]) }
// 교회 탑, 나무, 가로등, 언덕 풀
{ const x = 34, z = -92, y = H(x, z); W.at(x, y, z); W.box(5, 17, 5, '#a59b86', 0, 8, 0).box(9, 7, 17, '#a99f8a', 0, 3.5, -10).add(new T3.ConeGeometry(4, 9, 4), '#4d5157', 0, 21, 0, 0, PI / 4).add(roof(10, 5, 17.5), '#5b4a42', 0, 7, -10) }
for (let i = 0; i < 46; i++) { const x = sr(-150, 150), z = sr(-74, -125), y = H(x, z); if (abs(x - 34) < 9 && z < -84) continue; W.at(x, y, z); W.cyl(.1, .22, 3.8, '#4a4032', 0, 1.8, 0, sr(-.1, .1), 0, sr(-.1, .1)); for (let k = 0; k < 4; k++) W.add(new T3.IcosahedronGeometry(sr(1, 2), 0), sr() > .5 ? '#46502f' : '#525a38', sr(-1.1, 1.1), sr(3.2, 5.6), sr(-1.1, 1.1)) }
for (let i = 0; i < 9; i++) { const x = -52 + i * 13 + sr(-2, 2), z = -20.4; W.at(x, H(x, z), z, 0, 0, i % 4 === 1 ? .5 : 0); W.cyl(.05, .08, 4.4, '#3b3f3c', 0, 2.2, 0).box(.9, .06, .06, '#3b3f3c', .4, 4.3, 0).ball(.16, '#cfcab8', .8, 4.2, 0) }
for (let i = 0; i < 420; i++) { const x = sr(-64, 64), z = sr(-7, -19.5); if (NEST.some(n => hypot(n.x - x, n.z - z) < 3.6) || abs(x) < 7 && z < -14) continue; W.at(x, H(x, z), z, sr(0, 3)); for (let k = 0; k < 3; k++) W.add(new T3.ConeGeometry(.05, sr(.4, .85), 3), sr() > .5 ? '#7d7f4c' : '#98905c', sr(-.2, .2), .25, sr(-.2, .2), sr(-.35, .35), 0, sr(-.35, .35)) }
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
  fragmentShader: GLSL + `varying vec3 w;varying float e;uniform float t;uniform vec3 f;${NOI}void main(){float wz=w.z+56.*smoothstep(62.,74.,w.x);float a=n(w.xz*.9+vec2(t*.5,t*.9)),b=n(w.xz*2.7-vec2(t*.7,t*.2));vec3 N=normalize(vec3(a-.5,2.1,b-.5)+vec3(0.,0.,-e*.8));vec3 v=normalize(cameraPosition-w);float r=pow(1.-max(dot(N,v),0.),4.);vec3 k=mix(vec3(.045,.07,.07),vec3(.42,.44,.43),r*.85+.08);k+=vec3(.9,.6,.32)*pow(max(dot(reflect(-v,N),normalize(vec3(-.8,.3,.3))),0.),26.)*.5;float fo=fb(w.xz*.55+vec2(0.,t*.25)),sh=1.-smoothstep(0.,16.,wz-83.);k=mix(k,vec3(.68,.69,.66),smoothstep(.62,.8,fo+sh*.34+max(e,0.)*.3)*.85);float D=length(cameraPosition-w);k=mix(k,gHaze(f,-v),1.-exp(-D*D*.000012));gl_FragColor=vec4(k,clamp(.5+(wz-84.)*.045,.35,1.));${TAIL}` })); S.add(sea)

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
  constructor(n) { this.n = n; this.p = []; this.c = []; this.u = []; this.si = []; this.sw = []; this.ix = [] }
  loft(R, o = {}) {
    const N = max(4, Math.round((o.n || 1) * this.n)), b0 = this.p.length / 3, D = V(0, 0, 0), A = V(0, 0, 0), E = V(0, 0, 0), ref = o.ref || V(1, 0, 0), L = [...R]; let len = 0
    const e0 = [...R[0]], e1 = [...R[R.length - 1]]; e0[3] = e0[4] = e1[3] = e1[4] = .0005; L.unshift(e0); L.push(e1)
    L.forEach((r, i) => {
      const a = L[max(i - 1, i < 2 ? 1 : 0)], b = L[min(i + 1, i > L.length - 3 ? L.length - 2 : L.length)] ; D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (o.dir) D.copy(o.dir); D.normalize()
      A.copy(ref).addScaledVector(D, -ref.dot(D)).normalize(); E.crossVectors(D, A); if (i) len += hypot(r[0] - L[i - 1][0], r[1] - L[i - 1][1], r[2] - L[i - 1][2])
      for (let j = 0; j < N; j++) {
        const t = j / N * PI * 2, q = o.sq || 1, cs = cos(t), sn = sin(t), x = Math.sign(cs) * abs(cs) ** q, y = Math.sign(sn) * abs(sn) ** q, m = o.f && i && i < L.length - 1 ? o.f(t, r, i - 1) : null, g = m && m[0] || 1, k = col(m && m[1] || r[5]), h = o.ao ? o.ao(r[1], t) : 1, v = (o.flat ? 1 : 1 + sin(t * 3 + i * 2.1) * .025) * h
        this.p.push(r[0] + A.x * x * r[3] * g + E.x * y * r[4] * g, max(r[1] + A.y * x * r[3] * g + E.y * y * r[4] * g + (m && m[2] || 0), o.min ?? -9), r[2] + A.z * x * r[3] * g + E.z * y * r[4] * g); this.c.push(k.r * v, k.g * v, k.b * v); this.u.push(...o.flat || r[5] === SKIN || r[5] === SKD ? [.5, .5] : [j / N * 1.2, len * 3]); this.si.push(r[6] || 0, r[7] || 0, 0, 0); this.sw.push(1 - (r[8] || 0), r[8] || 0, 0, 0)
      }
    })
    for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < N; j++) { const a = b0 + i * N + j, b = b0 + i * N + (j + 1) % N; this.ix.push(a, b, a + N, b, b + N, a + N) } return this
  }
  geo() { const g = new T3.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new T3.Float32BufferAttribute(a, k)); F('position', this.p, 3); F('color', this.c, 3); F('uv', this.u, 2); g.setAttribute('skinIndex', new T3.Uint16BufferAttribute(this.si, 4)); F('skinWeight', this.sw, 4); g.setIndex(this.ix); g.computeVertexNormals(); return g }
}
const JO = [[0, .92, 0, -1], [0, 1.06, 0, 0], [0, 1.46, .01, 1], [0, 1.36, 0, 1], [-.095, .9, 0, 0], [-.095, .49, -.005, 4], [-.095, .1, .02, 5], [.095, .9, 0, 0], [.095, .49, -.005, 7], [.095, .1, .02, 8]] // 골반 가슴 머리 팔 | 왼 허벅지 정강이 발 | 오른
const MH = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0, bumpMap: grain, bumpScale: .006, skinning: true }); if (GFX[1]) rimmed(MH)
const dk = (q, m) => { const k = new T3.Color(q); return '#' + k.setRGB(min(1, k.r * m), min(1, k.g * m), min(1, k.b * m)).getHexString() }
const SKIN = '#b9876a', SKD = '#96654c'
const armRig = (b, c, wood = '#54371f') => { // 소총을 쥔 두 팔: 어깨는 가슴에, 손과 총은 팔 뼈에 붙는다
  const cd = dk(c, .88), arm = (s, e, h, w) => { const m = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)); const x = Math.sign(s[0]); b.loft([[x * .1, 1.395, .008, .036, .062, c, 1], [x * .14, 1.4, .006, .048, .07, c, 1], [x * .173, 1.38, .004, .058, .072, c, 1, 3, .15], [...m(s, e, .14), .064, .068, c, 1, 3, .4], [...m(s, e, .3), .066, .067, c, 1, 3, .7], [...m(s, e, .55), .06, .061, c, 1, 3, .9], [...m(s, e, .8), .053, .055, cd, 3], [...e, .055, .057, c, 3], [...m(e, h, .2), .052, .053, cd, 3], [...m(e, h, .55), .045, .046, c, 3], [...m(e, h, .78), .039, .041, c, 3], [...m(e, h, .82), .041, .043, cd, 3], [...m(e, h, .83), .026, .03, SKIN, 3], [...m(e, h, .95), .03, .034, SKIN, 3], [...h, .04, .043, SKIN, 3], [...w, .03, .035, SKD, 3]], { ref: V(0, .25, 1), n: .75 }) }
  arm([.182, 1.37, .005], [.285, 1.13, -.03], [.125, 1.225, -.27], [.09, 1.25, -.31]); arm([-.182, 1.37, .005], [-.2, 1.12, -.17], [.035, 1.225, -.45], [.075, 1.255, -.48])
  const A = [.15, 1.3, -.02], B = [.02, 1.3, -1.12], g = (t, y, a, h, k) => [lerp(A[0], B[0], t), 1.285 + y, lerp(A[2], B[2], t), a, h, k, 3]
  b.loft([g(0, -.035, .02, .062, '#2b2c2b'), g(.015, -.035, .022, .064, wood), g(.14, -.018, .021, .045, wood), g(.22, -.004, .017, .026, wood), g(.26, 0, .023, .034, wood), g(.42, 0, .024, .034, wood), g(.7, .004, .019, .025, wood), g(.76, .006, .018, .022, '#2b2c2b'), g(.77, .012, .009, .009, '#262726'), g(1, .012, .008, .008, '#262726')], { n: .5, flat: 1 })
  b.loft([g(.27, .034, .012, .013, '#2b2c2b'), g(.44, .034, .012, .013, '#2b2c2b')], { n: .4, flat: 1 })
}
const soldier = (k, n) => {
  const [c, d, h, gt] = UN[k], en = k === 'DE', b = new Body(n), hi = n > 9, web = en ? '#26261f' : '#7f7650', bt = en ? '#211e19' : '#38281b'
  const ao = (y, t) => y > 1.3 ? 1 : y < 1.02 && y > .96 ? .8 : 1
  // 웃옷: 허리가 잘록하고 밑단이 퍼진다
  const T = [[0, en ? .77 : .86, 0, .17, .135, dk(c, .7), 0], [0, en ? .785 : .872, 0, en ? .2 : .196, .152, c, 0], [0, .9, 0, .19, .146, c, 0], [0, .955, 0, .173, .134, c, 0], [0, 1.0, 0, .152, .116, dk(c, .8), 0, 1, .3], [0, 1.05, 0, .16, .124, c, 0, 1, .6], [0, 1.14, 0, .17, .13, c, 1], [0, 1.24, -.004, .186, .138, c, 1], [0, 1.32, -.002, .19, .13, c, 1], [0, 1.385, .004, .176, .108, c, 1], [0, 1.425, .01, .115, .085, c, 1], [0, 1.445, .012, .074, .07, dk(c, .75), 1], [0, 1.475, .008, .068, .07, dk(c, 1.08), 1, 2, .4], [0, 1.48, .008, .056, .058, dk(c, .5), 1, 2, .5]]
  b.loft(T, { ao, sq: .86, dir: V(0, 1, 0), f: (t, r) => { const f = sin(t); return [1, hi && f > .985 && r[1] < 1.4 && r[1] > .8 ? dk(c, .72) : null] } })
  b.loft([[0, .985, 0, .163, .127, dk(web, .7), 0], [0, .99, 0, .168, .132, web, 0], [0, 1.035, 0, .167, .131, web, 0], [0, 1.04, 0, .16, .125, dk(web, .7), 0]], { sq: .86, dir: V(0, 1, 0), flat: 1 })
  // 목과 머리: 앞은 -z. 눈두덩·볼·턱의 그늘은 색으로 넣는다
  b.loft([[0, 1.43, .01, .052, .054, SKD, 1], [0, 1.47, .006, .05, .053, SKD, 1, 2, .6], [0, 1.53, 0, .05, .055, SKD, 2]], { dir: V(0, 1, 0), n: .8, flat: 1 })
  const cap = k === 'FR', hair = '#4a3626'
  b.loft([[0, 1.497, -.05, .022, .02, SKIN, 2], [0, 1.507, -.04, .038, .044, SKIN, 2], [0, 1.53, -.022, .055, .07, SKIN, 2], [0, 1.555, -.012, .063, .083, SKIN, 2], [0, 1.58, -.006, .069, .09, SKIN, 2], [0, 1.6, -.003, .073, .093, SKIN, 2], [0, 1.622, 0, .074, .093, SKIN, 2], [0, 1.645, 0, .075, .097, SKIN, 2], [0, 1.68, .004, .075, .096, cap ? hair : SKIN, 2], [0, 1.72, .006, .06, .078, hair, 2], [0, 1.74, .006, .03, .04, hair, 2]], { dir: V(0, 1, 0), n: 1.5, flat: 1, f: (t, r) => { const f = sin(t), s = abs(cos(t)), y = r[1], F = E => f > 0 && abs(s - E) < .16
    if (f < -.1 && y > 1.545) return [1, hair]; if (f < .25 && y > 1.6) return [1, hair]; if (y === 1.622 && F(.42)) return [.955, '#3b2a22']; if (y === 1.645 && F(.4)) return [1.01, '#6d4a36']; if (y === 1.555 && f > .9) return [.99, '#a06a58']; if (y < 1.57 && f > .1) return [1, '#a5765c']; if (y === 1.58 && F(.5)) return [1.0, '#c08468']; return [1] } })
  if (hi) { b.loft([[0, 1.638, -.092, .008, .008, SKIN, 2], [0, 1.605, -.107, .011, .013, '#c18d70', 2], [0, 1.585, -.112, .016, .014, '#c18d70', 2], [0, 1.576, -.1, .013, .01, SKD, 2]], { dir: V(0, 1, 0), n: .5, flat: 1 }); for (const x of [-1, 1]) b.loft([[x * .075, 1.575, .008, .008, .012, SKD, 2], [x * .08, 1.6, .012, .01, .019, SKIN, 2], [x * .079, 1.625, .014, .009, .016, SKIN, 2]], { dir: V(0, 1, 0), n: .4, flat: 1 })
    if (!cap) for (const x of [-1, 1]) b.loft([[x * .083, 1.65, -.02, .003, .008, '#3a2f22', 2], [x * .07, 1.56, -.035, .003, .008, '#3a2f22', 2], [x * .032, 1.5, -.062, .004, .008, '#3a2f22', 2], [0, 1.492, -.066, .004, .008, '#3a2f22', 2]], { ref: V(1, 0, .4), n: .35, flat: 1 }) }
  // 철모와 베레
  const hd = dk(h, .55), H2 = (R, f) => b.loft(R.map(r => [0, r[0], r[3] || .004, r[1], r[2], r[4] || h, 2]), { dir: V(0, 1, 0), n: 1.3, flat: 1, f })
  if (cap) { H2([[1.672, .078, .1, .004, '#1d261e'], [1.676, .081, .103, .004, '#1d261e'], [1.692, .081, .103, .004, '#1d261e'], [1.697, .1, .118, .004], [1.725, .115, .128, .006], [1.75, .085, .1, .008], [1.76, .03, .04, .008]], (t, r) => [1 + (r[1] > 1.695 ? cos(t) * .16 : 0), null, r[1] > 1.695 ? -cos(t) * .028 : 0]); if (hi) b.loft([[-.045, 1.7, -.107, .012, .004, '#b9b08e', 2], [-.045, 1.725, -.112, .012, .004, '#b9b08e', 2]], { dir: V(0, 1, 0), n: .4, flat: 1 }) }
  else if (k === 'GB') H2([[1.668, .09, .11, .004, hd], [1.662, .15, .165, .004, hd], [1.664, .158, .173, .004], [1.671, .155, .17, .004], [1.688, .112, .132], [1.71, .104, .124], [1.74, .086, .104], [1.765, .052, .064], [1.775, .02, .025]])
  else if (en) H2([[1.64, .085, .106, .006, hd], [1.632, .122, .142, .01, hd], [1.637, .125, .145, .01], [1.668, .105, .127, .006], [1.7, .103, .124], [1.735, .092, .112], [1.765, .06, .075], [1.777, .022, .028]], (t, r) => [1, null, r[1] < 1.66 ? -max(0, .45 - sin(t)) * .036 + .008 : 0])
  else H2([[1.655, .085, .106, .004, hd], [1.646, .112, .136, .004, hd], [1.65, .115, .139, .004], [1.672, .107, .128], [1.705, .105, .125], [1.74, .092, .11], [1.77, .06, .074], [1.782, .022, .028]], (t, r) => [1 + (r[1] < 1.66 && sin(t) > .6 ? .06 : 0)])
  // 멜빵·주머니·배낭
  for (const x of [-1, 1]) {
    b.loft([[x * .075, 1.03, -.125, .02, .006, web, 0, 1, .5], [x * .08, 1.15, -.136, .02, .006, web, 1], [x * .085, 1.28, -.14, .02, .006, web, 1], [x * .088, 1.37, -.112, .02, .006, web, 1], [x * .085, 1.425, -.03, .02, .006, web, 1], [x * .08, 1.42, .06, .02, .006, web, 1], [x * .075, 1.36, .118, .02, .006, web, 1]], { n: .4, flat: 1, sq: .5 })
    if (hi) for (const [px, w] of en ? [[.065, .03], [.125, .028]] : [[.085, .042]]) b.loft([[x * px, .955, -.135 + px * .18, w * .92, .02, dk(web, .75), 0], [x * px, .962, -.14 + px * .18, w, .026, web, 0], [x * px, 1.04, -.142 + px * .18, w, .027, web, 0], [x * px, 1.045, -.142 + px * .18, w * 1.04, .029, dk(web, 1.1), 0], [x * px, 1.07, -.14 + px * .18, w * 1.02, .024, dk(web, 1.1), 0]], { dir: V(0, 1, 0), sq: .45, flat: 1, n: .8 })
  }
  const pk = en ? '#6b6549' : '#75704e'; if (en) { b.loft([[.06, .985, .165, .052, .052, '#4b5248', 0], [.06, .99, .165, .055, .055, '#4b5248', 0], [.06, .84, .17, .055, .055, '#4b5248', 0]].sort((a, b) => a[1] - b[1]), { dir: V(0, 1, 0), flat: 1 }); b.loft([[-.07, .84, .16, .07, .03, dk(pk, .7), 0], [-.07, .85, .16, .075, .035, pk, 0], [-.07, 1.0, .155, .072, .032, pk, 0]], { dir: V(0, 1, 0), sq: .5, flat: 1 }) }
  b.loft([[0, 1.06, .175, .115, .05, dk(pk, .65), 1], [0, 1.075, .18, .128, .062, pk, 1], [0, 1.2, .185, .132, .068, pk, 1], [0, 1.235, .186, .136, .072, dk(pk, .78), 1], [0, 1.245, .186, .138, .074, dk(pk, 1.08), 1], [0, 1.36, .178, .13, .064, dk(pk, 1.08), 1], [0, 1.385, .172, .11, .045, pk, 1]], { dir: V(0, 1, 0), sq: .5 })
  if (!en) b.loft([[-.16, 1.41, .165, .042, .042, dk(pk, .95), 1], [-.155, 1.41, .165, .047, .047, dk(pk, .9), 1], [.155, 1.41, .165, .047, .047, dk(pk, .9), 1], [.16, 1.41, .165, .042, .042, dk(pk, .95), 1]], { ref: V(0, 1, 0), n: .7 })
  armRig(b, c)
  // 다리: 무릎과 밑단에 천이 모인다
  for (const [x, t] of [[-.095, 4], [.095, 7]]) {
    const s = t + 1, f = t + 2, q = [x * .7, .95, 0, .07, .09, dk(d, .7), 0]
    b.loft([q, [x * .9, .89, 0, .086, .108, dk(d, .8), 0, t, .4], [x, .84, 0, .097, .113, d, 0, t, .85], [x, .74, -.004, .09, .104, d, t], [x, .63, -.007, .08, .094, d, t], [x, .555, -.008, .073, .084, dk(d, .9), t, s, .2], [x, .515, -.01, .078, .086, d, t, s, .4], [x, .475, -.008, .07, .08, dk(d, .85), t, s, .65], [x, .43, 0, .074, .08, d, t, s, .9], [x, .35, .008, .072, .08, d, s], [x, .285, .008, .068, .074, d, s], [x, .25, .008, .07, .073, dk(d, .8), s], [x, .245, .01, .054, .06, dk(gt, .8), s], [x, .2, .012, .053, .059, gt, s], [x, .14, .014, .05, .057, gt, s], [x, .1, .012, .053, .064, dk(gt, .85), s, f, .5]].map(r => r).reverse(), { dir: V(0, 1, 0) })
    b.loft([[x, .055, .088, .026, .034, bt, f], [x, .058, .078, .04, .052, bt, f], [x, .062, .03, .044, .062, bt, f], [x, .06, -.02, .045, .058, bt, f], [x, .044, -.08, .05, .044, bt, f], [x, .036, -.13, .049, .036, bt, f], [x, .03, -.165, .034, .028, bt, f]], { dir: V(0, 0, -1), min: .002, flat: 1, sq: .8 })
  }
  return b.geo()
}
const gear = k => GEO[k] || (GEO[k] = [soldier(k, 14), soldier(k, 6)])
const man = k => {
  const g = new T3.Group(), [u, v] = gear(k), m = new T3.SkinnedMesh(u, MH), J = JO.map(([x, y, z, p]) => { const b = new T3.Bone(), q = JO[p] || [0, 0, 0]; b.position.set(x - q[0], y - q[1], z - q[2]); return b })
  JO.forEach((j, i) => { if (j[3] < 0) m.add(J[i]); else J[j[3]].add(J[i]) }); m.updateMatrixWorld(true); m.bind(new T3.Skeleton(J)); m.castShadow = true; m.frustumCulled = true; g.add(m); S.add(g); const i = MANS++; g.scale.setScalar(.97 + (i * 37 % 7) * .01)
  return { g, m, J, u, v, wr: 0, wc: 0, wa: 0, id: i }
}
const suit = (o, k) => { [o.u, o.v] = gear(k); o.m.geometry = o.u }
// 자세: 달리기(엉덩이·무릎·발목, 어깨 반대로 돌기), 무릎쏴, 서기, 쓰러짐. 디딘 발이 땅에 닿게 골반 높이를 맞춘다
const pose = (o, run, crouch, dt, fall = 0, aim = 0) => {
  const J = o.J, k = min(1, dt * 9), far = hypot(o.g.position.x - C.getWorldPosition(CW).x, o.g.position.z - CW.z); o.m.geometry = far < 17 ? o.u : o.v
  o.ph = (o.ph ?? o.id * 1.7) + dt * (10.4 + o.id % 5 * .3) * (run || 0) + dt * .9 * (run ? 0 : 1) * 0; o.br = (o.br || o.id) + dt * 1.6; o.wr += ((run && !fall ? 1 : 0) - o.wr) * k; o.wc += ((crouch && !fall ? 1 : 0) - o.wc) * k; o.wa += ((crouch || aim ? 1 : 0) - o.wa) * k
  const r = o.wr, c = o.wc, s = max(0, 1 - r - c), p = o.ph; let up = -9
  for (const [i, a, q] of [[4, 0, 0], [7, PI, 1]]) {
    const w = p + a, S1 = sin(w), sw = max(0, cos(w + .35)), hR = .2 + .74 * S1, kR = -(.24 + 1.45 * sw ** 1.4), fR = -.55 * max(0, -S1) + .12 * max(0, S1)
    const hC = q ? -.02 : 1.42, kC = q ? -1.52 : -1.42, fC = q ? -.5 : 0, hS = q ? -.06 : .1, kS = q ? -.06 : -.12
    let H1 = hR * r + hC * c + hS * s, K1 = kR * r + kC * c + kS * s, F1 = fR * r + fC * c + (-(hS + kS)) * s; if (fall) { H1 = lerp(H1, q ? -.12 : .5, fall); K1 = lerp(K1, q ? -.2 : -.95, fall); F1 = lerp(F1, -.7, fall) }
    J[i].rotation.set(H1, 0, (q ? 1 : -1) * (.03 + .1 * c * (q ? 0 : 1) + fall * .16)); J[i + 1].rotation.x = K1; J[i + 2].rotation.x = F1
    up = max(up, .02 + .41 * cos(H1) + max(.39 * cos(H1 + K1) + .1, .075))
  }
  J[0].position.y = lerp(up + .045 * abs(cos(p + .3)) * r, .92, fall); J[0].rotation.set(-.1 * r, sin(p) * .14 * r, 0); J[1].rotation.set(-.2 * r - .1 * c + sin(o.br) * .012, -sin(p) * .3 * r + (fall ? .25 * fall : 0), sin(p) * .03 * r)
  J[2].rotation.set(.24 * r + .02 * c - .06 * o.wa + fall * .5, sin(p) * .16 * r + sin(o.br * .37 + o.id) * .3 * (s + r * .25) * (1 - o.wa), fall * .4); const low = 1 - o.wa
  J[3].rotation.set((-.3 + sin(p * 2) * .05 * r) * low + sin(o.br) * .01 + fall * 1.5, .5 * low * (.6 + .4 * r), -.12 * low)
}

const at = H
// ── 상태 ──
const P = { x: 0, y: 0, z: 0, yaw: 0, pit: 0, vx: 0, vz: 0, eye: 1.65, hp: 100, cr: false, aim: false, mag: NG.mag, gr: 4, rl: 0, cd: 0, hurtT: 9, bob: 0, st: 0, safe: false }
let G = {}, shake = 0, kick = 0, mode = 'title', hold = 0, fireHeld = false, acting = false
const SQ = [], EN = [], NADE = [], SHELL = []
for (let i = 0; i < 11; i++) SQ.push(Object.assign(man('GB'), { i }))
for (const p of PITU) EN.push(Object.assign(man('DE'), p))
const BOAT = new T3.Group(); craft(new B()).mesh(MT, BOAT); S.add(BOAT)
const RAMP = new T3.Group(); new B().box(3.1, 2.2, .14, '#666b62', 0, 1.1, 0).box(2.6, .1, .06, '#50554c', 0, .5, .1).box(2.6, .1, .06, '#50554c', 0, 1.1, .1).box(2.6, .1, .06, '#50554c', 0, 1.7, .1).mesh(MT, RAMP); RAMP.position.set(0, .1, -4.5); BOAT.add(RAMP)
const TANK = new T3.Group(); tankB(new B()).mesh(MT, TANK); S.add(TANK); const TC = [999, 999, 2.1, 9], TO = [999, 999, 2.4], TW = [[0, -30], [0, -48], [-6, -51], [-16, -51]]; COV.push(TC); OB.push(TO)
const tankAt = (x, z, r) => { TC[0] = TO[0] = x; TC[1] = TO[1] = z; const y = H(x, z); TC[3] = y + 2.5; TANK.position.set(x, y - .05, z); TANK.rotation.y = r }
const TUBE = new B().cyl(.05, .05, 1.7, '#5e6340', 0, .06, -.14, 0, 0, PI / 2).cyl(.05, .05, 1.7, '#5e6340', 0, .06, 0, 0, 0, PI / 2).cyl(.05, .05, 1.7, '#5e6340', 0, .16, -.07, 0, 0, PI / 2).mesh(); const TP = [6.5, 3.2]
const nadeG = new B().ball(.07, '#4a5033', 0, 0, 0).geo()
// 손에 든 M1 개런드
const GUN = new T3.Group(); C.add(GUN)
function setGun() {
  if (gunM) { GUN.remove(gunM); gunM.geometry.dispose() } const gunB = new B(), sl = UN[NC][0]; gunB.box(.042, .055, .62, '#5a3a20', 0, -.028, -.2).box(.046, .07, .2, '#4a2f1a', 0, -.03, .08).box(.04, .12, .3, '#5a3a20', 0, -.085, .3, .16).box(.03, .026, .2, '#2b2c2b', 0, .006, .02).box(.03, .026, .36, '#54371f', 0, .01, -.3).cyl(.0095, .0095, .34, '#262726', 0, .006, -.64, PI / 2).cyl(.007, .007, .16, '#2b2c2b', 0, -.012, -.56, PI / 2).box(.0035, .036, .006, '#111', 0, .032, -.77).box(.003, .03, .01, '#1c1c1b', -.012, .038, -.77).box(.003, .03, .01, '#1c1c1b', .012, .038, -.77).box(.026, .01, .012, '#1c1c1b', 0, .02, -.77);
  if (DE) gunB.box(.006, .02, .012, '#1c1c1b', -.008, .036, -.12).box(.006, .02, .012, '#1c1c1b', .008, .036, -.12).box(.024, .02, .07, '#1c1c1b', 0, .022, -.12); else gunB.add(new T3.TorusGeometry(.0088, .0022, 8, 20), '#1c1c1b', 0, .05, .1).box(.012, .024, .012, '#1c1c1b', 0, .029, .1);
  if (NG.bolt) gunB.cyl(.006, .006, .05, '#3a3b3a', .04, .004, .1, 0, 0, PI / 2 - .5).ball(.012, '#3a3b3a', .062, -.008, .1); gunB.box(.02, .03, .05, '#2b2c2b', .026, .012, .02)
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
  const g = q.geo().toNonIndexed(), a = g.attributes; for (let i = 0; i < a.position.count * 3; i++) { gunB.p.push(a.position.array[i]); gunB.n.push(a.normal.array[i]); gunB.c.push(a.color.array[i]) }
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

function reset() {
  const b0 = US ? 130 : 190, b1 = US ? 45 : 104, bx = US ? 92 : 0
  G = { b0, b1, bx, climb: false, guns: [0, 0], stage: 0, t: 0, bt: 0, boat: b0, said: 0, blown: false, fuse: 0, deaths: 0, downs: 0, over: false, cp: null, clock: 0 }
  Object.assign(P, { x: bx + .6, z: b0 + 3, yaw: 0, pit: 0, vx: 0, vz: 0, hp: 100, cr: false, aim: false, mag: NG.mag, gr: 4, rl: 0, cd: 0, hurtT: 9 })
  NEST.forEach((n, i) => Object.assign(n, { t: 3 + i * 2.2, on: false, sup: 0, dead: false, n: 0 })); SHELL.length = 0; for (const n of NADE) S.remove(n.m); NADE.length = 0
  SQ.forEach((s, i) => Object.assign(s, { bx: bx + [-1, 0, 1][i % 3], bz: -3.4 + floor(i / 3) * 1.5, dead: false, x: 0, z: 0, tx: 0, tz: 0, w: .25 + i * .22, run: 0, out: false, fall: 0 }))
  SQ[10].bx = bx - 1; SQ[9].bx = bx - .3; SQ[9].bz = 1.4; SQ[10].bz = 1.6
  EN.forEach((e, i) => { const q = (US ? PITU : PIT)[i]; if (!q) { e.dead = true; e.fall = 1; e.y = -90; e.g.visible = false; return } Object.assign(e, q); e.dead = false; e.fall = 0; e.up = random() < .5; e.t = rr(1, 3); e.sh = rr(1, 4); e.g.position.set(e.x, e.y - .1, e.z); e.g.rotation.set(0, PI, 0); e.g.visible = true })
  GAPW.visible = true; TUBE.visible = true; TUBE.position.set(TP[0], at(...TP), TP[1]); RAMP.rotation.x = 0; P.y = at(P.x, P.z)
  NEST[0].dead = NEST[1].dead = US; NEST[2].dead = !FR; NEST[3].dead = !US; if (US) TUBE.visible = false; G.fire = false; G.ph = 3; G.tk = 0; if (FR) tankAt(6, -25, PI / 2); else { TC[0] = TC[1] = TO[0] = TO[1] = 999; TANK.position.y = -50 } FIRES.length = 6
  SQ.forEach(s => suit(s, DE ? 'GB' : NC))
  if (DE) { Object.assign(G, { stage: 11, boat: 104, left: 120, br: 0, cp: { stage: 11, x: 0, z: -17 } }); Object.assign(P, { x: 0, z: -17, yaw: PI, pit: -.03 }); P.y = at(0, -17); RAMP.rotation.x = -1.78; TUBE.visible = false; SQ.forEach(spawn) }
  hud()
}
const spawn = s => { s.x = s.tx = rr(-32, 32); s.z = rr(90, 98); s.tz = rr(76, 86); s.dead = false; s.fall = s.w = 0; s.out = true; s.g.rotation.set(0, 0, 0) }
const say = (k, d = 2.8) => { const e = $('#say'); e.textContent = X.y[k] || k; e.style.opacity = 1; clearTimeout(say.t); say.t = setTimeout(() => { e.style.opacity = 0 }, d * 1000) }
const stage = n => { G.stage = n; if (n === 1 || n === 2 || n >= 5 && n < 10 || n > 20) G.cp = { stage: n, x: P.x, z: n === 1 || n === 21 ? G.b1 - 7 : P.z }; hud() }
const alive = () => SQ.filter(s => !s.dead).length
let hs = ''; const DN = () => NEST.filter(n => n.i < 2 && n.dead).length, ceilL = () => G.stage === 11 ? Math.ceil(G.left) : 0
function hud() {
  const k = [NC, G.guns.join(), ceilL(), G.br, G.downs, G.stage, P.mag, P.rl > 0, P.gr, alive(), L, DN()].join(); if (k === hs) return; hs = k
  const o = $('#obj'); o.textContent = DE ? X.o[G.stage] + (G.stage === 11 ? ` (${mmss(ceilL())} · ${X.thru} ${G.br}/5)` : '') : X.o[G.stage] + (G.stage === 5 ? ` (${DN()}/2)` : G.stage === 24 ? ` (${G.guns[0] + G.guns[1]}/2)` : ''); const s = document.createElement('small'); s.textContent = X.s[G.stage]; o.append(s)
  const a = $('#ammo'); a.textContent = P.rl > 0 ? '…' : P.mag; const m = document.createElement('small'); m.textContent = `${P.rl > 0 ? X.reload : P.mag ? NG.gun : X.empty} · ${X.gren} ${P.gr}`; a.append(m)
  $('#life span').textContent = X.hp + (DE ? '' : ` · ${X.squad} ${alive()}/${SQ.length}`)
}
// ── 쏘기·던지기 ──
const dir = V(0, 0, 0), eye = V(0, 0, 0), tv = V(0, 0, 0)
function fire() {
  if (P.cd > 0 || P.rl > 0 || G.stage < 1 || G.climb) return
  if (!P.mag) { sfx.click(); P.cd = .3; reload(); return }
  P.mag--; P.cd = NG.cd; sfx.shot(); if (NG.bolt) sfx.bolt(); else if (!P.mag) sfx.ping()
  const sp = P.aim ? .002 : .016 + hypot(P.vx, P.vz) * .003; C.getWorldDirection(dir); dir.x += rr(-sp, sp); dir.y += rr(-sp, sp); dir.z += rr(-sp, sp); dir.normalize(); C.getWorldPosition(eye)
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
const reload = () => { if (P.rl > 0 || P.mag === NG.mag || G.stage < 1) return; P.rl = 1.7; P.aim = false; sfx.clip(); btns() }
function toss() {
  if (P.gr < 1 || P.cd > 0 || G.stage < 1 || G.climb) return; P.gr--; P.cd = .6; C.getWorldDirection(dir); C.getWorldPosition(eye)
  const m = new T3.Mesh(nadeG, MT); m.castShadow = true; S.add(m); NADE.push({ m, p: eye.clone().addScaledVector(dir, .5), v: dir.clone().multiplyScalar(15).add(V(P.vx * .5, 4.2, P.vz * .5)), t: 2.3 }); sfx.clip()
}
function killNest(n) { if (n.dead || n.i === 2) return; if (n.i === 3) { n.dead = true; n.on = false; boom(n.x, n.z, 1.2, n.y + 1); FIRES[7] = [n.x, n.z, 1.6, n.y + 2]; say('mg1'); return } n.dead = true; n.on = false; boom(n.x, n.z + 1, 1.2, n.y + 1); FIRES[6 + n.i] = [n.x, n.z, 1.6, n.y + 2]; const k = DN(); say(k > 1 ? 'n2' : 'n1'); if (k > 1 && G.stage === 5) stage(6); else hud() }
function hurt(d) { if (mode !== 'play' || G.god || G.clock < (G.calm || 0)) return; P.hp -= d; P.hurtT = 0; sfx.hurt(); shake = max(shake, .5); if (navigator.vibrate) navigator.vibrate(40); if (P.hp <= 0) die() }
function die() { G.deaths++; mode = 'dead'; release(); show('#mD') }
function revive() { G.climb = false; G.calm = G.clock + 3.5; const c = G.cp || { stage: 1, x: 0, z: 97 }; Object.assign(P, { x: c.x, z: c.z, hp: 100, vx: 0, vz: 0, mag: NG.mag, gr: max(P.gr, 2), rl: 0, cr: c.stage > 1, hurtT: 9, pit: 0, yaw: DE && c.stage === 11 ? PI : 0 }); if (G.stage < 5 && G.stage > c.stage) { G.stage = c.stage; G.fuse = 0; TUBE.visible = true; TUBE.position.set(TP[0], at(...TP), TP[1]) } NEST.forEach((n, i) => { n.on = false; n.t = .3 }); G.fire = false; G.ph = 3; play() }

// ── 화면 넘기기 ──
const show = id => { document.querySelectorAll('.m').forEach(m => m.classList.toggle('on', '#' + m.id === id)); document.body.classList.toggle('play', !id); if (id) release() }
const release = () => { if (document.pointerLockElement) document.exitPointerLock(); K.clear(); jx = jy = 0; jid = lid = null; fireHeld = acting = false; $('#joy b').style.transform = '' }
const lock = () => { if (!TOUCH && document.body.requestPointerLock) { const p = document.body.requestPointerLock(); if (p && p.catch) p.catch(() => {}) } }
const play = () => { mode = 'play'; show(null); lock(); btns(); hs = ''; hud() }
const pause = () => { if (mode === 'play') { mode = 'pause'; show('#mP') } }
const begin = () => { sfx.init(); if (TOUCH && document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(() => {}); $('#fade').style.opacity = 1; setTimeout(() => { reset(); play(); $('#fade').style.opacity = 0; if (!DE) say(US ? 'u1' : FR ? 'f1' : 'b1', 4) }, 600) }
const mmss = t => `${floor(t / 60)}:${String(floor(t % 60)).padStart(2, '0')}`
function win(lost) { mode = 'end'; G.lost = !!lost; const bk = 'best_' + NC, b = min(+store.get(bk) || 1e9, G.clock); if (!DE) store.set(bk, b); $('#eT').textContent = lost ? X.lose : X.win[NC]; $('#eH').textContent = X.hd[NC]; $('#eI').textContent = DE ? X.resD(mmss(G.clock), G.downs, G.deaths) : X.res(mmss(G.clock), alive(), SQ.length, G.deaths) + ` · ${X.best} ${mmss(b)}`; setTimeout(() => show('#mE'), 3200); document.body.classList.remove('play'); release() }
const lIcon = c => c ? FLAG[c] : '<svg class="language-flag globe" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3 3 15 0 18M12 3c-3 3-3 15 0 18"/></svg>'
// 언어 고르는 창
let lLayer = null
const lClose = () => { if (lLayer) { lLayer.remove(); lLayer = null; $('#lg').focus() } }
const lOpen = () => {
  if (lLayer) return; const cur = lSaved(), d = lLayer = document.createElement('div'); d.id = 'lL'
  d.innerHTML = `<div role="dialog" aria-modal="true" aria-labelledby="lT"><h3 id="lT">${LANGS[L][1]}</h3>` + ['', ...Object.keys(LANGS)].map(c => `<button type="button" data-v="${c}"${c ? ` lang="${c}"` : ''} aria-pressed="${c === cur}">${lIcon(c)}<span>${c ? LANGS[c][0] : LANGS[L][2]}</span></button>`).join('') + `<button type="button" class="x">${LANGS[L][3]}</button></div>`
  d.onclick = e => { const b = e.target.closest('button'); if (!b && e.target !== d) return; const v = b && b.dataset.v; lClose(); if (v !== undefined && v !== cur) { store.set('lang', v); L = lPick(); paint() } }
  document.body.append(d); d.querySelector('[aria-pressed=true]').focus()
}
addEventListener('keydown', e => { if (e.key === 'Escape') lClose() })
function paint() {
  X = mix(TX.en, TX[L]); document.documentElement.lang = L; $('#lg').innerHTML = lIcon(L) + '<span>' + LANGS[L][0] + '</span>'; $('#lg').setAttribute('aria-label', LANGS[L][1] + ': ' + LANGS[L][0])
  for (const [q, v] of Object.entries({ '#tI': X.intro, '#go': X.go, '#sd': sound ? X.son : X.soff, '#tH': (TOUCH ? X.tch : X.keys) + ' · ' + VER + ' · Studio Safehouse', '#pT': X.pause, '#pH': TOUCH ? X.tch : X.keys, '#pS': X.sens, '#pG': X.resume, '#pR': X.restart, '#dT': X.dead, '#dI': DE ? X.deadD : X.deadI, '#nT': X.pick, '#nB': X.back, '#dG': X.again, '#eG': X.re, '#bF': X.F, '#bA': X.A, '#bR': X.R, '#bC': X.C, '#bG': X.G })) $(q).textContent = v
  for (const k in NA) { const b = $('#n' + k); b.children[1].textContent = X.n[k][0]; b.children[2].textContent = X.n[k][1]; b.children[3].textContent = X.n[k][2]; b.setAttribute('aria-pressed', k === NC) }
  $('#sens').value = sens; hs = ''
}
const btns = () => { $('#bA').classList.toggle('on', P.aim); $('#bC').classList.toggle('on', P.cr) }

// ── 조작 ──
const K = new Set(); let jx = 0, jy = 0, jid = null, lid = null, lx = 0, ly = 0, j0 = [0, 0]
const look = (dx, dy, k) => { const s = k * sens * (P.aim ? .5 : 1); P.yaw -= dx * s; P.pit = clamp(P.pit - dy * s, -1.35, 1.35) }
const tog = k => { P[k] = !P[k]; if (k === 'aim' && P.rl > 0) P.aim = false; btns() }
addEventListener('keydown', e => { if (mode !== 'play') return; if (e.repeat) return; K.add(e.code); if (e.code === 'KeyR') reload(); if (e.code === 'KeyC' || e.code === 'ControlLeft') tog('cr'); if (e.code === 'KeyG') toss(); if (e.code === 'KeyE') acting = true; if (e.code === 'KeyP') pause(); if (/Space|Arrow/.test(e.code)) e.preventDefault() })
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
press('#bF', () => { fireHeld = true }, () => { fireHeld = false }); press('#bA', () => tog('aim')); press('#bC', () => tog('cr')); press('#bR', reload); press('#bG', toss); press('#act', () => { acting = true }, () => { acting = false })
const nation = k => { NC = k; DE = k === 'DE'; FR = k === 'FR'; US = k === 'US'; NG = NA[k]; store.set('nation', k); setGun(); paint() }
const toPick = () => { mode = 'title'; show('#mN') }
$('#go').onclick = toPick; $('#eG').onclick = toPick; $('#nB').onclick = () => show('#mT'); for (const k in NA) $('#n' + k).onclick = () => { nation(k); begin() }
 $('#pR').onclick = begin; $('#pG').onclick = () => { sfx.init(); play() }; $('#dG').onclick = revive; $('#pau').onclick = pause
$('#lg').onclick = lOpen; $('#sd').onclick = () => { sound = !sound; store.set('sound', sound ? 1 : 0); sfx.vol(); paint() }; $('#sens').oninput = e => { sens = +e.target.value; store.set('sens', sens) }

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
  if (G.stage) nz = min(nz, max(G.b1 - 1, P.z)); if (US && G.stage) nz = G.stage > 22 ? min(nz, .6) : max(nz, 7.4); P.x = clamp(nx, US ? 75 : -58, US ? 113 : 58); P.z = clamp(nz, US ? -77 : -57, DE ? -12 : 1e3)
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
    mgF[i].visible = false; if (n.dead) return; if (n.sup > 0) { n.sup -= dt; n.on = false; n.t = max(n.t, .5); return }
    if (n.on !== G.fire && (n.t -= dt) <= 0) { n.on = G.fire; n.t = rr(.05, .4); n.n = 0; if (n.on) { const q = SQ.filter(s => !s.dead && s.out && (n.i < 2 ? s.z > -11 && !(s.z < 5 && s.z > .5) : n.i === 3 ? s.z > 10 : s.z < -44)), ps = !DE && (n.i < 2 ? P.z > -12 && (P.z > 5.5 || P.z < .4 || G.stage > 4) : n.i === 3 ? P.z > 10 : P.z < -44), w = random() < .6 || !q.length && !DE; n.aimP = ps && w; n.who = q.length ? q[floor(random() * q.length)] : null; n.warm = .45; if (n.aimP && !G.mg) { G.mg = 1; say('mg') } } }
    if (!n.on) return; n.warm -= dt; n.n -= dt; if (n.n > 0) return; n.n = .115; sfx.mg(n.gun); mgF[i].visible = true; mgF[i].quaternion.copy(C.quaternion); mgF[i].scale.setScalar(rr(3, 6))
    const s = n.who, tgt = n.aimP ? pc : s && !s.dead ? tv.set(s.x, at(s.x, s.z) + (s.run ? 1.1 : .5), s.z) : tv.set(G.bx + rr(-20, 20), 0, US ? rr(12, 40) : rr(20, 80)), d = n.gun.distanceTo(tgt), sp = n.warm > 0 ? 3.4 : 1.3, end = V(tgt.x + rr(-sp, sp), 0, tgt.z + rr(-sp, sp))
    const shut = blocked(n.gun, tgt, n)
    if (n.aimP) {
      if (!shut && n.warm <= 0) { const v = hypot(P.vx, P.vz), p = (US ? .4 : .2) * (v > 3 ? .62 : 1) * (P.cr ? .75 : 1) * clamp(55 / d, .5, 1.3); if (random() < p) { hurt(13); end.copy(pc) } else if (random() < .4) sfx.whiz() } else if (shut && random() < .22 && P.z > 6) { sfx.clang(); for (let k = 0; k < 3; k++) puff(P.x + rr(-.5, .5), P.y + rr(.7, 1.3), P.z - 1, rr(-2, 2), rr(0, 2), rr(0, 2), .18, .05, .05, FIRE, 1, 5) }
    } else if (s && !s.dead && !shut && n.warm <= 0 && s.run && random() < .032 && (DE || alive() > 4)) { s.dead = true; hud(); if (!DE && random() < .6) say('man', 1.6) }
    if (end.y === 0) { end.y = max(at(end.x, end.z), 0); dust(end.x, end.z, 3) } if (random() < .6) tracer(n.gun, end)
  })
}
// ── 분대 ──
function squad(dt) {
  const quiet = NEST.every(n => !n.on)
  for (const s of SQ) {
    if (s.dead) { s.fall = min(1, s.fall + dt * 2.2); s.g.rotation.x = -s.fall * 1.5; s.g.position.y = max(at(s.x, s.z), -.35) + .16 * s.fall; pose(s, 0, 0, dt, s.fall); if (DE && G.stage === 11 && (s.w += dt) > 4) spawn(s); continue }
    if (!s.out) {
      s.x = s.bx; const z = G.boat + s.bz; if (G.stage > 0) { s.w -= dt; if (s.w < 0) { s.out = true; s.z = z; s.tx = G.bx + (s.bx - G.bx) * 3 + rr(-9, 9); s.tz = US ? rr(24, 31) : rr(76, 84); s.w = 0 } }
      if (!s.out) { s.g.position.set(s.bx, BOAT.position.y + .2, z); s.g.rotation.set(0, sin(s.i * 3) * .2, 0); pose(s, 0, G.stage === 0 && G.bt > 7 && random() < .98, dt); continue }
    }
    const dx = s.tx - s.x, dz = s.tz - s.z, d = hypot(dx, dz)
    if (d > .4) { const wet = at(s.x, s.z) < 0, v = (wet ? 3 : US && s.z < 6.6 && s.z > 1 ? .75 : 4.4) * dt; let vx = dx / d * v, vz = dz / d * v; if (s.z > G.boat - 5) { vx = 0; vz = -v } s.x += vx; s.z += vz; s.run = 1; s.g.rotation.y = Math.atan2(-vx, -vz); if (wet && random() < .15) dust(s.x, s.z, 1)
      for (const o of OB) { const q = hypot(s.x - o[0], s.z - o[1]); if (q < o[2] + .2 && q > .01 && s.z < G.boat - 5) { s.x += (s.x - o[0]) / q * .1; s.z += (s.z - o[1]) / q * .1 } } } else {
      if (DE && random() < dt * .3 && s.z < 70) { tv.set(s.x, at(s.x, s.z) + 1.1, s.z); const a = tv.clone(), c = chest().clone(), d = a.distanceTo(c), h = !blocked(a, c) && random() < clamp(9 / d, .1, .5); sfx.far(a); tracer(a, h ? c : V(c.x + rr(-2, 2), c.y + rr(-.4, 1.2), c.z + rr(-1, 1))); if (h) { hurt(12); if (mode !== 'play') return } else if (random() < .5) sfx.whiz() }
      if (s.run) { s.run = 0; s.w = rr(1.2, 5) } s.w -= dt * (quiet ? 2.6 : .5); s.g.rotation.y = lerp(s.g.rotation.y, 0, .1)
      if (random() < dt * .28 && s.z < 60) { const e = EN.find(q => !q.dead && q.up && random() < .4); tv.set(s.x, at(s.x, s.z) + 1, s.z); sfx.far(tv, .8); if (e) tracer(tv, V(e.x + rr(-1, 1), e.y + 1, e.z)) ; if (random() < .12) { const n = NEST[US ? 3 : floor(random() * 2)]; if (!n.dead && s.z < 45) { n.sup = max(n.sup, 1.4); n.on = false } } }
      if (s.w <= 0) {
        if (US && s.z < 11) { const T = G.stage; if (T < 23) { s.w = 1.5; if (s.z > 8.4) { s.tz = rr(7.4, 8.2); s.tx = clamp(s.x, 82, 104) } } else if (s.z > 7) { const x = ROPE[s.i % 3]; if (abs(s.x - x) > .5) { s.tx = x; s.tz = 7.4 } else { s.tx = x; s.tz = -2.5 } s.w = rr(0, 1.5) } else { const lim = T === 24 ? -54 : -19; if (s.z > lim) { const e = s.x < 92 ? 80 : 104; s.tz = max(lim - rr(0, 3), s.z - rr(6, 11)); s.tx = e + rr(-3, 3) } else s.w = 2 } }
        else if (s.z > 6) { const z = s.z - rr(8, 15); if (US && z < 11) { s.tz = rr(7.5, 9); s.tx = clamp(s.x + rr(-3, 3), 82, 104) } else if (z < 7) { s.tz = rr(1.9, 3.6); s.tx = clamp(s.x + rr(-4, 4), -30, 30); if (abs(s.tx) < 4) s.tx = 4 + rr(0, 3) } else { let b = null, bd = 9; for (const c of COV) { const q = hypot(c[0] - s.x, (c[1] - z) * .8); if (q < bd && c[1] < s.z - 3 && !SQ.some(o => o !== s && !o.dead && hypot(o.tx - c[0], o.tz - c[1] - 1.2) < 1)) { bd = q; b = c } } s.tx = b ? b[0] + rr(-.3, .3) : s.x + rr(-5, 5); s.tz = b ? b[1] + (b[2] > 1.5 ? b[2] + 1.6 : b[2] + .5) : z } }
        else if (G.blown && G.stage >= 5) { if (s.z > .5) { if (abs(s.x) > 2.5) { s.tx = rr(-2, 2); s.tz = 2.4 } else { s.tx = rr(-2, 2); s.tz = -7 } s.w = 0 } else if (DE) { if (s.z > -8) { s.tz = rr(-8, -10); s.tx = clamp(s.x + rr(-9, 9), -15, 15) } else if (s.z > -26) { s.tz = -27; s.tx = clamp(s.x + rr(-3, 3), -17, 17) } else { spawn(s); G.br++; hud(); if (G.br > 4) { win(true); return } say('d4', 1.8) } } else if (G.stage === 5) { s.tz = rr(-8, -12); s.tx = clamp(s.x + rr(-9, 9), -16, 16) } else if (s.z > -20) { s.tx = rr(-4, 4); s.tz = rr(-22, -27) } else if (G.stage === 7) s.w = 2; else if (s.z > -44) { s.tx = rr(-3, 3); s.tz = -49 } else { const e = FR ? TC[0] + 7 : 0; s.tx = clamp(e + rr(-4, 8), -38, 12); s.tz = rr(-47.5, -54.5) } }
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
    if (e.dead) { if (e.y < -50) continue; e.fall = min(1, e.fall + dt * 3); pose(e, 0, 0, dt, e.fall); e.g.position.y = e.y - .1 - e.fall * .9; e.g.rotation.x = e.fall * 1.2; if (e.fall >= 1) e.g.visible = false; continue }
    e.t -= dt; if (e.t < 0) { e.up = !e.up; e.t = e.up ? rr(2.6, 4.2) : rr(1.2, 2.6); e.sh = rr(.9, 1.6) } e.g.position.y = lerp(e.g.position.y, e.y - (e.up ? .1 : 1.25), .15)
    const d = hypot(P.x - e.x, P.z - e.z), on = !DE && G.stage >= 5 && d < 48 && !G.climb; if (on) e.g.rotation.y = Math.atan2(-(P.x - e.x), -(P.z - e.z)); pose(e, 0, 0, dt, 0, 1)
    if (!e.up) continue; e.sh -= dt; if (e.sh > 0) continue; e.sh = US ? rr(1, 1.7) : rr(1.5, 2.4); const a = tv.set(e.x, e.y + 1.25, e.z).clone(); sfx.far(a)
    if (on) { const s = blocked(a, pc), v = hypot(P.vx, P.vz), h = !s && random() < (G.stage === 21 ? .22 : US ? .3 : .27) * (v > 3 ? .5 : 1) * (P.cr ? .7 : 1); tracer(a, h ? pc : V(pc.x + rr(-1.5, 1.5), pc.y + rr(-.6, .6), pc.z + rr(-1, 1))); if (h) hurt(US ? 13 : 12); else sfx.whiz() } else if (DE) { const q = SQ[floor(random() * SQ.length)]; if (!q.dead) { const b = V(q.x, at(q.x, q.z) + .9, q.z); if (random() < .1 && q.run && !blocked(a, b)) { q.dead = true; q.w = 0 } tracer(a, b) } } else tracer(a, V(G.bx + rr(-15, 15), 1, US ? rr(12, 40) : rr(10, 60)))
  }
}
// ── 목표 ──
function goal(dt) {
  let act = null, mk = null, need = 0; const dist = (x, z) => hypot(P.x - x, P.z - z)
  if (G.stage === 0) {
    G.bt += dt; const t = clamp(G.bt / 15, 0, 1); G.boat = lerp(G.b0, G.b1, t < .85 ? t : t - (t - .85) ** 2 * 1.2); P.z += G.boat - (G.pb ?? G.b0); G.pb = G.boat
    if (G.said === 0 && t > .35) { G.said = 1; say('b2', 3.4) } if (G.said === 1 && t > .68) { G.said = 2; say(US ? 'u3' : FR ? 'f3' : 'b3', 3) } if (random() < dt * .9) { const x = rr(-20, 20); boom(G.bx + x + (x < 0 ? -9 : 9), G.boat - rr(5, US ? 14 : 40), .9) } if (t > .8 && random() < dt * 9) sfx.clang()
    if (t >= 1) { stage(US ? 21 : 1); if (US) { G.fire = false; G.ph = 1.2 } G.cp.x = G.bx; say('ramp', 3); sfx.boom(14); shake = .7 }
  } else RAMP.rotation.x = max(RAMP.rotation.x - dt * 3.4 * (RAMP.rotation.x > -.3 ? .6 : 1), -1.78)
  BOAT.position.set(G.bx, G.stage ? -.16 : sin(G.t * 1.7) * .14 + .2, G.boat); BOAT.rotation.set(G.stage ? 0 : sin(G.t * 1.3) * .025, 0, G.stage ? 0 : sin(G.t) * .02)
  if (G.stage === 11) { G.left -= dt; if (!G.said) { G.said = 1; say('d1', 3.4) } if (!G.blown && G.left < 72 && SQ.some(q => !q.dead && q.z < 5)) { G.blown = true; GAPW.visible = false; boom(0, -5, 1.6); say('d2') } if (G.left <= 0) { say('d3', 3.4); win(); return } }
  if (G.stage === 21) { mk = [92, 8]; if (P.z < 9.6) { P.gr = 4; stage(22); say('base', 3.2) } }
  if (G.stage === 22 && !G.climb) { const x = ROPE.reduce((a, b) => abs(b - P.x) < abs(a - P.x) ? b : a); mk = [x, 7.6]; if (dist(x, 7.6) < 1.7) { act = 'rope'; G.rx = x } }
  if (G.climb) mk = [P.x, -.5, at(P.x, 0) + 1.4]
  if (G.stage === 23) { mk = [92, -26.5]; if (abs(P.x - 92) < 4.6 && P.z < -26 && P.z > -36) { stage(24); say('empty', 4) } }
  if (G.stage === 24) { const k = HG.map((q, i) => i).filter(i => !G.guns[i]).sort((a, b) => dist(HG[a].x, HG[a].z) - dist(HG[b].x, HG[b].z))[0], q = HG[k]; mk = [q.x, q.z, q.y + 2.8]; if (dist(q.x, q.z) < 3.4) { act = 'therm'; need = 2; G.q = k } }
  if (G.stage === 25) { mk = [92, -26.5]; if (dist(92, -26.5) < 3.5) { act = 'flare'; need = 1.4 } }
  if (G.stage > 22 && !DE && !act && !NEST[3].dead && dist(NEST[3].x, NEST[3].z - 2.6) < 2.6) { act = 'nest'; need = 1.4; G.q = NEST[3] }
  if (G.stage === 1) { mk = [0, 2.6]; if (P.z < 5 && P.z > .5) { P.gr = 4; if (FR) { G.blown = true; GAPW.visible = TUBE.visible = false; boom(0, -5, 1.5); NEST[0].dead = NEST[1].dead = true; NEST[0].on = NEST[1].on = false; boom(-24, -13, 1.2, NEST[0].y + 1); boom(25, -13, 1.2, NEST[1].y + 1); stage(7); say('fgap', 3.6) } else { stage(2); say('wall') } } }
  if (G.stage === 2) { mk = TP; if (dist(...TP) < 2) act = 'tube' }
  if (G.stage === 3) { mk = [0, -3.6]; if (dist(0, -3.6) < 1.9) { act = 'set'; need = 2.4 } }
  if (G.stage === 4) { G.fuse -= dt; mk = [6, 3]; if (random() < .5) puff(0, at(0, -5) + .2, -5, rr(-.4, .4), rr(.5, 1.6), rr(-.4, .4), .4, .06, .2, FIRE, .9); if (G.fuse <= 0) { G.blown = true; GAPW.visible = TUBE.visible = false; boom(-1.5, -5, 1.4); boom(1.5, -5, 1.4); const d = dist(0, -5); if (d < 7) hurt((7 - d) * 22); if (mode === 'play') { stage(5); say('gap') } } }
  if (G.stage === 5) { const n = NEST.filter(q => !q.dead && q.i < 2).sort((a, b) => dist(a.x, a.z) - dist(b.x, b.z))[0]; if (P.z > -4) mk = [0, -6]; else if (n) mk = [n.x, n.z, n.y + 2.8]; const q = NEST.find(q => !q.dead && q.i < 2 && dist(q.x, q.z - 2.4) < 3 && P.z < q.z - .5); if (q) { act = 'nest'; need = 1.4; G.q = q } if (P.z > 1 && P.z < 5 && P.gr < 2) P.gr = 4 }
  if (G.stage === 11 && P.gr < 1 && (G.gt = (G.gt || 0) + dt) > 15) { P.gr = 2; G.gt = 0 }
  if (G.stage === 6) { mk = [0, -51]; if (dist(0, -51) < 4) { act = 'flare'; need = 1.4 } }
  if (G.stage === 7) { mk = [TC[0], TC[1], TC[3] + .6]; if (dist(TC[0], TC[1]) < 5) { act = 'tank'; need = 1.4 } }
  if (G.stage === 8) { mk = [-46, -51, NEST[2].y + 3]; const w = TW[G.tk]
    if (w) { const dx = w[0] - TC[0], dz = w[1] - TC[1], d = hypot(dx, dz), want = Math.atan2(-dx, -dz); let e = want - TANK.rotation.y; e = Math.atan2(sin(e), cos(e)); if (d < .4) G.tk++; else if (dist(TC[0], TC[1]) < 13) { const ry = TANK.rotation.y + clamp(e, -dt * 1.1, dt * 1.1), v = abs(e) < .35 ? 2.3 * dt : 0; tankAt(TC[0] + dx / d * v, TC[1] + dz / d * v, ry); if (random() < dt * 5) { puff(TC[0], TC[3] - 1.4, TC[1], rr(-.5, .5), rr(.5, 1.2), rr(-.5, .5), 1.4, .4, 1.4, SMK, .4); sfx.engine() } } G.ts = 1.6; if (G.tk === 3 && !G.see) { G.see = 1; say('tk2') } }
    else if ((G.ts -= dt) <= 0) { G.ts = 2.4; G.sh = (G.sh || 0) + 1; const m = V(TC[0] - 3.4, TC[3] - .1, TC[1]); for (let i = 0; i < 8; i++) puff(m.x, m.y, m.z, rr(-5, -1), rr(-.5, 1), rr(-1, 1), rr(.2, .9), .5, 2.2, i < 3 ? FIRE : SMK, .8); boom(-45, -51 + rr(-3, 3), 1.2, NEST[2].y + rr(.8, 2.4)); if (G.sh >= 3) { const n = NEST[2]; n.dead = true; n.on = false; for (let i = 0; i < 4; i++) boom(-50 + rr(-4, 4), -51 + rr(-5, 5), 1.4, n.y + rr(1, 4)); FIRES[6] = [-52, -51, 2.6, n.y + 3.6]; stage(9); say('cas') } } }
  if (G.stage === 9) { mk = [-40.5, -51]; if (dist(-40.5, -51) < 3.5) { act = 'flare'; need = 1.4 } }
  const b = $('#act'); b.style.display = act ? 'block' : 'none'; if (act) b.textContent = X.a[act] + (TOUCH ? '' : ' [E]')
  if (act && acting) { hold += dt; if (hold >= need) { hold = 0; acting = false; if (act === 'tube') { TUBE.visible = false; stage(3); say('tube') } if (act === 'set') { TUBE.visible = true; TUBE.rotation.y = PI / 2; TUBE.position.set(0, at(0, -4.6), -4.6); G.fuse = 6; stage(4); say('fuse') } if (act === 'nest') killNest(G.q); if (act === 'rope') { G.climb = true; G.cy = 0; P.x = G.rx; P.yaw = 0; P.pit = .5; P.aim = P.cr = false; btns() } if (act === 'therm') { const q = HG[G.q]; G.guns[G.q] = 1; boom(q.x, q.z, .8, q.y + 1.4); FIRES[8 + G.q] = [q.x, q.z, 1.4, q.y + 1.6]; if (G.guns[0] && G.guns[1]) { stage(25); say('g2', 3.4) } else { say('g1'); hud() } } if (act === 'tank') { G.tk = 0; stage(8); say('tk1') } if (act === 'flare') { sfx.flare(); G.fl = { x: P.x, y: P.y + 2, z: P.z - 1, v: 30 }; win() } } } else hold = 0
  if (G.stage === 2) TUBE.rotation.y = 0
  $('#bar').style.display = act && hold > 0 ? 'block' : 'none'; if (need) $('#bar b').style.width = hold / need * 100 + '%'
  const e = $('#mk'); if (mk) { const p = tv.set(mk[0], mk[2] ?? at(mk[0], mk[1]) + 1.7, mk[1]), d = dist(mk[0], mk[1]); p.project(C); let x = p.x, y = p.y; if (p.z > 1) { x = -x * 9; y = -.6 } x = clamp(x, -.86, .86); y = clamp(y, -.35, .66); e.style.display = d < 1.5 ? 'none' : 'block'; e.style.transform = `translate(${(x + 1) / 2 * innerWidth}px,${(1 - y) / 2 * innerHeight}px) translate(-50%,-50%)`; e.lastChild.textContent = floor(d) + 'm' } else e.style.display = 'none'
}

// ── 한 장면 ──
let ct = 0, last = 0, slow = 0
function world(dt) {
  uT.value += dt; ft -= dt
  if (ft < 0) { ft = .16; for (const f of FIRES) { if (f && random() < .5) puff(f[0] + rr(-.5, .5), (f[3] ?? max(at(f[0], f[1]), 0) + 1.8), f[1] + rr(-.5, .5), rr(.5, 1.3), rr(1.6, 3), rr(-.3, .3), rr(4, 7), f[2] * .6, f[2] * 3, SMK, .42); if (f && f[2] < 3 && random() < .5) puff(f[0] + rr(-.6, .6), (f[3] ?? max(at(f[0], f[1]), 0) + 1.6), f[1] + rr(-.6, .6), 0, rr(1, 2.4), 0, .4, .7, .2, FIRE, .7) } }
  for (let i = 0; i < PN; i++) { const p = PS[i]; if (p.l <= 0) { PZ[i] = 0; continue } p.l -= dt; p.vy -= p.g * dt; const k = 1 - dt * 1.1; p.vx *= k; p.vz *= k; if (!p.g) p.vy *= k; p.x += p.vx * dt; p.y += p.vy * dt; p.z += p.vz * dt; const t = 1 - max(p.l, 0) / p.m; PP[i * 3] = p.x; PP[i * 3 + 1] = p.y; PP[i * 3 + 2] = p.z; PZ[i] = lerp(p.s0, p.s1, Math.sqrt(t)); PC[i * 4 + 3] = p.a * min(1, t * 9) * (1 - t) }
  pg.attributes.position.needsUpdate = pg.attributes.q.needsUpdate = pg.attributes.z.needsUpdate = true
  for (let i = 0; i < TN; i++) { const t = TR[i]; if (t.l <= 0) continue; t.s += dt * 330; if (t.s > t.n) { t.l = 0; trM.setMatrixAt(i, Z0); continue } const n = min(5, t.n - t.s); M4.compose(tv.copy(t.a).addScaledVector(t.d, t.s), Q.setFromUnitVectors(V(0, 0, 1), t.d), V(1, 1, max(n, .1))); trM.setMatrixAt(i, M4) } trM.instanceMatrix.needsUpdate = true
  for (let i = NADE.length; i--;) { const n = NADE[i]; n.t -= dt; n.v.y -= 9.8 * dt; n.p.addScaledVector(n.v, dt); const g = at(n.p.x, n.p.z) + .07; if (n.p.y < g) { n.p.y = g; n.v.y *= -.3; n.v.x *= .55; n.v.z *= .55 } for (const q of NEST) if (hypot(n.p.x - q.x, n.p.z - q.z) < 2.7 && n.p.y < q.y + 2.3) { n.v.x *= .1; n.v.z *= .1 } n.m.position.copy(n.p); n.m.rotation.x += dt * 9
    if (n.t <= 0) { S.remove(n.m); NADE.splice(i, 1); boom(n.p.x, n.p.z, .8, n.p.y); if (DE) { for (const e of SQ) if (!e.dead && hypot(n.p.x - e.x, n.p.z - e.z) < 5) { e.dead = true; G.downs++ } } else for (const q of NEST) if (hypot(n.p.x - q.x, n.p.z - q.z) < 5) killNest(q); for (const e of EN) if (!DE && !e.dead && hypot(n.p.x - e.x, n.p.z - e.z) < 4.5) e.dead = true; const d = hypot(n.p.x - P.x, n.p.z - P.z); if (d < 4.5) hurt((4.5 - d) * 22) } }
  if (G.fl) { const f = G.fl; f.v -= 13 * dt; f.y += max(f.v, -1.2) * dt; for (let i = 0; i < 2; i++) puff(f.x + rr(-.2, .2), f.y, f.z, rr(-.3, .3), rr(-.5, .5), rr(-.3, .3), rr(1, 2.4), .5, 2.2, GRN, .8) }
}
function tick(dt) {
  G.t += dt; G.clock += dt; P.cd -= dt; P.hurtT += dt; if (P.rl > 0) { P.rl -= dt; if (P.rl <= 0) { P.mag = NG.mag; hud() } }
  if (P.hurtT > 4) P.hp = min(100, P.hp + dt * 16); if (fireHeld && P.cd <= 0) { fire(); if (P.mag < 1) fireHeld = false }
  move(dt); goal(dt); if (mode !== 'play') return; guns(dt); if (mode !== 'play') return; squad(dt); rifles(dt)
  if (G.stage && random() < dt * (DE ? .15 : G.stage > 4 ? .12 : .3)) { const x = G.bx + (US ? rr(-17, 20) : rr(-45, 45)), z = US ? (G.stage > 22 ? rr(-70, -5) : rr(10, 42)) : rr(12, 95); if (hypot(x - P.x, z - P.z) > 11) SHELL.push([x, z, .1]) } while (SHELL.length) { const s = SHELL.pop(); boom(s[0], s[1], 1) }
  ct -= dt; if (ct < 0 && G.stage) { ct = .18; const c = chest(), g = NEST.filter(n => !n.dead && (n.i < 2 ? P.z > -12 : n.i === 3 ? P.z > 7 : P.z < -44)), un = y => g.every(n => blocked(n.gun, tv.set(c.x, P.y + y, c.z).clone(), n)); P.safe = un(P.eye - .22) || (US ? P.z < 10 : P.z > .4 && P.z < 5.5); if (DE) P.safe = blocked(V(P.x * .5, 3, 42), c.clone()); const e = $('#cov'); if (DE) { e.textContent = P.safe ? X.cover : X.exp; e.style.color = P.safe ? '#b9d08b' : '#f0a07a' } else if (!g.length) e.textContent = ''; else { e.textContent = P.safe ? X.cover : !P.cr && un(.73) ? X.crouchtip : X.exp; e.style.color = P.safe ? '#b9d08b' : '#f0a07a' } } if (!G.stage) $('#cov').textContent = ''
  hud()
}
function camera(dt) {
  shake = max(0, shake - dt * 1.7); kick = max(0, kick - dt * 7)
  if (mode === 'title') { const t = uT.value * .045; C.position.set(sin(t) * 9 - 2, 3.2 + sin(t * 1.7) * .3, 77 - sin(t * .6) * 5); C.rotation.set(-.015, sin(t * .8) * .24 - .16, 0); GUN.visible = false }
  else { const v = hypot(P.vx, P.vz), b = min(v / 5, 1), s = shake * shake * .06; C.position.set(P.x + cos(P.yaw) * sin(P.bob) * .03 * b, P.y + P.eye + abs(cos(P.bob)) * .05 * b, P.z); C.rotation.set(P.pit + rr(-s, s), P.yaw + rr(-s, s), rr(-s, s) + (mode === 'dead' ? .5 : sin(P.bob) * .004 * b)); if (mode === 'dead') C.position.y = P.y + .45
    GUN.visible = mode !== 'dead' && !G.climb; const a = GUN.a = lerp(GUN.a || 0, P.aim ? 1 : 0, 1 - exp(-dt * 14)), r = P.rl > 0 ? sin(clamp((1.7 - P.rl) / 1.7, 0, 1) * PI) : 0, low = G.stage ? 0 : 1, pt = C.aspect < 1 ? .55 : 1
    GUN.position.set(lerp(.15 * pt + sin(P.bob) * .012 * b, 0, a), lerp(-.15 + abs(cos(P.bob)) * .012 * b - r * .1 - low * .12, -.05, a), lerp(-.38, -.36, a) + kick * .045); GUN.rotation.set(kick * .05 + r * .5 - low * .25, lerp(.045, 0, a) + low * .3, lerp(.02, 0, a) - r * .5)
    const f = lerp(70, 40, a); if (abs(C.fov - f) > .05) { C.fov = f; C.updateProjectionMatrix() } $('#x').style.opacity = 1 - a }
  if (fl.t > 0) { fl.t -= dt; if (fl.t <= 0) fl.visible = false } fL.intensity *= .7
  sky.position.set(C.position.x, 0, C.position.z); C.getWorldDirection(dir); const fx = C.position.x + dir.x * 14, fz = C.position.z + dir.z * 14; sun.target.position.set(fx, at(fx, fz), fz); sun.position.copy(sun.target.position).add(SO)
  uS.value = innerHeight * PR / (2 * Math.tan(C.fov * PI / 360)); $('#hurt').style.opacity = mode === 'title' ? 0 : clamp(1 - P.hp / 100, 0, 1) * .85 + (P.hurtT < .25 ? .3 : 0); $('#life b').style.width = max(P.hp, 0) + '%'
}
function step(dt) { if (mode === 'play') tick(dt); if (mode !== 'pause') world(dt); camera(dt) }
let man0 = false
function loop(t) {
  requestAnimationFrame(loop); if (man0) return; const raw = (t - last) / 1000; last = t; step(clamp(raw, .001, .05)); R.render(S, C)
  if (raw < .2) { slow = lerp(slow, raw, .03); if (slow > .027 && PR > .8) { PR *= .85; R.setPixelRatio(PR); size(); slow = .016 } } // 느리면 화면을 덜 촘촘하게
}
paint(); reset(); G.bx = 0; BOAT.position.set(0, -.16, 104); G.boat = 104; RAMP.rotation.x = -1.78
SQ.forEach((s, i) => { s.g.position.set(-8 + i * 1.7 + sin(i * 9) * 2, 0, 66 - (i * 7) % 19); s.g.position.y = at(s.g.position.x, s.g.position.z); for (let k = 0; k < 30; k++) pose(s, i % 3 ? 1 : 0, !(i % 3), .02 + i * .003) })
window.G = { blocked, V, at, NEST, EN, HG, TC, BX, COV, nation, P, NEST, EN, SQ, K, get G() { return G }, get mode() { return mode }, begin, revive, step, stage, hurt, act: v => { acting = v }, fire, toss, H, blocked, draw: () => R.render(S, C), manual: v => { man0 = v }, info: () => ({ calls: R.info.render.calls, tris: R.info.render.triangles, PR }) }
requestAnimationFrame(loop)
})()
