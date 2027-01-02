// Red Sand 탐사차 시험: 타고 달리고 꺾고 막히고 내리고, 배터리·저장·밤 충전이 맞는지 본다
// 쓰는 법: node tools/redsand/check/rover.js  (U=실제 주소, 사진은 OUT 폴더에 rover_*.png)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../../public'),O=(process.env.OUT||require('os').tmpdir())+'/';
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
(async()=>{let s;const U=process.env.U||'http://localhost:8153/redsand/';if(!process.env.U)s=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';try{const b=fs.readFileSync(root+p);r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'image/webp'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(8153);
const b=await chromium.launch(),c=await b.newContext({locale:'ko-KR',viewport:{width:390,height:844},hasTouch:true,isMobile:true}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));p.on('console',m=>m.type()==='error'&&/THREE|shader/i.test(m.text())&&err.push(m.text().slice(0,300)));await c.route('https://recordish.com/**',r=>r.abort());
await p.goto(U+'?q=fix&t='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);await p.tap('#bNew');await p.waitForTimeout(900);
const st=()=>p.evaluate(()=>({x:+G.S.rv.x.toFixed(2),z:+G.S.rv.z.toFixed(2),a:+G.S.rv.a.toFixed(3),c:+G.S.rv.c.toFixed(1),v:+G.RV.v.toFixed(2),rv:G.P.rv,in:G.P.in,px:+G.P.x.toFixed(2),pz:+G.P.z.toFixed(2),suit:+G.S.suit.toFixed(1)})),shot=n=>p.screenshot({path:O+n,timeout:60000}),
 key=async(ks,ms)=>{for(const k of ks)await p.keyboard.down(k);await p.waitForTimeout(ms);for(const k of ks)await p.keyboard.up(k)},put=(x,z,a)=>p.evaluate(([x,z,a])=>{Object.assign(G.S.rv,{x,z,a});G.RV.v=0;if(G.P.rv)G.P.yaw=a-Math.PI/2},[x,z,a]);sim=(ks,sec)=>p.evaluate(([ks,sec])=>{ks.forEach(k=>G.keys.add(k));for(let i=0;i<sec*50;i++)G.drive(.02);ks.forEach(k=>G.keys.delete(k))},[ks,sec]);let q,w; // sim: 화면 속도와 상관없이 정해진 시간만큼 몬다
await p.evaluate(()=>{G.S.t=10;Object.assign(G.P,{x:14.5,z:-7,yaw:.75,pitch:-.05,in:false})});await p.waitForTimeout(600);await shot('rover_1out.png');
await p.evaluate(()=>{G.P.x=9;G.P.z=-9.8;G.P.yaw=0});await p.waitForTimeout(500);ok('타기 안내',/배터리 100%/.test(await p.textContent('#tip'))&&/타기/.test(await p.textContent('#act')),await p.textContent('#tip'));
await p.evaluate(()=>G.S.suit=50);await p.tap('#act');await p.waitForTimeout(900);q=await st();ok('탔다',q.rv&&!q.in);await shot('rover_2cab.png');
ok('배터리 계기·내리기 단추',await p.isVisible('#batg')&&!await p.isVisible('#suitg')&&!await p.isVisible('#tip')&&/내리기/.test(await p.textContent('#act')));
await put(20,-20,0);await sim(['KeyW'],3);w=await st();ok('앞(+x)으로 달린다',w.x>40&&Math.abs(w.z+20)<3&&w.v>10,w);ok('배터리가 준다',w.c<99);ok('우주복이 줄지 않는다',w.suit>50,w.suit);
await sim([],2);ok('손을 떼면 선다',Math.abs((await st()).v)<.05);
q=await st();await sim(['KeyS'],2);w=await st();ok('뒤로 간다',w.x<q.x-3,[q.x,w.x]);await sim([],1);
await put(20,-20,0);await sim(['KeyW','KeyD'],3);w=await st();ok('오른쪽으로 꺾인다',w.a<-.5&&w.z>-18,w);await p.waitForTimeout(400);await shot('rover_4turn.png');await sim([],2);
await put(20,-20,0);await key(['KeyW'],1500);w=await st();ok('실제 자판으로도 달린다',w.x>20.5,w.x);await sim([],2);
await put(9,-13,.4);await sim(['KeyW'],4);w=await st();ok('처음 자리에서 앞이 트여 있다',Math.hypot(w.x-9,w.z+13)>20,w);
// 조이스틱
{await p.waitForTimeout(1500);const d=await c.newCDPSession(p),t=(type,x,y)=>d.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]});await put(20,-20,0);q=await st();await t('touchStart',86,744);await t('touchMove',70,700);await p.waitForTimeout(2200);await t('touchEnd');w=await st();ok('조이스틱으로 앞·왼쪽',w.x>q.x+1&&w.a>.03,w)}
// 부딪침: 기지·바위·터널
await p.waitForTimeout(1200);await put(16,0,Math.PI);await p.evaluate(()=>G.S.dust=[0,0,0]);await sim(['KeyW'],5);w=await st();ok('기지에 막힌다',Math.hypot(w.x-1.3,w.z)>9.6&&w.v<3,w);
{const o=await p.evaluate(()=>G.RB.filter(o=>Math.hypot(o[0],o[1])>40&&o[2]>1).sort((a,b)=>b[2]-a[2])[0]);await put(o[0]-9,o[1],0);await sim(['KeyW'],4);w=await st();ok('바위에 막힌다',Math.hypot(w.x+1.3*Math.cos(w.a)-o[0],w.z-1.3*Math.sin(w.a)-o[1])>=o[2]+1.3,[w,o])}
await put(0,24,Math.PI/2);await sim(['KeyW'],5);w=await st();ok('터널 문 앞을 비워 둔다',w.z>16.5&&w.z<19&&w.v<2,w);
// 배터리 0
await put(20,-20,0);await p.evaluate(()=>G.S.rv.c=0);await sim(['KeyW'],3);w=await st();ok('배터리 0이면 천천히',w.v>.5&&w.v<=1.81,w.v);ok('배터리 안내',/배터리가 떨어졌다/.test(await p.textContent('#toast')));
// 내리기·저장
await p.evaluate(()=>G.S.rv.c=40);await p.tap('#act');await p.waitForTimeout(500);w=await st();ok('내렸다',!w.rv&&Math.hypot(w.px-w.x,w.pz-w.z)>1.8,w);await shot('rover_5exit.png');
ok('저장됨',await p.evaluate(()=>{const s=JSON.parse(localStorage.redsand_v1);return Math.abs(s.rv.x-G.S.rv.x)<.1&&s.rv.c>39}));
q=await p.evaluate(()=>[G.P.x,G.P.z]);await key(['KeyW'],800);w=await p.evaluate(()=>[G.P.x,G.P.z]);ok('내려서 걷는다',Math.hypot(q[0]-w[0],q[1]-w[1])>.3);
await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(1200);q=await p.evaluate(()=>JSON.parse(localStorage.redsand_v1).rv);await p.tap('#bCont');await p.waitForTimeout(600);w=await st();ok('이어하면 그 자리에 있다',Math.abs(w.x-q.x)<.1&&w.in&&!w.rv,w);
// 잃어버리지 않게: 멀리 두고 끄거나 탄 채 끄면 기지 옆으로, 밖에서는 어디 있는지 보인다
await p.evaluate(()=>{Object.assign(G.S.rv,{x:300,z:200});G.keep();G.start(true)});w=await st();ok('멀리 두고 껐다 켜면 기지 옆에 있다',w.x===9&&w.z===-13,w);
await p.evaluate(()=>{Object.assign(G.S.rv,{x:30,z:-30});G.RI.act();G.keep();G.start(true)});w=await st();ok('탄 채 껐다 켜도 기지 옆에 있다',w.x===9&&w.z===-13&&!w.rv,w);
{const M=()=>p.evaluate(()=>{const d=[...document.querySelectorAll('.mk')].find(d=>/탐사차/.test(d.textContent)),r=d&&d.getBoundingClientRect();return d&&d.style.display==='block'?{t:d.textContent,l:r.left,r:r.right}:null});
 await p.evaluate(()=>{G.S.t=10;Object.assign(G.S.rv,{x:45,z:-45});Object.assign(G.P,{x:20,z:-20,yaw:-Math.PI/4,pitch:0,in:false})});await p.waitForTimeout(700);w=await M();ok('탐사차 쪽에 거리가 뜬다',w&&/^탐사차 \d+m$/.test(w.t),w);await shot('rover_8mark.png');
 await p.evaluate(()=>{G.P.yaw=Math.PI*.75});await p.waitForFunction(()=>[...document.querySelectorAll('.mk')].some(d=>/[◀▶]/.test(d.textContent)),null,{timeout:9000}).catch(()=>{});w=await M();ok('등지면 화면 가장자리에 화살표',w&&/[◀▶]/.test(w.t)&&w.l>=0&&w.r<=390,w);await shot('rover_9edge.png');
 await p.evaluate(()=>{Object.assign(G.P,{x:0,z:0,in:true})});await p.waitForTimeout(500);ok('기지 안에서는 안 뜬다',!await M())}
// 옛 저장(rv 없음)
await p.evaluate(()=>{const s=JSON.parse(localStorage.redsand_v1);delete s.rv;localStorage.redsand_v1=JSON.stringify(s);G.start(true)});w=await st();ok('옛 저장도 열린다',w.x===9&&w.z===-13&&w.c===100);
// 밤: 탄 채로 쓰러지면 침대에서 깨고 충전된다
await p.evaluate(()=>{G.S.rv.c=10;G.RI.act();G.endSol(true)});w=await st();ok('탄 채 밤이 되면 기지에서 깨고 충전',!w.rv&&w.in&&w.c===70&&/탐사차 배터리 \+60/.test(await p.innerText('#mNight')),w);await p.tap('#bDay');
// 밤·폭풍 모습
await p.evaluate(()=>{G.S.t=21;G.S.storm=false;G.S.ev=null;G.P.in=false;Object.assign(G.S.rv,{x:20,z:-20,a:.6});G.RI.act()});await p.waitForTimeout(1500);await shot('rover_6night.png');
await p.evaluate(()=>{G.S.t=12;G.S.storm=true});await p.waitForTimeout(4000);await shot('rover_7storm.png');
await p.evaluate(()=>{G.S.storm=false});
await p.evaluate(()=>{G.S.t=18.3;G.RI.act();Object.assign(G.P,{x:27,z:-15,yaw:.9,pitch:-.08});G.S.rv.a=.3});await p.waitForTimeout(1500);await shot('rover_9dusk.png');
{const c2=await b.newContext({viewport:{width:844,height:390},locale:'en-US'}),w=await c2.newPage();w.on('pageerror',e=>err.push(e.message.slice(0,200)));await c2.route('https://recordish.com/**',r=>r.abort());await w.goto(U+'?q=fix',{waitUntil:'domcontentloaded'});await w.waitForTimeout(1200);await w.evaluate(()=>{G.start(false);G.S.t=11;Object.assign(G.S.rv,{x:20,z:-20,a:.4});G.RI.act();G.P.yaw+=.25});await w.waitForTimeout(2500);await w.screenshot({path:O+'rover_8wide.png',timeout:60000});await c2.close()}
ok('옮기지 못한 글 없음',(await p.evaluate(()=>G.MISS)).length===0);ok('오류 없음',err.length===0,err);await b.close();s&&s.close();console.log(bad?'FAIL '+bad+'개':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
