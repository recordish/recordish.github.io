// 마을 해안(영국·프랑스·독일 편): 바다(z>0) → 모래 해변 → 방파제(-84) → 철조망(-89) → 모래언덕 진지(-98) → 바닷가 길(-105~-112) → 집(-121) → 안길(-130~-140) → 뒷집(-147) → 마을 뒤(-192)
// 자리는 game.js 예전 지도의 것을 z 만 84 내려 옮겼다(예전 z - 84 = 새 z). x 는 그대로
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {V,R,rr,clamp,lerp,ss,noise,fbm,H,TEX,std,gray,merge,bx,boxUV,NOISE} from './world.js';
import * as LD from './land.js';import {BX} from './land.js';
const E=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z)),M4=(p,q,s=1)=>new THREE.Matrix4().compose(p,q,typeof s==='number'?V(s,s,s):s);
const add=(sc,g,m,c=1)=>{const o=new THREE.Mesh(g,m);o.castShadow=!!c;o.receiveShadow=true;sc.add(o);return o};
const inst=(sc,g,m,L,sh=1)=>{const o=new THREE.InstancedMesh(g,m,L.length);L.forEach((q,i)=>o.setMatrixAt(i,q));o.castShadow=!!sh;o.receiveShadow=true;o.computeBoundingSphere();sc.add(o);return o};
// 색을 입힌 조각들을 한 덩어리로(재질 하나에 집마다 다른 색)
const tint=(g,c)=>{const n=g.attributes.position.count,a=new Float32Array(n*3),k=c.isColor?c:new THREE.Color(c);for(let i=0;i<n;i++){a[i*3]=k.r;a[i*3+1]=k.g;a[i*3+2]=k.b}g.setAttribute('color',new THREE.BufferAttribute(a,3));return g};
const cb=(c,...a)=>tint(bx(...a),c);
const join=(L,s)=>{if(!L.length)return null;const g=mergeGeometries(L.map(g=>{g=g.index?g.toNonIndexed():g;for(const k in g.attributes)if(!/^(position|normal|uv|color)$/.test(k))g.deleteAttribute(k);return g}));return s?boxUV(g,s):g};
const box=(x0,x1,z0,z1,y0,y1,k=0)=>{const b=[x0,x1,z0,z1,y0,y1,k];BX.push(b);return b};

// ── 땅 ──
export const CR=[[-9,-30,3.6],[7,-47,4.2],[-3,-66,3.4],[19,-60,4],[-24,-52,3.8],[26,-33,3.2],[-40,-70,4],[38,-72,4.2],[-15,-93,2.6],[13,-94,2.8],[-9,-109,2.2],[30,-108,2.4],[14,-135,2.2],[-36,-95.5,2.4],[39,-95,2.6]].map(c=>({x:c[0],z:c[1],r:c[2]}));
// 모래언덕 마루의 참호(독일 편에서 버티는 자리)
export const TRE=[[-17.5,-100.4],[-11,-99.7],[-4,-100.6],[4,-100.3],[11,-99.6],[17.5,-100.5]];
export const trd=(x,z)=>{if(z>-96||z<-105||x<-25||x>25)return 99;let m=99;for(let i=0;i<TRE.length-1;i++){const [a,b]=TRE[i],[c,d]=TRE[i+1],u=c-a,v=d-b,t=clamp(((x-a)*u+(z-b)*v)/(u*u+v*v),0,1),q=(x-a-u*t)**2+(z-b-v*t)**2;if(q<m)m=q}return Math.sqrt(m)};
// 평평한 자리: [x,z,반너비,반깊이,가장자리]
const PADS=[[-25,-98.4,5,4.2,2.5],[26,-98.4,5,4.2,2.5]];
const dune=(x,d)=>2.1+.85+2.3*ss(89,96.5,d)*(1-.62*ss(101.5,105.5,d))+(fbm(x*.13+3,d*.13,3)-.45)*.9*ss(88,93,d)*(1-ss(100,104,d));
const padY=PADS.map(p=>dune(p[0],-p[1]+1.5)-.1);
export function He(x,z){const d=-z;let h=d<0?d*.045:2.1*Math.pow(clamp(d/95,0,1),1.15);
  h+=(fbm(x*.11,z*.05,3)-.44)*.55*ss(-4,16,d)*(1-.7*ss(68,82,d))+(noise(x*.9,z*.9)-.5)*.07*ss(0,10,d)*(1-ss(100,106,d));
  h+=.85*ss(78.5,83.6,d);
  if(d>86){let p=dune(x,d);for(let i=0;i<PADS.length;i++){const q=PADS[i],e=Math.max(Math.abs(x-q[0])-q[2],Math.abs(z-q[1])-q[3]);if(e<q[4])p=lerp(padY[i],p,ss(0,q[4],e))}
    const t=trd(x,z);if(t<2.4){p-=1.32*(1-ss(.62,1.0,t));p+=.22*Math.exp(-((t-1.5)**2)*4)}
    h=lerp(h,p,ss(86,89.5,d))+9*ss(204,334,d)}
  for(const c of CR){if(Math.abs(x-c.x)>c.r*1.7)continue;const q=Math.hypot(x-c.x,z-c.z)/c.r;if(q<1.7){const k=trd(x,z)<2.2?0:1;h+=(q<1?-(1-q*q)*c.r*.27:0)*k+Math.exp(-((q-1.08)**2)*22)*c.r*.1*k}}
  return h}
// 길과 포장, 그을음 자리를 그려 둔 그림: 빨강 그을음, 초록 흙길, 파랑 돌 포장
export function mask(){const W=576,Hh=1248,c=document.createElement('canvas');c.width=W;c.height=Hh;const x=c.getContext('2d');x.fillStyle='#000';x.fillRect(0,0,W,Hh);x.globalCompositeOperation='lighter';const X=v=>(v+72)*4,Y=z=>(12-z)*4;
  const dot=(a,b,r,col,k=1)=>{const g=x.createRadialGradient(X(a),Y(b),0,X(a),Y(b),r*4);g.addColorStop(0,`rgba(${col},${k})`);g.addColorStop(.45,`rgba(${col},${k*.85})`);g.addColorStop(1,`rgba(${col},0)`);x.fillStyle=g;x.fillRect(X(a)-r*4,Y(b)-r*4,r*8,r*8)};
  for(const q of CR)dot(q.x,q.z,q.r*1.75,'255,0,0',.95);
  x.lineCap='butt';x.lineJoin='round';const line=(col,w,pts)=>{for(const [dw,k] of [[10,.3],[5,.45],[0,1]]){x.strokeStyle=`rgba(${col},${k})`;x.lineWidth=(w+dw*.25)*4;x.beginPath();pts.forEach((p,i)=>i?x.lineTo(X(p[0]),Y(p[1])):x.moveTo(X(p[0]),Y(p[1])));x.stroke()}};
  line('0,0,255',6.6,[[-72,-108.5],[72,-108.5]]);line('0,0,255',8.6,[[0,-111],[0,-136]]);line('0,0,255',9.6,[[-49,-135],[72,-135]]);
  line('0,255,0',2.4,[[-72,-113.6],[72,-113.6]]);line('0,255,0',3,[[-72,-103.6],[72,-103.6]]);line('0,255,0',3.2,[[40,-158],[12,-160],[-14,-158.5],[-40,-159.5],[-62,-156],[-61.5,-140]]);line('0,255,0',3,[[0,-141],[0,-158]]);
  for(const g of [15.2,31,-15.2,-31,-46])line('0,255,0',3.4,[[g,-141],[g,-157]]);line('0,255,0',5,[[-17.5,-100.3],[17.5,-100.3]]);
  for(let i=0;i<60;i++)dot(rr(-72,62),rr(-192,-142),rr(1.5,5),'0,255,0',rr(.2,.55));for(let i=0;i<14;i++)dot(rr(-60,58),rr(-103,-90),rr(1.5,3.5),'0,255,0',rr(.2,.4));
  const t=new THREE.CanvasTexture(c);t.flipY=false;t.anisotropy=4;return t}
// 땅 칠하기: 방파제 앞 자갈, 모래언덕의 성긴 풀, 마을의 풀밭과 흙길, 돌 포장 길
export const GROUND={layers:['sand','wet','peb','grass','cob','mud'],mask,cx:-10,hw:72,
  rows:row=>{row(70,-30,1.2);row(-30,-76,.9);row(-76,-114,.5);row(-114,-165,.8);row(-165,-200,1.6);row(-200,-420,6)},
  zone:`vec3 mk0=texture2D(tM,vec2((p.x+72.)/144.,(12.-p.y)/312.)).rgb;float peb=smoothstep(73.,78.,w+n3*5.)*(1.-smoothstep(83.2,84.6,d));peb=max(peb,smoothstep(.60,.68,n3)*.8*smoothstep(12.,30.,d)*(1.-smoothstep(76.,81.,d)));
    float top=smoothstep(86.,88.5,d);float cl=top*smoothstep(.40,.62,mk0.b+(n3-.5)*.22);float gr=top*(1.-cl)*mix(smoothstep(.40,.62,n3+.25*n2-.12+.5*smoothstep(97.,104.,d)),1.,smoothstep(103.,107.,d));`,
  mud:'top*smoothstep(.28,.6,mk.g+(n3-.5)*.5+.45*smoothstep(150.,200.,d)*smoothstep(.45,.6,n1))',
  cc:'cu=p*.27;vec3 cc=pow(texture(tD,vec3(cu,4.)).rgb,vec3(2.2))*vec3(.74,.72,.68)*(.8+.4*n1);',
  post:'c=mix(c,c*vec3(.93,.96,.82),gr*smoothstep(104.,112.,d)*.5);'};

// ── 벽: 구멍(문·창)을 뺀 조각들. ax 0은 x 방향, 1은 z 방향. holes: [가운데, 아래, 위, 반폭] ──
function wall(out,ax,a,b,fix,y,h,holes,col,t=.3){const put=(u0,u1,v0,v1)=>{if(u1-u0<.02||v1-v0<.02)return;const c=(u0+u1)/2,w=u1-u0;out.push(ax?cb(col,t,v1-v0,w,fix,y+(v0+v1)/2,c):cb(col,w,v1-v0,t,c,y+(v0+v1)/2,fix))};
  const cols={};for(const q of holes){const k=q[0].toFixed(2);(cols[k]=cols[k]||[]).push(q)}let cur=a;
  for(const k of Object.keys(cols).sort((p,q)=>+p-+q)){const L=cols[k].sort((p,q)=>p[1]-q[1]),u=L[0][0],hw=L[0][3];put(cur,u-hw,0,h);let v=0;for(const q of L){put(u-hw,u+hw,v,q[1]);v=q[2]}put(u-hw,u+hw,v,h);cur=u+hw}put(cur,b,0,h)}

export const HS=[];// 집: {x,z,w,d,F,y,brk}
export function village(sc,Q,cov){
  const G={plw:[],brk:[],wood:[],stone:[],roofA:[],roofB:[],conc:[]},pal=[0xd9cfb4,0xcbb99a,0xe2dcc9,0xb9ad98,0xd4c2a0,0xc9c2b2],shut=[0x50695f,0x7a4638,0x596680,0x5f6b4c,0x86785a],FH=2.85,T=.3;
  const roofG=(L,D,s)=>{const g=new THREE.BoxGeometry(L,.14,D),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getZ(i)*s,p.getX(i)*s);return g};
  const house=(x,z,w,d,F,brk,k)=>{const y=H(x,z)-.12,h=F*FH,x0=x-w/2,x1=x+w/2,z0=z-d/2,z1=z+d/2,col=new THREE.Color(pal[k%pal.length]).multiplyScalar(rr(.86,1.0)),brick=k%4===1,A=brick?G.brk:G.plw,sc_=new THREE.Color(shut[k%shut.length]),wc=brick?new THREE.Color(0xd8c8bc):col;
    HS.push({x,z,w,d,F,y,brk,x0,x1,z0,z1,fh:FH});
    if(brk){// 무너진 집: 들쭉날쭉한 벽과 잔해. 들어갈 수 있다
      const hh=()=>rr(1.1,h*.62);for(const s of [-1,1]){for(let q=x0;q<x1-.1;q+=w/5){if(Math.abs(q+w/10-x)<1)continue;A.push(cb(wc,w/5,hh(),T,q+w/10,y+.5,z+s*(d/2-T/2)))}for(let q=z0;q<z1-.1;q+=d/4)A.push(cb(wc,T,hh(),d/4,x+s*(w/2-T/2),y+.5,q+d/8))}
      for(const s of [-1,1]){box(x0,x-1,z+s*(d/2)-(s>0?T:0),z+s*(d/2)+(s>0?0:T),y-1,y+1.3);box(x+1,x1,z+s*(d/2)-(s>0?T:0),z+s*(d/2)+(s>0?0:T),y-1,y+1.3);box(s>0?x1-T:x0,s>0?x1:x0+T,z0,z1,y-1,y+1.3)}
      for(let i=0;i<16;i++){const px=x+rr(-w,w)*.55,pz=z+rr(-d,d)*.6;(i%3?G.stone:A).push(cb(i%3?0x8d877a:wc,rr(.4,1.3),rr(.25,.6),rr(.4,1.1),px,H(px,pz)+.15,pz,rr(-.3,.3),R()*3,rr(-.3,.3)))}
      G.wood.push(cb(0x3a2d22,.2,.2,d*.9,x-w*.2,y+1.2,z,.18,.3,0),cb(0x3a2d22,.18,.18,w*.7,x+w*.1,y+.5,z+1,0,1.2,.1));cov.push({x:x-w*.25,z,r:1.1,h:.8,k:'rub'});return}
    const door=[0,0,2.2,.62],wins=dr=>{const L=[];for(let f=0;f<F;f++)for(let i=0;i<3;i++){if(!f&&i===1){if(dr)L.push(door);else L.push([0,.95,2.25,.5]);continue}L.push([x+(i-1)*w*.31-x,f*FH+.95,f*FH+2.25,.5])}return L.map(q=>[x+q[0],q[1],q[2],q[3]])};
    const fw=wins(1),bw=wins(1);wall(A,0,x0,x1,z1-T/2,y,h,fw,wc);wall(A,0,x0,x1,z0+T/2,y,h,bw,wc);
    const sw=[];for(let f=1;f<F;f++)sw.push([z+d*.2,f*FH+.95,f*FH+2.25,.45]);wall(A,1,z0+T,z1-T,x0+T/2,y,h,sw,wc);wall(A,1,z0+T,z1-T,x1-T/2,y,h,sw,wc);
    // 박공과 지붕(마루는 바다 쪽으로 뻗는다)
    const ph=w*.48;for(const s of [-1,1]){const q=new THREE.Shape();q.moveTo(-w/2,0);q.lineTo(0,ph);q.lineTo(w/2,0);const g=new THREE.ExtrudeGeometry(q,{depth:T,bevelEnabled:false});g.translate(x,y+h,s>0?z1-T:z0);A.push(tint(g,wc))}
    const ov=.45,run=w/2+ov,L=Math.hypot(run,run*ph/(w/2)),an=Math.atan2(ph,w/2),rf=k%3===2?G.roofB:G.roofA,rc=new THREE.Color(k%3===2?0x8d9096:0xffffff).multiplyScalar(rr(.8,1));
    for(const s of [-1,1]){const g=roofG(L,d+.8,.42);g.applyMatrix4(M4(V(x+s*(run/2-.02),y+h+ph-Math.sin(an)*L/2+.1,z),E(0,0,-s*an)));rf.push(tint(g,rc))}
    G.brk.push(cb(0xd0b8a8,.75,ph*.9+.9,.75,x+w*.27,y+h+ph*.5,z-d*.2));G.wood.push(cb(0x4a3a2c,.16,.16,d+.8,x,y+h+ph+.1,z));
    // 바닥과 층
    G.wood.push(cb(0x8a7458,w-T*2,.1,d-T*2,x,y+.09,z),cb(0xb5a78c,w-T*2,.14,d-T*2,x,y+F*FH-.07,z));
    const SW=1.15,zA=z0+T+1.3,zB=z1-T-1.3,st=[];for(let f=0;f<F-1;f++){const sd=f%2?1:-1,sx0=sd<0?x0+T:x1-T-SW,sx1=sx0+SW,fy=y+(f+1)*FH,n=13,dz=(zB-zA)/n;st.push({x0:sx0,x1:sx1,a:zA,b:zB,y0:y+f*FH+(f?0:.12),y1:fy});
      for(let i=0;i<n;i++)G.wood.push(cb(0x6b563f,SW-.08,.05,dz+.04,sx0+SW/2,y+f*FH+(i+1)*FH/n-.03,zA+(i+.5)*dz),cb(0x5a4431,SW-.08,FH/n,.03,sx0+SW/2,y+f*FH+(i+.5)*FH/n,zA+i*dz));
      for(const q of [sx0+.04,sx1-.04])G.wood.push(cb(0x4a3a2a,.06,.24,Math.hypot(zB-zA,FH),q,y+f*FH+FH/2-.1,(zA+zB)/2,-Math.atan2(FH,zB-zA),0,0));
      const mx0=sd<0?sx1:x0+T,mx1=sd<0?x1-T:sx0,c=0x7d6a50;G.wood.push(cb(c,mx1-mx0,.14,d-T*2,(mx0+mx1)/2,fy-.07,z),cb(c,SW,.14,zA-.1-z0-T,sx0+SW/2,fy-.07,(z0+T+zA-.1)/2),cb(c,SW,.14,z1-T-zB,sx0+SW/2,fy-.07,(zB+z1-T)/2));
      const rx=sd<0?sx1:sx0;for(let i=0;i<5;i++)G.wood.push(cb(0x4a3a2a,.05,.9,.05,rx,fy+.45,zA+i*(zB-zA)/4));G.wood.push(cb(0x4a3a2a,.05,.06,zB-zA,rx,fy+.9,(zA+zB)/2))}
    HS[HS.length-1].st=st;
    G.stone.push(cb(0x9a9486,w+.14,.5,.12,x,y+.2,z0-.05),cb(0x9a9486,.12,.5,d+.14,x0-.05,y+.2,z),cb(0x9a9486,.12,.5,d+.14,x1+.05,y+.2,z));for(const s of [-1,1])G.stone.push(cb(0x9a9486,w/2-.62+.07,.5,.12,x+s*(w/4+.31+.035),y+.2,z1+.05));
    // 창틀·덧문·문틀
    for(const [L_,zz,s] of [[fw,z1,1],[bw,z0,-1]])for(const q of L_){const dr=q[1]===0;if(dr){G.wood.push(cb(0x3f3226,.1,2.3,T+.06,q[0]-.67,y+1.15,zz-s*T/2),cb(0x3f3226,.1,2.3,T+.06,q[0]+.67,y+1.15,zz-s*T/2),cb(0x3f3226,1.44,.1,T+.06,q[0],y+2.25,zz-s*T/2),cb(sc_,.06,2.1,1.1,q[0]+.66,y+1.1,zz+s*.55,0,s*.12,0));continue}
      G.stone.push(cb(0xb9b2a2,1.2,.08,.2,q[0],y+q[1]-.04,zz+s*.06));if(!(s>0&&q[1]>2))G.wood.push(cb(0xd8d0bb,.06,1.3,.06,q[0],y+(q[1]+q[2])/2,zz-s*.1),cb(0xd8d0bb,1,.06,.06,q[0],y+(q[1]+q[2])/2,zz-s*.1));/* 바다 쪽 위층 창은 기관총 시야를 가리지 않게 창살이 없다 */
      for(const e of [-1,1])G.wood.push(cb(sc_,.46,1.32,.05,q[0]+e*.75,y+(q[1]+q[2])/2,zz+s*.04,0,-e*s*rr(0,.25),0))}
    // 살림: 탁자와 상자
    if(Q.hi){G.wood.push(cb(0x6b563f,1.5,.07,.8,x+w*.2,y+.85,z-d*.2));for(const e of [-1,1])for(const f of [-1,1])G.wood.push(cb(0x5a4431,.07,.75,.07,x+w*.2+e*.65,y+.47,z-d*.2+f*.32));G.wood.push(cb(0x5a4a38,.8,.6,.6,x-w*.3,y+.4,z+d*.25,0,.3,0))}
    // 막는 조각: 옆벽, 문 양옆, 문 위(총알만), 지붕(총알만)
    // 창은 총알이 지나간다: 상자의 여덟째 값이 구멍 목록 [가운데, 아래, 위, 반폭], 아홉째가 벽이 뻗는 쪽(0 x, 1 z). 문 위 벽은 위층에서 나가지 못하게 막는다
    const top=y+h+ph*.5,hl=(b,L,ax)=>{b[7]=L.map(q=>[q[0],y+q[1],y+q[2],q[3]]);b[8]=ax};hl(box(x0,x0+T,z0,z1,y-1,top),sw,1);hl(box(x1-T,x1,z0,z1,y-1,top),sw,1);for(const [zz0,zz1,L] of [[z1-T,z1,fw],[z0,z0+T,bw]]){hl(box(x0,x-.62,zz0,zz1,y-1,top),L,0);hl(box(x+.62,x1,zz0,zz1,y-1,top),L,0);hl(box(x-.62,x+.62,zz0,zz1,y+2.2,top),L,0)}
    for(let f=1;f<=F;f++)box(x0,x1,z0,z1,y+f*FH-.2,y+f*FH,1);box(x0,x1,z0,z1,y+h,top,1)};
  // 앞줄과 뒷줄
  let k=0;for(const e of [-1,1])[[12,9.5],[27,10.5],[42,9],[56,10],[72,11],[90,10],[110,12]].forEach(([x,w],i)=>{if(e>0&&i>3)return;const far=x>60;house(e*x,-121+rr(-.8,.8),w,11,far?2:[3,2,4,2][(i+(e>0?1:0))%4],(e>0&&i===1)||(e<0&&i===0),k++);if(!(e<0&&i===3))house(e*(x-4),-147.5,w,9,far?2:[2,3,2,2][(i+(e>0?0:1))%4],e>0&&i===0,k++)});
  // 집 사이 골목을 막는 뜰 담
  for(const e of [-1,1])for(let i=0;i<(e>0?3:4);i++){const x=e*[19.6,34.9,49,63][i],z=-116.4,y=H(x,z);G.stone.push(cb(0xa39a8a,4.6,1.7,.32,x,y+.8,z),cb(0x8a8274,4.8,.14,.46,x,y+1.7,z));box(x-2.4,x+2.4,z-.25,z+.25,y-1,y+1.75)}
  // 마을 뒤편 돌담, 헛간, 건초 더미
  const SW=[];for(const [a,b,z] of [[14,22,-158.6],[2,9,-156.6],[-10,-3,-160.4],[-21,-14,-156.8],[-42,-35,-159.6],[-60,-53,-156]]){const x=(a+b)/2,y=H(x,z);SW.push(bx(b-a,1.5,.44,x,y+.6,z),bx(b-a+.1,.12,.58,x,y+1.4,z));box(a,b,z-.25,z+.25,y-1,y+1.4)}
  for(const [x,a,b] of [[11.6,-168,-162.5],[-13,-167,-162],[-47.5,-167,-161.5],[-62,-142,-138.5]]){const z=(a+b)/2,y=H(x,z);SW.push(bx(.44,1.5,b-a,x,y+.6,z),bx(.58,.12,b-a+.1,x,y+1.4,z));box(x-.25,x+.25,a,b,y-1,y+1.4)}
  add(sc,merge(SW,.5),gray(std('stw',1,{color:0xd8d2c4}),'.55','1.,.98,.92'));
  for(const [x,z] of [[-1,-168.5],[-49,-171]]){const y=H(x,z);G.wood.push(cb(0x7a664c,5,2.6,3.6,x,y+1.2,z));for(const s of [-1,1]){const g=roofG(3.3,4.4,.42);g.applyMatrix4(M4(V(x+s*1.4,y+3.1,z),E(0,0,-s*.5)));G.roofB.push(tint(g,0x9a9da2))}box(x-2.5,x+2.5,z-1.8,z+1.8,y-1,y+3.4)}
  {const hm=new THREE.MeshStandardMaterial({map:TEX.sack_d,normalMap:TEX.sack_n,roughness:1,color:0xa89462}),HY=[];for(const [x,z] of [[25,-164],[-23,-164.5],[-37,-166]]){const y=H(x,z),a=new THREE.CylinderGeometry(1.25,1.7,1.6,14),b=new THREE.ConeGeometry(1.4,1.3,14);a.translate(x,y+.75,z);b.translate(x,y+2.2,z);HY.push(a,b);cov.push({x,z,r:1.6,h:2.3,k:'hay'})}add(sc,merge(HY),hm)}
  // 교회: 탑과 본채
  {const x=34,z=-176,y=H(x,z)-.1,c=0xcfc6b2;G.stone.push(cb(c,5,17,5,x,y+8.5,z),cb(c,9,7,17,x,y+3.5,z-10),cb(0x3a3d40,1.1,2.2,.2,x,y+12.6,z+2.45),cb(0x3a3d40,1.3,2.6,.2,x,y+1.3,z+2.45));const sp=new THREE.ConeGeometry(3.9,9,4);sp.rotateY(Math.PI/4);sp.translate(x,y+21.5,z);G.roofB.push(tint(sp,0x7d8288));for(const s of [-1,1]){const g=roofG(6.6,17.6,.42);g.applyMatrix4(M4(V(x+s*2.5,y+8.6,z-10),E(0,0,-s*.72)));G.roofB.push(tint(g,0x8d9096))}box(x-2.5,x+2.5,z-2.5,z+2.5,y-1,y+25);box(x-4.5,x+4.5,z-18.5,z-1.5,y-1,y+12)}
  const mk=(L,m,s=.4)=>{const g=join(L,s);if(g)add(sc,g,m)};const vc=(n,o={})=>{const m=std(n,1,{vertexColors:true,...o});return m};
  mk(G.plw,vc('plw',{roughness:.95}),.45);mk(G.brk,vc('brk'),.5);mk(G.stone,gray(vc('conc'),'.5','1.05,1.,.92'),.35);mk(G.wood,vc('wood'),.7);
  {const a=join(G.roofA),b=join(G.roofB);if(a)add(sc,a,vc('roof',{color:0xd2b8a6}));if(b)add(sc,b,vc('slate'))}}

// 방파제: 가운데 틈(|x|<3.5)만 열려 있다
export function seawall(sc,conc){const A=[];for(let s=-1;s<=1;s+=2)for(let i=0;i<17;i++){const x=s*(5.55+i*4.05),y=H(x,-82.6);A.push(bx(4.07,2.2,.55,x,y+.02+rr(-.03,.03),-84.1,0,rr(-.012,.012),0),bx(4.12,.16,.75,x,y+1.12,-84.1))}add(sc,merge(A,.28),conc);for(const s of [-1,1])box(s>0?3.5:-76,s>0?76:-3.5,-84.45,-83.75,-2,H(s*20,-82.6)+1.2)}
// 철조망. 가운데 [-4,4]는 따로 두어 독일 편에서 뚫리면 사라진다
export function wires(sc){const a=new THREE.Group(),g=new THREE.Group();LD.wire(a,[[-70,-89,-4,-89],[4,-89,64,-89]]);LD.wire(g,[[-4,-89,4,-89]]);sc.add(a,g);return g}
// 갈 수 없는 경계: 해변 양옆은 바위, 마을 서쪽과 뒤는 두 겹 철조망, 바다는 통 줄
export function edges(sc,ga,ma,Q){const L=[],KZ=[];const rk=(x,z,s)=>(KZ.push((x>0?'r':'l')+Math.floor(z/18)),L).push(M4(V(x,Math.max(H(x,z),-.3)+s*.25,z),E(rr(-.3,.3),R()*6.28,rr(-.3,.3)),V(s*rr(.9,1.2),s*rr(.9,1.5),s*rr(.9,1.2))));
  for(const e of [-1,1])for(let z=14;z>(e<0?-113:-192);z-=2.6){if(z<-114.5&&z>-127.5)continue;const s=rr(2.4,3.4);rk(e*(59.6+s*.55),z,s);rk(e*(61.5+s),z+rr(-1,1),s*rr(.9,1.3))}
  // 한 덩어리로 두면 안 보이는 쪽까지 늘 그린다. 옆·앞뒤 18m 씩 나눠 보이는 것만 그리고, 휴대폰에서는 그림자를 뺀다
  {const C={};L.forEach((m,i)=>(C[KZ[i]]=C[KZ[i]]||[]).push(m));for(const k in C)inst(sc,ga,ma,C[k],Q.hi)}const g=new THREE.Group();LD.wire(g,[[-59,-114.6,-81,-114.6],[-81.2,-114.6,-81.2,-192.6],[-81,-193,59,-193],[-59.4,-114.2,-81,-113.8],[-81.8,-114.6,-81.8,-192.6],[-81,-193.6,59,-193.6]]);sc.add(g);
  const B=[];for(let x=-58;x<59;x+=3){const c=new THREE.CylinderGeometry(.3,.3,.85,10);c.rotateZ(Math.PI/2);c.translate(x,.05,13.4);B.push(c)}add(sc,merge(B),new THREE.MeshStandardMaterial({color:0x6a4a38,roughness:.8}))}

// 기관총 진지의 모래주머니 반원(바깥 기관총): 앞이 ry 쪽
export function outer(sc,x,z,ry,cov){const y=H(x,z);LD.bags(sc,[{x,z,r:1.4,a0:ry-1.5,a1:ry+1.5,n:4,y:y-.04,gap:[ry-.26,ry+.26,2]}]);for(let i=-2;i<=2;i++){const b=ry+i*.62;cov.push({x:x+Math.sin(b)*1.4,z:z+Math.cos(b)*1.4,r:.4,h:i?.72:.5,k:'bag'})}const f=(d,h)=>V(x+Math.sin(ry)*d,y+h,z+Math.cos(ry)*d);return {x,z,ry,k:'nest',muzzle:f(1.62,.82),slot:f(.1,-.42),at:f(.78,.82)}}
// 독일 소총수 자리의 모래주머니
export function pits(sc,L,cov){LD.bags(sc,L.map(([x,z])=>({x,z,r:1.25,a0:-1.25,a1:1.25,n:3,y:H(x,z)-.04})));for(const [x,z] of L)for(const a of [-.8,0,.8])cov.push({x:x+Math.sin(a)*1.25,z:z+Math.cos(a)*1.25,r:.42,h:.55,k:'bag'})}
// 참호의 나무 벽과 앞쪽 모래주머니
export function trench(sc,wood,cov){const P=[],S=[];for(let i=0;i<TRE.length-1;i++){const [a,b]=TRE[i],[c,d]=TRE[i+1],n=Math.hypot(c-a,d-b),ux=(c-a)/n,uz=(d-b)/n,ry=Math.atan2(-uz,ux);
    for(let q=.15;q<n;q+=.24)P.push(bx(.19,.035,1.0,a+ux*q,H(a+ux*q,b+uz*q)+.05,b+uz*q,0,ry,0));
    for(const s of [-1,1])for(let q=.1;q<n;q+=.9){const x=a+ux*q-uz*s*.80,z=b+uz*q+ux*s*.80,y=H(a+ux*q,b+uz*q);if(R()<.9)P.push(bx(.085,1.5,.085,x,y+.62,z,rr(-.05,.05),ry,rr(-.05,.05)));for(let k=0;k<3;k++)if(R()<.88)P.push(bx(.95,.25,.028,x+ux*.45-uz*s*.05,y+.2+k*.30,z+uz*.45+ux*s*.05,0,ry+rr(-.02,.02),rr(-.035,.035)))}
    S.push({x:a-uz*1.25,z:b+ux*1.25+0,x1:c-uz*1.25,z1:d+ux*1.25,n:2})}
  add(sc,merge(P,.55),wood);LD.bags(sc,S.map(s=>s.z>-100?s:{...s}));for(const s of S)for(let k=0;k<=8;k++)cov.push({x:lerp(s.x,s.x1,k/8),z:lerp(s.z,s.z1,k/8),r:.55,h:.42,k:'bag'})}

// 카지노: 진지로 바꾼 낮은 콘크리트 건물(-54,-135)과 안길을 보는 벙커(-46,-135). 프랑스 편에서 터지면 잔해로 바뀐다
export function casino(sc,conc,wood){const cx=-54,cz=-135,y=H(cx,cz)-.05,g=new THREE.Group(),A=[],top=y+3.6,CB=[];
  for(const k of [-1,1])A.push(bx(9,3.7,.5,cx,y+1.8,cz+k*6.25));for(const e of [-1,1]){for(const k of [-1,1])A.push(bx(.5,3.7,5.2,cx+e*4.25,y+1.8,cz+k*3.4));A.push(bx(.5,1.3,1.6,cx+e*4.25,y+3.0,cz))}
  A.push(bx(9.5,.4,13.5,cx,y+3.75,cz),bx(3,1.4,5,cx-.6,y+4.5,cz),bx(9.9,.5,.3,cx,y+4.1,cz+6.7),bx(9.9,.5,.3,cx,y+4.1,cz-6.7),bx(8.4,.1,12.4,cx,y+.06,cz));for(const k of [-1,1])A.push(bx(.5,3.5,.5,cx,y+1.75,cz+k*3));
  add(g,merge(A,.22),conc);const W=[bx(2.2,.08,1,cx+1.8,y+.95,cz-3.8),bx(1.2,.8,.8,cx-2.8,y+.5,cz-4.9),bx(.9,.6,.9,cx-2.6,y+.4,cz+4.6),bx(1.6,.5,.6,cx+2.9,y+.35,cz+3.2)];add(g,merge(W,.7),wood);
  const door=add(g,boxUV(bx(.14,2.4,1.56,cx-4.3,y+1.2,cz),.7),wood);sc.add(g);
  const P=(x0,x1,z0,z1,y0,y1,k)=>{const b=box(x0,x1,z0,z1,y0,y1,k);CB.push([b,b[0],b[1]]);return b};
  P(cx-4.5,cx+4.5,cz-6.5,cz-6,y-1,top);P(cx-4.5,cx+4.5,cz+6,cz+6.5,y-1,top);for(const e of [-1,1]){const a=e<0?cx-4.5:cx+4,b=a+.5;P(a,b,cz-6.5,cz-.8,y-1,top);P(a,b,cz+.8,cz+6.5,y-1,top);P(a,b,cz-.8,cz+.8,y+2.3,top,2)}P(cx-4.7,cx+4.7,cz-6.7,cz+6.7,y+3.4,y+4.2,1);
  const DR=box(900,901,cz-.8,cz+.8,y-1,y+2.3);
  // 잔해
  const RU=new THREE.Group(),L=[],cg=merge([bx(.9,.55,.7),bx(.5,.7,.5,.3,.2,.1,.4,.6,.2)],.4);for(let i=0;i<110;i++){const u=(i*.618)%1,v=(i*.3819+.2)%1,x=-59.5+u*17.5,z=cz-7+v*14,k=1-Math.abs(v-.5)*.7;L.push(M4(V(x,H(x,z)+.25*k+(i%7===0?.5:0),z),E(Math.sin(i*3)*.5,i*1.7,Math.cos(i*5)*.5),V(1+(i%5)*.45,.6+(i%3)*.3,1+(i%4)*.4)))}inst(RU,cg,conc,L);
  const S=[];for(const [x,z,h] of [[-58.4,cz-6,2.6],[-58.4,cz+6,1.9],[-49.6,cz-6.2,1.6]])S.push(bx(1.4,h,.5,x,y+h/2,z,.06,.2,.08),bx(.5,h*.8,1.6,x+.5,y+h*.4,z+.6,.05,.2,0));add(RU,merge(S,.22),conc);RU.visible=false;sc.add(RU);
  return {g,RU,door,DR,CB,y,x:cx,z:cz}}
// 전화 기둥과 카지노로 가는 전화선
export function phone(sc,bark,PH){const [x,z]=PH,y=H(x,z),A=[new THREE.CylinderGeometry(.09,.13,6,8).translate(x,y+3,z),bx(1.4,.1,.1,x,y+5.6,z),bx(.42,.6,.3,x,y+1.35,z-.2)];add(sc,merge(A),bark);const g=new THREE.Group();for(const k of [-.6,.6]){const p=[];for(let i=0;i<=20;i++){const t=i/20;p.push(V(lerp(x+k,-52,t),lerp(y+5.7,H(-53,-135)+4.1,t)-Math.sin(t*Math.PI)*1.2,lerp(z,-141+k,t)))}g.add(new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(p),40,.012,4),new THREE.MeshStandardMaterial({color:0x1c1c1a,roughness:.6})))}sc.add(g);return g}
// 가로등(바닷가 길)
export function lamps(sc){const A=[],m=new THREE.MeshStandardMaterial({color:0x3b3f3c,roughness:.6,metalness:.5});for(let i=0;i<9;i++){const x=-52+i*13+rr(-2,2),z=-104.4,y=H(x,z),t=i%4===1?.45:0,q=E(0,0,t),P=(g,p)=>{g.applyMatrix4(M4(V(...p).applyQuaternion(q).add(V(x,y,z)),q));return g};A.push(P(new THREE.CylinderGeometry(.05,.08,4.4,8),[0,2.2,0]),P(new THREE.BoxGeometry(.9,.06,.06),[.4,4.3,0]),P(new THREE.SphereGeometry(.16,10,8),[.8,4.2,0]))}add(sc,merge(A),m)}
// 폭약 가방
export function satchel(){const g=merge([bx(.5,.34,.3,0,.2,0),bx(.52,.06,.1,0,.38,0),bx(.06,.3,.32,.12,.2,0)],2);const m=new THREE.Mesh(g,new THREE.MeshStandardMaterial({map:TEX.sack_d,normalMap:TEX.sack_n,color:0x8a8458,roughness:1}));m.castShadow=true;m.visible=false;return m}
// 초병의 등불: 손에 든 불빛과 땅에 비친 빛
export function lantern(){const g=new THREE.Group(),a=new THREE.Mesh(new THREE.SphereGeometry(.06,8,6),new THREE.MeshBasicMaterial({color:new THREE.Color(5,2.6,.8),fog:false}));a.position.set(-.3,1.02,.32);const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d'),q=x.createRadialGradient(32,32,0,32,32,32);q.addColorStop(0,'rgba(255,200,120,1)');q.addColorStop(1,'rgba(255,200,120,0)');x.fillStyle=q;x.fillRect(0,0,64,64);
  const b=new THREE.Mesh(new THREE.PlaneGeometry(6,9),new THREE.MeshBasicMaterial({map:new THREE.CanvasTexture(c),transparent:true,opacity:.42,blending:THREE.AdditiveBlending,depthWrite:false,fog:false}));b.rotation.x=-Math.PI/2;b.position.set(0,.16,4.4);g.add(a,b);g.visible=false;return g}
