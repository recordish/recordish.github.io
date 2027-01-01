# go.sh 폭 높이 질의 묶음... : 빌드하고 묶음(json)마다 동시에 찍는다. NM=three·esbuild 가 깔린 node_modules, PAGE=gb/ 처럼 나라를 고른다
D=$(cd "$(dirname "$0")" && pwd); bash "$D/../build.sh" >/dev/null || exit 1
W=$1;H=$2;Q=$3;shift 3;for j in $*;do node "$D/sh.js" $j.json $W $H "$Q" & done;wait
