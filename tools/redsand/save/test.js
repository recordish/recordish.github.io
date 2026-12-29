const {chromium}=require('playwright'),fs=require('fs'),http=require('http'),path=require('path');
const root=path.join(__dirname,'../../../public');
(async()=>{
 const srv=http.createServer((q,r)=>{let p=q.url.split('?')[0];if(p.endsWith('/'))p+='index.html';let b;try{b=fs.readFileSync(root+p)}catch(e){r.writeHead(404);return r.end()}
  if(p==='/redsand/index.html')b=b.toString().replace(/GID='[^']*'/,q.url.includes('noid')?"GID=''":"GID='test'");r.writeHead(200,{'content-type':p.endsWith('js')?'text/javascript':'text/html'});r.end(b)}).listen(8123);
 const br=await chromium.launch();let db={},down=false,log=[];
 const mk=async(ua,q='')=>{const c=await br.newContext({locale:'ko-KR',viewport:{width:390,height:844},deviceScaleFactor:1,...(ua?{userAgent:ua}:{})});await c.addInitScript(()=>{const r=requestAnimationFrame.bind(window);let n=0;window.requestAnimationFrame=f=>n++<2?r(f):0});const p=await c.newPage();p.setDefaultTimeout(15000);p.on('pageerror',e=>console.log('ERR',e.message));
  await c.route('**/gsi/client*',r=>r.fulfill({contentType:'text/javascript',body:"window.google={accounts:{id:{initialize(o){window.CB=o.callback},disableAutoSelect(){},renderButton(e){e.innerHTML='<div style=\"border:1px solid #747775;border-radius:20px;height:40px;width:240px;line-height:38px;background:#fff;font-size:14px\">Google 계정으로 로그인</div>'}}}}"}));
  await c.route('**/redsand-save.*/**',async r=>{const q=r.request(),h={'access-control-allow-origin':'*','access-control-allow-headers':'*','access-control-allow-methods':'*'};if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:h});if(down)return r.abort();
   const j=(o,s=200)=>r.fulfill({status:s,headers:h,contentType:'application/json',body:JSON.stringify(o)});
   if(q.url().endsWith('/login')){const u=JSON.parse(q.postData()).credential;return j({tok:u+'.9.x',data:db[u]||null})}
   const u=(q.headers().authorization||'').slice(7).split('.')[0];if(u==='bad')return j({},401);log.push(q.method());if(q.method()==='GET')return j({data:db[u]||null});if(q.method()==='DELETE'){delete db[u];return j({ok:1})}db[u]=JSON.parse(q.postData());j({ok:1})});
  p.go=async()=>{await p.goto('http://localhost:8123/redsand/'+q);await p.waitForTimeout(700)};p.set=()=>p.click('#gear');await p.go();return p};
 const ok=(n,v)=>console.log(v?'ok  ':'FAIL',n);
 const set=(p,sol,at,ends=[])=>p.evaluate(([s,a,e])=>{localStorage.redsand_v1=JSON.stringify({sol:s});localStorage.redsand_at=a;localStorage.redsand_end=JSON.stringify(e)},[sol,at,ends]);
 const login=async(p,u)=>{await p.evaluate(u=>CB({credential:u}),u);await p.waitForTimeout(300)};
 const sol=p=>p.evaluate(()=>JSON.parse(localStorage.redsand_v1||'null')?.sol),ends=p=>p.evaluate(()=>localStorage.redsand_end||'');
 let n=await mk(null,'?noid');await n.set();ok('ID 없으면 안 보임',!await n.isVisible('#gBox'));
 let k=await mk('Mozilla/5.0 (Linux; Android 14) Chrome/120 Mobile KAKAOTALK 10.0');await k.set();ok('카톡 안내',(await k.textContent('#gMsg')).includes('크롬')&&!await k.isVisible('#gBtn'));
 let a=await mk();ok('설정 전에는 안 보임',!await a.isVisible('#gBox'));await a.set();ok('단추 보임',await a.isVisible('#gBtn'));await a.screenshot({path:(process.env.OUT||require('os').tmpdir())+'/rs_out.png'});
 await set(a,15,100,['o2']);await login(a,'u1');await a.waitForTimeout(200);ok('첫 로그인 올림',db.u1?.save.sol===15&&db.u1.ends[0]==='o2');await a.screenshot({path:(process.env.OUT||require('os').tmpdir())+'/rs_in.png'});
 let b=await mk();await set(b,2,Date.now(),['home']);await login(b,'u1');ok('더 많은 날 남음',await sol(b)===15);await b.waitForTimeout(200);ok('결말 합침',db.u1.ends.length===2&&(await ends(b)).includes('o2'));ok('이어하기 보임',await b.isVisible('#bCont'));
 await b.click('#bCont');await b.evaluate(()=>G.endSol(false));await b.waitForTimeout(400);ok('하루 끝 저장',db.u1.save.sol===16);
 await a.go();ok('다른 기기가 나중 것 받음',await sol(a)===16);
 // 행동 뒤 자동 저장: 이 기기에는 바로, 서버에는 몇 초 뒤 한 번
 ok('로그인 문구',(await b.textContent('#gMsg'))==='로그인됨. 자동 저장됩니다.');
 log=[];await b.evaluate(()=>{G.S.food=77;G.keep();G.S.food=78;G.keep()});ok('행동 뒤 이 기기에 바로',await b.evaluate(()=>JSON.parse(localStorage.redsand_v1).food)===78&&db.u1.save.food!==78);
 await b.waitForTimeout(4600);ok('몇 초 뒤 서버에도 한 번',db.u1.save.food===78&&log.filter(m=>m==='PUT').length===1,log.join());
 await b.evaluate(()=>G.finish(false,'물이 바닥났다'));await b.waitForTimeout(300);ok('끝나면 저장 비움',db.u1.save===null&&db.u1.ends.includes('water'));
 await a.go();ok('끝난 판 다른 기기에도',await sol(a)===undefined&&!await a.isVisible('#bCont'));
 // 끊김
 await a.click('#bNew');down=true;await a.evaluate(()=>G.endSol(false));await a.waitForTimeout(300);await a.go();ok('끊겨도 이어하기',await a.isVisible('#bCont')&&await a.isEnabled('#bCont'));down=false;await a.go();await a.waitForTimeout(200);ok('다시 이어지면 올림',db.u1.save?.sol===2);
 // 불러오기 전에 새로 시작
 let c=await mk();db.u1={save:{sol:9},ends:[],at:Date.now()+1e3};await c.evaluate(()=>{localStorage.redsand_tok='u1.9.x';localStorage.redsand_who='u1'});await c.goto('http://localhost:8123/redsand/');await c.evaluate(()=>G.start(false));await c.waitForTimeout(500);ok('시작 뒤 온 기록이 서버를 지우지 않음',db.u1.save?.sol===9);
 // 새 기기에서 먼저 시작하고 게임 중에 로그인(2026-12-29 고장: SOL 1이 서버를 덮음)
 const S=p=>p.evaluate(()=>({sol:G.S.sol,food:G.S.food}));
 for(const id of[undefined,'g8']){let e=await mk();db.u5={save:{sol:8,food:61,...(id?{id}:{})},ends:['home'],at:Date.now()-9e5};await e.click('#bNew');await e.evaluate(()=>{G.S.food=44;G.keep()});await login(e,'u5');await e.waitForTimeout(300);
  ok('게임 중 로그인하면 서버 기록으로 바뀜',(await S(e)).sol===8&&(await S(e)).food===61&&await sol(e)===8);await e.waitForTimeout(4500);ok('서버 기록 그대로',db.u5.save.sol===8);
  await e.evaluate(()=>G.endSol(false));await e.waitForTimeout(300);ok('이어서 저장됨',db.u5.save.sol===9);await e.context().close()}
 // 이미 SOL 1로 덮인 서버: 예전 기기의 더 앞선 기록이 살아남아 서버를 되살린다
 {let f=await mk();await set(f,6,1000);await f.evaluate(()=>{localStorage.redsand_tok='u6.9.x';localStorage.redsand_who='u6'});db.u6={save:{sol:1},ends:[],at:Date.now()};await f.go();await f.waitForTimeout(300);ok('덮인 서버를 예전 기기가 되살림',await sol(f)===6&&db.u6.save.sol===6);
  // 일부러 새로 시작한 판은 옛 판에 지지 않는다
  let g=await mk();await login(g,'u6');await g.click('#bNew');await g.click('#bNew');await g.evaluate(()=>G.endSol(false));await g.waitForTimeout(300);await f.go();await f.waitForTimeout(300);ok('새로 시작한 판이 다른 기기에도',db.u6.save.sol===2&&await sol(f)===2);
  // 켜 둔 화면으로 돌아오면 다른 기기 것을 받는다
  await f.click('#bCont');await g.evaluate(()=>{G.close();G.endSol(false)});await g.waitForTimeout(300);
  await f.evaluate(()=>{const n=Date.now;dispatchEvent(new Event('blur'));Date.now=()=>n()+20000;dispatchEvent(new Event('focus'));Date.now=n});await f.waitForTimeout(500);ok('돌아오면 다른 기기 것',(await S(f)).sol===3,);await f.context().close();await g.context().close()}
 // 다른 사람
 await a.set();await a.click('#bOut');await a.waitForTimeout(300);ok('로그아웃 뒤 기록 남음',await sol(a)>0&&await a.isVisible('#gBtn'));await login(a,'u2');ok('다른 사람 기록 안 섞음',await sol(a)===undefined&&!db.u2);
 await login(b,'u1');await b.go();await b.set();await b.click('#bDel');ok('한 번으로 안 지움',!!db.u1);await b.click('#bDel');await b.waitForTimeout(300);ok('지우기',!db.u1&&await sol(b)===undefined);
 await b.evaluate(()=>localStorage.redsand_tok='bad.1.x');await b.go();await b.set();ok('기간 끝',(await b.textContent('#gMsg')).includes('기간')&&await b.isVisible('#gBtn')&&await b.isEnabled('#bCont').catch(()=>true));
 await br.close();srv.close()})().catch(e=>{console.log('FAIL',e.message.slice(0,300),e.stack.match(/t\.js:\d+/g));process.exit(1)});
