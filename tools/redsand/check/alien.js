// Red Sand 외계인 시험: 절반의 날에 오는지, 멀리서 보다 돌아가는지, 열에 한두 마리만 가까이 오는지, 공격하지 않는지, 맞으면 죽지 않고 달아나는지 본다
// 쓰는 법: node tools/redsand/check/alien.js  (U=실제 주소, 사진은 OUT 폴더에 alien_*.png)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../../public'),O=(process.env.OUT||require('os').tmpdir())+'/';
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
(async()=>{let s;const U=process.env.U||'http://localhost:8155/redsand/';if(!process.env.U)s=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';try{const b=fs.readFileSync(root+p);r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'image/webp'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(8155);
const b=await chromium.launch(),c=await b.newContext({locale:'ko-KR',viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&/THREE|shader/i.test(m.text())&&err.push(m.text().slice(0,300)));await c.route('https://recordish.com/**',r=>r.abort());
await p.goto(U+'?q=fix&t='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);await p.tap('#bNew');await p.waitForTimeout(600);await p.evaluate(()=>{G.S.guns=[1,1,1]});const shot=f=>p.screenshot({path:O+f,timeout:60000});
// sim: 화면 속도와 상관없이 정해진 시간만큼 외계인을 움직인다
const sim=sec=>p.evaluate(sec=>{for(let i=0;i<sec*40;i++)G.aliens(.025)},sec),only=(i,near,o)=>p.evaluate(([i,near,o])=>{G.AL.forEach(a=>{a.off=true;a.b.visible=false});G.aSpawn(G.AL[i],near);Object.assign(G.AL[i],o||{})},[i,near,o]),A=i=>p.evaluate(i=>{const a=G.AL[i];return{s:+a.s.toFixed(2),d:+Math.hypot(a.x-G.P.x,a.z-G.P.z).toFixed(1),D:+a.D.toFixed(1),st:a.st,off:a.off,hp:+a.hp.toFixed(1)}},i),me=(x,z,yaw,o)=>p.evaluate(([x,z,yaw,o])=>{Object.assign(G.P,{x,z,yaw,pitch:.02,in:false},o)},[x,z,yaw,o||{}]);
let a;ok('처음에는 하나도 없다',await p.evaluate(()=>G.AL.every(a=>a.off&&!a.b.visible)&&!G.aWhen));await p.evaluate(()=>{G.S.ev=null;G.S.t=10});
{const q=await p.evaluate(()=>{G.S.sol=1;let n=0;for(let i=0;i<50;i++){G.aPlan();n+=G.aWhen?1:0}const d1=n;n=0;G.S.sol=3;for(let i=0;i<1000;i++){G.aPlan();n+=G.aWhen?1:0}const rate=n/1000,c=new Set();let near=0,all=0,inn=0;
 for(let i=0;i<300;i++){do G.aPlan();while(!G.aWhen);G.S.t=G.aWhen+.01;G.P.in=true;G.aliens(.01);inn+=G.AL.filter(a=>!a.off).length;G.P.in=false;G.P.x=30;G.P.z=30;G.aliens(.01);const l=G.AL.filter(a=>!a.off);c.add(l.length);all+=l.length;near+=l.filter(a=>a.near).length}
 G.S.sol=1;G.aPlan();G.S.t=10;return{d1,rate,c:[...c].sort(),near:near/all,inn}});
 ok('첫날은 안 온다',q.d1===0);ok('절반쯤의 날에 온다',q.rate>.43&&q.rate<.57,q.rate);ok('한두 마리씩',q.c.join()==='1,2',q.c);ok('가까이 오는 것은 10~20%쯤',q.near>.08&&q.near<.23,q.near);ok('밖에서 걸을 때까지 기다린다',q.inn===0)}
// 나타나는 자리와 크기
{const q=await p.evaluate(()=>{const r=[];for(let k=0;k<12;k++){Object.assign(G.P,{x:30+k*3,z:-30+k*4,yaw:k*.5,in:false});for(const a of G.AL){G.aSpawn(a,false);r.push([a.s,a.D,2.8*a.s/a.D,Math.hypot(a.x-G.P.x,a.z-G.P.z)-a.D])}}return{min:Math.min(...r.map(x=>x[0])),max:Math.max(...r.map(x=>x[0])),D:[Math.min(...r.map(x=>x[1])),Math.max(...r.map(x=>x[1]))],ang:Math.min(...r.map(x=>x[2])),gap:Math.min(...r.map(x=>x[3]))}});
 ok('크기 차이 10배 넘게',q.max/q.min>10,q);ok('가장 큰 것은 기지만 하다(키 16m 넘게)',q.max*2.8>16,q.max*2.8);ok('작아도 멀리서 보인다(키가 화면 15점 넘게)',q.ang*580>15,q.ang*580);ok('멀리서 본다(29m 넘게)',q.D[0]>29)}
// 멀리서 보다가 돌아간다
for(const i of[0,3,7]){await me(45,-45,-Math.PI/4);await only(i,false);const su=await p.evaluate(()=>G.S.suit);let m=1e9,w=0,t=0;for(;t<160;t++){await sim(1);a=await A(i);if(a.off)break;m=Math.min(m,a.d);if(a.st===1)w++;if(a.st===1&&w===3){await p.waitForTimeout(900);await shot('alien_far'+i+'.png')}}
 ok('멀리서 보다가 돌아가 사라진다 '+i,a.off&&m>a.D*.8&&w>=8&&w<=26,{m,w,t,D:a.D})}
ok('처음 보면 안내한다',await p.evaluate(()=>G.S.al)===1);
// 다가가면 피한다
await me(60,0,-Math.PI/2);await only(2,false,{x:110,z:0,wt:99});await sim(1);await p.evaluate(()=>{const a=G.AL[2];a.st=1;G.P.x=a.x-a.D*.4});await sim(3);a=await A(2);ok('다가가면 돌아간다',a.st===2,a);
// 가까이 오지만 공격하지 않는다
await me(60,0,-Math.PI/2);await p.evaluate(()=>{G.S.suit=100;G.S.o2=80});await only(3,true,{x:95,z:0});{let m=1e9;const x0=await p.evaluate(()=>G.P.x),s0=await p.evaluate(()=>G.S.suit);for(let t=0;t<30;t++){await sim(1);a=await A(3);m=Math.min(m,a.d);if(a.st===1){await p.waitForTimeout(700);await shot('alien_near.png');break}}await sim(4);const e=await p.evaluate(()=>[G.P.x,G.S.suit,G.S.o2]);ok('가까이 온다',m<8,m);ok('공격하지 않는다',e[0]===x0&&s0-e[1]<6&&e[2]===80,[s0,e])}
await sim(90);ok('가까이 온 것도 돌아간다',(await A(3)).off);
// 광선총: 죽지 않고 달아난다
await me(60,0,-Math.PI/2);await only(4,true,{x:72,z:0,st:1,wt:99,hp:2.5});await p.evaluate(()=>{G.P.pitch=.12});await p.keyboard.down('Shift');await p.waitForFunction(()=>G.AL[4].st===3,null,{timeout:40000}).catch(()=>{});await p.keyboard.up('Shift');a=await A(4);ok('여러 번 맞으면 달아난다',a.st===3&&!a.off&&(await p.evaluate(()=>G.shot)).k==='alien',a);await p.waitForTimeout(500);await shot('alien_flee.png');await sim(3);{const d=(await A(4)).d;await sim(3);a=await A(4);ok('멀어진다',a.d>d+15,[d,a.d])}await sim(60);ok('달아나 사라진다',(await A(4)).off);
{const q=await p.evaluate(()=>{const n=[];for(let i=0;i<200;i++){G.aSpawn(G.AL[3],false);n.push(Math.ceil(G.AL[3].hp))}return[...new Set(n)].sort()});ok('맞는 횟수가 그때그때 다르다',q.length>=8&&q[0]===1,q)}
// 죽는 것은 0.1%뿐
{const q=await p.evaluate(()=>{const R=Math.random,a=G.AL[3],N=3000;let f=0;const lim=[];G.aSpawn(a,false);for(let i=0;i<N;i++){Object.assign(a,{st:1,hp:.5,off:false,dead:0});G.aHurt(a,a.x,2,a.z,1);if(a.st===3)f++}
 for(const v of[.0009,.0011]){Object.assign(a,{st:1,hp:.5,dead:0});Math.random=()=>v;G.aHurt(a,a.x,2,a.z,1);Math.random=R;lim.push(a.st)}G.S.kills=0;return{f:f/N,lim}});ok('0.1%만 죽고 나머지는 달아난다',q.f>.99&&q.lim.join()==='4,3',q)}
await me(60,0,-Math.PI/2);await only(3,true,{x:70,z:0,st:1,wt:99,hp:.5});await p.evaluate(()=>{const R=Math.random,a=G.AL[3];Math.random=()=>.0005;G.aHurt(a,a.x,2,a.z,1);Math.random=R});await sim(1.2);await p.waitForTimeout(400);await shot('alien_die.png');ok('죽으면 쓰러진다',(await A(3)).st===4&&await p.evaluate(()=>G.S.kills)===1);await sim(4);ok('죽으면 사라진다',(await A(3)).off);
// 기지 둘레
await p.evaluate(()=>{Object.assign(G.P,{x:0,z:2,in:true});G.AL.forEach(a=>{G.aSpawn(a,true);a.wt=5})});{let m=1e9;for(let t=0;t<40;t++){await sim(1);m=Math.min(m,await p.evaluate(()=>Math.min(...G.AL.filter(a=>!a.off).map(a=>Math.hypot(a.x,a.z)),999)))}ok('기지 둘레에는 안 들어온다',m>22.9,m)}
// 탐사차에 치이면 달아난다
await p.evaluate(()=>{G.AL.forEach(a=>a.off=true);Object.assign(G.S.rv,{x:60,z:0,a:0,c:100});G.RI.act()});await only(0,true,{x:74,z:0,st:1,wt:99});await p.evaluate(()=>{G.P.yaw=-Math.PI/2;G.keys.add('KeyW');for(let i=0;i<150;i++)G.drive(.02);G.keys.delete('KeyW')});ok('탐사차에 치이면 달아난다',(await A(0)).st===3);await p.evaluate(()=>G.RI.act());
await p.evaluate(()=>{G.S.sol=3;G.AL.forEach(a=>G.aSpawn(a));G.endSol(false);G.close()});ok('밤이 지나면 사라진다',await p.evaluate(()=>G.AL.every(a=>a.off)));
ok('옮기지 못한 글 없음',(await p.evaluate(()=>G.MISS)).length===0);ok('오류 없음',err.length===0,err);await b.close();s&&s.close();console.log(bad?'FAIL '+bad+'개':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
