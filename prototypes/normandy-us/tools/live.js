// 진짜 버튼을 눌러 시작부터 끝까지: 오류, 사망과 다시하기, 키 입력
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});const p=await b.newPage({viewport:{width:320,height:180}});let e=0;p.on('pageerror',x=>{e++;console.log('오류',x.stack.slice(0,400))});p.on('requestfailed',r=>console.log('실패',r.url().slice(0,80)));let net=0;p.on('request',r=>{if(/^http/.test(r.url()))net++});
await p.goto('file:///tmp/claude-0/s/039921468173/scratchpad/us/omaha.html?q=low');await p.waitForFunction('window.__g&&__g.G.ready',null,{timeout:70000});await p.click('#go');await p.waitForTimeout(800);console.log('시작',await p.evaluate('__g.G.ph'));
const r=await p.evaluate(`(()=>{const g=__g,G=g.G;G.hold=1;const o=[];const run=c=>{let s=0;while(!c()&&s<150){g.step(1/30);s+=1/30}return +s.toFixed(1)};
G.auto=1;o.push(['자동 완주(무적 아님)',run(()=>G.ph==='end'),document.getElementById('ttl').textContent,G.kills]);
g.begin();G.auto=0;G.key={};let t=run(()=>!g.boats[0]||g.boats[0].open);G.key={KeyW:1};o.push(['문 열림',t,'걷기만',run(()=>G.ph==='end'),document.getElementById('ttl').textContent,Math.round(G.pl.z)]);
G.key={};for(let i=0;i<4;i++){g.begin();G.auto=1;G.pl.dead=0;const s=run(()=>G.ph==='end');const zz=[];o.push([document.getElementById('ttl').textContent,s,Math.round(G.pl.z),G.kills]);}
return o})()`);console.log(JSON.stringify(r),'오류',e,'외부 요청',net);await b.close()})()
