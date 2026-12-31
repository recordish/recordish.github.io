# Red Sand 인수인계

## 저장소 옮김 (2026-12-29, 사용자 "저장소를 recordish.github.io/redsand/ 로 변경") — 아래 옛 글보다 이 칸이 먼저다

- 게임의 집은 이제 이 저장소 recordish/recordish.github.io의 `public/redsand/`다. cityarcade21 저장소의 `mars/`는 사용자 지시로 지웠다(0.724, 옛 파일은 그 저장소 기록에 남음)
- 작업 브랜치 이름은 그대로 `claude/amazing-hawking-o8sdb1`(이 저장소에 새로 만듦)
- **배포는 `bash tools/deploy-game.sh redsand`**(2026-12-30 사용자 결정: 레코디시와 분리). 배포 전용 브랜치 `redsand-live`에 게임 파일만 올라가고, Worker `redsand-site`(코드 `tools/redsand/site/worker.js`)가 그 브랜치를 https://redsand.recordish.com 에 보여 준다. **main에 푸시해도 게임은 바뀌지 않는다**(아래의 예전 설명보다 이것이 맞다). 되돌릴 때는 뒤에 예전 커밋을 붙인다. 최대 6분 걸린다
- 주소는 https://recordish.com/redsand/ (recordish.github.io/redsand/ 는 여기로 저절로 넘어감). main에 푸시하면 `.github/workflows/deploy.yml`이 레코디시 앱과 함께 빌드해 올린다. 레코디시 앱도 같이 배포되니 main에는 사용자가 시킬 때만 올린다
- 경로 바뀜: `mars/` → `public/redsand/`, `lib/three.min.js` → `public/redsand/lib/three.min.js`, `tools/mars/` → `tools/redsand/`, `tools/redsand_save/` → `tools/redsand/save/`, `tools/redsand_site/` → `tools/redsand/site/`. 아래 글의 옛 경로는 이렇게 바꿔 읽는다
- 루트 `index.html`의 `VERSION`과 `docs/CHANGELOG.md`는 cityarcade21 것이라 여기에는 없다. 게임 버전은 `public/redsand/index.html`의 `VER`만 쓴다
- **로그인은 통합 계정으로 바뀜(2026-12-30, BETA 0.23)**: `docs/AccountHandoff.md`를 본다. 아래 글의 구글 단추(GIS)·클라이언트 ID·`CB` 이야기는 옛것이다. 게임 코드는 `RID`·`gLogin`·`gInit`, 단추는 `#bIn`. '저장한 기록 지우기'는 이제 로그인을 유지한다
- 주소는 redsand.recordish.com 하나로 모음(사용자 2026-12-29 "다른주소로 접근시 redsand.recordish.com로 리다이렉팅"): recordish.com/redsand/는 두 html 맨 위 한 줄이 호스트 이름을 보고 넘긴다(redsand-site Worker가 같은 파일을 비추니 조건 없이 넘기면 끝없이 돈다). cityarcade21.com/mars/에는 넘기는 쪽지 두 장만 둔다. 실제 주소 시험은 U=https://redsand.recordish.com/ 로 한다
- 깃발·밤 불빛(사용자 2026-12-30 "화성 지평선 깃발, 따뜻한 노란빛": 시안 2·7, BETA 0.16): `public/redsand/index.html`의 `cloth()`(깃발 `FPOLE`과 터널 테의 찢긴 천, 흔들림은 셰이더가 `uGust`·`uStorm`으로 계산), `NLIT`(기지 문 둘레와 탐사차 전조등이 둘레를 비추는 것. 조명을 더 달지 않고 모든 재질 안에서 더함), `NL()`(전구 알·번지는 빛·안테나 꼭대기 빨간 등). 18.6시부터 켜진다(`uNight`)
- 하늘·돔(사용자 2026-12-30 "그래픽개선", BETA 0.17): `skyM` 셰이더에 높은 얼음 구름, 밤의 별·은하수·포보스(`uStar`, 19시부터). 안개 색 `skyCol`에는 넣지 않는다. 돔 바깥 면은 `wall`에서 흙먼지와 흘러내린 자국
- 안테나·태양판(사용자 2026-12-30 "안테나와 태양판 그래픽 개선해줘", BETA 0.19): `// 태양판·안테나의 뼈대` 칸. 도우미 `rod`(두 점 사이 막대)·`wire`(땅에 깐 전선)·재질 `OM`. 접시 각도는 `aim()`: 고장이면 고개를 떨구고 고치면 천천히 하늘을 본다. 상자 위 등은 빨강=고장·초록=정상
- 언어(사용자 2026-12-30, BETA 0.22): 레코디시와 같은 12개. 기본 영어. 화면에 보이는 차례(`LANGS`)는 사용자 수 순이고, `TR`의 열 차례(`TC`)는 따로 en·ja·es·pt·id·de·it·th·sv·fr·vi다. 새 글은 11개 번역을 모두 넣는다. 아래 '네 언어' 글보다 이 칸이 먼저다. 시험 `tools/redsand/check/tr.js`는 `LOC=th,sv PORT=8151`처럼 나눠 돌린다. 통계 Worker `redsand-log`의 `LANG`도 함께 고쳐 다시 올린다
- 약관·개인정보처리방침(사용자 2026-12-30 "recordish.com의 하나의 문서로 통합해서 공통으로 사용"): `public/privacy*.html` 9항과 `public/terms*.html` 7항이 게임 칸이다. 게임은 `?lang=언어&from=redsand#games`로 연다(돌아가기 줄이 게임으로 바뀜). 예전 주소 redsand.recordish.com/privacy는 그 문서로 넘기기만 한다. 아래의 게임만의 방침 페이지 글은 옛 내용이다
- 모래폭풍(사용자 2026-12-30 "1 2", BETA 0.20): `dustW` 칸. 전날(예보가 폭풍) 12시부터 지평선에 먼지 벽이 솟고, 폭풍 날은 6시부터 다가와 `FRONT`(8.4시)에 기지를 덮는다. `S.storm`은 예전처럼 하루 내내 참이고(전력 계산 그대로), 보이는 세기만 `U.uStorm`이 6% → 100%로 오른다. 구름 속 은은한 번쩍임은 `uFl`(움직임 줄이기를 켠 기기는 뺌)
- 기지 안(같은 날): 벽은 `wall` 셰이더의 `else`(안쪽) 칸 — 누빈 천·바느질·아래 단열 띠·낮에 비치는 해. 재배등·화면 빛은 점조명을 늘리지 않고 공용 셰이더에서 계산. 환기 천관·고리 등·보관 상자·깔개는 가구와 함께 `weld`
- 탐사차 타기(2026-12-30, BETA 0.24): `// 탐사차(탈 수 있음` 칸이 모양(`RV`: 겉몸·바퀴 여섯·조종석), `탐사차 타기` 칸이 움직임(`drive`·`rvIn`·`rvOut`·`rvPlace`). 아래의 "탐사차는 장식" 글은 옛 내용이다
  - 저장은 `S.rv`(자리·방향·배터리), 타고 있는지는 `P.rv`(저장 안 함, 이어하면 기지 안에서 시작). 타면 겉몸은 그림자만 남기고 조종석을 보인다
  - 배터리는 1m에 0.11%(가득 약 900m), 밤에 기지 40m 안이면 +60, 멀면 +25, 폭풍이면 절반. 0이어도 천천히 움직인다. 안에서는 우주복이 다시 찬다. 기지 전력은 쓰지 않는다
  - 전조등은 `uRP`·`uRD`(자리·방향), 폭풍 속에서 타면 낮에도 켜진다(`uRL`). 밑 그늘은 차에 붙은 판이라 땅 그늘 지도에 굽지 않는다
  - 시험 `node tools/redsand/check/rover.js`. 속도를 재는 곳은 `G.drive`를 정해진 시간만큼 돌린다(시험용 컴퓨터가 느려 실제 시간으로는 벽까지 못 간다)
- 행동 단추(사용자 2026-12-30 "1": 시안 1 헬멧 유리, BETA 0.25): `#act`, 시안 `tools/redsand/button_mock.html`. 그림은 `AI`(`class="f"`는 옅게 채우는 면), 작업 중에는 "…" 대신 테두리 `.pr`가 차오른다
- 광선총(사용자 2026-12-30 "광선총 넣기", BETA 0.26): `/* 광선총 */` 칸. 바깥에서 걸을 때만 들고(`gunOn`), 단추 `#fire` 누르고 있기나 Shift·F로 쏜다. 맞는 것은 `gunRay()`(땅·바위·기지·탐사차·상자), 기운 `gE`는 저절로 찬다. 시험 `node tools/redsand/check/gun.js`
- 외계인(사용자 2026-12-30 "온몸이 검은 물체, 냉장고만한 몸체, 1미터정도 다리 4개" → 시안 12 뒤틀린 기둥, "크게모양이 살짝 다양하게 특히 크기는 아주다양하게", BETA 0.27): `/* 외계인 */` 칸. **아주 가끔 1~2마리만 나타난다**(사용자 2026-12-30 "8마리는 너무 많고 지금은 아주 가끔 1~2마리 나타남 나중엔 바뀔수있음", BETA 0.30): 하루에 `AFREQ`(0.2) 확률로 낮에 한 번, `AMAX`(2)마리까지, 첫날은 안 온다(`aPlan`). 밤이 지나면 사라지고 쓰러뜨리면 다시 안 온다. 크기 등급 `ASZ`(0.28배~4.8배) 여덟 가운데 그때그때 뽑는다. 모양은 나타날 때마다 `aShape()`가 새로 뽑는다(높이·굵기·비틀림·다리). 저장하지 않는다
  - 기지 둘레 `SAFE()`(낮 23m, 밤 16m) 안에는 안 들어온다. 가까이 가면 쫓아와 우주복 산소를 깎고(큰 것이 더 세다), 탐사차 안은 안전하다. 작은 것은 탐사차에 치이고 큰 것에는 막힌다
  - 맞는 횟수는 크기에 따라 1~14번(`aHurt`·`aKill`), 잡은 수는 `S.kills`(아직 화면에 안 보임)
  - 시안 12개 `tools/redsand/alien_mock.js`·`alien_shot.js`, 시험 `node tools/redsand/check/alien.js`(`G.aliens`를 정해진 시간만큼 돌린다)
- 광선총 세 가지(사용자 "457 3종으로", "기지에 떨어져있고 주워서 쓸수있음", BETA 0.28): 시안 4 번개 갈래 총(보통)·5 고리 가속기(느리고 센 한 발)·7 회전 포신(빠른 연사, 조금 퍼짐). 값은 `GW` 표, 모양은 `GN_`(총마다 `gs[i]`, 장갑·팔은 함께 씀). 기지 바닥 `GF` 자리에 떨어져 있고 주우면 `S.guns[i]=1`, 고른 총은 `S.gw`. 바꾸기는 단추 `#gsw`(둘 넘게 주웠을 때만 보임)·자판 Q·1 2 3. 시안 12개는 `tools/redsand/gun_mock.js`·`gun_shot.js`(영화 속 물건을 그대로 베끼지 않는다)
- 총은 벽에 걸려 있다(사용자 2026-12-31 "총들은 벽에걸려있다", BETA 0.33): `GF`가 기지 문 오른쪽 벽, 뼈대 기둥 둘 사이(문에서 0.53·0.62·0.71 라디안)에 걸이판 셋을 세운다. 주우면 총만 사라지고 판은 남는다. 위 글의 "기지 바닥 `GF` 자리"는 옛 내용이다. 줍는 방식·저장(`S.guns`)은 그대로
- 첫 화면 아래 개인정보처리방침 링크 `#tPriv`는 지움(사용자 2026-12-30 "첫화면 하단에 개인정보처리방침 삭제", BETA 0.32). 설정 창의 `#sPriv`·`#sTerm`은 그대로다
- 손에 든 총 크기(사용자 2026-12-30 "손에 든 총 크기 조금 작게", BETA 0.31): `gun()`의 `GN_.r.scale` 세로 0.6·가로 0.8(전에는 0.7·0.95). 전·후 사진과 총구·단추 자리는 `node tools/redsand/check/gsize.js`. 세로 화면에서 총 몸통 일부가 발사 단추 뒤에 놓이는 것은 전과 같다
- 언어 단추(사용자 2026-12-30 "잘보이게넣기 흰바탕 버튼으로 국기아이콘넣어서", BETA 0.29): 첫 화면 오른쪽 위 톱니 옆 `#tLang`(흰 바탕, 지금 언어의 국기와 이름), 설정 창의 `#bLang`도 흰 바탕에 지금 언어의 국기
- 관리자 페이지는 https://recordish.com/admin/#redsand 로 합침(2026-12-30, 코드 `src/admin/`, 옛 주소는 저절로 넘어감). 자료는 두 곳에서 받는다
  - 익명 집계: Worker `redsand-log`(코드 `tools/redsand/log/worker.js`, 표 `schema.sql`, D1 `redsand-log`). 게임의 `LOG`가 방문·시작·2분마다·화면을 떠날 때·결말에 보낸다. 무작위 번호(localStorage `redsand_pid`), 나라·언어·기기·플레이 시간·SOL·결말만. 이름·이메일·IP는 넣지 않는다. 추적 거부(GPC·DNT)나 자동 시험(webdriver)은 안 보내고, 1년 방문이 없으면 지운다. 손으로 시험할 때는 주소에 `?logtest`(받기만 하고 쌓지 않음)
  - 로그인한 사람의 저장 기록 합계: Worker `redsand-save`의 `/admin`
  - 볼 수 있는 계정은 Firestore `admins/{uid}`. 옛 구글 확인 길(비밀값 `ADMIN`)도 두 Worker에 남아 있다. 모으는 것을 바꾸면 방침도, 결말을 더하면 `src/admin/labels.js`와 `redsand-log`의 `END`도 고친다. 시험 `node tools/redsand/log/test.js`, `node tools/redsand/save/admin_test.js`
- 저장(localStorage)은 주소마다 따로라, 로그인하지 않은 사람의 옛 주소 기록은 새 주소에 안 보인다
- 시험 도구 6가지(test·gate·lg·g2·n5·tr)를 새 자리에서 돌려 오류 없음(2026-12-29). 이 저장소는 모듈 방식이라 `tools/redsand/package.json`(commonjs)이 있어야 도구가 돈다
- `public/` 안의 것은 안드로이드 앱 묶음(dist)에도 들어간다

## 옮기기 전 글

1인칭 화성 생존 게임 Red Sand(`mars/index.html`)만의 인수인계 문서다. Red Sand를 고치기 전에 이 문서를 끝까지 읽는다. 공통 규칙은 `CLAUDE.md`, 다른 게임은 `docs/HANDOFF.md`.

- 작업 브랜치: `claude/amazing-hawking-o8sdb1` · 세션: RedSand1 → 2 → 3 → 4 → 5 → 6 → 7 → 다음 세션
- 주소: https://cityarcade21.com/mars/ , https://redsand.recordish.com
- 실제 주소 버전은 `docs/CHANGELOG.md` 맨 아래, 설정 창 버전명은 `mars/index.html`의 `VER`

## 내용

- **Red Sand**(예전 이름 붉은 모래, 2026-12-28 사용자가 바꿈. 첫 창에 BETA 표시) `mars/index.html`(1인칭 화성 생존, 세션 RedSand1 → RedSand2 → RedSand3 → RedSand4). 영화 '마션'의 설정만 바탕으로 하고 이름·인물·줄거리는 쓰지 않음(사용자 결정). 시험은 `window.G`(S·P·endSol·start)
- 사용자 결정(2026-12-28 "1"): 진짜처럼 보이게 하는 기법 8가지를 넣는다 — 절차적 노이즈, 노멀 맵, 거칠기, 주변 그늘, 하늘, 부드러운 그림자, 입자, 색 보정. 평면 반사·속 비침·잔상·빛줄기 4가지는 넣지 않는다
- 남은 일: 첫 화면 메뉴에 넣기(아직 묻지 않음), 실제 휴대폰 속도 재기, 20솔을 사람이 끝까지 해 보기
- 그림 고칠 때: 하늘·안개 색은 `SKYF`와 `SKY` 표, 땅 색은 `ground()`, 재질은 `mat()`. 느리면 `pace()`가 화면 촘촘함을 낮추니 시안은 `?q=fix`로 찍는다
- 사용자 결정(2026-12-28 "5" 전부): 바위 충돌, 사건 5가지(`EV`·`pickEv`), 자동 난이도(`hard`), 헬멧 소리·숨소리(`hear`), 흔들림(`hit`), 기록 5장(`LG`), 결말 7개(`END`, localStorage `redsand_end`), 할 일 안내(`goal`), 거리별 단순화(`lod`)를 넣음(0.701로 배포). 시험은 `window.G`의 IT·run·finish·pickEv
- 사용자 결정(2026-12-28): 기지 안은 A "다섯 사람이 살던 집"(침대 다섯 중 하나만 펴짐, 컵·옷걸이 다섯, 우주복 한 벌). 버린 시안 B 온실·C 은박·D 창은 커밋 b389519의 tools/mars/. 안 움직이는 가구는 `weld()`가 한 덩어리로 합친다
- 게임만의 주소 https://redsand.recordish.com (사용자 결정 2026-12-28 "1"): Cloudflare Worker `redsand-site`(코드 `tools/redsand_site/worker.js`)가 cityarcade21.com/mars/ 를 그대로 비춘다. main에 배포하면 1분쯤 뒤 여기도 바뀐다. 게임이 새 파일을 쓰면 `MAP`에 적고 Worker를 다시 올린다(Cloudflare 커넥터 execute). `redsand.github.io`는 남이 쓰는 아이디라 안 됨
- 저장: 행동이 끝날 때마다 `keep()`(이 기기에 바로, 로그인했으면 4초 묶어 서버에도), 하루 끝·화면을 떠날 때 `save()`(서버에 바로). 행동 단추 그림은 `AI`(단추 글자 → 그림)라 새 행동 글자를 만들면 `AI`에도 넣는다. 전체화면 되돌리기는 `wantFS`
- 게임 코드에 전역 함수 이름 `open`·`close`를 쓰지 않는다(구글 단추의 새 창 열기를 가로채 화면이 잠긴다. 창은 `mOpen`·`mClose`). 진짜 구글 단추 재현은 실제 주소에서 단추 틀을 눌러 본다
- 구글 로그인(사용자 "구글로그인넣어줘"): 추천안대로 진행 저장, 붉은 모래에만, 로그인은 선택. 저장 서버 `redsand-save`(코드 `tools/redsand_save/worker.js`, KV `redsand-save`)는 Cloudflare에 올라가 있음. 게임 코드는 `gInit`·`merge`·`push`, 시험은 `node tools/redsand_save/test.js`(가짜 구글). 클라이언트 ID는 만들어 `mars/index.html`의 `GID`와 Worker `redsand-save`의 `CLIENT_ID`에 넣음(이 Worker를 다시 올릴 때 `SECRET`은 keep_bindings로 지킨다. 바뀌면 저장한 기록을 못 찾는다). 방침 페이지는 `mars/privacy.html`(새 주소에서는 /privacy). **남은 일**: ① 배포 확인: 커밋 c1f4b5b를 시티배포7에 요청해 둠(사용자 "배포해"). `redsand-site` Worker는 /privacy를 넣어 이미 다시 올림. 두 주소에서 Red Sand·BETA·로그인 단추·방침 페이지를 직접 열어 본다 ② 집 컴퓨터 세션 "Google 로그인 계속"이 구글 콘솔에 방침 주소를 넣고 앱 게시(그 전에는 테스트 사용자만 로그인됨) ③ 실제 로그인 확인. ID는 구글 계정 웹 화면에서만 만들 수 있고, 승인된 자바스크립트 원본은 `https://redsand.recordish.com`과 `https://cityarcade21.com`. `GID`가 비어 있으면 게임에 아무것도 안 보인다
- 첫 화면(사용자 결정 2026-12-28 "푸른 해넘이로"): `#mStart` 전체 그림 + 오른쪽 위 톱니바퀴(첫 화면 `#gear`, 게임 중 `#gear2`) → 설정 창 `#mSet`(구글 로그인, 로그아웃, 버전명 `VER`). 시작·이어하기·다시 시작을 누르면 `full()`이 전체화면을 연다(아이폰 사파리는 지원 안 해 그냥 시작). 배경 `mars/title_tall.webp`·`title_wide.webp`는 `tools/mars/title_mock.html`(시안 A~D)과 `title_bg.js`로 만든다. **배포할 때** `tools/redsand_site/worker.js`에 그림 두 장을 더해 놓았으니 Worker `redsand-site`도 다시 올렸다(0.707)
- **RedSand5(2026-12-29)**: 사용자가 세션 "레드샌드 게임 같이 시청"(session_01CejgdC4QDvejWt12XgHSGZ, 음성 통화)에서 말한 8가지를 모두 끝내 배포함(버전은 CHANGELOG 맨 아래, 설정 창 버전명은 `VER`). 직접 배포(main에 푸시)는 사용자가 그 통화에서 시킨 일이다.
  - 언어(사용자 결정): 기본 영어, 기기 언어가 한국어·일본어·스페인어면 그 언어, 설정에서 고르기(localStorage `redsand_lang`, 비면 기기 언어). 코드 안의 글은 한국어 그대로 두고 화면에 내보낼 때 `tr()`가 사전 `TR`(열 차례 영어·일본어·스페인어, 숫자는 `#`)로 옮긴다. **새 글을 만들면 `TR`에도 넣고** `node tools/mars/check/tr.js`가 "모두 통과"여야 한다(옮기지 못한 글 `G.MISS`, 행동 단추 글 너비, 언어 창, 설정 전체 화면을 본다). 화면에 박힌 글은 `PT` 표와 `paint()`. 게임 로직은 한국어 글자에 기대는 곳이 있으니(`finish`의 `why[0]==='산'`, `AI`의 열쇠) 글을 영어로 바꿔 쓰지 않는다
  - 언어 고르는 단추는 레코디시와 똑같이(사용자 결정): 공개 저장소 recordish/recordish.github.io의 `src/components/LanguageSelect.jsx`·`src/index.css` "화면 언어 고르기"를 옮긴 것(`.language-select`, `lOpen`, 국기 `FLAG`는 index.html 안에 넣음). 레코디시는 고르면 새로 불러오지만 여기서는 게임이 끊기지 않게 바로 바꾼다(`setLang`)
  - 설정은 화면 전체(`#mSet`, 사용자 결정), 닫기는 오른쪽 위·Esc. 맨 아래 줄은 `VER`+" · Studio Safehouse"(한국어는 "스튜디오 세이프하우스"). 새 버전 확인 코드가 `const VER='...'`를 비교하므로 스튜디오 이름은 `VER`에 넣지 않는다
  - 크기(사용자 "너무 크게 하면 안 되지. 좀 작으면서도 잘 알아볼 수 있게"): 행동 단추·계기 줄·임무판을 줄임. 지금 값은 mars/index.html의 `#act`·`#gs>div`·`#goal`
  - 조이스틱(사용자 "조이스틱 범위를 좀 좁게"): 터치도 보이는 동그라미와 그 둘레만 잡힌다(pointerdown의 `onJ`). 나머지 화면은 전부 둘러보기
  - 감자 사라짐(사용자 "감자가 왜 또 없어졌어?"): 실제 주소에서 재현된 원인은 저장이 있는데도 큰 "시작하기"를 누르면 묻지 않고 새 게임이 되어 기록을 덮는 것. 그래서 저장이 있으면 "이어하기"가 큰 첫 단추, "새로 시작"은 작은 단추에 두 번 눌러야 한다(`menu`, `#go.has`, `newT`). 사용자 결정(2026-12-29 "1": 지금대로 둔다). 남은 가능성: redsand.recordish.com과 cityarcade21.com/mars는 저장이 따로(로그인해야 합쳐짐), 첫 로그인 때 더 많은 날을 버틴 서버 기록이 이 기기 기록을 덮음(`merge`)
  - 방침 페이지 `mars/privacy.html`도 네 언어(사용자 "개인정보처리방침도 네 언어로"): 한 파일에 네 언어가 다 있고 게임에서 고른 언어 → 기기 언어 → 영어 차례로 보인다(`?lang=ko`로도 고름). 내용을 바꾸면 네 언어를 모두 고친다
  - 감압 터널(사용자 "기지입구에 감압터널, 기지문열고 나가면 터널이고 터널문열고나가면바깥", 모양은 시안 D 주름 터널을 고름. 시안 `tools/mars/airlock_mock.html`): `TZ0`·`TZ1`, 문 둘 `GATE`(기지 문은 자동, 바깥 문은 단추 "열기". 사용자 2026-12-29 "위로 천천히 열리게", "자연스러운 소리로": `gates()`가 `GT`초에 걸쳐 위로 올리고 한쪽이 다 닫혀야 다른 쪽이 열림, 문틀 위는 `TOP`으로 잘라 냄, 소리는 `doorSnd`·`DOOR`. 사용자 "문이 너무 좁고 뻑뻑" → 문 너비 2m, 열린 문은 막지 않고 가운데로 미끄러지게), 걷기 막기는 `move()`의 "감압 터널" 줄, 터널 안은 실내(`P.in`). 문 열기 `it()`은 `IT` 맨 뒤에 둔다(앞쪽 차례는 저장된 `did` 번호와 `goal()`이 씀). 먼지 회오리 길은 터널을 피해 z=17로 옮김. 시험 `node tools/mars/check/gate.js`(실제 주소는 `U=`)
  - 아직 안 한 것: 진짜 구글 계정 로그인은 못 해 봄
  - **RedSand5 → RedSand6 넘김(2026-12-29)**: 대화가 길어져 넘김. 실제 주소 버전은 CHANGELOG 맨 아래(넘길 때 0.715, 설정 창 BETA 0.8), main과 `claude/amazing-hawking-o8sdb1`의 게임 코드는 같다(브랜치에는 문서 커밋이 더 있음). 남은 일: 사용자 "로버 자동차 디자인 개선" — 지금 탐사차는 장식(mars/index.html `// 탐사차(장식)` 줄: 상자 둘과 바퀴 여섯, 자리 x=9, z=-13, 충돌 `OB.push([9,-13,2])`, 그늘 `rect(9,-13,…)`). 사용자 "웹에서 검색해서 사진 찾아서 비슷하게": 실제 화성 로버·유인 탐사차 사진을 웹에서 찾아 그 모습과 비슷하게 그린다(못 찾으면 시안과 함께 말한다). 디자인 변경이라 `docs/rules_media.md`대로 HTML 목업 시안 A~D(390×844, 배율 2, 파일 이름에 한국 시간)를 먼저 보내고 번호로 고르게 한 뒤 적용한다. 목업은 `tools/mars/airlock_mock.html`을 본떠 만들면 된다. 고른 뒤 시험(위 "배포 전 꼭 돌릴 것")을 돌리고, 배포는 번호로 묻는다(이 사용자는 Red Sand를 직접 배포시켜 왔다). tr.js는 5~9분 걸리니 timeout을 넉넉히
  - **RedSand6(2026-12-29)**: 탐사차를 사용자가 고른 시안 B(JAXA·도요타 여압 탐사차 사진을 본뜸)로 바꿈. 코드는 `// 탐사차(장식)` 줄(한 묶음을 `weld`로 합침, 앞은 +x), 시안과 참고 사진 번호는 `tools/mars/rover_mock.html`. 아직 장식이라 탈 수 없다. Red Sand 인수인계는 사용자 지시로 이 문서에 따로 둔다
  - RedSand6: 기지 문틀 모서리로 밖이 보이던 것은 기지 쪽 터널 마개를 네모 판(`cg0`)으로 바꿔 막음(사용자 "기지문틀에 밖이보임"). 설정 창 모양은 사용자가 고른 시안 C 헬멧 유리(휴대폰·PC 모두, 시안 `tools/mars/settings_mock.html`): 뒤 화면이 비치는 어두운 유리판, 가로 화면은 오른쪽 판. 칸 이름표 `#gLab`(계정 · 저장)과 방침 링크 `#sPriv`를 더함. 실제 주소 rg.js는 마지막 `#bSetX` 누르기가 시간 초과로 끝난다(로그인 창·톱니·걷기는 통과, 원인 아직 모름)
  - **RedSand6 → RedSand7 넘김(2026-12-29)**: 대화가 길어져 사용자가 넘기라고 함. 넘길 때 main과 작업 브랜치의 게임 코드는 같고 실제 주소에 다 올라가 있다(버전은 CHANGELOG 맨 아래와 `VER`). 사용자가 시켜 놓고 안 끝난 일은 없다. 알아 둘 것: ① 실제 주소 rg.js의 마지막 `#bSetX` 누르기 시간 초과(원인 모름, 사용자가 시키면 본다) ② 탐사차는 장식이라 탈 수 없다 ③ 위쪽 '남은 일'(첫 화면 메뉴에 넣기, 실제 휴대폰 속도, 20솔 끝까지 해 보기, 진짜 구글 계정 로그인)은 아직 묻지 않았거나 못 해 본 것
  - RedSand7(2026-12-29, 사용자 "다른기기에서 로그인했는데 저장이안되어있음"): 게임 중에 로그인하면 서버 기록을 안 받고 SOL 1로 덮던 고장을 고침. 어느 기록을 남길지는 `theirs()`(판 번호 `S.id`, 버린 판 `S.past`), 게임 중이어도 불러오고, 화면으로 돌아오면(`back`) 다른 기기 것을 받고, 진 기록은 localStorage `redsand_old`에 남긴다. 시험은 `node tools/redsand_save/test.js`(약 2분, 혼자 돌린다)
  - **RedSand7 → 다음 세션 넘김(2026-12-29)**: 이번에 한 일은 두 문을 위로 천천히 열기·문 소리(0.722), 게임 중 로그인하면 서버 기록이 SOL 1로 덮이던 고장(0.723, BETA 0.12). 둘 다 실제 주소에 배포했고 main과 작업 브랜치의 게임 코드는 같다. 사용자가 시켜 놓고 안 끝난 일은 없다. 아직 모르는 것: ① 사용자의 예전 기록이 되살아났는지(예전 기기에서 먼저 새로 열고 그다음 다른 기기를 열라고 안내함. 서버 기록은 이미 SOL 1로 덮였을 가능성이 크고 서버의 실제 값은 보지 않았다) ② 문 소리가 사용자 마음에 드는지(소리 재생만 확인, 귀로는 못 들어 봄) ③ 진짜 구글 계정으로는 못 해 봄(가짜 로그인으로 실제 주소 두 곳 확인). 안 된다고 하면 그 기기의 localStorage `redsand_old`(진 기록)와 설정 창 버전부터 본다. 문 소리는 일레븐랩스로 만든 소리 둘을 ffmpeg로 이어 `DOOR`에 넣은 것(원본 파일은 저장소에 없음)
  - **배포 전 꼭 돌릴 것**(RedSand4가 가짜 구글 단추로만 시험하고 올려 고장을 세 번 냄): `node tools/redsand_save/test.js`, `tools/mars/check/`의 tr.js(언어·설정 화면), gate.js(감압 터널), lg.js(구글 단추가 window.open을 부르는 흉내), g2.js(게임 중 설정), n5.js(감자 저장·전체화면 되돌리기·화면 찍기), 배포 뒤에는 rg.js(실제 주소에서 진짜 구글 단추 틀을 눌러 로그인 창을 띄웠다 닫고 톱니·조이스틱 확인, `U=주소`)와 lv.js. 화면을 멈춰 놓지 않고(RAF를 막지 않고) 터치·마우스 둘 다 본다. 진짜 계정 로그인은 못 해 봄
  - 직접 배포 방법: 최신 main 합침 → 루트 `index.html`의 `const VERSION` 0.001 올림 → `mars/index.html`의 `VER` 올림 → CHANGELOG 한 줄 → 작업 브랜치와 `HEAD:main` 푸시 → 2~3분 뒤 두 주소 확인. Cloudflare 커넥터는 부를 때마다 사용자에게 승인 창이 떠서 멈추니(사용자가 매우 싫어함) 꼭 필요할 때만 쓴다. `redsand-site` Worker는 새 파일을 쓸 때만 다시 올린다(국기 SVG는 index.html 안에 넣으면 안 올려도 됨)
  - 사용자 대할 때: 시키지 않은 확인·설명으로 끊지 않기, 할 수 있는 일 떠넘기지 않기, 대충 하지 않기. 사용자 휴대폰은 아이폰이 아니다
