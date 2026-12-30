// Red Sand 손에 든 총 크기 보기: 세 가지 총을 세로·가로 화면에서 쏘는 모습으로 찍고, 총이 단추에 가리는지·광선이 총구에서 조준점으로 가는지 본다
// 쓰는 법: OUT=폴더 TAG=이름 node tools/redsand/check/gsize.js  (U=실제 주소)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../../public'),O=(process.env.OUT||require('os').tmpdir())+'/',TAG=process.env.TAG||'gs';
let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x===undefined?'':JSON.stringify(x))};
(async()=>{let s;const U=process.env.U||'http://localhost:8157/redsand/';if(!process.env.U)s=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';try{const b=fs.readFileSync(root+p);r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'image/webp'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(8157);
const b=await chromium.launch();
for(const[nm,vw,mob]of[['tall',{width:390,height:844},true],['wide',{width:844,height:390},true]]){
 const c=await b.newContext({locale:'ko-KR',viewport:vw,hasTouch:mob,isMobile:mob,deviceScaleFactor:2}),p=await c.newPage(),err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));await c.route('https://recordish.com/**',r=>r.abort());
 await p.goto(U+'?q=fix&t='+Date.now(),{waitUntil:'domcontentloaded'});await p.waitForTimeout(1500);
 await p.evaluate(()=>{G.start(false);G.S.t=11;G.S.guns=[1,1,1];G.S.gun=1;Object.assign(G.P,{x:20,z:14,yaw:.6,pitch:-.06,in:false})});await p.waitForTimeout(2500);
 for(let i=0;i<3;i++){await p.evaluate(i=>{G.S.gw=i},i);await p.waitForTimeout(1200);
  // 총이 화면에서 차지하는 네모(총 몸통만, 팔은 뺌)와 단추 네모
  const o=await p.evaluate(()=>{const T=THREE,g=G.GN.gs[G.gun].o,bx=new T.Box3().setFromObject(g),cam=G.GN.r.parent,W=innerWidth,H=innerHeight;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;if(cam)for(let i=0;i<8;i++){const v=new T.Vector3(i&1?bx.max.x:bx.min.x,i&2?bx.max.y:bx.min.y,i&4?bx.max.z:bx.min.z).project(cam),x=(v.x+1)/2*W,y=(1-v.y)/2*H;x0=Math.min(x0,x);x1=Math.max(x1,x);y0=Math.min(y0,y);y1=Math.max(y1,y)}
   const m=new T.Vector3();G.GN.muz(m);const mp=cam?m.clone().project(cam):null,r=q=>{const e=document.querySelector(q),b=e.getBoundingClientRect();return b.width?[b.left,b.top,b.right,b.bottom].map(Math.round):null};
   return{cam:!!cam,gun:[x0,y0,x1,y1].map(Math.round),muz:mp&&[Math.round((mp.x+1)/2*W),Math.round((1-mp.y)/2*H)],fire:r('#fire'),gsw:r('#gsw'),act:r('#act'),joy:r('#joy'),sc:G.GN.r.scale.x}});
  console.log(nm,i,JSON.stringify(o));
  if(o.cam){const hit=(a,b)=>a&&b&&a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];ok(nm+' 총'+(i+1)+' 총구가 발사·바꾸기 단추 밖',!['fire','gsw'].some(k=>o[k]&&o.muz[0]>o[k][0]&&o.muz[0]<o[k][2]&&o.muz[1]>o[k][1]&&o.muz[1]<o[k][3]),o.muz)}
  await p.screenshot({path:O+TAG+'_'+nm+'_'+(i+1)+'_hold.png',timeout:60000});
  await p.keyboard.down('Shift');await p.waitForFunction(i=>G.shot&&G.shot.g===i,i,{timeout:15000});await p.waitForTimeout(i===1?60:250);await p.screenshot({path:O+TAG+'_'+nm+'_'+(i+1)+'_fire.png',timeout:60000});await p.keyboard.up('Shift');
  const q=await p.evaluate(()=>G.shot);ok(nm+' 총'+(i+1)+' 쏜다',q&&q.g===i&&!!q.k,q);await p.waitForTimeout(900)}
 ok(nm+' 오류 없음',err.length===0,err);await c.close()}
await b.close();s&&s.close();console.log(bad?'FAIL '+bad+'개':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
