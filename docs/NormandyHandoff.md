# Normandy D-Day 인수인계

- 게임: `public/normandy/`(`index.html` 화면·글자 모양, `game.js` 게임 전부, `lib/three.min.js`는 Red Sand와 같은 파일). 버전은 `game.js`의 `VER`
- 주소: https://normandy.recordish.com (Worker `normandy-site`, 코드 `tools/normandy/site/worker.js`가 recordish.com/normandy/ 를 비춘다). 새 파일을 쓰면 `MAP`에 적고 Worker를 다시 올린다. main에 푸시하면 레코디시 앱도 함께 배포된다
- 사용자 결정(2026-12-30): 소드 해변부터, 영국·프랑스·독일 중에서 고르기. 나라마다 역할이 다르다
  - 영국(GB): 상륙 → 방파제 → 폭약통으로 철조망 폭파 → 모래언덕 진지 둘 제압 → 마을 안길 신호탄 (단계 0~6)
  - 프랑스(FR, 키페르 코만도): 상륙 → 전차에 지원 요청 → 전차와 카지노로 → 확보 (단계 0, 1, 7, 8, 9)
  - 독일(DE, 제716사단): 참호에서 120초 버티기 → 마을로 후퇴 (단계 11, 12)
- 나치 상징은 넣지 않는다. 실제 인물은 끝 화면의 역사 설명에만 나온다. 지형·분대는 지어낸 것이라고 끝 화면에 밝힌다
- 글은 `TX`의 ko·en. 새 글은 두 언어 모두 넣는다
- 막는 것: `COV`(엄폐물), `OB`(둥근 것), `BX`(집). 기관총 둘은 `G.fire`로 함께 쏘고 함께 쉰다
- 시험: `node tools/normandy/play.js`가 세 나라를 처음부터 끝까지 자동으로 해 보고 "모두 통과"여야 한다(실제 주소는 `U=https://normandy.recordish.com/`)
- 아직 안 한 것: 실제 휴대폰에서 속도 재기
