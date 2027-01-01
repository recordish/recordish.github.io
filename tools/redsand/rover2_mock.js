// Red Sand 탐사차 겉모습 시안 3개(사용자 2026-12-31 "디자인개선 시안3개"). 바퀴 자리와 크기는 지금 차 그대로, 겉몸만 바꾼다
// 게임 화면 안에서 돌린다: tools/redsand/rover2_shot.js 가 게임을 띄운 뒤 이 파일을 넣고 ROVER[n][1]()을 세워 찍는다. 앞은 +x, 발밑이 y=0
var ROVER=(()=>{const V=(x,y,z)=>new THREE.Vector3(x,y,z),PI=Math.PI,
 M=(c,r,m,e,o)=>L(c,Object.assign({roughness:r,metalness:m,env:e},o||{})),
 mesh=(g,geo,m,x,y,z)=>add(geo,m,x||0,y||0,z||0,g),
 rod=(g,a,b,r,m,n)=>{const d=b.clone().sub(a),o=mesh(g,new THREE.CylinderGeometry(r,r,d.length(),n||10),m);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());return o},
 // 축이 x 또는 z 인 원통
 cx=(g,r,l,m,x,y,z,n)=>{const o=mesh(g,new THREE.CylinderGeometry(r,r,l,n||24),m,x,y,z);o.rotation.z=PI/2;return o},
 cz=(g,r,l,m,x,y,z,n)=>{const o=mesh(g,new THREE.CylinderGeometry(r,r,l,n||24),m,x,y,z);o.rotation.x=PI/2;return o},
 // 모서리 둥근 옆모습
 sh=(pts,r)=>{const s=new THREE.Shape(),n=pts.length;for(let i=0;i<n;i++){const a=pts[(i+n-1)%n],b=pts[i],c=pts[(i+1)%n],l1=Math.hypot(b[0]-a[0],b[1]-a[1]),l2=Math.hypot(c[0]-b[0],c[1]-b[1]),q=Math.min(Array.isArray(r)?r[i]:r,l1/2,l2/2),
  p1=[b[0]+(a[0]-b[0])/l1*q,b[1]+(a[1]-b[1])/l1*q],p2=[b[0]+(c[0]-b[0])/l2*q,b[1]+(c[1]-b[1])/l2*q];i?s.lineTo(p1[0],p1[1]):s.moveTo(p1[0],p1[1]);s.quadraticCurveTo(b[0],b[1],p2[0],p2[1])}s.closePath();return s},
 // 옆모습을 폭 w 만큼 밀어낸 덩어리. bv 는 옆면 모서리를 둥글리는 폭, z0 는 가운데 자리
 ext=(g,pts,r,w,bv,m,z0)=>{const geo=new THREE.ExtrudeGeometry(sh(pts,r),{depth:w-2*bv,bevelEnabled:bv>0,bevelThickness:bv,bevelSize:bv,bevelOffset:-bv,bevelSegments:5,curveSegments:10});geo.translate(0,0,-(w-2*bv)/2+(z0||0));return mesh(g,geo,m)},
 solar=()=>{const c=document.createElement('canvas');c.width=256;c.height=128;const q=c.getContext('2d');q.fillStyle='#0d1c3a';q.fillRect(0,0,256,128);for(let i=0;i<8;i++)for(let j=0;j<4;j++){q.fillStyle=(i+j)%2?'#16306a':'#1a3a7c';q.fillRect(i*32+2,j*32+2,28,28)}const t=new THREE.CanvasTexture(c);t.encoding=THREE.sRGBEncoding;return L(0xffffff,{map:t,roughness:.18,metalness:.5,env:1.1})},
 dish=(g,x,y,z,r,tx,tz,m,MS)=>{const p=[];for(let i=0;i<=10;i++){const u=i/10*r;p.push(new THREE.Vector2(u,u*u*.55/r))}const d=new THREE.Group();mesh(d,new THREE.LatheGeometry(p,28),m);rod(d,V(0,0,0),V(0,r*.62,0),.012,MS,6);mesh(d,new THREE.SphereGeometry(r*.09,10,8),MS,0,r*.62,0);d.position.set(x,y+.28,z);d.rotation.set(tx,0,tz);g.add(d);rod(g,V(x,y,z),V(x,y+.3,z),.03,MS,8);return d},
 lamp=(g,x,y,z,r)=>{const o=mesh(g,new THREE.CylinderGeometry(r,r,.05,16),glow(0xfff2cc),x,y,z);o.rotation.z=PI/2;return o},
 // 아래 틀: 뼈대, 굴대, 버팀대, 바퀴 여섯(지금 바퀴 그대로), 흙받이
 base=(g,DK,MS,fen)=>{box(4.7,.2,1.2,DK,0,1,0,g);for(const x of[-1.75,0,1.75]){cz(g,.07,2.0,MS,x,.6,0,10);for(const k of[-1,1]){rod(g,V(x-.28,.98,k*.52),V(x,.62,k*.78),.05,MS);rod(g,V(x+.28,.98,k*.52),V(x,.62,k*.78),.05,MS);
   if(fen){const f=mesh(g,new THREE.CylinderGeometry(.74,.74,.56,22,1,true,PI/2+.35,PI-.7),fen,x,.6,k*1.05);f.rotation.x=PI/2}}}
  RV.wh.forEach(w=>{const c=w.clone();c.rotation.set(0,0,0);g.add(c)})};
const mats=()=>({W:M(0xe6e3dc,.5,.12,.6),OR:M(0xd2561f,.55,.1,.4),GL:M(0x5a3d22,.06,.45,2.2),DK:M(0x24262a,.6,.3,.3),MS:M(0xa9adb2,.5,.7,.6),GY:M(0x8d9094,.5,.5,.6),FE:M(0x2e3035,.7,.2,.2,{side:THREE.DoubleSide}),DI:M(0xe6e3dc,.5,.12,.6,{side:THREE.DoubleSide})});
return[
['탐사 캡슐형',()=>{const g=new THREE.Group(),{W,OR,GL,DK,MS,GY,FE,DI}=mats();base(g,DK,MS,FE);
 // 둥글린 한 덩어리 몸체와 코를 감싸는 큰 앞유리
 ext(g,[[-2.45,1.12],[-2.45,2.7],[-2.2,2.95],[.95,2.95],[1.9,2.6],[2.6,1.8],[2.6,1.12]],[.25,.3,.3,.35,.3,.3,.2],2.3,.24,W);
 ext(g,[[.9,3],[1.94,2.63],[2.65,1.82],[2.56,1.7],[1.82,2.44],[.9,2.8]],.05,1.82,.05,GL);
 ext(g,[[-2.47,1.5],[-2.47,1.66],[2.62,1.66],[2.62,1.5]],.02,2.33,.03,OR);
 for(const k of[-1,1]){ext(g,[[.72,1.95],[.72,2.6],[1.02,2.62],[1.74,2.34],[2.12,1.95]],.09,.04,0,GL,k*1.155);
  for(const x of[-.45,-1.5]){cz(g,.25,.05,GL,x,2.2,k*1.15);const t=mesh(g,new THREE.TorusGeometry(.27,.035,8,24),OR,x,2.2,k*1.165);}
  lamp(g,2.62,1.32,k*.72,.13);box(.04,.5,.04,GY,.3,2.2,k*1.17,g)}
 box(.05,.09,1.1,DK,2.61,1.32,0,g);
 // 뒤 문과 발판
 cx(g,.58,.08,MS,-2.47,2,0,28);cx(g,.42,.1,W,-2.5,2,0,28);cx(g,.14,.12,GL,-2.52,2.15,0,16);for(const y of[1.05,1.3])box(.25,.04,.8,GY,-2.58,y,0,g);
 // 지붕: 태양판, 카메라 기둥, 접시 안테나
 box(2.3,.05,1.7,solar(),-1,3,0,g);box(2.4,.04,1.8,GY,-1,2.97,0,g);
 rod(g,V(.55,2.95,-.8),V(.55,3.85,-.8),.035,MS);box(.16,.16,.36,W,.6,3.9,-.8,g);for(const z of[-.9,-.7])cx(g,.045,.06,GL,.69,3.9,z,12);
 dish(g,.35,2.95,.65,.42,0,-.55,DI,MS);box(.7,.22,.6,GY,.2,3.05,-.1,g);return g}],
['장거리 트럭형',()=>{const g=new THREE.Group(),{W,OR,GL,DK,MS,GY,FE,DI}=mats();base(g,DK,MS,FE);
 // 앞은 운전실, 뒤는 짐칸
 ext(g,[[.45,1.12],[.45,2.75],[1.55,2.75],[2.3,2.05],[2.62,1.8],[2.62,1.12]],[.1,.2,.25,.2,.2,.15],2.3,.18,W);
 ext(g,[[1.5,2.82],[2.35,2.04],[2.27,1.96],[1.42,2.72]],.03,1.86,.03,GL);
 ext(g,[[.43,1.44],[.43,1.6],[2.64,1.6],[2.64,1.44]],.02,2.33,.03,OR);
 for(const k of[-1,1]){ext(g,[[.7,1.98],[.7,2.58],[1.48,2.58],[2.08,2.02],[2.08,1.98]],.08,.04,0,GL,k*1.155);box(.16,.04,.04,GY,.85,1.82,k*1.17,g);lamp(g,2.64,1.3,k*.75,.14);
  box(3.15,.32,.06,W,-1.1,1.6,k*1.1,g);box(3.15,.06,.1,OR,-1.1,1.78,k*1.1,g);
  // 짐칸 틀
  for(const x of[-.3,-2.55])rod(g,V(x,1.45,k*1.06),V(x,2.75,k*1.06),.045,GY);rod(g,V(.45,2.75,k*1.06),V(-2.55,2.75,k*1.06),.045,GY);
  // 물·산소 통
  cx(g,.4,1.5,W,-.75,1.86,k*.5,24);for(const e of[-1,1]){const s=mesh(g,new THREE.SphereGeometry(.4,20,14),OR,-.75+e*.75,1.86,k*.5);s.scale.x=.45}for(const e of[-.35,.35])cx(g,.415,.07,GY,-.75+e,1.86,k*.5,24)}
 for(const x of[-.3,-2.55])rod(g,V(x,2.75,-1.06),V(x,2.75,1.06),.045,GY);
 box(3.2,.3,2.26,DK,-1.1,1.27,0,g);box(.8,.7,.8,GY,-2.05,1.8,.5,g);box(.82,.08,.82,OR,-2.05,2.05,.5,g);
 {const p=box(.9,.8,.1,solar(),-2.05,1.85,-.5,g);p.rotation.x=.25;const q=box(.9,.8,.1,solar(),-2.05,1.85,-.72,g);q.rotation.x=.25}
 // 지붕 등, 안테나, 앞 보호대, 뒤 예비 바퀴
 box(.14,.12,1.7,DK,1.42,2.84,0,g);for(const z of[-.6,-.2,.2,.6])lamp(g,1.5,2.84,z,.09);rod(g,V(.65,2.75,-.9),V(.55,4.3,-.9),.012,MS,6);dish(g,.9,2.75,.55,.32,0,-.5,DI,MS);
 for(const y of[1.18,1.62])rod(g,V(2.78,y,-1),V(2.78,y,1),.045,GY);for(const z of[-.45,.45])rod(g,V(2.78,1.05,z),V(2.78,1.75,z),.045,GY);for(const z of[-.45,.45])rod(g,V(2.5,1.2,z),V(2.78,1.2,z),.04,GY);
 {const c=RV.wh[0].clone();c.position.set(-2.95,1.75,0);c.rotation.set(0,PI/2,0);c.scale.setScalar(.9);g.add(c);box(.3,.1,.3,DK,-2.72,1.75,0,g)}return g}],
['원통 거주차형',()=>{const g=new THREE.Group(),{W,OR,GL,DK,MS,GY,FE,DI}=mats();base(g,DK,MS,FE);
 // 가로로 누운 압력 원통, 앞은 통유리 돔
 for(const x of[-1.7,.5])box(.3,.3,1.7,DK,x,1.2,0,g);
 cx(g,1.12,3.5,W,-.45,2.3,0,48);{const s=mesh(g,new THREE.SphereGeometry(1.12,40,24),W,-2.2,2.3,0);s.scale.x=.42}
 {const s=mesh(g,new THREE.SphereGeometry(1.08,40,26),GL,1.3,2.3,0);s.scale.x=1.05;const t=mesh(g,new THREE.TorusGeometry(1.12,.08,10,48),W,1.3,2.3,0);t.rotation.y=PI/2;}
 for(const x of[-.1,-1.95]){const t=mesh(g,new THREE.TorusGeometry(1.135,.05,10,48),OR,x,2.3,0);t.rotation.y=PI/2}
 for(const k of[-1,1]){for(const x of[-.65,-1.4]){cz(g,.24,.1,GL,x,2.42,k*1.09);mesh(g,new THREE.TorusGeometry(.26,.035,8,24),MS,x,2.42,k*1.14)}
  // 옆 짐함과 접어 올린 태양판
  ext(g,[[-2.2,1.12],[-2.2,1.62],[1.6,1.62],[1.75,1.12]],.12,.4,.08,GY,k*.98);for(const x of[-1.5,-.3,.9])box(.3,.05,.03,OR,x,1.42,k*1.19,g);
  const p=box(2.5,.05,.95,solar(),-.65,3.22,k*.82,g);p.rotation.x=k*.62;lamp(g,2.5,1.12,k*.65,.13)}
 box(2.7,.14,.5,GY,-.65,3.44,0,g);box(.22,.3,2.1,DK,2.4,1.12,0,g);
 // 뒤 문, 접시 안테나, 꼭대기 등
 cx(g,.52,.1,MS,-2.68,2.3,0,28);{const t=mesh(g,new THREE.TorusGeometry(.26,.03,8,24),OR,-2.76,2.3,0);t.rotation.y=PI/2}for(const y of[1.05,1.3])box(.25,.04,.8,GY,-2.75,y,0,g);
 dish(g,-1.55,3.5,0,.45,0,.5,DI,MS);rod(g,V(.4,3.5,0),V(.4,4.1,0),.03,MS);mesh(g,new THREE.SphereGeometry(.07,10,8),glow(0xff5a3a),.4,4.13,0);return g}]];})();
