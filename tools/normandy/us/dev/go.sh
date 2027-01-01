# go.sh 폭 높이 질의 묶음... : 빌드하고 묶음(json)마다 동시에 찍는다
cd /home/user/recordish.github.io/tools/normandy/us && NM=/tmp/claude-0/s/039921468173/scratchpad/us/npm/node_modules bash build.sh && cd /tmp/claude-0/s/039921468173/scratchpad/us
W=$1;H=$2;Q=$3;shift 3;for j in $*;do node sh.js $j.json $W $H "$Q" & done;wait
