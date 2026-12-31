# Space Story: Blade (터치 조작 추가본)

`backup/spacestory/` 의 배포본(2026-12-31, spacestory.recordish.com)에 아래를 더한 것이다.

- 휴대폰 터치 조작: 화면 왼쪽을 끌면 이동, 나머지를 끌면 시점, 버튼(공격·방어·회피·밀기·당김·늦춤·회복·자세·멈춤)
- 터치 화면의 버튼 크기와 자리는 `touch.css` 에만 있다 (버튼을 키운 판을 2026-12-31 14:09 UTC에 다시 올림)
- 터치 기기에서는 상태 막대를 위쪽에 작게 두고 조작 안내를 터치용으로 바꿈
- 안내 화면(멈춤·쓰러짐·승리)이 뜰 때 싸움 중 문구를 바로 지움
- 터치 기기에서 화면을 벗어나면 자동으로 멈춤

키보드·마우스 조작은 그대로다. `human.js` 는 바꾸지 않았다. 2026-12-31에 spacestory.recordish.com 에 올렸다 (Cloudflare Worker `spacestory-site` 의 정적 파일, 파일 식별값은 sha256 앞 32자).

되돌릴 때는 `spacestory-site` 의 직전 버전(3번, 2026-12-31 09:31)으로 돌리거나 `backup/spacestory/` 파일을 다시 올린다.
