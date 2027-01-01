// 영국·프랑스·독일 편(eu.js) 시험용 자동 플레이어. 페이지 안에서: const bot=mkBot({careful:1}); bot(초) → 결과와 걸린 일 목록
// careful: 숨으며 쏘는 사람, 없으면 달리기만 하는 사람. 길은 tools/normandy/play.js 의 예전 길을 z 만 84 내려 옮긴 것
window.mkBot=(o={})=>{const g=__g,G=g.G,P=G.pl,N=g.NAT,log=[],C=o.careful;let st=-1,stuck=0,lx=0,lz=0,side=1,nf=null,nt=0,ri;const wr=a=>((a+9.42477796)%6.28318531+6.28318531)%6.28318531-3.14159265,D=(x,z)=>Math.hypot(P.x-x,P.z-z);
  const R=[[25,-160.8],[18,-160.3],[12.5,-160.3],[5,-159],[-1,-158.4],[-3,-163],[-11,-160.5],[-15,-159],[-24,-158.5],[-31,-156.6],[-33,-162],[-46,-160],[-51,-158],[-61.5,-157],[-61.2,-144],[-61,-135]];
  const face=(x,z,dt,sp=5)=>{const a=wr(Math.atan2(-(x-P.x),-(z-P.z))-P.yaw);P.yaw+=Math.max(-sp*dt,Math.min(sp*dt,a));return a};
  const go=(x,z,dt,k,run=1,nav=0)=>{let dx=x-P.x,dz=z-P.z;if(nav){nt-=dt;if(nt<0||!nf||nf.x!==x||nf.z!==z){nt=.5;nf={x,z,f:g.nav.field(x,z)}}const v=g.nav.dir(nf.f,P.x,P.z);if((v[0]||v[1])&&Math.hypot(dx,dz)>1.5){dx=v[0];dz=v[1]}}const a=face(P.x+dx,P.z+dz,dt);P.pitch*=.9;if(Math.abs(a)<.7){k.w=1;k.run=run}
    stuck+=dt;if(stuck>1){stuck=0;if(Math.hypot(P.x-lx,P.z-lz)<.6){side=-side;G.sd_=.9}lx=P.x;lz=P.z}if((G.sd_=(G.sd_||0)-dt)>0)k[side>0?'a':'d']=1};
  const aim=(t,dt,k,h)=>{const d=Math.hypot(t.x-P.x,t.z-P.z),a=face(t.x,t.z,dt,3),p=Math.atan2(t.y+h-g.cam.position.y,d)-P.pitch;P.pitch+=Math.max(-2*dt,Math.min(2*dt,p));k.ads=1;if(Math.abs(a)<.02&&Math.abs(p)<.02&&P.ads>.8)k.fire=1;if(d<4&&Math.abs(a)<.2)k.fire=1};
  const vis=(r,f)=>{let t=null,bd=r;for(const m of g.foe){if(m.dead||m.gone||m.prop||!m.vis||f&&!f(m))continue;const d=D(m.x,m.z);if(d<bd&&!g.blk(g.cam.position,g.V(m.x,m.y+1.35,m.z))){bd=d;t=m}}return t};
  G.auto=dt=>{const k=G.key;if(G.stage!==st){st=G.stage;log.push([st,+G.clock.toFixed(1),+P.x.toFixed(1),+P.z.toFixed(1),g.foes(),g.alive()+1,G.deaths])}k.w=k.fire=k.ads=k.run=k.e=k.a=k.d=0;if(P.boat&&!P.boat.open||G.ending||P.dead)return;
    if(N==='GB'){const on=g.mgs.some(q=>q.on&&!q.dead&&q.act&&q.n>0&&q.zf(P.x,P.z));if(C&&g.canB())g.cover();
      if(G.stage===1){P.crouch=0;if(C&&on&&P.z<-6&&G.cv_){P.crouch=1;return}// 숨는 사람: 기관총이 쏘는 동안 가까운 장애물 뒤에 숙인다
        if(C){let b=null,bs=99;for(const c of g.cov){if(c.z<-80||c.z>P.z-3||P.z-c.z>22)continue;const q=Math.abs(c.x-P.x)*1.6+(P.z-c.z)*.5;if(q<bs&&Math.abs(c.x)<30){bs=q;b=c}}const t=b&&P.z>-66?[b.x,b.z+b.r+.8]:[5.5,-82.4];G.cv_=D(...t)<1.1;if(G.cv_&&on){P.crouch=1;return}go(t[0],t[1],dt,k)}else go(1,-80,dt,k);return}
      if(G.act){k.e=1;return}
      const t=C?vis(48,m=>!(m.mg&&m.mg.k==='bk')):null;if(t){P.crouch=t.mg?0:0;aim(t,dt,k,t.mg?(t.mg.k==='up'?1.2:1.45):t.want==='crouch'?.8:1.3);return}P.crouch=0;
      if(G.stage===5){const n=g.mgs.filter(q=>q.k==='bk'&&q.g===0&&!q.dead).sort((a,b)=>D(a.x,a.z)-D(b.x,b.z))[0];if(P.z>-91){if(P.z>-84.6&&Math.abs(P.x)>2)go(0,-82.6,dt,k);else go(0,-92.5,dt,k)}else if(n)go(n.x,n.z-2.6,dt,k,1,1)}
      if(G.stage===6){if(P.z>-91&&Math.abs(P.x)>2&&P.z<-84.6)go(0,-90,dt,k,1,1);else go(0,-135,dt,k,1,1)}return}
    if(N==='FR'){const S=G.stage,live=g.foe.filter(e=>!e.dead&&!e.gone&&!e.mg&&D(e.x,e.z)<20&&!g.blk(g.V(P.x,P.y+1.5,P.z),g.V(e.x,e.y+1.4,e.z))).sort((a,b)=>D(a.x,a.z)-D(b.x,b.z)),e=live[0],d=e?D(e.x,e.z):99,back=e&&Math.abs(g.turn(e.face,P.x-e.x,P.z-e.z))>1.2;
      while(ri===undefined||ri<R.length-1&&D(...R[ri])<1)ri=(ri??-1)+1;if(G.deaths!==G.rd_){G.rd_=G.deaths;if(ri>0)ri=R.map((q,i)=>[D(...q),i]).sort((a,b)=>a[0]-b[0])[0][1]}
      P.crouch=C?1:0;const sl=C?0:1;
      if(C&&G.al>0&&e){aim(e,dt,k,1.25);return}
      if(C&&e&&S<35&&d<13&&!back)return;
      if(C&&e&&S<35&&d<11&&back){if(d<1.9){if(G.act==='knife')k.e=1}else go(e.x,e.z,dt,k,sl);return}
      if(S===33&&D(...g.PH)<1.8||S===34&&D(...g.SAT)<1.9){if(G.act)k.e=1;return}
      if(S===33){go(...g.PH,dt,k,sl);return}
      if(S===32&&g.foe[2]&&!g.foe[2].dead&&P.x<-22){const q=g.foe[2];go(q.x,q.z,dt,k,sl);if(D(q.x,q.z)<1.9&&G.act==='knife')k.e=1;return}
      if(S>34){P.crouch=0;if(S===37)return;if(D(-60,-152)>2.5)go(-60,-152,dt,k,1);else if(S===36&&G.act)k.e=1;return}
      go(...R[ri],dt,k,sl);return}
    if(N==='DE'){// 참호에서 숙였다 일어나 가장 가까운 상륙군을 쏜다. 달리는 사람 쪽(careful 없음)은 숨기만 한다
      if(!C){P.crouch=1;return}P.crouch=P.hp<60||P.rl>0||G.clock%4>1.6?1:0;if(P.crouch)return;const t=vis(90);if(t)aim(t,dt,k,t.sp>2?1.15:.8)}};
  return s=>{const n=Math.round(s*30);for(let i=0;i<n&&G.ph!=='end';i++){if(G.ph==='dead'){log.push(['쓰러짐',+G.clock.toFixed(1),+P.x.toFixed(1),+P.z.toFixed(1)]);g.revive();if(G.deaths>25)break}if(G.ph==='play')g.step(1/30)}return {ph:G.ph,lost:G.lost,stage:G.stage,t:+G.clock.toFixed(1),x:+P.x.toFixed(1),z:+P.z.toFixed(1),hp:P.hp|0,foes:g.foes(),ft:G.ft,us:g.alive()+1,d:G.deaths,dmg:G.dmg|0,downs:G.downs,ks:G.ks,wipe:G.wipe,log}}}
