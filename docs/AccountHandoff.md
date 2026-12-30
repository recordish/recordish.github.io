# 통합 계정·통합 관리자 인수인계

사용자 결정(2026-12-30): 한 곳에 가입하면 Recordish, Red Sand, Normandy, 앞으로 추가될 것까지 모두 가입된다. 관리자 페이지는 recordish.com/admin/ 하나로 합친다.

## 로그인이 이어지는 방식

1. 로그인 화면은 `recordish.com/#/login` 하나다. 게임의 로그인 단추는 `?next=게임 주소`를 달고 이리로 보내고, 로그인하면 돌아간다. 돌아갈 수 있는 곳은 `src/services/ssoService.js`의 `SERVICES`에 적힌 주소뿐이다
2. 레코디시가 Firebase ID 토큰을 `https://id.recordish.com/link`(Worker `recordish-id`, `tools/id/worker.js`)에 내면, 서버가 서명을 확인하고 모든 서비스가 함께 쓰는 쿠키 `rid`(HttpOnly, 180일)를 준다
3. 게임은 `https://recordish.com/sso.js`를 불러 `RecordishID.ready`로 로그인한 사람을 안다. 쓰는 법은 그 파일 맨 위에 있다
4. 로그아웃하면 표시 쿠키 `rout`가 남고, 다른 서비스는 다음에 열 때 이것을 보고 함께 로그아웃한다. 레코디시를 다른 탭에 열어 둔 채 다시 로그인하면 그 탭이 `rout`가 지워지기 전에 먼저 물을 수 있어, 로그인한 지 10분 안이면 2초 간격으로 두 번 더 확인한 뒤에만 로그아웃한다(`ssoService.js`의 `justLoggedIn`)
5. Red Sand 저장 서버(`redsand-save`)와 집계 서버(`redsand-log`)는 `/ticket`이 주는 짧은 확인표(HMAC)로 사람을 안다. 구글 번호(sub)가 같아 통합 전 저장 기록이 그대로 이어진다
- 안드로이드 앱은 주소가 `https://localhost`라 쿠키가 오가지 않는다. 앱에서 가입하면 통합 계정은 생기지만, 휴대폰 브라우저의 게임까지 로그인되지는 않는다
- 계정 삭제(마이페이지)는 통합 계정 기록, 게임 저장, Red Sand 저장까지 모두 지운다. 게임의 이름 없는 플레이 기록은 계정과 연결돼 있지 않아 남는다

## 새 서비스 더하기

1. `tools/id/worker.js`의 `SVC`에 한 줄 넣고 Worker를 다시 올린다. 주소는 `*.recordish.com`이어야 쿠키가 통한다
2. 서비스 화면에 `<script src="https://recordish.com/sso.js"></script>`를 넣고 `RecordishID`를 쓴다. 저장은 `load`·`save`(8KB까지), 플레이 기록은 `hit`
3. `src/services/ssoService.js`의 `SERVICES`와 `src/admin/labels.js`에 이름과 색, `src/admin/AdminApp.jsx`의 `MENU`에 메뉴를 넣는다. 게임이면 `servicePages.jsx`의 Normandy 화면을 본뜬다
4. 개인정보처리방침 12개 언어 9항(`#games`)에 이름을 넣는다. 모으는 것이 늘면 그것도 적는다
5. 로그인 화면은 온 곳의 그림으로 바뀐다. `src/pages/LoginPage.jsx`의 `LOOK`과 `src/index.css`의 `.login-{id}`에 이름·색·그림(세로, 가로)을 더한다. 빠뜨리면 레코디시 모양에 서비스 이름이 나온다. Red Sand 그림은 `public/redsand/title_*.webp`, 노르망디 그림은 `src/assets/login/`(게임 첫 화면을 찍은 것)

## 서버

- Worker `recordish-id` → `id.recordish.com`. D1 `recordish-id`(묶음 이름 `DB`), 표는 `tools/id/schema.sql`. 매일 한 번 도는 cron이 보관 기간(로그인 기록 90일, 나머지 1년)이 지난 것을 지운다
- 비밀값 `SSO_KEY`: `recordish-id`, `redsand-save`, `redsand-log` 세 곳이 **같은 값**이어야 한다. 잃어버리면 새 무작위 값을 세 곳에 다시 넣으면 된다(사용자 로그인은 풀리지 않는다)
- 올리는 순서: D1과 표 → 세 Worker → main 푸시. 거꾸로 하면 새 화면이 없는 서버를 찾는다

## 관리자 (`admin/index.html`, `src/admin/`)

- 볼 수 있는 사람: Firestore `admins/{uid}` 문서가 있는 계정. 서버도 같은 문서를 본인 토큰으로 확인한다
- 이메일과 비공개 메모는 나오지 않는다. 바꿀 수 있는 것은 신고 처리(공개 메모 삭제, 문제없음)와 이용 제한·해제뿐이고, 권한은 `firestore.rules`가 확인한다
- 처리한 신고는 지우지 않고 `handledAt`, `result`(`deleted`·`kept`)를 붙인다. 지우면 신고한 사람 화면에 그 메모가 다시 나온다
- 신고·이용 제한·초대 코드·오늘 사용량은 `firestore.rules`를 게시해야 보이고, 처리 단추도 게시해야 듣는다. 게시 전에는 그 칸만 "불러오지 못했습니다"로 나온다
- `redsand.recordish.com/admin/`과 `#/admin`은 새 주소로 넘어간다

## 활동 기록 (관리자 `#activity`)

- 회원이 한 일을 한 건씩 D1 `events`에 쌓는다. 접속·로그인·로그아웃·게임 저장은 서버가 적고, 나머지는 화면이 `POST /event`로 보낸다(레코디시 `src/services/activityService.js`, 게임 `RecordishID.event`). 받는 이름과 값은 `worker.js`의 `ACTS`에 있는 것뿐이다
- 이미 남아 있던 시각(가입, 첫·마지막 접속, 공개 메모, 신고)은 `src/admin/activityLog.js`가 섞어 보여 준다. 새 활동을 더하면 `ACTS`, `activityLog.js`의 `KINDS`·`TEXT`, 방침 9항 12개 언어를 함께 고친다
- 방침 12항이 "7일 전부터 알린다"고 약속해, `ACT_FROM`(2027-01-07 한국 시간) 전에는 쌓지 않는다. **방침을 게시한 날이 2026-12-31보다 늦어지면 `ACT_FROM`과 방침 12개의 날짜를 함께 미룬다**
- 메모 내용, 비공개 메모 번호, 이름, 차단한 상대, IP는 받지 않는다. 추적 거부(Sec-GPC·DNT)면 쌓지 않는다. 90일 뒤 지우고 계정 삭제 때 함께 지운다
- 이름 없는 플레이 기록(`/hit`)은 계정과 연결하지 않는다고 약속했으므로 여기에 섞지 않는다
- 안드로이드 앱은 새 버전을 내야 화면 활동을 보낸다

## 시험

- `node tools/id/test.js`: 서버 규칙(위조 토큰, 권한, 로그아웃, 삭제). 몇 초
- `node tools/id/e2e.js`: 가입 → 게임 자동 로그인 → 로그아웃 → 관리자 → 계정 삭제를 브라우저로. Firebase 에뮬레이터가 필요하다(쓰는 법은 파일 맨 위). Java 21에서는 `firebase-tools@14`를 쓴다
- 진짜 구글 계정 로그인은 자동 시험으로 볼 수 없다
