import * as THREE from 'three';
import {clone as SKC} from 'three/examples/jsm/utils/SkeletonUtils.js';
import {V,R,rr,clamp,lerp,ss,H,N} from './world.js';
const q1=new THREE.Quaternion(),q2=new THREE.Quaternion(),q3=new THREE.Quaternion(),q4=new THREE.Quaternion(),vg=V(),va=V(),vb=V(),vc=V(),vd=V(),ve=V(),vf=V(),m4=new THREE.Matrix4();
const wp=(b,o)=>o.setFromMatrixPosition(b.matrixWorld),wq=(b,o)=>{b.matrixWorld.decompose(vf,o,V());return o};
function setWQ(b,q){wq(b.parent,q3).invert();b.quaternion.copy(q3.multiply(q));b.updateWorldMatrix(false,true)}
export function basis(F,Nn,o=new THREE.Quaternion()){const x=F.clone().normalize(),z=x.clone().cross(Nn).normalize(),y=z.clone().cross(x);return o.setFromRotationMatrix(m4.makeBasis(x,y,z))}
// 두 뼈 팔: 어깨-팔꿈치-손을 목표에 맞춘다
export function ik(up,fo,ha,T,pole,hq){wp(up,va);wp(fo,vb);wp(ha,vc);const a=va.distanceTo(vb),b=vb.distanceTo(vc);vd.copy(T).sub(va);let L=clamp(vd.length(),.08,(a+b)*.998);vd.normalize();const ca=clamp((a*a+L*L-b*b)/(2*a*L),-1,1),sa=Math.sqrt(1-ca*ca);ve.copy(pole).addScaledVector(vd,-pole.dot(vd)).normalize();const E=V().copy(va).addScaledVector(vd,a*ca).addScaledVector(ve,a*sa);
  q1.setFromUnitVectors(V().copy(vb).sub(va).normalize(),V().copy(E).sub(va).normalize());wq(up,q2);setWQ(up,q1.clone().multiply(q2));
  wp(fo,vb);wp(ha,vc);const G=V().copy(va).addScaledVector(vd,L);q1.setFromUnitVectors(V().copy(vc).sub(vb).normalize(),G.sub(vb).normalize());wq(fo,q2);setWQ(fo,q1.clone().multiply(q2));if(hq)setWQ(ha,hq);
  // 손이 돌아간 만큼을 손목 한 마디에 몰지 않고 아래팔을 따라 조금씩 나눠 돌린다(비틀림 뼈 _Tw1~3, Kit 의 twist 가 만든다). 손목 소매가 사탕 껍질처럼 꼬이던 것
  const tb=fo.userData.tb||(fo.userData.tb=fo.children.filter(c=>/_Tw\d/.test(c.name)));if(tb.length){let th=0;const ax=vg.copy(ha.position).normalize();if(hq&&ha.userData.q0){const d=q4.fromArray(ha.userData.q0).invert().premultiply(ha.quaternion);th=2*Math.atan2(ax.x*d.x+ax.y*d.y+ax.z*d.z,d.w);const c=fo.name[0]==='L'?-1.75:1.75;th-=Math.round((th-c)/6.2831853)*6.2831853;fo.userData.th=th}tb.forEach((t,j)=>t.quaternion.setFromAxisAngle(ax,th*(j+1)/tb.length))}}
// 아래팔 비틀림 뼈: 아래팔 뼈 하나가 잡고 있던 살을 팔꿈치에서 손목까지 네 마디(아래팔, _Tw1~3)에 나눠 맡긴다. ik 가 손이 돌아간 각도를 1/3 씩 나눠 돌린다. 각도는 왼팔 -100°, 오른팔 +100° 를 가운데로 한 바퀴 안에서 고른다(사람 팔이 도는 쪽)
function twist(root){root.updateMatrixWorld(true);const N=3,done=new Set(),v=V(),sks=new Set(),ms=[];root.traverse(k=>{if(k.isSkinnedMesh)ms.push(k)});
  for(const s of ['L','R']){const fo=root.getObjectByName(s+'_Forearm'),ha=root.getObjectByName(s+'_Hand');if(!fo||!ha)continue;ha.userData.q0=ha.quaternion.toArray();const tw=[];for(let j=1;j<=N;j++){const t=new THREE.Bone();t.name=s+'_Tw'+j;fo.add(t);tw.push(t)}
    const ax=ha.position.clone().normalize(),len=ha.position.length();
    for(const k of ms){const sk=k.skeleton,iF=sk.bones.indexOf(fo);if(iF<0)continue;if(!sk.bones.includes(tw[0])){for(const t of tw){sk.bones.push(t);sk.boneInverses.push(sk.boneInverses[iF].clone())}sks.add(sk)}const id=tw.map(t=>sk.bones.indexOf(t)),g=k.geometry,key=g.uuid+s;if(done.has(key))continue;done.add(key);
      const P=g.attributes.position,I=g.attributes.skinIndex,W=g.attributes.skinWeight,M=sk.boneInverses[iF].clone().multiply(k.bindMatrix);
      for(let i=0;i<P.count;i++){const w={};let hit=0;for(let c=0;c<4;c++){const b=I.getComponent(i,c),x=W.getComponent(i,c);if(x<=0)continue;if(b===iF){hit=x}else w[b]=(w[b]||0)+x}if(!hit)continue;
        const u=clamp(v.fromBufferAttribute(P,i).applyMatrix4(M).dot(ax)/len,0,1)*N,n=Math.min(N-1,Math.floor(u)),f=u-n,A=n?id[n-1]:iF,B=id[n];w[A]=(w[A]||0)+hit*(1-f);if(f>0)w[B]=(w[B]||0)+hit*f;
        const L=Object.entries(w).sort((p,q)=>q[1]-p[1]).slice(0,4),sum=L.reduce((a,e)=>a+e[1],0);for(let c=0;c<4;c++){I.setComponent(i,c,L[c]?+L[c][0]:0);W.setComponent(i,c,L[c]?L[c][1]/sum:0)}}
      I.needsUpdate=W.needsUpdate=true}}
  for(const sk of sks){sk.boneMatrices=new Float32Array(sk.bones.length*16);if(sk.boneTexture){sk.boneTexture.dispose();sk.boneTexture=null}}}
// 쥔 모양: 방아쇠 손, 받치는 손, 주먹, 노리쇠, 수류탄
const GRIP={trig:[[-.5,.7,.8,0,1.3],[-.3,.3,.4],[.6,.45,.2],[.65,.45,.2],[.7,.45,.2]],cup:[[-.3,-.15,0],[-.1,0,0],[-.05,0,0],[0,0,0],[.08,0,0]],fist:[[.15,.1,0],[.5,.3,0],[.5,.3,0],[.5,.3,0],[.5,.3,0]],bolt:[[-.25,-.1,0],[.1,.1,0],[.12,.05,0],[.15,.05,0],[.18,.05,0]],nade:[[0,0,0],[.2,.1,0],[.2,.1,0],[.2,.1,0],[.2,.1,0]]};
GRIP.pull=GRIP.trig.map((a,i)=>i===1?[-.1,.62,.55]:a);// 방아쇠를 당긴 검지
// 닿을 때까지 굽히기: 손가락을 편 데서부터 조금씩 굽히다가 마디가 총 겉면에 닿기 직전에 멈춘다. o 는 총을 쥔 자세로 놓인 병사(1인칭 손), meshes 는 총 모형
export function fitGrip(kit,o,meshes,side,name,fingers){const rc=new THREE.Raycaster(),spec=GRIP[name].map(a=>a.slice()),hit=(a,b)=>{const d=b.clone().sub(a),L=d.length();rc.set(a,d.normalize());rc.far=L;return rc.intersectObjects(meshes,true).length>0};
  const put=(i,sp)=>{const t=spec.map(a=>a.slice());t[i]=sp;const L=kit.grip(side,t);for(let j=i*3;j<i*3+3;j++)o.b[L[j][0]].quaternion.copy(L[j][1]);o.b[side+'_Hand'].updateWorldMatrix(false,true)};
  // 손으로 맞춘 자세에서 시작한다: 총을 파고들었으면 닿지 않을 때까지 펴고, 떠 있으면 닿기 직전까지 더 굽힌다(±0.5 안에서)
  for(const i of fingers){const B=['','1','2'].map(j=>o.b[side+'_Finger'+i+j]),b0=spec[i],at=e=>[b0[0]+e*.8,b0[1]+e,b0[2]+e*.7,b0[3]||0],bad=e=>{put(i,at(e));const p=B.map(b=>wp(b,V())),tip=p[2].clone().add(p[2].clone().sub(p[1]).multiplyScalar(.9));return hit(p[0],p[1])||hit(p[1],p[2])||hit(p[2],tip)};
    let e=0;if(bad(0)){while(e>-.5&&bad(e))e-=.05}else{while(e<.5&&!bad(e+.05))e+=.05}spec[i]=at(e);put(i,spec[i])}
  kit.G[name][side]=kit.grip(side,spec);return spec}
// 편 손에서 시작해 손가락마다 물건 겉면에 닿기 직전까지 굽힌다(기관총처럼 손으로 맞춘 자세가 없는 것). r 은 살 두께. 마디 회전 목록을 돌려준다
export function curlFit(kit,o,meshes,side,r=.007){const rc=new THREE.Raycaster(),one=(a,b)=>{const d=b.clone().sub(a),L=d.length();if(L<1e-4)return 0;rc.set(a,d.normalize());rc.far=L;return rc.intersectObjects(meshes,true).length>0},hit=(a,b)=>{if(one(a,b)||one(b,a))return 1;const d=b.clone().sub(a).normalize(),u=d.clone().cross(Math.abs(d.y)<.9?V(0,1,0):V(1,0,0)).normalize(),w=d.clone().cross(u);for(const q of [u,w,u.clone().negate(),w.clone().negate()]){const e=q.multiplyScalar(r);if(one(a.clone().add(e),b.clone().add(e)))return 1}return 0};
  const spec=[[-.3,-.1,0],[0,0,0],[0,0,0],[0,0,0],[0,0,0]],put=(i,sp)=>{const t=spec.map(a=>a.slice());t[i]=sp;const L=kit.grip(side,t);for(let j=i*3;j<i*3+3;j++)o.b[L[j][0]].quaternion.copy(L[j][1]);o.b[side+'_Hand'].updateWorldMatrix(false,true)};
  for(let i=0;i<5;i++){const B=['','1','2'].map(j=>o.b[side+'_Finger'+i+j]),at=e=>i?[e*.8,e,e*.7]:[-.3+e*.5,-.1+e*.6,e*.5],bad=e=>{put(i,at(e));const p=B.map(b=>wp(b,V())),tip=p[2].clone().add(p[2].clone().sub(p[1]).multiplyScalar(.8));return hit(p[0],p[1])||hit(p[1],p[2])||hit(p[2],tip)};
    let e=0;if(!bad(0))while(e<1.5&&!bad(e+.06))e+=.06;spec[i]=at(e);put(i,spec[i])}return kit.grip(side,spec)}
// 총을 쥔 두 손의 손목 자리와 방향. 총의 자리 p와 축(gx 총구 쪽, gy 위, gz 오른쪽)에서 구한다. 오른손은 개머리판 목을 옆·아래에서 감싸고, 왼손은 총몸을 아래에서 받친다
export function gripT(kit,p,gx,gy,gz,o=GT){const mk=(s,[G,f,n,back,off])=>{const F=V().addScaledVector(gx,f[0]).addScaledVector(gy,f[1]).addScaledVector(gz,f[2]).normalize(),N_=V().addScaledVector(gx,n[0]).addScaledVector(gy,n[1]).addScaledVector(gz,n[2]);N_.addScaledVector(F,-N_.dot(F)).normalize();return {p:p.clone().addScaledVector(gx,G[0]).addScaledVector(gy,G[1]).addScaledVector(gz,G[2]).addScaledVector(F,-back).addScaledVector(N_,-off),q:kit.handQ(s,F,N_)}};return {R:mk('R',o.R),L:mk('L',o.L)}}
// 손이 총을 뚫지 않게 맞춘 값: 오른손은 목 아래로 2cm 내리고 4cm 바깥, 왼손은 4cm 아래(eu.js 의 pen() 으로 뚫는 마디를 잰다)
export const GT={R:[[-.33,-.03,0],[.84,-.24,-.36],[.35,.2,-.9],.075,.04],L:[[.07,.03,0],[.5,.15,.8],[0,1,0],.075,.04]};
export class Kit{
  constructor(gl,rifle,T){this.root=gl.scene;twist(this.root);this.clips={};for(const c of gl.animations)this.clips[c.name]=c;this.rifle=rifle;this.T=T;
    const S=THREE.MeshStandardMaterial,mk=(map,n,o)=>new S({map,normalMap:n,roughness:.92,...o});this.mat={};
    for(const nat of ['us','de','gb','fr']){const bt=T[(nat==='fr'?'gb':nat)+'_body'];if(!bt)continue;this.mat[nat]=[0,1,2].map(i=>mk(bt,T.body_n,{color:new THREE.Color().setScalar([1,.86,.74][i]).multiply(new THREE.Color([0xffffff,0xfff4e4,0xf0f4ea][i]))}))}
    this.heads={us:['a','b','c','d'].map(k=>mk(T['us_head_'+k],T[k==='a'?'head_n_a':'head_n_b'],{roughness:.62})),de:['b','c'].map(k=>mk(T['de_head_'+k],T.head_n_b,{roughness:.62}))};
    this.gear=new S({vertexColors:true,roughness:.92,normalMap:T.cloth_n,normalScale:new THREE.Vector2(.9,.9),map:T.cloth_d});this.gearN={gb:new S({vertexColors:true,roughness:.92,normalMap:T.cloth_n,normalScale:new THREE.Vector2(.9,.9),map:T.cloth_d,color:0xd6c79a})};this.gearN.fr=this.gearN.gb;this.helm=new S({vertexColors:true,roughness:.62,metalness:.12,normalMap:T.hull_n,map:T.helm_d});
    // 기본 자세의 손 방향
    this.root.updateMatrixWorld(true);const b=n=>this.root.getObjectByName(n);this.hand={};for(const s of ['L','R']){const h=b(s+'_Hand'),f=b(s+'_Forearm');const F=wp(h,V()).sub(wp(f,V())).normalize();const th=V(0,0,1);const pn=F.clone().cross(th).normalize();if(pn.y>0)pn.negate();pn.y=pn.y;this.hand[s]={B:basis(F,pn).invert().multiply(wq(h,new THREE.Quaternion()))}}
    // 영국 철모(챙 넓은 접시 모양)와 프랑스 코만도의 초록 베레: 미국 철모 자리를 기준으로 만들어 머리 뼈에 붙인다
    {let hm=null;this.root.traverse(k=>{if(k.isSkinnedMesh&&/us_helmet/.test(k.name+k.parent.name)&&!hm)hm=k});const hb=b('Head');if(hm&&hb){hm.geometry.computeBoundingBox();const bb=hm.geometry.boundingBox.clone().applyMatrix4(hm.matrixWorld),c=bb.getCenter(V()),r=(bb.max.x-bb.min.x)/2,top=bb.max.y,inv=hb.matrixWorld.clone().invert();this.heads.gb=this.heads.us;this.heads.fr=this.heads.us;
      const P2=(x,y)=>new THREE.Vector2(x,y),lat=(pts,n=22)=>new THREE.LatheGeometry(pts,n);
      const br=lat([P2(.001,.0),P2(r*.45,-.012),P2(r*.80,-.045),P2(r*.96,-.088),P2(r*1.0,-.108),P2(r*1.42,-.128),P2(r*1.45,-.134),P2(r*1.0,-.116),P2(r*.92,-.09),P2(.001,-.02)]);br.scale(1,1,1.12);br.rotateX(-.06);br.translate(c.x,top+.012,c.z+.004);br.applyMatrix4(inv);br.computeVertexNormals();
      const be=lat([P2(.001,.0),P2(r*.6,-.006),P2(r*1.02,-.03),P2(r*1.12,-.055),P2(r*1.02,-.078),P2(r*.93,-.085),P2(r*.93,-.118),P2(r*.88,-.118),P2(r*.86,-.08),P2(.001,-.03)],20);{const p=be.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i);if(y>-.08)p.setXYZ(i,x+(.03+.25*x)*(1+y*9),y-Math.max(0,x)*.32*(1+y*9),p.getZ(i))}}be.rotateX(-.10);be.translate(c.x,top-.006,c.z+.012);be.applyMatrix4(inv);be.computeVertexNormals();
      this.hat={gb:[br,new S({color:0x4f4c33,roughness:.78,metalness:.1,normalMap:T.hull_n})],fr:[be,new S({color:0x2c4630,roughness:1,normalMap:T.cloth_n})]}}}
    const P=GRIP;this.G={};for(const k in P)this.G[k]={L:this.grip('L',P[k]),R:this.grip('R',P[k])};
  }
  handQ(s,F,P){return basis(F,P).multiply(this.hand[s].B)}
  // 손가락: 쥔 모양마다 마디의 회전을 한 번만 구해 둔다. spec은 엄지부터 새끼까지 [첫 마디, 둘째, 셋째, 벌림]
  grip(s,spec){const b=n=>this.root.getObjectByName(n),out=[],k=i=>wp(b(s+'_Finger'+i),V());if(!b(s+'_Finger0'))return out;const ac=k(1).sub(k(4)).normalize(),n=ac.clone().cross(k(2).sub(wp(b(s+'_Hand'),V())).normalize()).normalize();if(n.y>0)n.negate();
    for(let i=0;i<5;i++){const B=['','1','2'].map(j=>b(s+'_Finger'+i+j)),d=wp(B[1],V()).sub(wp(B[0],V())).normalize(),t=i?n:n.clone().multiplyScalar(.55).addScaledVector(ac,-.85).normalize(),ax=d.clone().cross(t).normalize();
      const aim=spec[i][5]&&new THREE.Quaternion().setFromUnitVectors(d,k(2).sub(wp(b(s+'_Hand'),V())).normalize().multiplyScalar(spec[i][5][0]).addScaledVector(ac,spec[i][5][1]).addScaledVector(n,spec[i][5][2]).normalize());
      B.forEach((o,j)=>{const r=!j&&aim?aim.clone():new THREE.Quaternion().setFromAxisAngle(ax,spec[i][j]);if(!j&&spec[i][3])r.multiply(new THREE.Quaternion().setFromAxisAngle(n,spec[i][3]));if(!j&&spec[i][4])r.premultiply(new THREE.Quaternion().setFromAxisAngle(k(2).sub(wp(b(s+'_Hand'),V())).normalize(),spec[i][4]));out.push([o.name,wq(o.parent,new THREE.Quaternion()).invert().multiply(r).multiply(wq(o,new THREE.Quaternion()))])})}return out}
}
const AW={hip:{p:[-.10,-.20,.30],f:[.42,.16,.9]},port:{p:[-.03,-.17,.30],f:[.78,.50,.38]},aim:{p:[-.115,.155,.36],f:[0,0,1]}};
export class Soldier{
  constructor(kit,sc,o){Object.assign(this,{kit,sc,nat:'us',x:0,z:0,y:0,yaw:Math.PI,st:'run',hp:1,t:R()*9,aim:0,port:1,sp:0,lean:0,fire:0,dead:0},o);const g=this.g=SKC(kit.root);this.b={};g.traverse(k=>{if(k.isBone)this.b[k.name]=k});
    const nat=this.nat,gn=nat==='gb'||nat==='fr'?'us':nat,hd=kit.heads[nat],head=hd[Math.floor(R()*hd.length)],bod=kit.mat[nat][Math.floor(R()*3)],lite=this.lite;this.hi=[];this.lo=[];
    g.traverse(k=>{const n=(k.parent&&!k.isSkinnedMesh?'':(k.name||''))||'';if(!k.isSkinnedMesh)return;let nm=k.name,p=k.parent;const own=/body|gear|mask|helmet|arms/.test(nm)?nm:p.name;const base=own.replace(/_\d+$/,'');k.castShadow=k.receiveShadow=true;k.frustumCulled=false;
      const mn=k.material.name;k.material=mn==='body'?bod:mn==='head'?head:mn==='helmet'?kit.helm:kit.gearN?.[nat]||kit.gear;let on=false;
      if(base==='body'){on=1;this.hi.push(k)}else if(base==='body_lo'){on=1;this.lo.push(k)}else if(base===gn+'_gear'){on=1;this.hi.push(k)}else if(base===gn+'_gear_lo'){on=1;this.lo.push(k)}else if(base===nat+'_helmet')on=1;else if(base==='us_mask'&&nat==='us'&&R()<.6)on=1;k.visible=!!on;k.userData.on=!!on});
    const rem=[];g.traverse(k=>{if(k.isSkinnedMesh&&!k.userData.on)rem.push(k)});rem.forEach(k=>k.removeFromParent());
    if(kit.hat&&kit.hat[nat]&&!this.nohat){const h=new THREE.Mesh(...kit.hat[nat]);h.castShadow=true;this.b.Head.add(h);this.hat=h}
    this.sz=rr(.97,1.04);g.scale.setScalar(this.sz);sc.add(g);this.mx=new THREE.AnimationMixer(g);this.ac={};for(const n in kit.clips){const a=this.ac[n]=this.mx.clipAction(kit.clips[n]);a.enabled=true;a.setEffectiveWeight(0);a.play();if(n==='crin'){a.setLoop(THREE.LoopOnce);a.clampWhenFinished=true}else a.time=R()*kit.clips[n].duration}
    this.w={run:0,run2:0,walk:0,idle:0,crouch:0,hurt:0};this.gun=kit.rifle.lo.clone();sc.add(this.gun);this.gq=new THREE.Quaternion();this.gp=V();this.first=1;this.stp=rr(.94,1.06);this.pit=0;this.fing('R','trig');this.fing('L','cup')}
  fing(s,k,f=1){for(const [n,q] of this.kit.G[k][s]){const o=this.b[n];if(f>=1)o.quaternion.copy(q);else o.quaternion.slerp(q,f)}}
  pose(k){this.want=k}
  update(dt,cam,far){const b=this.b,k=this.want||'idle';this.t+=dt;const d=cam.position.distanceTo(this.g.position);const near=d<13;for(const m of this.hi)m.visible=near;for(const m of this.lo)m.visible=!near;
    if(this.dead)return this.fall(dt);
    // 휴대폰(Soldier.lod): 멀거나 등 뒤에 있는 병사는 동작을 덜 자주 계산한다(24m 넘으면 두 번에 한 번, 60m 넘거나 등 뒤면 서너 번에 한 번). 몸과 총이 함께 움직이게 자리도 그때만 옮긴다
    if(Soldier.lod){const e=cam.matrixWorld.elements,p=this.g.position,bk=d>8&&(p.x-cam.position.x)*e[8]+(p.y-cam.position.y)*e[9]+(p.z-cam.position.z)*e[10]>d*.35,gp=bk?.1:d>60?.066:d>24?.045:0;if(gp&&!this.first){this.acc=(this.acc||0)+dt;if(this.acc<gp)return;dt=this.acc;this.acc=0}}
    else if(d>85&&far&1){this.acc=(this.acc||0)+dt;if(this.acc<.05){this.g.position.set(this.x,this.y,this.z);return}dt=this.acc;this.acc=0}
    for(const n in this.w){this.w[n]=lerp(this.w[n],n===k?1:0,this.first?1:1-Math.exp(-dt*(k==='crouch'?6:9)));const a=this.ac[n];a.setEffectiveWeight(this.w[n]);}
    this.ac.run.setEffectiveTimeScale(this.stp*Math.max(.7,this.sp/5.84));this.ac.run2.setEffectiveTimeScale(this.stp*Math.max(.7,this.sp/2.9));this.ac.walk.setEffectiveTimeScale(Math.max(.6,this.sp/1.05));this.ac.hurt.setEffectiveTimeScale(Math.max(.7,this.sp/3.45));this.mx.update(dt);
    this.g.position.set(this.x,this.y,this.z);this.g.rotation.set(0,this.yaw,0);const L=1-Math.exp(-dt*7);this.lean=lerp(this.lean,k==='run'?.30:k==='run2'?.22:k==='crouch'?-.05:.05,L);
    q1.setFromAxisAngle(V(1,0,0),0);this.g.updateWorldMatrix(true,true);
    // 허리를 숙이고 고개는 앞을 본다
    const side=V(Math.cos(this.yaw),0,-Math.sin(this.yaw));for(const [n,f] of [['Spine',.5],['Spine1',.5],['Neck',-.4],['Head',-.35]]){q2.setFromAxisAngle(side,this.lean*f+(n==='Head'?-this.pit*.5:0));setWQ(b[n],q2.multiply(wq(b[n],new THREE.Quaternion())))}
    if(this.clb){const c=this.cph;for(const [s,k] of [['L',0],['R',Math.PI]]){const t=b[s+'_Thigh'],f=b[s+'_Calf'];q2.setFromAxisAngle(side,-(1.0+.42*Math.sin(c+k)));setWQ(t,q2.multiply(wq(t,new THREE.Quaternion())));q2.setFromAxisAngle(side,1.75+.35*Math.sin(c+k));setWQ(f,q2.multiply(wq(f,new THREE.Quaternion())))}this.climbHold();this.first=0;return}
    if(this.aim>.01){const y=this.aim*-.42;q2.setFromAxisAngle(V(0,1,0),y);setWQ(b.Spine1,q2.multiply(wq(b.Spine1,new THREE.Quaternion())));q2.setFromAxisAngle(V(0,1,0),-y);setWQ(b.Neck,q2.multiply(wq(b.Neck,new THREE.Quaternion())))}
    this.hold(dt);this.first=0}
  hold(dt){const b=this.b,kit=this.kit,s=this.sz;wp(b.Spine2,vb);const c=vb.clone();const fy=V(Math.sin(this.yaw),0,Math.cos(this.yaw)),ry=V(-fy.z,0,fy.x);// 병사의 오른쪽
    const A=AW.port,B=AW.aim,H_=AW.hip,a=this.aim,p=this.port;const mix=i=>lerp(lerp(H_.p[i],A.p[i],p),B.p[i],a),mf=i=>lerp(lerp(H_.f[i],A.f[i],p),B.f[i],a);
    // 오른손잡이: 총 개머리판은 오른쪽, 총구는 왼쪽 위
    const sw=Math.sin(this.ac.run.time/.6*6.283)*this.w.run*.05;const P=c.addScaledVector(ry,-mix(0)*1+sw*.5).addScaledVector(V(0,1,0),mix(1)+Math.abs(sw)*.3).addScaledVector(fy,mix(2)*s-this.fire*.05);
    const F=V().addScaledVector(ry,-mf(0)*(1-a)*1).addScaledVector(V(0,1,0),mf(1)*(1-a)+Math.tan(this.pit)*a+this.fire*.06).addScaledVector(fy,mf(2)).normalize();this.fire=Math.max(0,this.fire-dt*5);
    const up=V(0,1,0).addScaledVector(ry,.25*(1-a));const X=F,Z=X.clone().cross(up).normalize(),Y=Z.clone().cross(X);const Q=new THREE.Quaternion().setFromRotationMatrix(m4.makeBasis(X,Y,Z));if(this.first){this.gq.copy(Q)}else this.gq.slerp(Q,1-Math.exp(-dt*14));
    const g=this.gun;g.quaternion.copy(this.gq);const off=V(lerp(.17,.17,a),0,0).applyQuaternion(this.gq);g.position.copy(P).add(off);g.updateMatrixWorld();
    const gx=V(1,0,0).applyQuaternion(this.gq),gy=V(0,1,0).applyQuaternion(this.gq),gz=V(0,0,1).applyQuaternion(this.gq);
    const T=gripT(kit,g.position,gx,gy,gz),down=V(0,-1,0);ik(b.R_UpperArm,b.R_Forearm,b.R_Hand,T.R.p,down.clone().addScaledVector(ry,.75).addScaledVector(fy,-.4),T.R.q);ik(b.L_UpperArm,b.L_Forearm,b.L_Hand,T.L.p,down.clone().addScaledVector(ry,-.55),T.L.q);
    // 동작(달리기·서기)이 손가락까지 움직여 쥔 모양을 덮어쓰므로, 총을 쥘 때마다 다시 입힌다
    this.fing('R','trig');this.fing('L','cup')}
  climbHold(){const b=this.b,kit=this.kit,c=this.cph;wp(b.Spine2,vb);const P=vb.clone(),fy=V(Math.sin(this.yaw),0,Math.cos(this.yaw)),ry=V(-fy.z,0,fy.x),U=V(0,1,0),sw=Math.sin(c)*.20;const R_=P.clone().addScaledVector(fy,.36).addScaledVector(U,.36+sw),L_=P.clone().addScaledVector(fy,.36).addScaledVector(U,.36-sw);
    ik(b.R_UpperArm,b.R_Forearm,b.R_Hand,R_,V(0,-1,0).addScaledVector(ry,.8),kit.handQ('R',U.clone().multiplyScalar(.75).addScaledVector(fy,.5).addScaledVector(ry,-.3),ry.clone().negate().addScaledVector(fy,.3)));ik(b.L_UpperArm,b.L_Forearm,b.L_Hand,L_,V(0,-1,0).addScaledVector(ry,-.8),kit.handQ('L',U.clone().multiplyScalar(.75).addScaledVector(fy,.5).addScaledVector(ry,.3),ry.clone().addScaledVector(fy,.3)));
    const X=U.clone().multiplyScalar(.85).addScaledVector(ry,.45).normalize(),Z=X.clone().cross(fy).normalize(),Y=Z.clone().cross(X);this.gun.quaternion.setFromRotationMatrix(m4.makeBasis(X,Y,Z));this.gun.position.copy(P).addScaledVector(fy,-.20).addScaledVector(U,-.02);this.gq.copy(this.gun.quaternion)}
  show(v){if(this.vis===v)return;this.vis=v;this.g.visible=v;if(!this.nogun)this.gun.visible=v}
  muzzle(){return V(.62,.057,0).applyQuaternion(this.gun.quaternion).add(this.gun.position)}
  kill(dir,sp){if(this.dead)return;this.dead=1;this.hp=0;this.dt=0;this.from={};for(const n in this.b)this.from[n]=this.b[n].quaternion.clone();this.fp=this.b.Pelvis.position.clone();this.y0=this.y;this.v=V(Math.sin(this.yaw),0,Math.cos(this.yaw)).multiplyScalar(this.sp*.75);
    this.back=this.sp<1.5||(dir&&R()<.3)?1:0;this.to={};const rest=this.kit.rest||(this.kit.rest=(()=>{const o={};this.kit.root.traverse(k=>{if(k.isBone)o[k.name]={q:k.quaternion.clone(),p:k.position.clone()}});return o})());
    const E=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));this.rest=rest;const j=.3;for(const n in this.b){let a=j;if(/Thigh/.test(n))a=.35;if(/UpperArm/.test(n))a=.75;if(/Calf|Forearm|_Tw/.test(n))a=0;this.to[n]=rest[n].q.clone().multiply(E(rr(-a,a),rr(-a,a),rr(-a,a)))}
    const bend=(n,amt)=>{const d=n.includes('Calf')?1:-1;this.to[n]=rest[n].q.clone().multiply(E(0,0,-amt*d*Math.sign(d)))};bend('L_Calf',rr(.1,1.1));bend('R_Calf',rr(0,.5));bend('L_Forearm',rr(.2,1.1));bend('R_Forearm',rr(.1,.9));this.roll=rr(-.35,.35);this.T=rr(.62,.85);this.gv=V(rr(-.8,.8),1.2,0).add(this.v.clone().multiplyScalar(.8));this.gw=V(rr(-2,2),rr(-2,2),rr(-2,2))}
  fall(dt){this.dt+=dt;const t=this.dt;if(t>3)return;const u=clamp(t/this.T,0,1),f=Math.pow(u,2.3),bo=t>this.T?Math.sin(Math.min(1,(t-this.T)/.22)*Math.PI)*.045:0,k=ss(0,1,Math.min(1,t/(this.T*.95)));
    for(const n in this.b){this.b[n].quaternion.slerpQuaternions(this.from[n],this.to[n],n==='Pelvis'?k:k*.96)}
    this.v.multiplyScalar(Math.exp(-dt*(t<this.T?1.1:9)));this.x+=this.v.x*dt;this.z+=this.v.z*dt;const gy=H(this.x,this.z);
    // 무릎이 꺾이며 앞이나 뒤로 넘어간다
    const kb=Math.sin(Math.min(1,u*1.15)*Math.PI)*.75*(1-this.back*.4);const side=V(1,0,0);for(const s of ['L','R']){const th=this.b[s+'_Thigh'],c=this.b[s+'_Calf'];th.quaternion.multiply(q1.setFromAxisAngle(V(0,0,1),-kb*.8*(s==='L'?1:.7)));c.quaternion.multiply(q1.setFromAxisAngle(V(0,0,1),kb*1.4*(s==='L'?1:.7)))}
    const hp=this.b.Pelvis.position;hp.copy(this.fp).lerp(this.rest.Pelvis.p,k);
    const n=N(this.x,this.z),yq=q1.setFromAxisAngle(V(0,1,0),this.yaw).clone(),tq=q2.setFromUnitVectors(V(0,1,0),V(0,1,0).lerp(n,f*.6).normalize()).clone();const pq=new THREE.Quaternion().setFromEuler(new THREE.Euler((this.back?-1:1)*(Math.PI/2)*f,0,this.roll*f));this.g.quaternion.copy(tq).multiply(yq).multiply(pq);
    const drop=lerp(0,.13,f);this.g.position.set(this.x,lerp(this.y0,gy,k)+drop+bo-kb*.24*(1-f),this.z);
    // 총은 손을 떠나 떨어진다
    const g=this.gun;this.gv.y-=9.8*dt;g.position.addScaledVector(this.gv,dt);const gh=H(g.position.x,g.position.z)+.03;if(g.position.y<gh){g.position.y=gh;this.gv.set(this.gv.x*.6,0,this.gv.z*.6);const X=V(1,0,0).applyQuaternion(g.quaternion);X.y=0;const nn=N(g.position.x,g.position.z);X.addScaledVector(nn,-X.dot(nn)).normalize();const Zz=nn.clone().multiplyScalar(-1),Yy=Zz.clone().cross(X);g.quaternion.slerp(q3.setFromRotationMatrix(m4.makeBasis(X,Yy,Zz)),.3)}else g.quaternion.premultiply(q3.setFromEuler(new THREE.Euler(this.gw.x*dt,this.gw.y*dt,this.gw.z*dt)))}
  revive(o){this.dead=0;this.clb=0;this.hp=1;this.first=1;this.boat=null;this.off=0;this.goal=null;this.st='run';this.aim=0;this.port=1;this.sp=5;Object.assign(this,o);this.y=H(this.x,this.z);for(const n in this.b)if(this.rest)this.b[n].position.copy(this.rest[n].p);this.g.rotation.set(0,this.yaw,0)}
  pos(h=1.1){return V(this.x,this.y+h,this.z)}
}
