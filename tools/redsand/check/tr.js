// Red Sand 언어 시험: 기기 언어별로 맞는 언어가 뜨는지, 옮기지 못한 글(G.MISS)이 없는지, 행동 단추 글이 넘치지 않는지, 설정에서 언어를 바꿀 수 있는지 본다
// 나눠서 돌리기: LOC=th,sv PORT=8151 node … (LOC=wide 는 가로 화면만)
// 쓰는 법: node tools/redsand/check/tr.js  (사진은 OUT 폴더, 없으면 임시 폴더에 tr_<언어>_*.png)
const {chromium}=require('playwright'),http=require('http'),fs=require('fs'),path=require('path');const root=path.join(__dirname,'../../../public'),O=(process.env.OUT||require('os').tmpdir())+'/';
const src=fs.readFileSync(root+'/redsand/index.html','utf8'),lit=[];
// 통째로 화면에 나가는 글: toast('…')·gShow('…')·tr('…')와 사건·결말·기록·시작 안내·박힌 글 줄
for(const m of src.matchAll(/(?:toast|gShow|tr)\((?:gLast=)?'([^']*[가-힣][^']*)'\)/g))lit.push(m[1]);
for(const l of src.split('\n'))if(/^const EV=|^ (leak|short|meteor|find|devil):|^const END=|^ o2:\[|^const LG=|clearTimeout\(introT\)|^const PT=|^ \['#bOut'/.test(l))for(const m of l.matchAll(/'([^']*[가-힣][^']*)'/g))lit.push(m[1]);
const PORT=+process.env.PORT||8146,LOC=process.env.LOC?process.env.LOC.split(','):null;let bad=0;const ok=(n,v,x)=>{if(!v)bad++;console.log(v?'ok  ':'FAIL',n,x===undefined?'':x)};
(async()=>{const s=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';try{const b=fs.readFileSync(root+p);r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':p.endsWith('html')?'text/html':'image/webp'});r.end(b)}catch(e){r.writeHead(404);r.end()}}).listen(PORT);
const b=await chromium.launch();
for(const[locale,want]of[['nl-NL','en'],['en-US','en'],['ko-KR','ko'],['ja-JP','ja'],['es-MX','es'],['pt-PT','pt'],['id-ID','id'],['de-DE','de'],['it-IT','it'],['th-TH','th'],['sv-SE','sv'],['fr-FR','fr'],['vi-VN','vi']]){if(LOC&&!LOC.includes(want))continue;
 const c=await b.newContext({locale,viewport:{width:390,height:844},hasTouch:true,isMobile:true});const p=await c.newPage();const err=[];p.on('pageerror',e=>err.push(e.message.slice(0,200)));await c.route('https://recordish.com/**',r=>r.abort());
 await p.goto('http://localhost:'+PORT+'/redsand/?q=fix',{waitUntil:'domcontentloaded'});await p.waitForTimeout(1000);
 ok(locale+' → '+want,await p.evaluate(()=>G.LANG)===want&&await p.evaluate(()=>document.documentElement.lang)===want);
 if(locale==='nl-NL'){await c.close();continue}
 ok(want+' 첫 화면 언어 단추(흰 바탕·국기)',await p.evaluate(()=>{const b=document.querySelector('#tLang'),r=b.getBoundingClientRect(),g=document.querySelector('#gear').getBoundingClientRect();return getComputedStyle(b).backgroundColor==='rgb(255, 255, 255)'&&!!b.querySelector('svg.language-flag')&&r.width>60&&r.right<=g.left&&r.left>=0&&getComputedStyle(document.querySelector('#bLang')).backgroundColor==='rgb(255, 255, 255)'}));
 if(want==='de'){await p.tap('#tLang');ok('첫 화면에서 언어 창이 열리고 고르면 바뀐다',!!await p.$('.dialog-backdrop'));await p.tap('.language-list button[data-v="fr"]');ok('첫 화면에서 고르기',await p.evaluate(()=>G.LANG)==='fr'&&/Français/.test(await p.textContent('#tLang')));await p.tap('#tLang');await p.tap('.language-list button[data-v=""]')}
 await p.screenshot({path:O+'tr_'+want+'_1start.png',timeout:40000});
 const res=await p.evaluate(lit=>{const T=G.tr,S=()=>G.S,acts=new Set(),han=[];lit.forEach(T);
  const sweep=()=>{G.IT.forEach(o=>{const l=o.look();if(l){T(l[0]);if(l[1]){T(l[1]);acts.add(l[1])}}});const g=G.goal();g&&T(g[0])};
  const act=skip=>G.IT.forEach(o=>{const l=o.look();if(!l||!l[1]||skip.includes(l[1]))return;o.act();G.run();G.close()});
  const evs=()=>['leak','short','meteor','find','devil'].forEach(k=>{S().ev={k,x:30,z:30,on:true,done:false,at:0};sweep()});
  const cf=[s=>{},s=>{s.did={0:1}},s=>{s.did={0:1};s.plots=[1,1,1,1]},s=>{s.did={0:1,7:1};s.plots=[1,1,1,1]},s=>{s.did={0:1,7:1,9:1};s.plots=[1,1,1,1]},
   s=>{s.sol=3;s.dust=[.5,.5,.5];s.plots=[1,3,5,0];s.water=3},s=>{s.sol=3;s.plots=[5,5,5,5];s.pow=2;s.parts=3},s=>{s.sol=3;s.parts=1;s.plots=[2,2,2,2]},
   s=>{s.sol=5;s.ant=true;s.crates=[0,0,0,0,0,0];s.logs=[1,1,1,1,1];s.plots=[2,2,2,2];s.dust=[0,0,0]},s=>{s.sol=4;s.t=20},s=>{s.sol=6;s.logs=[1,0,0,0,0];s.ant=true;s.plots=[2,2,2,2];s.dust=[.6,0,0]},s=>{s.sol=6;s.logs=[1,0,0,0,0];s.ant=true;s.plots=[2,2,2,2];s.dust=[0,0,0]}];
  for(const f of cf){G.start(false);f(S());sweep();evs();S().ev=null}
  // 행동(자기·기록 보기는 창이 뜨므로 따로)
  for(const f of[s=>{s.dust=[.5,.5,.5];s.parts=3},s=>{s.plots=[5,5,5,5];s.water=40;s.food=10},s=>{s.ev={k:'leak',on:true,done:false}},s=>{s.ev={k:'short',on:true,done:false}},
   s=>{s.ev={k:'meteor',x:30,z:30,on:true,done:false}},s=>{s.ev={k:'find',x:30,z:30,on:true,done:false};s.water=10;s.food=50},s=>{s.ev={k:'find',x:30,z:30,on:true,done:false};s.water=90;s.food=50}]){G.start(false);f(S());act(['자기','보기'])}
  const log=G.IT.find(o=>(o.look()||[])[0]==='기지 기록 장치');for(const[a,b2,c2]of[[0,0,0],[1,0,1],[0,1,0],[1,1,1]]){G.start(false);S().storm=!!a;S().stormNext=!!b2;S().ant=!!c2;log.act();han.push(document.querySelector('#mLog').innerText);G.close()}
  // 하루 끝
  const R=Math.random;
  for(const[forced,ev,rnd]of[[true,'leak',0],[false,'short',0],[false,null,.99],[true,null,.99]]){G.start(false);const s=S();s.sol=3;s.storm=rnd===0;s.stormNext=rnd===0;s.pow=rnd===0?0:60;s.plots=[4,1,0,0];s.ev=ev?{k:ev,on:true,done:false}:null;Math.random=()=>rnd;G.endSol(forced);Math.random=R;han.push(document.querySelector('#mNight').innerText);G.close()}
  G.start(false);S().sol=3;S().storm=false;S().stormNext=true;Math.random=()=>.99;G.endSol(false);Math.random=R;han.push(document.querySelector('#mNight').innerText);G.close();
  // 결말 7개
  for(const[w,why,stay,ant,logs]of[[1,'',0,0,0],[1,'',0,1,0],[1,'',0,1,1],[1,'',1,1,1],[0,'산소가'],[0,'물이'],[0,'식량이']]){G.start(false);S().ant=!!ant;S().logs=logs?[1,1,1,1,1]:[0,0,0,0,0];G.finish(!!w,why,!!stay);han.push(document.querySelector('#mEnd').innerText);G.close()}
  localStorage.removeItem('redsand_end');
  // 행동 단추 글 너비
  const ab=document.querySelector('#act'),wide=[];ab.style.display='flex';for(const k of acts){ab.innerHTML='<span><svg viewBox="0 0 24 24"></svg><i style="font-style:normal">'+T(k)+'</i></span>';const w=ab.querySelector('i').getBoundingClientRect().width;if(w>70)wide.push(T(k)+' '+Math.round(w))}ab.style.display='none';
  return{miss:G.MISS,wide,acts:acts.size,han:han.join('\n')}},lit);
 ok(want+' 옮기지 못한 글 없음',res.miss.length===0,res.miss.slice(0,8));ok(want+' 행동 단추 글 안 넘침('+res.acts+'개)',res.wide.length===0,res.wide);
 if(want!=='ko')ok(want+' 창에 한글 없음',!/[가-힣]/.test(res.han),(res.han.match(/[^\n]*[가-힣][^\n]*/g)||[]).slice(0,4));
 // 게임 화면: 계기·임무판·행동 단추
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(900);await p.tap('#bNew');await p.waitForTimeout(700);
 await p.evaluate(()=>{const it=G.IT[0];G.P.in=false;G.P.x=it.x;G.P.z=it.z+2.2;G.P.yaw=0;G.S.dust=[.5,.5,.5]});await p.waitForTimeout(700);
 const hud=await p.evaluate(()=>['#tl','#tr','#gs','#goal','#tip','#act','#home'].map(q=>document.querySelector(q).innerText.replace(/\s+/g,' ')).join(' | '));
 if(want!=='ko')ok(want+' 게임 화면에 한글 없음',!/[가-힣]/.test(hud),hud);else console.log('    ',hud);
 const box=await p.evaluate(()=>['#act','#gs>div','#goal','#tr','#tl'].map(q=>{const r=document.querySelector(q).getBoundingClientRect();return q+' '+Math.round(r.width)+'x'+Math.round(r.height)}).join(', '));console.log('    크기',box);
 ok(want+' 위 두 알림이 안 겹침',await p.evaluate(()=>document.querySelector('#tl').getBoundingClientRect().right<document.querySelector('#tr').getBoundingClientRect().left));
 await p.screenshot({path:O+'tr_'+want+'_2game.png',timeout:40000});
 // 조이스틱은 동그라미 둘레만: 왼쪽 아래라도 동그라미 밖을 끌면 걷지 않고 둘러본다
 {const d=await c.newCDPSession(p),t=(type,x,y)=>d.send('Input.dispatchTouchEvent',{type,touchPoints:type=='touchEnd'?[]:[{x,y}]}),go=async(x,y)=>{const a=await p.evaluate(()=>[G.P.x,G.P.z,G.P.yaw]);await t('touchStart',x,y);for(let i=1;i<6;i++){await t('touchMove',x+i*6,y-i*9);await p.waitForTimeout(80)}await p.waitForTimeout(500);await t('touchEnd');const z=await p.evaluate(()=>[G.P.x,G.P.z,G.P.yaw]);return[Math.hypot(z[0]-a[0],z[1]-a[1]),Math.abs(z[2]-a[2])]};
  const o=await go(170,560),o2=await go(40,480),i=await go(86,744),e=await go(150,790);ok(want+' 조이스틱 밖은 둘러보기만',o[0]<.01&&o[1]>.05&&o2[0]<.01&&o2[1]>.05,[o,o2].join(' / '));ok(want+' 조이스틱 안·가장자리는 걷기',i[0]>.5&&i[1]<.001&&e[0]>.5,[i,e].join(' / '))}
 // 설정(화면 전체)과 언어 창
 await p.tap('#gear2');await p.waitForTimeout(400);const r=await p.evaluate(()=>{const r=document.querySelector('#mSet>div').getBoundingClientRect();return[r.width,r.height,innerWidth,innerHeight]});ok(want+' 설정이 화면 전체',r[0]===r[2]&&r[1]===r[3],r);
 ok(want+' 맨 아래 줄',/^Red Sand BETA 0\.\d+ · (Studio Safehouse|스튜디오 세이프하우스)$/.test(await p.textContent('#ver')),await p.textContent('#ver'));
 await p.screenshot({path:O+'tr_'+want+'_3set.png',timeout:40000});
 await p.tap('#bLang');await p.waitForTimeout(300);const rows=await p.$$eval('.language-list button',l=>l.map(b=>b.innerText.replace(/\s+/g,' ').trim()));
 ok(want+' 언어 창 열세 줄·지금 것 ✓',rows.length===13&&rows[0].includes('✓')&&/English.*Español.*Français.*Português.*Bahasa Indonesia.*Deutsch.*日本語.*Tiếng Việt.*한국어.*ไทย.*Italiano.*Svenska/.test(rows.join(' ')),rows.join(' / '));await p.screenshot({path:O+'tr_'+want+'_4lang.png',timeout:40000});
 await p.keyboard.press('Escape');ok(want+' Esc로 언어 창만 닫힘',!await p.$('.dialog-backdrop')&&await p.isVisible('#mSet'));
 await p.tap('#bLang');await p.touchscreen.tap(20,20);await p.waitForTimeout(200);ok(want+' 바깥을 눌러 닫힘',!await p.$('.dialog-backdrop'));
 await p.tap('#bLang');await p.tap('.dialog-actions button');ok(want+' 취소로 닫힘',!await p.$('.dialog-backdrop'));
 const to=want==='ja'?'es':'ja';await p.tap('#bLang');await p.tap('.language-list button[data-v="'+to+'"]');await p.waitForTimeout(300);
 ok(want+' → '+to+' 고르기',await p.evaluate(()=>G.LANG)===to&&(await p.textContent('#mSet h1'))===(to==='ja'?'設定':'Ajustes')&&(await p.textContent('#bLang')).includes(to==='ja'?'日本語':'Español'));
 await p.tap('#bSetX');await p.waitForTimeout(500);ok(want+' 닫으면 게임으로·계기도 바뀜',await p.isVisible('#gear2')&&(await p.textContent('#l0')).includes(to==='ja'?'酸素':'Oxígeno'));
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800);ok(want+' 고른 언어가 남음',await p.evaluate(()=>G.LANG)===to);
 // 저장이 있으면 이어하기가 큰 첫 단추, 새로 시작은 두 번 눌러야 한다
 await p.evaluate(()=>{localStorage.redsand_v1=JSON.stringify({sol:3,plots:[2,0,0,0]})});await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800);
 const bb=await p.evaluate(()=>['#bCont','#bNew'].map(q=>{const r=document.querySelector(q).getBoundingClientRect();return[r.top,r.height]}));ok(want+' 이어하기가 위·더 큼',bb[0][0]<bb[1][0]&&bb[0][1]>bb[1][1],bb.join(' / '));if(want==='en')await p.screenshot({path:O+'tr_start_save.png',timeout:40000});
 await p.tap('#bNew');await p.waitForTimeout(300);ok(want+' 새로 시작 한 번으로는 안 지움',await p.isVisible('#mStart')&&await p.evaluate(()=>JSON.parse(localStorage.redsand_v1).sol===3&&G.MISS.length===0),await p.textContent('#bNew'));
 await p.tap('#bCont');await p.waitForTimeout(500);ok(want+' 이어하기로 감자 그대로',await p.evaluate(()=>G.S.sol===3&&G.S.plots[0]===2));
 await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800);await p.tap('#bNew');await p.tap('#bNew');await p.waitForTimeout(500);ok(want+' 두 번 누르면 새로 시작',await p.evaluate(()=>G.S.sol===1)&&!await p.isVisible('#mStart'));
 await p.evaluate(()=>localStorage.removeItem('redsand_v1'));await p.reload({waitUntil:'domcontentloaded'});await p.waitForTimeout(800);
 await p.tap('#gear');await p.tap('#bLang');await p.tap('.language-list button[data-v=""]');await p.waitForTimeout(200);ok(want+' 기기 언어 따르기로 돌아옴',await p.evaluate(()=>G.LANG)===want&&await p.isVisible('#mStart'));
 ok(want+' 오류 없음',err.length===0,err);await c.close()}
// 가로 화면·마우스: 설정 전체 화면, Esc로 닫기
if(!LOC||LOC.includes('wide')){const c=await b.newContext({locale:'es-ES',viewport:{width:844,height:390}});const p=await c.newPage();await c.route('https://recordish.com/**',r=>r.abort());await p.goto('http://localhost:'+PORT+'/redsand/?q=fix',{waitUntil:'domcontentloaded'});await p.waitForTimeout(900);
 await p.screenshot({path:O+'tr_wide_1start.png',timeout:40000});await p.click('#bNew');await p.waitForTimeout(900);await p.evaluate(()=>{const it=G.IT[0];G.P.in=false;G.P.x=it.x;G.P.z=it.z+2.2;G.P.yaw=0;G.S.dust=[.5,.5,.5]});await p.waitForTimeout(600);await p.screenshot({path:O+'tr_wide_2game.png',timeout:40000});
 await p.click('#gear2');await p.waitForTimeout(300);await p.screenshot({path:O+'tr_wide_3set.png',timeout:40000});await p.click('#bLang');await p.click('.language-list button[data-v="en"]');ok('마우스로 언어 고르기',await p.evaluate(()=>G.LANG)==='en');
 await p.keyboard.press('Escape');await p.waitForTimeout(300);ok('Esc로 설정 닫힘',!await p.isVisible('#mSet')&&await p.isVisible('#gear2'));await c.close()}
await b.close();s.close();console.log(bad?'FAIL '+bad+'개':'모두 통과');process.exit(bad?1:0)})().catch(e=>{console.log('FAIL',e.message.slice(0,400));process.exit(1)});
