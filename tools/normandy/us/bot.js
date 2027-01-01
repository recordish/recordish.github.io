// 시험용 자동 플레이어. 페이지 안에서 실행한다: window.bot(초) → 걸린 일 목록
window.mkBot=(o={})=>{const g=__g,G=g.G,P=G.pl,log=[];let st=-1,stuck=0,lx=0,lz=0,side=1,nf=null,nt=0;const wr=a=>((a+9.42477796)%6.28318531+6.28318531)%6.28318531-3.14159265;
  G.auto=dt=>{const k=G.key;if(G.stage!==st){st=G.stage;log.push([st,+G.clock.toFixed(1),+P.x.toFixed(1),+P.z.toFixed(1),g.foes(),g.alive()+1,G.deaths])}k.w=k.fire=k.ads=k.run=k.e=k.a=k.d=0;if(P.boat&&!P.boat.open)return;if(P.climb){k.w=1;return}if(G.ending)return;
    let t=null,bd=o.range||48;if(P.top||o.beach)for(const m of g.foe){if(m.dead||m.prop||!m.vis)continue;const d=Math.hypot(m.x-P.x,m.z-P.z);if(d<bd&&!g.blk(g.cam.position,g.V(m.x,m.y+1.35,m.z))){bd=d;t=m}}
    const mk=G.mkp;let tx=mk?mk[0]:0,tz=mk?mk[1]:0;if(!mk&&!t)return;
    if(G.act){k.e=1;if(!t)return}
    if(t&&!(o.rush)){const a=wr(Math.atan2(-(t.x-P.x),-(t.z-P.z))-P.yaw),h=t.mg?1.5:t.up>.5&&t.want!=='crouch'?1.3:.75,p=Math.atan2(t.y+h-g.cam.position.y,bd)-P.pitch;P.yaw+=Math.max(-3*dt,Math.min(3*dt,a));P.pitch+=Math.max(-2*dt,Math.min(2*dt,p));k.ads=1;if(Math.abs(a)<.02&&Math.abs(p)<.02&&P.ads>.8)k.fire=1;if(bd<4)k.fire=1;return}
    let dx=tx-P.x,dz=tz-P.z;if(P.top){nt-=dt;if(nt<0){nt=.5;nf=g.nav.field(tx,tz)}const v=g.nav.dir(nf,P.x,P.z);if(v[0]||v[1]){dx=v[0];dz=v[1]}}
    const a=wr(Math.atan2(-dx,-dz)-P.yaw);P.yaw+=Math.max(-5*dt,Math.min(5*dt,a));P.pitch*=.9;if(Math.abs(a)<.7)k.w=k.run=1;stuck+=dt;if(stuck>1){stuck=0;if(Math.hypot(P.x-lx,P.z-lz)<.8){side=-side;G.sd_=.9}lx=P.x;lz=P.z}if((G.sd_=(G.sd_||0)-dt)>0)k[side>0?'a':'d']=1};
  return s=>{const n=Math.round(s*30);for(let i=0;i<n&&G.ph!=='end';i++){if(G.ph==='dead'){log.push(['쓰러짐',+G.clock.toFixed(1),+P.x.toFixed(1),+P.z.toFixed(1)]);g.revive()}if(G.ph==='play')g.step(1/30)}return {ph:G.ph,lost:G.lost,stage:G.stage,t:+G.clock.toFixed(1),x:+P.x.toFixed(1),z:+P.z.toFixed(1),hp:P.hp|0,foes:g.foes(),ft:G.ft,us:g.alive()+1,dmg:G.dmg|0,d:G.deaths,wipe:G.wipe,log}}}
