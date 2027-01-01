// 화면 글, 메뉴, 조작, 기록. 글은 원래 게임(game.js)의 12개 언어 글을 그대로 쓴다(build.sh가 tx.js로 뽑는다)
import {TX,LG} from './tx.js';
const $=i=>document.getElementById(i),store={get(k){try{return localStorage.getItem('normandy_'+k)}catch{return null}},set(k,v){try{localStorage.setItem('normandy_'+k,v)}catch{}}};
const mix=(a,b)=>{const o={...a};for(const k in b)o[k]=b[k]&&a[k]&&typeof b[k]==='object'&&!Array.isArray(b[k])?mix(a[k],b[k]):b[k];return o};
const pick=()=>{const q=new URLSearchParams(location.search).get('lang'),s=q||store.get('lang');if(s&&TX[s])return s;for(const n of navigator.languages||[navigator.language]){const c=(n||'').slice(0,2).toLowerCase();if(TX[c])return c}return 'en'};
const mmss=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,'0')}`;
// N: 나라(US·GB·FR·DE). 페이지가 window.__N 으로 알려 준다
export const UI={N:window.__N||'US',L:pick(),sens:Math.min(2.2,Math.max(.4,+store.get('sens')||1)),snd:store.get('sound')!=='0'};
let X,G,F,sT=0,hT=0,hs='',touch,R=null,sec=0,acc=0;
const show=id=>{for(const m of document.querySelectorAll('.m'))m.classList.toggle('on',m.id===id);document.body.classList.toggle('play',!id);if(id)release()};
const release=()=>{for(const k in G.key)G.key[k]=0;G.key.jx=G.key.jy=0;J.id=J.look=null;$('joy').firstElementChild.style.transform=''};
const J={id:null,look:null};
const btns=()=>{$('bA').classList.toggle('on',!!G.key.ads);$('bC').classList.toggle('on',!!G.pl.crouch)};
Object.assign(UI,{
  init(f){F=f;G=f.G;touch=f.touch;X=mix(TX.en,TX[UI.L]);document.documentElement.lang=UI.L;document.body.classList.toggle('touch',touch);F.A.on=UI.snd;
    const N=UI.N,T={lT:X.n[N][0],lU:X.n[N][1],lM:X.n[N][2],lH:touch?X.tch:'',go:X.resume,pT:X.pause,pG:X.resume,pR:X.restart,pB:X.re,lB:X.re,dT:X.dead,dG:X.again,eA:X.restart,eG:X.re,pS:X.sens,bF:X.F,bA:X.A,bR:X.R,bC:X.C,bG:X.G,lh:X.hp,pK:X.hk[0]};if($('bS')){T.bS=X.S;T.bB=X.B}for(const k in T)$(k).textContent=T[k];$('sd').textContent=UI.snd?X.son:X.soff;$('lV').textContent=$('pV').textContent=window.__VER;$('sens').value=UI.sens;
    $('kl').replaceChildren(...(touch?[]:[['W A S D',X.hk[1]],['← ↑ ↓ →',X.hk[3]],['Shift',X.hk[4]],['F',X.F],['V',X.A],['C',X.C],['R',X.R],['G',X.G],...(N==='GB'?[['T',X.S],['Q',X.B]]:[]),['E',X.hk[2]],['P',X.pause]]).map(([k,v])=>{const d=document.createElement('div'),a=document.createElement('dt'),b=document.createElement('dd');for(const t of k.split(' ')){const e=document.createElement('kbd');e.textContent=t;a.append(e)}b.textContent=v;d.append(a,b);return d}));$('pKl').innerHTML=$('kl').innerHTML;$('pK').hidden=touch;
    input();const boot=()=>{if(R||!window.RecordishID)return;R=window.RecordishID;R.hit({v:1})};addEventListener('recordish-id',boot);boot();
    const flush=o=>{if(!R||!(sec||o))return;R.hit({sec,...o});sec=0};UI.flush=flush;setInterval(()=>{if(G.ph==='play'&&!document.hidden&&++sec>=120)flush()},1000);document.addEventListener('visibilitychange',()=>{if(document.hidden){UI.pause();flush();F.A.susp(1)}else F.A.susp(0)});addEventListener('pagehide',()=>flush())},
  bar(f){$('lb').style.width=Math.round(Math.min(1,f)*100)+'%'},
  ready(){UI.bar(1);$('lw').hidden=true;$('go').hidden=false;$('go').focus()},
  fail(e){location.replace('../?'+UI.N.toLowerCase()+'=old#'+UI.N.toLowerCase())},
  play(){show(null);btns();hs='';UI.hud(G)},
  pause(){if(G.ph!=='play')return;G.ph='pause';show('mP');F.A.susp(1)},
  sub(k,s){$('say').textContent=X.y[k]||'';$('say').style.opacity=1;sT=s},
  hit(){hT=.16;$('x').classList.add('k')},
  hud(){if(G.ph!=='play')return;const P=G.pl,w=window.__g,al=w.alive()+1,fo=w.foes(),g=w.guns,I=F.info?F.info():{n:'US',tot:18,gun:'M1903',suf:G.stage===24?` (${g[0].hit+g[1].hit}/2)`:'',them:'DE',key:[g[0]?.hit,g[1]?.hit].join()},k=[G.stage,P.ammo,P.rl>0,P.gr,al,fo,G.ft,I.key].join();if(k===hs)return;hs=k;const o=$('obj');o.textContent=X.o[G.stage]+I.suf;const s=document.createElement('small');s.textContent=G.stage?X.s[G.stage]:X.any;o.append(s);if(G.stage===31){const a=s.cloneNode();a.textContent=X.any;o.append(a)}const q=document.createElement('p'),a=document.createElement('b'),b=document.createElement('b');a.textContent=`${X.n[I.n][0]} ${al}/${I.tot}`;b.textContent=`${I.them==='ally'?X.ally:X.n.DE[0]} ${fo}/${G.ft}`;q.append(X.left2+' ',a,' ',b);o.append(q);
    const m=$('ammo');m.textContent=P.rl>0?'…':P.ammo;const e=document.createElement('small');e.textContent=`${P.rl>0?X.reload:P.ammo?I.gun:X.empty} · ${X.gren} ${P.gr}`+(I.ex?` · ${X.smk} ${I.ex[0]}`+(touch?'':(I.ex[1]?` [T] ${X.S}`:'')+(I.ex[2]?` [Q] ${X.B}`:'')):'');m.append(e);$('bG').classList.toggle('off',P.gr<1);if(I.ex&&$('bS')){$('bS').classList.toggle('off',!I.ex[1]);$('bB').classList.toggle('off',!I.ex[2])}},
  // 잠입(프랑스): 숨음 · 누가 보고 있다 · 들켰다
  tag(k,hot){const s=k?X[k]:'',e=$('cov');if(e.textContent!==s)e.textContent=s;e.style.color=hot?'#ff9d7c':'#b9d08b'},
  act(a,f){if(UI._a!==a){UI._a=a;const b=$('act');b.style.display=a?'block':'none';b.textContent=a?(touch?'':'[E] ')+X.a[a]:''}const on=f>.01;if(UI._f!==on){UI._f=on;$('bar').style.display=on?'block':'none'}if(on)$('bar').firstElementChild.style.width=Math.min(100,f*100)+'%'},
  cov(t,cr){const s=t===2?X.exp:t===1?X.cover:'',e=$('cov');if(e.textContent!==s)e.textContent=s;e.style.color=t===2?'#ff9d7c':'#b9d08b'},
  dead(n){$('dI').textContent=X.left(n)+' '+(UI.N==='FR'?X.deadF:UI.N==='DE'?X.deadD:X.deadI);show('mD')},
  end(lost,o){const N=UI.N,D=N==='DE',bk='best_'+N,b=Math.min(+store.get(bk)||1e9,o.clock);if(!lost&&!D)store.set(bk,b);$('eT').textContent=lost?D?X.loseD:X.lose:o.wipe?X.clr:X.win[N];$('eH').textContent=X.hd[N];$('eI').textContent=D?X.resD(mmss(o.clock),o.downs,o.deaths):X.res(mmss(o.clock),o.alive,o.tot,o.deaths)+(b<1e9?` · ${X.best} ${mmss(b)}`:'');show('mE');UI.flush({r:lost?'lose':'win',k:N});save()},
  tick(G,dt,cam){const P=G.pl;sT-=dt;if(sT<0&&sT>-1){$('say').style.opacity=0;sT=-1}if(hT>0&&(hT-=dt)<=0)$('x').classList.remove('k');
    $('lf').style.width=P.hp+'%';$('hurt').style.opacity=P.dead?1:Math.max(0,(70-P.hp)/70)*.8;$('x').style.opacity=P.ads>.6||P.climb||P.spr>.5||G.hold>0||P.dead?0:.85;if(P.rl>0)UI._r=1;else if(UI._r){UI._r=0;UI.hud(G)}
    const k=G.mkp,e=$('mk');if(!k||P.dead||G.ending){e.style.opacity=0;return}const v=cam.position.clone().set(k[0],k[2],k[1]).project(cam),W=innerWidth,Hh=innerHeight;let x=(v.x*.5+.5)*W,y=(-v.y*.5+.5)*Hh;if(v.z>1){x=W-x;y=Hh*.5;x=x<W/2?30:W-30}x=Math.min(W-30,Math.max(30,x));y=Math.min(Hh*.72,Math.max(Hh*.16,y));e.style.opacity=.95;e.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`;const d=Math.round(Math.hypot(k[0]-P.x,k[1]-P.z))+' m';if(e.lastElementChild.textContent!==d)e.lastElementChild.textContent=d}});
// 로그인한 사람은 가장 빠른 기록을 계정에도 남긴다
async function save(){try{if(!R||!R.user)return;const d=(await R.load()).data||{},N=UI.N,n=N==='DE'?0:+store.get('best_'+N)||0,b={...(d.best||{})};if(n&&(!b[N]||n<b[N])){b[N]=n;await R.save({...d,best:b})}}catch{}}
const home=()=>{location.href='../'+location.search};
function input(){const K={KeyW:'w',KeyA:'a',KeyS:'s',KeyD:'d',ShiftLeft:'run',ShiftRight:'run',KeyF:'fire',KeyE:'e',ArrowLeft:'yl',ArrowRight:'yr',ArrowUp:'pu',ArrowDown:'pd'},P=()=>G.pl;
  const start=()=>{F.begin();UI.flush({s:1,k:UI.N});if(touch&&document.documentElement.requestFullscreen)document.documentElement.requestFullscreen().catch(()=>{})};$('go').onclick=start;
  const resume=()=>{F.A.susp(0);G.ph='play';UI.play()};$('pG').onclick=resume;$('pR').onclick=$('eA').onclick=()=>{F.A.susp(0);G.ph='end';start()};$('pB').onclick=$('lB').onclick=$('eG').onclick=home;$('dG').onclick=F.revive;$('pau').onclick=UI.pause;
  $('sd').onclick=()=>{UI.snd=!UI.snd;store.set('sound',UI.snd?1:0);F.A.set(UI.snd);$('sd').textContent=UI.snd?X.son:X.soff};$('sens').oninput=e=>{UI.sens=+e.target.value;store.set('sens',UI.sens)};$('pK').onclick=()=>{$('pKl').hidden=!$('pKl').hidden};
  const crouch=()=>{P().crouch=P().crouch?0:1;btns()},aim=()=>{G.key.ads=G.key.ads?0:1;btns()};
  addEventListener('keydown',e=>{if(e.key==='Escape'&&G.ph==='pause'){resume();return}if(G.ph!=='play')return;if(/Space|Arrow/.test(e.code))e.preventDefault();if(e.repeat)return;const c=e.code;if(c==='KeyP'||c==='Escape'){UI.pause();return}if(K[c])G.key[K[c]]=1;if(e.key==='Shift'){P().crouch=0;G.key.ads=0;btns()}if(c==='KeyV')aim();if(c==='KeyC'||c==='ControlLeft')crouch();if(c==='KeyR')F.reload();if(c==='KeyG')F.toss();if(c==='KeyT'&&F.smoke)F.smoke();if(c==='KeyQ'&&F.cover)F.cover()});
  addEventListener('keyup',e=>{if(K[e.code])G.key[K[e.code]]=0});document.addEventListener('contextmenu',e=>e.preventDefault());addEventListener('blur',()=>{if(!navigator.webdriver)UI.pause()});
  const look=(dx,dy)=>{const s=.0052*UI.sens*(P().ads>.5?.5:1);P().yaw-=dx*s;P().pitch=Math.min(1.35,Math.max(-1.35,P().pitch-dy*s))};
  const te=$('touch'),joy=$('joy'),stick=e=>{let x=(e.clientX-J.x)/46,y=(e.clientY-J.y)/46;const l=Math.hypot(x,y);G.key.jr=l>1.25&&y<-.5?1:0;if(l>1){x/=l;y/=l}G.key.jx=x;G.key.jy=-y;joy.firstElementChild.style.transform=`translate(${x*34}px,${y*34}px)`};
  te.addEventListener('pointerdown',e=>{if(!touch||G.ph!=='play')return;te.setPointerCapture(e.pointerId);const r=joy.getBoundingClientRect(),cx=r.left+r.width/2,cy=r.top+r.height/2;if(J.id===null&&Math.hypot(e.clientX-cx,e.clientY-cy)<r.width*.8){J.id=e.pointerId;J.x=cx;J.y=cy;stick(e)}else if(J.look===null){J.look=e.pointerId;J.lx=e.clientX;J.ly=e.clientY}});
  te.addEventListener('pointermove',e=>{if(e.pointerId===J.id)stick(e);else if(e.pointerId===J.look){look(e.clientX-J.lx,e.clientY-J.ly);J.lx=e.clientX;J.ly=e.clientY}});const up=e=>{if(e.pointerId===J.id){J.id=null;G.key.jx=G.key.jy=G.key.jr=0;joy.firstElementChild.style.transform=''}if(e.pointerId===J.look)J.look=null};te.addEventListener('pointerup',up);te.addEventListener('pointercancel',up);
  // 마우스는 메뉴에만 쓴다. 게임 안의 단추는 손가락으로만 눌린다
  const press=(id,a,b)=>{const e=$(id);let q=null,x=0,y=0;e.addEventListener('pointerdown',v=>{v.preventDefault();if(!touch||G.ph!=='play')return;e.setPointerCapture(v.pointerId);q=v.pointerId;x=v.clientX;y=v.clientY;a()});e.addEventListener('pointermove',v=>{if(v.pointerId===q){look(v.clientX-x,v.clientY-y);x=v.clientX;y=v.clientY}});const z=()=>{q=null;b&&b()};e.addEventListener('pointerup',z);e.addEventListener('pointercancel',z)};
  press('bF',()=>G.key.fire=1,()=>G.key.fire=0);press('bA',aim);press('bC',crouch);press('bR',F.reload);press('bG',F.toss);press('act',()=>G.key.e=1,()=>G.key.e=0);if($('bS')&&F.smoke){press('bS',F.smoke);press('bB',F.cover)}}
