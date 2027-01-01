#!/bin/bash
# 미국 편을 public/normandy/us/ 에 만든다. 재료는 tools/normandy/us/a, 글은 public/normandy/game.js 의 12개 언어 글을 그대로 쓴다.
# 준비: npm i three@0.188 esbuild (다른 폴더에 깔았으면 NM=그 폴더/node_modules)
set -e
cd "$(dirname "$0")"; R=../../..; O=$R/public/normandy/us; NM=${NM:-$PWD/node_modules}; mkdir -p $O/a
node - <<'N'
const fs=require('fs'),s=fs.readFileSync('../../../public/normandy/game.js','utf8'),a=s.indexOf('const TX = {'),b=s.indexOf('// 나라: 총',a);if(a<0||b<0)throw Error('글 자리를 못 찾음')
const TX=new Function(s.slice(a,b)+';return TX')(),KEY=['o','s','a','y','n','hd','res','left','win','lose','clr','any','dead','deadI','again','resume','restart','re','pause','sens','son','soff','hk','tch','F','A','R','C','G','hp','gren','left2','best','cover','exp','reload','empty'],U=['0','21','22','23','24','25'],keep={o:U,s:U,n:['US','DE'],hd:['US'],win:['US'],a:['hook','rope','therm','flare','nest'],y:['u1','ramp','mg','go','sup','man','base','hook','side','top','empty','g1','rush','g2','mg1']}
const ser=(v,k)=>typeof v==='function'?v.toString():Array.isArray(v)?JSON.stringify(v):v&&typeof v==='object'?'{'+(keep[k]||Object.keys(v)).filter(q=>v[q]!==undefined).map(q=>JSON.stringify(q)+':'+ser(v[q])).join()+'}':JSON.stringify(v)
fs.writeFileSync('src/tx.js','// build.sh 가 game.js 에서 뽑은 글. 여기서 고치지 않는다\nexport const TX={'+Object.keys(TX).map(l=>l+':{'+KEY.filter(k=>TX[l][k]!==undefined).map(k=>k+':'+ser(TX[l][k],k)).join()+'}').join(',\n')+'}\nexport const LG=Object.keys(TX)\n')
N
NODE_PATH=$NM $NM/.bin/esbuild src/main.js --bundle --minify --format=iife --target=es2022 --outfile=$O/us.js --log-level=warning --legal-comments=none
rm -rf $O/a; cp -r a $O/a; cp LICENSES.txt $O/a/LICENSES.txt
node - <<'N'
const fs=require('fs'),c=require('crypto'),O='../../../public/normandy/us/',h=c.createHash('md5'),g=fs.readFileSync('../../../public/normandy/game.js','utf8')
const M=fs.readdirSync(O+'a').sort().map(f=>{const b=fs.readFileSync(O+'a/'+f);h.update(b);return [f,b.length]}),v=h.digest('hex').slice(0,8),j=c.createHash('md5').update(fs.readFileSync(O+'us.js')).digest('hex').slice(0,8),ver=(/VER = '([^']+)'/.exec(g)||[])[1]||''
fs.writeFileSync(O+'index.html',fs.readFileSync('page.html','utf8').replace('/*MAN*/',()=>`window.__V='${v}';window.__VER='${ver} · Studio Safehouse';window.__M=${JSON.stringify(M)}`).replace('/*V*/',j))
console.log('파일',M.length,'개',(M.reduce((s,m)=>s+m[1],0)/1e6).toFixed(1)+'MB, us.js',(fs.statSync(O+'us.js').size/1e3).toFixed(0)+'KB')
N
