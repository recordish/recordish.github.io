#!/usr/bin/env bash
# 공용 부분만 배포한다. 게임과 레코디시가 함께 쓰는 파일(tools/shared.list: 통합 로그인 sso.js, 약관·방침, 통합 관리자)만
# 지금 커밋의 것으로 바꿔 main 에 올린다. 작업 브랜치의 나머지(메모 앱, 게임)는 올라가지 않는다.
#   bash tools/deploy-shared.sh          시험 빌드까지 하고 올린다
#   bash tools/deploy-shared.sh --dry    올리지 않고 바뀔 파일과 시험 빌드 결과만 본다
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"; mapfile -t P < <(grep -v '^ *$' tools/shared.list); c=$(git rev-parse HEAD)
[ -n "$(git status --porcelain -- "${P[@]}")" ] && { echo "커밋하지 않은 변경이 있습니다 (공용 파일)"; exit 1; }
git fetch -q origin main; m=$(git rev-parse FETCH_HEAD)
git diff --quiet "$m" "$c" -- "${P[@]}" && { echo "공용 파일이 이미 main 과 같습니다"; exit 0; }
# 작업 브랜치가 최신 main 을 품고 있어야 한다. 아니면 다른 세션이 main 에 올린 새 약관·관리자를 옛것으로 덮는다
git merge-base --is-ancestor "$m" "$c" 2>/dev/null || { echo "최신 main 을 먼저 합치세요: git fetch origin main && git merge FETCH_HEAD"; exit 1; }
d=$(mktemp -d); trap 'rm -rf "$d"' EXIT
GIT_INDEX_FILE=$d/src git read-tree "$c"; export GIT_INDEX_FILE=$d/new; git read-tree "$m"
git rm -rqf --cached --ignore-unmatch -- "${P[@]}"; GIT_INDEX_FILE=$d/src git ls-files -s -- "${P[@]}" | git update-index --index-info
t=$(git write-tree); unset GIT_INDEX_FILE
echo "main 에서 바뀔 파일:"; git diff --stat "$m" "$t" | sed 's/^/ /'
# main 의 나머지 코드와 맞물리는지 올리기 전에 빌드해 본다
mkdir "$d/site"; git archive "$t" | tar -x -C "$d/site"
if [ -d node_modules ] && git diff --quiet "$t" HEAD -- package-lock.json; then ln -s "$PWD/node_modules" "$d/site/node_modules"; else (cd "$d/site" && npm ci --silent); fi
(cd "$d/site" && npm run -s lint && npm run -s build) >"$d/log" 2>&1 || { tail -30 "$d/log"; echo "공용 파일만으로는 빌드되지 않습니다. 함께 바뀐 다른 파일이 필요하니 작업 브랜치 전체를 main 에 올리세요"; exit 1; }
[ "${1:-}" = --dry ] && { echo "시험 빌드 통과. --dry 라서 올리지 않았습니다"; exit 0; }
n=$(git commit-tree "$t" -p "$m" -m "공용 배포: $(git log -1 --format='%h %s' "$c")")
git push origin "$n:refs/heads/main"; echo "main 에 올렸습니다. 몇 분 안에 https://recordish.com 의 공용 부분이 바뀝니다"
