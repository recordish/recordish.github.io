#!/bin/bash
# 미국 편(us/)과 영국·프랑스·독일 편(gb/ fr/ de/, 코드는 us/eu.js)을 public/normandy 에 만든다. 재료는 tools/normandy/us/a, 글은 public/normandy/game.js 의 12개 언어 글을 그대로 쓴다.
# 준비: npm i three@0.188 esbuild (다른 폴더에 깔았으면 NM=그 폴더/node_modules)
set -e
cd "$(dirname "$0")"; R=../../..; O=$R/public/normandy/us; NM=${NM:-$PWD/node_modules}; mkdir -p $O/a
node - <<'N'
const fs=require('fs'),s=fs.readFileSync('../../../public/normandy/game.js','utf8'),a=s.indexOf('const TX = {'),b=s.indexOf('// 나라: 총',a);if(a<0||b<0)throw Error('글 자리를 못 찾음')
const TX=new Function(s.slice(a,b)+';return TX')(),KEY=['o','s','a','y','n','hd','res','resD','left','win','lose','loseD','clr','any','ally','dead','deadI','deadF','deadD','again','resume','restart','re','pause','sens','son','soff','hk','tch','F','A','R','C','G','S','B','smk','hp','gren','left2','best','cover','exp','reload','empty','hid','sus','al']
const ser=v=>typeof v==='function'?v.toString():Array.isArray(v)?JSON.stringify(v):v&&typeof v==='object'?'{'+Object.keys(v).filter(q=>v[q]!==undefined).map(q=>JSON.stringify(q)+':'+ser(v[q])).join()+'}':JSON.stringify(v)
fs.writeFileSync('src/tx.js','// build.sh 가 game.js 에서 뽑은 글. 여기서 고치지 않는다\nexport const TX={'+Object.keys(TX).map(l=>l+':{'+KEY.filter(k=>TX[l][k]!==undefined).map(k=>k+':'+ser(TX[l][k])).join()+'}').join(',\n')+'}\nexport const LG=Object.keys(TX)\n')
N
for e in us:main eu:eu; do NODE_PATH=$NM $NM/.bin/esbuild src/${e#*:}.js --bundle --minify --format=iife --target=es2022 --outfile=$O/${e%%:*}.js --log-level=warning --legal-comments=none; done
rm -rf $O/a; cp -r a $O/a; cp LICENSES.txt $O/a/LICENSES.txt
node - <<'N'
// 나라마다 화면 하나: us/ 는 미국, gb/·fr/·de/ 는 us/ 의 재료와 eu.js 를 함께 쓴다(<base>). 그 나라가 쓰는 재료만 목록에 넣는다
const fs=require('fs'),c=require('crypto'),R='../../../public/normandy/',O=R+'us/',g=fs.readFileSync(R+'game.js','utf8'),page=fs.readFileSync('page.html','utf8')
const ver=(/VER = '([^']+)'/.exec(g)||[])[1]||'',EU=/^(plw|brk|roof|cob|stw|slate|gb_|w_)/,US=/^(v_|rf\d|rock_face|cliff)/,all=fs.readdirSync(O+'a').sort()
for(const [n,js] of [['US','us.js'],['GB','eu.js'],['FR','eu.js'],['DE','eu.js']]){const h=c.createHash('md5'),eu=n!=='US',M=all.filter(f=>!(eu?US:EU).test(f)&&!(eu&&/^w_/.test(f)&&!new RegExp('^w_[a-z]+_'+n.toLowerCase()+'_').test(f))).map(f=>{const b=fs.readFileSync(O+'a/'+f);h.update(b);return [f,b.length]}),v=h.digest('hex').slice(0,8),j=c.createHash('md5').update(fs.readFileSync(O+js)).digest('hex').slice(0,8),d=R+n.toLowerCase()+'/';fs.mkdirSync(d,{recursive:true})
  fs.writeFileSync(d+'index.html',page.replace('/*MAN*/',()=>`window.__N='${n}';window.__V='${v}';window.__VER='${ver} · Studio Safehouse';window.__M=${JSON.stringify(M)}`).replace('/*JS*/',js).replace('/*V*/',j).replace('<!--BASE-->',eu?'<base href="../us/">':'').replace('<!--EU-->',n==='GB'?'<button class="t" id="bS"></button><button class="t" id="bB"></button>':''))
  console.log(n,'파일',M.length,'개',(M.reduce((s,m)=>s+m[1],0)/1e6).toFixed(1)+'MB,',js,(fs.statSync(O+js).size/1e3).toFixed(0)+'KB')}
N
