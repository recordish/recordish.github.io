#!/usr/bin/env bash
# 게임만 배포한다. public/<게임> 폴더를 배포 전용 브랜치 <게임>-live 에 올린다. 레코디시 사이트(main)는 건드리지 않는다.
#   bash tools/deploy-game.sh normandy            지금 커밋을 배포
#   bash tools/deploy-game.sh redsand <커밋>      그 커밋의 게임으로 배포(되돌릴 때도 같다)
set -euo pipefail
g=${1:?normandy 또는 redsand}; c=$(git rev-parse --verify "${2:-HEAD}^{commit}"); b=$g-live
[ -z "${2:-}" ] && [ -n "$(git status --porcelain -- "public/$g")" ] && { echo "커밋하지 않은 변경이 있습니다: public/$g"; exit 1; }
t=$(git rev-parse --verify "$c:public/$g"); p=()
if git fetch -q origin "$b" 2>/dev/null; then p=(-p "$(git rev-parse FETCH_HEAD)"); [ "$(git rev-parse 'FETCH_HEAD^{tree}')" = "$t" ] && { echo "이미 같은 내용이 배포되어 있습니다"; exit 0; }; fi
n=$(git commit-tree "$t" ${p[@]+"${p[@]}"} -m "$g 배포: $(git log -1 --format='%h %s' "$c")")
git push origin "$n:refs/heads/$b"; echo "$b 에 올렸습니다. 최대 6분 안에 https://$g.recordish.com 이 바뀝니다"
