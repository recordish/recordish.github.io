// Red Sand 외계인 시험: 크기가 아주 다양한지, 기지 둘레에 안 들어오는지, 쫓아와 때리는지, 광선총에 쓰러지는지 본다
// 쓰는 법: node tools/redsand/check/alien.js  (U=실제 주소, 사진은 OUT 폴더에 alien_*.png)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../../public'),O=(process.env.OUT||require('os').tmpdir())+'/';
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
(async()=>{let s;const U=process.env.U||'http://localhost:8155/redsand/';if(!process.env.U)s=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';try{const b=fs.readFileSync(root+p);r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'image/webp'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(8155);
const b=await chromium.launch(),c=await b.newContext({locale:'ko-KR',viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&/THREE|shader/i.test(m.text())&&err.push(m.text().slice(0,300)));await c.route('https://recordish.com/**',r=>r.abort());
await p.goto(U+'?q=fix&t='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);await p.tap('#bNew');await p.waitForTimeout(600);await p.evaluate(()=>{G.S.guns=[1,1,1]});const shot=f=>p.screenshot({path:O+f,timeout:60000});
// sim: 화면 속도와 상관없이 정해진 시간만큼 외계인을 움직인다
const sim=sec=>p.evaluate(sec=>{for(let i=0;i<sec*40;i++)G.aliens(.025)},sec),al=()=>p.evaluate(()=>G.AL.map(a=>({s:+a.s.toFixed(2),d:+Math.hypot(a.x,a.z).toFixed(1),hp:a.hp,st:a.st,dead:+(+a.dead).toFixed(1),h:+a.h.toFixed(2),k:a.h+'/'+a.w,x:+a.x.toFixed(1),z:+a.z.toFixed(1)})));
let a;ok('처음에는 하나도 없다',await p.evaluate(()=>G.AL.every(a=>a.off&&!a.b.visible)&&!G.aWhen));
// 아주 가끔, 1~2마리
{const q=await p.evaluate(()=>{const R=Math.random;let n=0;G.S.sol=1;for(let i=0;i<50;i++){G.aPlan();n+=G.aWhen?1:0}const d1=n;n=0;G.S.sol=3;for(let i=0;i<600;i++){G.aPlan();n+=G.aWhen?1:0}
 const c=[];for(let i=0;i<40;i++){Math.random=()=>.01;G.aPlan();Math.random=R;const w=G.aWhen;G.S.t=w-.01;G.aliens(.01);const b=G.AL.filter(a=>!a.off).length;G.S.t=w+.01;G.aliens(.01);c.push(b+':'+G.AL.filter(a=>!a.off).length+':'+(w>=8&&w<=17))}
 G.endSol(false);G.close();const after=G.AL.filter(a=>!a.off).length;G.S.sol=1;G.S.t=6;return{d1,rate:n/600,c:[...new Set(c)].sort(),after}});
 ok('첫날은 안 온다',q.d1===0);ok('아주 가끔 온다(열 번에 한두 번꼴)',q.rate>.12&&q.rate<.29,q.rate);ok('올 때는 낮에 한두 마리',q.c.join()==='0:1:true,0:2:true',q.c);ok('밤이 지나면 사라진다',q.after===0,q.after)}
await p.evaluate(()=>{G.AL.forEach(a=>G.aSpawn(a))});a=await al();ok('크기 등급 여덟 가지',a.length===8);ok('크기가 아주 다양하다(가장 큰 것이 가장 작은 것의 10배 넘게)',Math.max(...a.map(q=>q.s))/Math.min(...a.map(q=>q.s))>10,a.map(q=>q.s));ok('모양이 저마다 다르다',new Set(a.map(q=>q.k)).size===8);ok('큰 것이 더 튼튼하다',a[7].hp>a[0].hp*5,[a[0].hp,a[7].hp]);
await p.evaluate(()=>{G.S.t=10});await sim(60);a=await al();ok('기지 둘레에는 안 들어온다',a.every(q=>q.d>22),a.map(q=>q.d));ok('혼자 돌아다닌다',a.some(q=>q.st===0));ok('기지 안에 있으면 쫓지 않는다',a.every(q=>q.st===0));
// 나란히 세워 사진
await p.evaluate(()=>{G.S.t=15;Object.assign(G.P,{x:40,z:40,yaw:Math.PI,pitch:.06,in:false});G.AL.forEach((a,i)=>{const w=[-2.6,-1.9,-1.1,-.1,1.3,3.4,7.5,-13][i],d=7+a.s*7;Object.assign(a,{x:40+w,z:40+d,y:Math.PI,st:0,v:0,tx:40+w,tz:40+d,wt:99,dead:0,cd:99});a.b.visible=true;a.gy=0})});await p.evaluate(()=>{for(let i=0;i<20;i++)G.aliens(.001)});await p.waitForTimeout(1500);await shot('alien_1sizes.png');
// 쫓아와서 때린다
await p.evaluate(()=>{G.AL.forEach(a=>{a.x=300+a.i*30;a.z=300;a.tx=a.x;a.tz=a.z;a.gy=0;a.cd=0});const a=G.AL[3];Object.assign(G.P,{x:60,z:0,yaw:-Math.PI/2,pitch:0,in:false});Object.assign(a,{x:78,z:0,tx:78,tz:0});G.S.suit=100});await sim(1);ok('가까우면 알아챈다',(await al())[3].st===1);ok('처음 만나면 안내한다',await p.evaluate(()=>G.S.al)===1);await p.waitForTimeout(700);await shot('alien_2chase.png');
await sim(8);a=await al();const su=await p.evaluate(()=>G.S.suit);ok('다가와서 때리면 우주복이 깎인다',su<95&&Math.hypot(a[3].x-await p.evaluate(()=>G.P.x),a[3].z)<4,su);
// 광선총
await p.evaluate(()=>{const a=G.AL[3];G.P.x=60;G.P.z=0;Object.assign(a,{x:67,z:0,v:0,cd:99});G.P.yaw=-Math.PI/2;G.P.pitch=.02;G.S.kills=0});const hp=(await al())[3].hp;await p.keyboard.down('Shift');await p.waitForFunction(()=>G.shot&&G.shot.k==='alien',null,{timeout:20000}).catch(()=>{});ok('광선총이 맞는다',(await p.evaluate(()=>G.shot||{})).k==='alien',await p.evaluate(()=>G.shot));
await p.waitForFunction(()=>G.AL[3].dead>0,null,{timeout:40000}).catch(()=>{});await p.keyboard.up('Shift');a=await al();ok('여러 번 맞으면 쓰러진다',a[3].dead>0&&hp>=3,[hp,a[3]]);ok('잡은 수',await p.evaluate(()=>G.S.kills)===1);await p.waitForTimeout(500);await shot('alien_3fall.png');
await sim(40);ok('쓰러지면 다시 안 나타난다',await p.evaluate(()=>G.AL[3].off&&!G.AL[3].b.visible));await p.evaluate(()=>{G.AL.forEach(a=>G.aSpawn(a))});
// 탐사차: 안은 안전하고 작은 것은 치인다
await p.evaluate(()=>{G.AL.forEach(a=>{a.x=300+a.i*30;a.z=300;a.tx=a.x;a.tz=a.z});Object.assign(G.S.rv,{x:60,z:0,a:0});G.RI.act();G.S.suit=77;const a=G.AL[5];Object.assign(a,{x:66,z:1,st:1,cd:0})});await sim(4);ok('탐사차 안에서는 안 다친다',await p.evaluate(()=>G.S.suit)>=77);
await p.evaluate(()=>{G.AL.forEach(a=>{if(a.i)Object.assign(a,{x:300+a.i*30,z:300,tx:300+a.i*30,tz:300,st:0})});const a=G.AL[0];Object.assign(a,{x:G.S.rv.x+14,z:G.S.rv.z,tx:G.S.rv.x+14,tz:G.S.rv.z,wt:99,st:0,dead:0});G.S.rv.a=0;G.P.yaw=-Math.PI/2;G.keys.add('KeyW');for(let i=0;i<150;i++)G.drive(.02);G.keys.delete('KeyW')});ok('작은 것은 탐사차에 치인다',(await al())[0].dead>0);
// 밤과 큰 것
await p.evaluate(()=>{G.RI.act();G.S.t=19.4;const a=G.AL[7];Object.assign(G.P,{x:60,z:30,yaw:0,pitch:.2,in:false});Object.assign(a,{x:60,z:10,tx:60,tz:10,st:1,dead:0});a.b.visible=true});await sim(1.2);await p.waitForTimeout(900);await shot('alien_4big.png');
ok('옮기지 못한 글 없음',(await p.evaluate(()=>G.MISS)).length===0);ok('오류 없음',err.length===0,err);await b.close();s&&s.close();console.log(bad?'FAIL '+bad+'개':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
