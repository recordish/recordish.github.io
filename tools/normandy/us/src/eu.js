// NORMANDY D-DAY 영국·프랑스·독일 편(마을 해안). 임무 순서·글·인원·조작은 game.js 의 것을 따른다. 설명은 docs/NormandyHandoff.md
// 영국: 상륙 → 방파제 → 철조망 틈 → 모래언덕 진지 둘 → 안길 신호탄(단계 0,1,5,6). 프랑스: 새벽 잠입(31~37). 독일: 참호에서 버티기(11)
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {HDRLoader} from 'three/examples/jsm/loaders/HDRLoader.js';
import {SimplifyModifier} from 'three/examples/jsm/modifiers/SimplifyModifier.js';
import {V,R,rr,clamp,lerp,ss,noise,H,N,initH,TEX,std,gray,terrain,water,wh,lcvp,obstacles,ships,merge,bx} from './world.js';
import * as LD from './land.js';import {BX} from './land.js';import * as CO from './coast.js';
import {tank} from './tank.js';import {Post} from './post.js';import {FX} from './fx.js';import {Kit,Soldier,ik,gripT,fitGrip,curlFit,GT} from './soldier.js';import {A} from './audio.js';
import {Nav} from './nav.js';import {UI} from './ui.js';
const $=i=>document.getElementById(i),Qs=new URLSearchParams(location.search),touch=matchMedia('(pointer:coarse)').matches||Qs.has('touch');
const Q=touch?{hi:0,msaa:2,ao:0,sh:1024,pr:1.25}:{hi:1,msaa:4,ao:1,sh:2048,pr:1.5};if(Qs.get('q')==='low')Object.assign(Q,{hi:0,msaa:0,ao:0,sh:1024,pr:.6});if(Qs.get('pr'))Q.pr=+Qs.get('pr');LD.LOWG.v=!Q.hi;
const NAT=window.__N||'GB',GB=NAT==='GB',FR=NAT==='FR',DE=NAT==='DE',pn=NAT.toLowerCase();
export const TOT={GB:28,FR:10,DE:24}[NAT],MAG=DE?5:10,ALLY=66,GUN=DE?'Kar98k':'Lee-Enfield No.4';
const G={t:0,ph:'load',stage:0,key:{},shake:0,kills:0,pl:{x:.5,z:0,y:0,yaw:0,pitch:0,hp:100,sup:0,ads:0,crouch:0,ammo:MAG,cd:0,bolt:1,rl:0,bob:0,sp:0,eye:1.66,spr:0,gr:4}};
let ren,scene,cam,post,fx,kit,nav,U={uT:{value:0}},cov=[],men=[],foe=[],boats=[],mgs=[],TK=[],nades=[],vm,sun,grassO=[],W={},SMOKE=[];
const base=new URL('./a/',document.baseURI).href;
const dist=(a,b,c,d)=>Math.hypot(a-c,b-d),wrap=a=>((a+9.42477796)%6.28318531+6.28318531)%6.28318531-3.14159265;
const Tm=[],later=(t,f)=>Tm.push([t,f]);
// 자리(예전 지도의 z 에서 84 를 뺀 값)
const PIT=[[-11,-100.2],[10,-99.9],[-16,-108],[17,-109],[7,-132],[-19,-138],[-30,-132],[-36,-102],[37,-102],[-42,-108],[43,-108],[24,-134]];
const DPOS=[[-12.2,-100],[-9.8,-99.8],[8.8,-99.8],[11.3,-99.7],[-6,-100.3],[-3,-100.5],[3.2,-100.4],[6,-100.1],[-15.6,-100.2],[15.2,-100.2],[-20.6,-103],[21.4,-103],[-16,-108],[-36,-102],[17,-109],[-7,-105.5],[7.5,-105.8],[-2.5,-106.5],[2.8,-107],[37,-102],[-42,-108],[-10.5,-106.4],[11.5,-106.6]];
const SEN=[[[17,-163],[4,-163]],[[-6.5,-155],[-6.5,-166]],[[-27,-157.6],[-27,-161]],[[-44.5,-154],[-57,-154]],[[-67,-141],[-67,-130]],[[-30,-135],[-34,-135]],[[30,-134],[16,-134]],[[-10,-137],[-24,-137]],[[-76,-160],[-76,-148]]];
const PH=[-31,-155.2],SAT=[-59.7,-135];
const MGK=(Qs.get('mgk')||'.05,.02').split(',').map(Number);const SUP=+(Qs.get('sup')||.3),DR=+(Qs.get('dr')||.6),BRK=(Qs.get('brk')||'.005,.04,.15').split(',').map(Number);// 독일 편 기관총이 한 발에 상륙군을 쓰러뜨릴 확률(달릴 때, 멈췄을 때)

// 경계 바위는 화면 가장자리에 248개나 있어 한 개를 단순하게 만든다(2,600 → 800 삼각형쯤. 사용자 승인 2027-01-01). k 는 덜어낼 꼭짓점의 비율, ?rk=0 이면 원래대로
async function lite(g,k){if(!k)return g;try{const o=await new SimplifyModifier().modify(g,Math.floor(g.attributes.position.count*k));o.computeVertexNormals();return o}catch(e){return g}}
// ── 불러오기 ──
const MAN=window.__M;
async function load(){
  let got=0;const all=MAN.reduce((s,f)=>s+f[1],0),buf={};const get=async([n,sz])=>{for(let k=0;;k++){try{const r=await fetch(base+n+'?v='+window.__V);if(!r.ok)throw Error(n+' '+r.status);const rd=r.body.getReader(),c=[];let s=0;for(;;){const {done,value}=await rd.read();if(done)break;c.push(value);s+=value.length;got+=value.length;UI.bar(got/all*.9)}const o=new Uint8Array(s);let p=0;for(const q of c){o.set(q,p);p+=q.length}buf[n]=o.buffer;return}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,700*(k+1)))}}};
  const q=MAN.slice();await Promise.all(Array.from({length:8},async()=>{while(q.length)await get(q.shift())}));
  await Promise.all(Object.keys(buf).filter(k=>/webp$/.test(k)).map(async k=>{const i=new Image();i.src=URL.createObjectURL(new Blob([buf[k]],{type:'image/webp'}));await i.decode();const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;const n=k.replace('.webp','');if(/_d$|_body$|head_[a-d]$|diff|tuft|sky/.test(n)&&!/head_n/.test(n))t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;TEX[n]=t}));
  for(const k in TEX)if(/^(us|de|gb)_|^body_n|^head_n|^rifle|^nama|^woodte|^stk/.test(k)&&!/helm/.test(k))TEX[k].flipY=false;
  const L=new GLTFLoader(),gl=async k=>L.parseAsync(buf[k],'');const m=await Promise.all(['soldier','rifle','namaqualand_boulder_02','namaqualand_boulder_05','wooden_military_crate','grass_medium_01','stick_grenade'].map(n=>gl(n+'.glb')));
  {let g;m[3].scene.updateMatrixWorld(true);m[3].scene.traverse(o=>{if(o.isMesh&&!g)g=o.geometry.clone().applyMatrix4(o.matrixWorld)});W.b5g=await lite(g,+(Qs.get('rk')??.68))}
  const env=new HDRLoader().parse(buf['env.hdr']);UI.bar(.93);await new Promise(r=>setTimeout(r,30));build(...m,env)}

const FC=new THREE.Color(.33,.34,.342),FD=new THREE.Color(.105,.125,.165);
function build(so,ri,b2,b5,cr,gr,stk,env){
  initH(CO.He,-92,-200,401,531);
  ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});ren.toneMapping=THREE.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;ren.outputColorSpace=THREE.LinearSRGBColorSpace;
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(64,1,.05,3000);scene.fog=new THREE.FogExp2(FC.clone(),.0026);
  const et=new THREE.DataTexture(env.data,env.width,env.height,THREE.RGBAFormat,env.type);et.minFilter=et.magFilter=THREE.LinearFilter;et.mapping=THREE.EquirectangularReflectionMapping;et.flipY=true;et.needsUpdate=true;const pm=new THREE.PMREMGenerator(ren);scene.environment=pm.fromEquirectangular(et).texture;scene.environmentIntensity=.95;
  const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{t:{value:TEX.sky},fc:{value:scene.fog.color},dk:{value:0}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform sampler2D t;uniform vec3 fc;uniform float dk;void main(){vec3 q=normalize(p);float v=asin(clamp(q.y,-.02,1.))/3.14159*2.;vec2 u=vec2(atan(q.z,q.x)/6.28318+.5+.30,1.-(1.-v)*.5/.52);vec3 c=textureGrad(t,u,vec2(.0003,0.),vec2(0.,.0006)).rgb;c=c*c*1.9+c*.30;c=mix(c,c*vec3(.20,.27,.42)+vec3(.30,.16,.06)*smoothstep(.25,.0,q.y)*smoothstep(-.2,.9,q.z),dk);c=mix(fc,c,smoothstep(-.01,.16,q.y)*.92+.0);gl_FragColor=vec4(c,1.);}'}));sky.renderOrder=-1;sky.frustumCulled=false;TEX.sky.wrapT=THREE.ClampToEdgeWrapping;scene.add(sky);G.sky=sky;
  sun=new THREE.DirectionalLight(0xffdfba,2.1);sun.castShadow=true;sun.shadow.mapSize.set(Q.sh,Q.sh);Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:160});sun.shadow.bias=-.0006;sun.shadow.normalBias=.035;sun.shadow.radius=3;scene.add(sun,sun.target);G.sd=V(-.62,.50,-.38).normalize();
  scene.add(terrain(U,Q.hi,CO.GROUND));scene.add(water(U));if(!FR)ships(scene);obstacles(scene,cov,{nowall:1});
  if(!FR){tank(scene,cov,-13,-52,-.62,TK,{tur:.5,pit:-.02,broke:1});tank(scene,cov,17.5,-70,.45,TK,{tur:-.35,tilt:.05,pit:.10})}
  const conc=LD.conc(),wood=std('wood',1,{color:0xb5a890}),bark=std('bark',1,{color:0xb9b2a4}),mudm=gray(std('mud',1,{color:0xffffff}),'.8','1.5,1.35,1.0');
  CO.seawall(scene,conc);W.gap=CO.wires(scene);BX.push([-76,-4,-89.5,-88.5,-5,30,3],[4,76,-89.5,-88.5,-5,30,3]);W.gapB=[-4,4,-89.5,-88.5,-5,30,3];BX.push(W.gapB);
  // 기관총: 모래언덕 벙커 둘, 바깥 모래주머니 진지, 안길, 카지노(프랑스 편), 집 위층 창. g 0은 영국·독일 편, 2는 프랑스 편
  const mgm=(p,ry,sc=scene)=>{const m=LD.mg42();m.position.copy(p);m.rotation.y=ry;sc.add(m);return m};
  const zb=(x,z)=>z>-96&&!(z<-79&&z>-83.7),zl=(x,z)=>x<38&&z<-127.5&&z>-141.5;
  for(const x of [-25,26]){const b=LD.mgBunker(scene,conc,x,-95.6,0);mgs.push({...b,x,z:-96.3,ry:0,k:'bk',g:0,rg:150,zf:zb,mdl:mgm(b.g.localToWorld(V(0,1.28,-.02)),0)})}
  W.cas=CO.casino(scene,conc,wood);{const n0=BX.length,b=LD.mgBunker(W.cas.g,conc,-44,-135,Math.PI/2);for(const q of BX.slice(n0))W.cas.CB.push([q,q[0],q[1]]);mgs.push({...b,x:-44.7,z:-135,ry:Math.PI/2,k:'bk',g:2,cas:1,rg:70,zf:(x,z)=>x>-42.5&&z<-127&&z>-142,mdl:mgm(b.g.localToWorld(V(0,1.28,-.02)),Math.PI/2,W.cas.g)})}
  for(const [x,z,a,g,zf,rg] of [[-44,-94,0,0,zb,120],[9,-95,0,0,zb,120],[45,-94,0,0,zb,120],[40,-134.5,-Math.PI/2,0,zl,60],[58,-135,-Math.PI/2,2,(x,z)=>x<56&&z<-127.5&&z>-141.5,70]]){const n=CO.outer(scene,x,z,a,cov);mgs.push({...n,g,zf,rg,mdl:mgm(n.at,a)})}
  CO.pits(scene,[...PIT,...DPOS].filter(p=>CO.trd(p[0],p[1])>2.4),cov);CO.trench(scene,wood,cov);
  CO.village(scene,Q,cov);CO.lamps(scene);W.line=CO.phone(scene,bark,PH);W.sat=CO.satchel();scene.add(W.sat);
  CO.HS.filter(h=>h.d>10&&h.F>1&&!h.brk&&h.x>-60&&h.x<58).sort((a,b)=>Math.abs(a.x)-Math.abs(b.x)).slice(0,3).forEach((h,j)=>{const sg=h.x>0?-1:1,f=j%2?Math.min(2,h.F-1):1,x=h.x+sg*h.w*.31,z=h.z1-.8,y=h.y+f*h.fh+.02;mgs.push({x,z,ry:0,k:'up',g:0,rg:70,zf:(a,b)=>b>-114.5&&b<-84&&Math.abs(a-h.x)<34,muzzle:V(x,y+1.1,h.z1+.32),slot:V(x,y,z),mdl:mgm(V(x,y+1.1,h.z1-.42),0)})});
  // 나무와 생울타리, 풀
  const F=LD.foliage(U);LD.hedges(scene,[[-140,-197.5,80,-199,{k:0,h:3.6}],[-86.5,-112,-86.5,-196,{k:0,h:3}],[-150,-240,150,-250,{k:0,h:5}],[66,-128,140,-150,{k:0,h:3.4}]],F,mudm,0);
  {const T=[];for(let i=0;i<46;i++){const x=rr(-150,80),z=rr(-209,-158);if(Math.abs(x-34)<9&&z<-168)continue;if(BX.some(b=>x>b[0]-1&&x<b[1]+1&&z>b[2]-1&&z<b[3]+1))continue;T.push([x,z,rr(.95,1.5)])}const c2=[];LD.trees(scene,T,F,bark,c2,Q.hi);for(const c of c2)if(c.x>-81&&c.x<59&&c.z>-193)cov.push(c)}
  CO.edges(scene,W.b5g,gray(new THREE.MeshStandardMaterial({map:TEX.nama05_d,normalMap:TEX.nama05_n,roughness:.9,color:0xa8a79c}),'.25','1.16,1.06,.88'),Q);
  {const m=gray(new THREE.MeshStandardMaterial({map:TEX.woodte_d,normalMap:TEX.woodte_n,roughness:.9,color:0xa8a79c}),'1.','1.16,1.06,.88');cr.scene.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=o.receiveShadow=true}});for(const [x,z,a] of [[4.4,-82.4,.4],[5.3,-81.6,1.3],[-10,-82.2,2],[-30,-33,.8],[9,-12,2.2],[-3.4,-103,.3],[2.6,-103.6,1.2],[-22,-106,.2],[21,-129.5,1.1],[-9,-141.8,.5],[-56,-129.4,.9],[-56.6,-140.4,.6],[-30,-158,.1],[12,-143.6,1.4]]){const c=cr.scene.clone();c.position.set(x,H(x,z)-.03,z);c.rotation.set(rr(-.07,.07),a,rr(-.07,.07));c.scale.setScalar(1.05);scene.add(c);if(z<-90)cov.push({x,z,r:.42,h:.45,k:'box'})}}
  {const gs=[];gr.scene.updateMatrixWorld(true);gr.scene.traverse(o=>{if(o.isMesh)gs.push(o.geometry.clone())});TEX.tuft.flipY=false;const m=new THREE.MeshStandardMaterial({map:TEX.tuft,alphaTest:.35,side:THREE.DoubleSide,roughness:.95,color:0x9a9a62});m.onBeforeCompile=s=>{s.uniforms.uT=U.uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float k_=position.y*position.y*6.;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);transformed.x+=k_*(.10*sin(uT*2.1+o_.x*.5+o_.z*.3)+.05*sin(uT*5.3+o_.x));transformed.z+=k_*.05*sin(uT*3.+o_.z);')};
    const bad=(x,z)=>{for(const c of CO.CR)if(dist(x,z,c.x,c.z)<c.r*1.15)return 1;if(CO.trd(x,z)<1.7)return 1;for(const b of BX)if(x>b[0]-.4&&x<b[1]+.4&&z>b[2]-.4&&z<b[3]+.4)return 1;if(z<-104.5&&z>-113)return 1;if(Math.abs(x)<5.5&&z<-112&&z>-141)return 1;if(z<-129.5&&z>-140.5)return 1;return 0};
    const n=Q.hi?230:100;for(const [z0,z1,x0,x1] of [[-104,-87,-58,0],[-104,-87,0,58],[-130,-112,-80,58],[-168,-141,-80,58],[-192,-168,-80,58]])gs.forEach(g=>{const L=[];for(let k=0;k<n*5&&L.length<n;k++){const x=rr(x0,x1),z=rr(z0,z1);if(noise(x*.35+4,z*.35)<(z0>-110?.42:.3)||bad(x,z)||N(x,z).y<.8)continue;const s=rr(1.3,3.0)*(z0>-110?.8:1);L.push(new THREE.Matrix4().compose(V(x,H(x,z)-.03,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-.15,.15),R()*6.28,rr(-.15,.15))),V(s*1.25,s,s*1.25)))}const im=new THREE.InstancedMesh(g,m,L.length);L.forEach((q,i)=>im.setMatrixAt(i,q));im.receiveShadow=true;im.computeBoundingSphere();im.userData.z=(z0+z1)/2;im.userData.x=(x0+x1)/2;grassO.push(im);scene.add(im)})}
  // 총과 내 손
  const mr=p=>new THREE.MeshStandardMaterial({map:TEX[p+'_diff'],normalMap:TEX[p+'_nor_gl'],roughnessMap:TEX[p+'_arm'],metalnessMap:TEX[p+'_arm'],roughness:1,metalness:1,color:0xa79a8c});const rm=mr('rifle');const RG={};ri.scene.updateMatrixWorld(true);ri.scene.traverse(o=>{if(o.isMesh){const n=/bolt_a|bolt_b|rifle_lo|rifle/.exec(o.name||o.parent.name)[0];const g=o.geometry.clone();if(!/bolt/.test(n))g.applyMatrix4(o.matrixWorld);RG[n]={g,p:o.getWorldPosition(V())}}});
  const lo=new THREE.Mesh(RG.rifle_lo.g,rm);lo.castShadow=true;const hiR=new THREE.Group();const hm=new THREE.Mesh(RG.rifle.g,rm);hiR.add(hm);const bolt=new THREE.Group();bolt.position.copy(RG.bolt_a.p);const ba=new THREE.Mesh(RG.bolt_a.g,rm),bb=new THREE.Mesh(RG.bolt_b.g,rm);bolt.add(ba,bb);hiR.add(bolt);
  kit=new Kit(so,{lo},TEX);
  {const o=new Soldier(kit,scene,{nat:pn,nohat:1});scene.remove(o.gun);o.g.traverse(k=>{if(k.isSkinnedMesh)k.visible=false});let src;kit.root.traverse(k=>{const p=(k.isSkinnedMesh&&((/arms/.test(k.name)?k.name:k.parent.name)));if(k.isSkinnedMesh&&/arms/.test(p||'')&&k.material.name==='body')src=k});
    const am=new THREE.SkinnedMesh(src.geometry,kit.mat[pn][0]);const sk=src.skeleton;am.frustumCulled=false;o.g.add(am);am.bind(new THREE.Skeleton(sk.bones.map(b=>o.b[b.name]),sk.boneInverses),src.bindMatrix);am.receiveShadow=true;o.g.scale.setScalar(1);const gn=DE?new THREE.Group():LD.grenade();scene.add(gn);vm={o,g:o.g,b:o.b,gun:hiR,bolt,ba,bb,gn,k:0,kv:0,r:0,sw:V(),th:0};hiR.traverse(k=>{if(k.isMesh)k.receiveShadow=true});scene.add(hiR);G.vm=vm}
  const sm=new THREE.MeshStandardMaterial({map:TEX.stk_d,normalMap:TEX.stk_n,roughness:.7});let sg;stk.scene.updateMatrixWorld(true);stk.scene.traverse(o=>{if(o.isMesh&&!sg)sg=o.geometry.clone().applyMatrix4(o.matrixWorld)});sg.center();G.mk={us:()=>LD.grenade(),de:()=>{const m=new THREE.Mesh(sg,sm);m.castShadow=true;return m}};if(DE){const m=G.mk.de();vm.gn.add(m)}
  // 프랑스 편: 초병의 등불과 끝에 오는 전차
  if(FR){W.lamp=SEN.map(()=>{const l=CO.lantern();scene.add(l);return l});W.tk=new THREE.Group();tank(W.tk,[],0,0,Math.PI/2,[],{tur:0});W.tk.visible=false;scene.add(W.tk);W.tc={x:999,z:999,r:2.1,h:2.6,k:'log'};cov.push(W.tc)}
  G.spots=[];fx=new FX();post=new Post(ren,Q);addEventListener('resize',size);size();UI.bar(.97);setup();G.ph='menu';G.ready=1;UI.ready();last=performance.now();requestAnimationFrame(loop)}
// 길찾기 그물: 막는 것이 바뀌면(철조망이 뚫림, 카지노가 무너짐) 다시 만든다
function mkNav(){nav=new Nav(-82,60,-193,-76,.8,(x,z)=>{const y=H(x,z);for(const b of BX)if(b[6]!==1&&b[6]!==2&&b[4]<y+1.2&&b[5]>y+.5&&x>b[0]-.32&&x<b[1]+.32&&z>b[2]-.32&&z<b[3]+.32)return 1;for(const c of cov)if(c.z<-84&&dist(x,z,c.x,c.z)<c.r+.12)return 1;return z>-114.3&&Math.abs(x)>57.5});
  G.spots=[];for(const c of CO.CR)if(c.z<-86)for(let i=0;i<5;i++){const a=i*1.256,x=c.x+Math.cos(a)*c.r*.62,z=c.z+Math.sin(a)*c.r*.62;if(!nav.bad(x,z))G.spots.push([x,z])}for(const c of cov)if(c.z<-86&&c.h>.5)for(const s of [-1,1]){const z=c.z+s*(c.r+.6);if(!nav.bad(c.x,z))G.spots.push([c.x,z])}
  for(const h of CO.HS)for(const s of [-1,1]){const p=[h.x+s*(h.w/2+.9),h.z0-.8],q=[h.x+s*(h.w/2+.9),h.z1+.8];for(const o of [p,q])if(!nav.bad(o[0],o[1]))G.spots.push(o)}G.nf=null;G.nt=0}
function size(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,Q.pr);ren.setPixelRatio(1);ren.setSize(Math.round(w*p),Math.round(h*p),false);post.size(Math.round(w*p),Math.round(h*p));cam.aspect=w/h;G.fov=w<h?78:64;cam.updateProjectionMatrix()}

// ── 처음 놓기 ──
const seat=i=>[[-1.0,-3.6],[1.0,-3.7],[-.95,-2.5],[.05,-3.0],[1.0,-1.3],[-1.0,-1.3],[-.1,-1.9],[1.0,2.0],[-1,.2]][i];
const trY=(x,z)=>{let b=z,m=99;for(let i=0;i<CO.TRE.length-1;i++){const [a,c]=CO.TRE[i],[d,e]=CO.TRE[i+1];if(x>=a&&x<=d){b=lerp(c,e,(x-a)/(d-a));m=0}}return m?z:b};
function setup(){
  if(G.mt){G.mt=null;vm.g.visible=true}
  for(const m of [...men,...foe]){scene.remove(m.g,m.gun)}for(const b of boats)scene.remove(b.g);for(const n of nades)scene.remove(n.m);men=[];foe=[];boats=[];nades=[];Tm.length=0;SMOKE=[];
  Object.assign(G,{stage:0,t:0,clock:0,kills:0,downs:0,deaths:0,shell:1.5,ending:0,shake:0,said:{},cp:null,mf:0,lt:0,fire:GB?1:0,fph:4,act:'',hold:0,actT:0,win:0,wipe:0,esc:0,calm:0,blown:!DE,sm:2,bc:0,bt2:0,al:0,cut:0,rn:0,rs:0,tr:[],mx:0,fuse:0,left:120,spn:0,flare:null,gt:0,dn:0,lost:0,tkx:null,ks:[0,0,0,0],inn:0,cr:0,st_:0});
  W.gap.visible=DE;W.gapB[0]=DE?-4:900;W.gapB[1]=DE?4:901;ruin(false);W.line.visible=true;W.sat.visible=false;if(W.tk){W.tk.visible=false;W.tc.x=W.tc.z=999}
  const P=G.pl;Object.assign(P,{x:.5,z:0,y:0,yaw:0,pitch:.02,hp:100,sup:0,ammo:MAG,cd:0,bolt:1,rl:0,crouch:0,ads:0,spr:0,sp:0,boat:null,dead:0,gr:4,ht:0,vx:0,vz:0,bob:0,eye:1.66,low:0,still:0});
  const e=(x,z,o)=>{const m=new Soldier(kit,scene,{nat:'de',st:'foe',x,z,yaw:0,cd:rr(1,5),hp:1,port:0,up:0,n:0,px:x,pz:z,...o});m.y=H(x,z);return m};
  if(GB){const mk=(x,z0,z1,sp,o={})=>{const g=lcvp();scene.add(g);const b={g,x,z:z0,z1,sp,ramp:0,yaw:rr(-.05,.05),...o};boats.push(b);return b};
    const me=mk(0,G.short?34:66,3.4,6.2,{me:1,yaw:0});mk(-10,55,3,6.2);mk(10,72,4,6.2);mk(-34,20,2.5,5);mk(36,38,3,6);
    // 줄지어 내린다(영국)
    const add=(b,n)=>{for(let i=0;i<n;i++){const s=seat(i),m=new Soldier(kit,scene,{nat:'gb',st:'boat',boat:b,sx:s[0],sz_:s[1],yaw:Math.PI,del:.2+i*.42+rr(0,.2),x:b.x+s[0],z:b.z+s[1],mine:1});m.crb=i%3===1;men.push(m)}};add(me,9);add(boats[1],9);add(boats[2],9);
    for(const [x,z] of [[-8.5,-41.6],[11.5,-37.4],[1.6,-35.4],[-19,-36.4]].slice(0,Q.hi?4:2))men.push(new Soldier(kit,scene,{nat:'gb',st:'cov',x,z,yaw:Math.PI,wait:rr(8,20)}));
    const corpse=(x,z,yaw)=>{const m=new Soldier(kit,scene,{nat:'gb',st:'dead',x,z,y:H(x,z),yaw});m.want='run';m.update(.016,cam);m.sp=.1;m.kill();for(let i=0;i<90;i++)m.fall(.03);men.push(m);m.prop=1};for(const [x,z] of [[-6,-13],[8,-29],[-14,-50],[-1,-52],[21,-31],[-1,-69]].slice(0,Q.hi?6:3))corpse(x,z,Math.PI+rr(-.8,.8));
    for(const [x,z] of PIT)foe.push(e(x,trY(x,z),{top:1}));{const L=men.filter(m=>m.mine);toBren(L[4],1);toBren(L[13],1)}Object.assign(P,{x:.5,z:me.z+.8,boat:me})}
  if(FR){Object.assign(G,{stage:31,cp:{stage:31,x:35,z:-157.5}});Object.assign(P,{x:35,z:-157.5,yaw:Math.PI/2,crouch:1});
    for(let i=0;i<9;i++){const m=new Soldier(kit,scene,{nat:'fr',st:'trail',x:36.6+i*1.3,z:-157-i%2*1.4,yaw:-Math.PI/2,mine:1,sh:2});m.y=H(m.x,m.z);men.push(m)}
    SEN.forEach((p,i)=>{const m=e(p[0][0],p[0][1],{st:'sen',p,k2:0,wt:rr(1,3),face:Math.PI,sus:0,hunt:0,via:null,sh:1,si:i});foe.push(m)});for(let i=0;i<12;i++){const m=e(0,-150,{st:'sen',p:[[0,-150],[0,-150]],res:1,sus:0,hunt:0,face:0,k2:0,wt:0,sh:1});m.dead=1;m.gone=1;m.show(false);foe.push(m)}}
  if(DE){Object.assign(G,{stage:11,cp:{stage:11,x:0,z:-100.9}});Object.assign(P,{x:0,z:-100.9,yaw:Math.PI,pitch:-.03});
    for(const [x,z] of DPOS){const m=e(x,trY(x,z),{st:'def',mine:1,up:R()<.5,cd:rr(1,3),sh:rr(1,4),yaw:0});men.push(m)}
    // 셋은 앞줄 집 위층 창으로 올라가 쏜다
    CO.HS.filter(h=>!h.brk&&h.st&&h.F>1&&h.z1>-119&&Math.abs(h.x)<50).sort((a,b)=>Math.abs(a.x)-Math.abs(b.x)).slice(0,3).forEach((h,j)=>{const m=men[[17,12,14][j]],i=winFree(h,1,0);if(i>=0)upGo(m,h,1,...winAt(h,0,i))});
    for(let i=0;i<(Q.hi?40:30);i++){const m=new Soldier(kit,scene,{nat:i%5<3?'gb':i%5<4?'us':'fr',st:'res',x:0,z:40});m.dead=1;m.gone=1;m.show(false);foe.push(m)}
    for(const [x,z1] of [[-14,3],[13,3.6],[-36,2.5],[38,3],[0,4]]){const g=lcvp();scene.add(g);boats.push({g,x,z:z1+rr(0,4),z1,sp:5,ramp:1,open:1,ro:1,stop:-9,yaw:rr(-.06,.06)})}}
  for(const g of mgs){g.act=g.g===(FR?2:0);g.on=g.act?1:0;g.hp=g.k==='bk'?2:1;g.cd=rr(.2,1.4);g.n=0;g.aim=V(0,0,-20);g.sup=0;g.dead=!g.act;if(g.man){scene.remove(g.man.g,g.man.gun);g.man=null}g.mdl.visible=true;if(!g.act)continue;const m=e(g.slot.x,g.slot.z,{st:'gun',yaw:g.ry,mg:g,nogun:1});m.aim=1;m.gun.visible=false;m.y=g.slot.y;g.man=m;(DE?men:foe).push(m)}
  G.ft=foes();mkNav();fx.p.length=0;for(let i=0;i<(touch?60:140);i++){amb(.12);fx.step(.12,cam)}dawn(1)}
const alive=()=>men.reduce((s,m)=>s+(m.mine&&!m.dead?1:0),0),foes=()=>DE?ALLY-G.downs:foe.reduce((s,m)=>s+(!m.prop&&!m.dead&&!m.gone?1:0),0);
export function begin(){if(G.ph==='play')return;A.start();if(G.ph!=='menu')setup();G.ph='play';UI.play();if(!DE)say(FR?'f1':'b1',4)}
function say(k,s=3){if(!k)return;G.said[k]=G.t;UI.sub(k,s)}
const once=(k,s)=>{if(G.said[k]===undefined)say(k,s)};
function stage(n){G.stage=n;const P=G.pl;if(n===1||n===5||n===6||n>30&&n!==35)G.cp={stage:n,x:n===1?0:P.x,z:n===1?-3.5:P.z};UI.hud(G)}
// 카지노가 무너진다
function ruin(on){const c=W.cas;if(!c)return;c.g.visible=!on;c.RU.visible=on;for(const [q,a,b] of c.CB){q[0]=on?900:a;q[1]=on?901:b}const shut=FR&&!on;c.door.visible=shut;c.DR[0]=shut?c.x-4.5:900;c.DR[1]=shut?c.x-4:901}
// 새벽빛: 프랑스 편만 어둡게 시작해 차츰 밝아진다
function dawn(now){const n=FR?G.stage<34?1:G.stage<36?.8:.5:0;G.dk=now?n:lerp(G.dk??n,n,.02);const k=G.dk;scene.fog.color.lerpColors(FC,FD,k);G.sky.material.uniforms.dk.value=k;sun.color.setRGB(lerp(1,.62,k),lerp(.87,.72,k),lerp(.73,.95,k));sun.intensity=lerp(2.1,.42,k);scene.environmentIntensity=lerp(.95,.30,k);G.exp=lerp(1.22,.95,k);
  if(W.lamp)W.lamp.forEach((l,i)=>{const m=foe[i];l.visible=!!m&&!m.dead&&G.ph!=='menu';if(l.visible){l.position.set(m.x,m.y,m.z);l.rotation.y=m.yaw}})}

// ── 늘 있는 연기와 불 ──
function amb(dt){const P=G.pl;for(const k of TK){if(dist(k.x,k.z,P.x,P.z)>110)continue;for(const [p,s] of [[k.hatch,1],[k.eng,1.25],[k.low,.6]])for(let j=0;j<2;j++)if(R()<dt*17*s)flame(p,s);if(R()<dt*3.2)soot(k.eng,1)}
  if(G.fires)for(const [p,s] of G.fires)if(p.distanceTo(cam.position)<120){if(R()<dt*20*s)flame(p,s);if(R()<dt*2.4)soot(p,s)}
  if(!FR)for(const [x,z,s,d] of [[-48,-150,1.5,.10],[70,-160,1.8,.09],[8,-230,2.2,.12],[-100,-120,1.6,.12]])fx.column(V(x,H(x,z)+.5,z),dt*(touch?.6:1),s,d);
  if(R()<dt*1.1)fx.add({p:V(P.x+rr(-34,26),H(P.x,P.z)+rr(.6,2.2),P.z-rr(4,45)),v:V(rr(.5,1.3),.12,0),drag:0,life:rr(9,14),s0:rr(2,4),s1:rr(6,10),k:R()<.5?0:1,col:FR?[.10,.11,.13]:[.27,.265,.25],a:.17,fin:.25,vr:rr(-.06,.06)});
  for(let i=SMOKE.length;i--;){const q=SMOKE[i];q.t-=dt;if(q.t<=0){SMOKE.splice(i,1);continue}if(q.t>2.5&&(q.e=(q.e||0)-dt)<=0){q.e=.09;fx.add({p:V(q.x+rr(-1.6,1.6),Math.max(H(q.x,q.z),0)+rr(.2,1.4),q.z+rr(-1.2,1.2)),v:V(rr(-.7,.7),rr(.2,.8),rr(-.4,.4)),drag:.2,life:rr(5,7),s0:1.4,s1:rr(3.2,4.6),k:R()<.5?0:1,col:[.62,.63,.62],a:.62,fin:.2,vr:rr(-.2,.2)})}}}
const flame=(p,s)=>{const q=R();fx.add({p:p.clone().add(V(rr(-.34,.34)*s,rr(-.05,.1),rr(-.34,.34)*s)),v:V(rr(.2,.8),rr(1.6,3.4)*(1.2-q*.4),rr(-.2,.2)),drag:.3,life:rr(.35,.85),s0:rr(.22,.36)*s,s1:rr(.06,.2)*s,k:R()<.6?2:0,add:.9,col:q<.3?[4.2,2.1,.6]:[2.6,.72,.12],a:.62,fin:.10,vr:rr(-3,3)})};
const soot=(p,s)=>fx.add({p:p.clone().add(V(rr(-.4,.4),.8,rr(-.4,.4))),v:V(rr(.5,1.1),rr(2.6,3.9),rr(-.2,.2)),drag:.1,life:rr(9,14),s0:.9*s,s1:rr(5,9)*s,k:R()<.5?0:1,col:[.045,.045,.05],a:.9,pw:.8,fin:.05,vr:rr(-.14,.14)});
const inSmoke=(a,b)=>SMOKE.some(q=>{const dx=b.x-a.x,dz=b.z-a.z,t=clamp(((q.x-a.x)*dx+(q.z-a.z)*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(a.x+dx*t-q.x,a.z+dz*t-q.z)<3.6});

// ── 사선 ──
function hitBox(a,b,q){let t0=0,t1=1;for(const [o,d,l,h] of [[a.x,b.x-a.x,q[0],q[1]],[a.y,b.y-a.y,q[4],q[5]],[a.z,b.z-a.z,q[2],q[3]]]){if(Math.abs(d)<1e-6){if(o<l||o>h)return 2;continue}let u=(l-o)/d,v=(h-o)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return 2}return t0}
// 가리는 첫 자리. 없으면 null. skip: 그 총이 놓인 벙커·창은 건너뛴다
function blk(a,b,skip=0){const dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1e-3;let bt=2,r=null;
  for(const c of cov){const t=((c.x-a.x)*dx+(c.z-a.z)*dz)/(L*L);if(t<(skip?2.6/L:.02)||t>.995||t>bt)continue;if(Math.hypot(a.x+dx*t-c.x,a.z+dz*t-c.z)<c.r){const y=lerp(a.y,b.y,t);if(y<(c.y??H(c.x,c.z))+c.h){bt=t;r={c}}}}
  const x0=Math.min(a.x,b.x),x1=Math.max(a.x,b.x),z0=Math.min(a.z,b.z),z1=Math.max(a.z,b.z);for(const q of BX){if(q[6]===3||q[1]<x0||q[0]>x1||q[3]<z0||q[2]>z1)continue;const t=hitBox(a,b,q);if(t<bt&&t<.997&&!(skip&&t*L<3.2)){if(q[7]){const u=q[8]?a.z+dz*t:a.x+dx*t,v=lerp(a.y,b.y,t);if(q[7].some(h=>Math.abs(u-h[0])<h[3]&&v>h[1]&&v<h[2]))continue}bt=t;r={b:q}}}
  const n=Math.min(70,Math.max(14,Math.round(L/.9))),t0=skip?2.4/L:.015;for(let i=1;i<n;i++){const t=i/n;if(t>=bt)break;if(t<t0||t>.985)continue;const x=a.x+dx*t,z=a.z+dz*t;if(lerp(a.y,b.y,t)<H(x,z)-.02){bt=t;r={land:1};break}}
  if(r)r.p=V(a.x+dx*bt,lerp(a.y,b.y,bt),a.z+dz*bt),r.t=bt;return r}
const pan=p=>{const d=V().copy(p).sub(cam.position),r=V(1,0,0).applyQuaternion(cam.quaternion);return clamp(d.normalize().dot(r),-1,1)*.8};
function near(p){const d=p.distanceTo(cam.position);if(d<7){G.pl.sup=Math.min(1,G.pl.sup+.16*(1-d/9));if(R()<.7)A.crack(pan(p))}}
function hurt(n){const P=G.pl;G.dmg=(G.dmg||0)+n;if(P.dead||G.god||G.ending||G.ph!=='play'||G.t<G.calm)return;P.hp-=n;P.ht=4;G.shake=Math.max(G.shake,.5);A.hit(.7);if(P.hp<=0){P.hp=0;P.dead=1;G.deaths++;G.over=2.4}}
const chest=()=>{const P=G.pl;return V(P.x,P.y+P.eye*.72,P.z)};
// 적이 쓰러진다. 기관총 사수면 그 총이 멈추고, 벙커는 한 번 더 사람이 온다
function killMan(m,d,sp=.5){if(m.dead)return;m.sp=sp;m.kill(d);if(m.mg){const g=m.mg;g.on=0;g.hp--;if(g.hp>0&&!DE)later(5,()=>{if(G.ph!=='play'||!m.dead||g.dead)return;m.revive({st:'gun',x:g.slot.x,z:g.slot.z,yaw:g.ry,aim:1,port:0,sp:0});m.y=g.slot.y;m.gun.visible=false;g.on=1;g.cd=1.2;g.n=0;UI.hud(G)});else{g.hp=0;g.dead=1;if(GB&&g.k==='bk')nestDown()}}if(DE&&!m.mine&&!m.mg)G.downs++;UI.hud(G)}
function nestDown(){const k=mgs.filter(g=>g.k==='bk'&&g.g===0&&g.dead).length;say(k>1?'n2':'n1');if(k>1&&G.stage===5)stage(6)}

// ── 포탄과 수류탄 ──
function bomb(x,z,s=1){const p=V(x,Math.max(H(x,z),z>0?wh(x,z,G.t):-9),z);fx.bomb(p,s);const d=p.distanceTo(cam.position);A.boom(d,pan(p));G.shake=Math.max(G.shake,clamp(1.5-d/24,0,1.4));if(d<20)G.pl.sup=Math.min(1,G.pl.sup+.5);if(d<30){G.lt=.12;G.lp=p}
  if(GB)for(const m of men)if(!m.dead&&m.st!=='res'&&m.st!=='boat'&&dist(m.x,m.z,x,z)<3.2*s&&(!m.mine||alive()>16)){m.sp=5;m.kill();m.v.set((m.x-x)*1.6,0,(m.z-z)*1.6);if(m.mine)UI.hud(G)}if(d<3.2)hurt(40)}
function blast(p,us){fx.bomb(p,.46);const d=p.distanceTo(cam.position);A.boom(d,pan(p));G.shake=Math.max(G.shake,clamp(1.1-d/16,0,1));G.lt=.09;G.lp=p;
  if(us){for(const m of foe){if(m.dead||m.gone)continue;const e=Math.hypot(m.x-p.x,m.y+.6-p.y,m.z-p.z);if(e<(m.mg?4.2:5.2)&&(e<2.6||!blk(V(p.x,p.y+.9,p.z),V(m.x,m.y+1.2,m.z)))){const mg=m.mg;if(mg)mg.hp=1;killMan(m,V(m.x-p.x,0,m.z-p.z).normalize(),3);G.kills++;UI.hit();if(mg&&!(GB&&mg.k==='bk'))once('mg1')}}if(FR)noise2(p.x,p.z,60)}
  else if(!G.pl.dead){const q=Math.hypot(G.pl.x-p.x,G.pl.y+.6-p.y,G.pl.z-p.z);if(q<5.5&&!blk(V(p.x,p.y+.8,p.z),chest()))hurt(clamp(78-q*13,8,70));for(const m of men)if(!m.dead&&m.st!=='res'&&dist(m.x,m.z,p.x,p.z)<2.6&&alive()>6){m.kill();UI.hud(G)}}}
function throwN(us,a,v,fuse,smoke){const m=(us&&!DE)?G.mk.us():G.mk.de();scene.add(m);m.position.copy(a);nades.push({m,us,v,t:fuse,smoke,w:V(rr(-9,9),rr(-4,4),rr(-9,9))})}
function nadeStep(dt){for(let i=nades.length-1;i>=0;i--){const n=nades[i],p=n.m.position;n.t-=dt;if(!n.rest){n.v.y-=9.8*dt;const q=p.clone().addScaledVector(n.v,dt);for(const b of BX)if(b[6]!==2&&b[6]!==3&&q.x>b[0]&&q.x<b[1]&&q.z>b[2]&&q.z<b[3]&&q.y>b[4]&&q.y<b[5]){if(p.x<=b[0]||p.x>=b[1])n.v.x*=-.35;else if(p.z<=b[2]||p.z>=b[3])n.v.z*=-.35;else n.v.y*=-.3;q.copy(p)}
      const g=H(q.x,q.z)+.05;if(q.y<g){q.y=g;n.v.y*=-.32;n.v.x*=.55;n.v.z*=.55;if(Math.abs(n.v.y)>.7)A.n(0,.05,'bandpass',900,500,.12/(1+p.distanceTo(cam.position)*.1),2,pan(p));if(n.v.length()<.5)n.rest=1}p.copy(q);n.m.rotation.x+=n.w.x*dt;n.m.rotation.z+=n.w.z*dt}
    if(n.t<=0){scene.remove(n.m);nades.splice(i,1);if(n.smoke){SMOKE.push({x:p.x,z:p.z,t:16});A.hiss&&A.hiss();once('sm',2.4)}else blast(p.clone(),n.us)}}}
export function toss(){const P=G.pl;if(G.ph!=='play'||P.dead||P.boat||P.gr<1||vm.th>0||P.rl>0||G.stage<1)return;P.gr--;vm.th=.95;vm.tk=0;vm.smk=0;A.pin();UI.hud(G)}
// 영국만: 연막탄 둘(T)과 브렌 엄호(Q, 6초 동안 모래언덕 기관총이 멈춘다. 22초마다)
const canS=()=>GB&&G.sm>0&&G.stage>0&&G.stage<6,canB=()=>GB&&G.stage>0&&G.stage<6&&G.clock>G.bc&&mgs.some(g=>g.g===0&&g.k!=='up'&&g.z>-100&&!g.dead)&&alive()>0;
export function smoke(){const P=G.pl;if(G.ph!=='play'||!canS()||P.dead||P.boat||vm.th>0||P.rl>0)return;G.sm--;vm.th=.95;vm.tk=0;vm.smk=1;A.pin();UI.hud(G)}
export function cover(){if(G.ph!=='play'||!canB())return;G.bc=G.clock+22;G.bt2=6;for(const g of mgs)if(g.g===0&&g.z>-100&&!g.dead){g.sup=Math.max(g.sup,6)}say('br',2.4);UI.hud(G)}

// ── 기관총 ──
function mgFire(g,dt){const P=G.pl;g.fl=Math.max(0,(g.fl||0)-dt);if(!g.on||g.dead)return;if(g.sup>0){g.sup-=dt;g.n=0;g.cd=.6;return}g.cd-=dt;if(g.cd>0)return;const a=g.muzzle,mine=DE;
  if(g.n<=0){if(!FR&&!G.fire){g.cd=rr(.05,.5);return}const c=[];
    for(const m of mine?foe:men)if(!m.dead&&!m.gone&&m.st!=='boat'&&m.st!=='res'&&g.zf(m.x,m.z)&&dist(m.x,m.z,g.x,g.z)<g.rg&&(c.length<6)&&!blk(a,m.pos(1),1))c.push(m);
    const on=!mine&&!P.boat&&!P.dead&&G.t>G.calm&&g.zf(P.x,P.z)&&dist(P.x,P.z,g.x,g.z)<g.rg&&!blk(a,chest(),1)&&mgs.filter(q=>q!==g&&q.on&&q.tg===P&&q.n>0).length<2;
    g.tg=on&&(R()<.6||!c.length)?P:c.length?c[Math.floor(R()*c.length)]:null;
    if(!g.tg&&(FR||g.k!=='bk'||mine&&!foe.some(m=>!m.dead&&!m.gone&&m.z>-84))){g.n=0;g.cd=.4;return}
    g.n=Math.floor(rr(14,30));g.cd=g.tg?rr(.3,.6):rr(.3,.9);const q=g.tg||{x:rr(-30,30),z:rr(-60,-4)};const sk=g.tg&&inSmoke(a,q)?4:1;g.aim.set(q.x+rr(-2.5,2.5)*sk,0,q.z+rr(-4,1)*sk);g.sw=V(rr(-1.2,1.2),0,rr(.5,3));g.smk=sk>1;if(g.tg===P)once('mg');return}
  g.n--;const close=g.k!=='bk';g.cd=g.n?.058:close?rr(1.3,2.9):rr(.5,1.3);const q=g.tg,k=g.smk?.01:close?.16:q===P?.11:.06;if(q&&!q.dead){g.aim.x=lerp(g.aim.x,q.x,k);g.aim.z=lerp(g.aim.z,q.z,k)}g.aim.addScaledVector(g.sw,close?.02:.05);const sp=(close?.55:q===P?.8:1)*(g.smk?2.5:1),e=V(g.aim.x+rr(-.8,.8)*sp,0,g.aim.z+rr(-1.6,1.6)*sp);e.y=(q===P?P.y:H(e.x,e.z))+rr(-.1,q===P?P.eye:1.2);if(g.man)g.man.fire=.6;g.mdl.rotation.y=g.ry+wrap(Math.atan2(e.x-a.x,e.z-a.z)-g.ry);g.mdl.rotation.x=Math.atan2(a.y-e.y,dist(a.x,a.z,e.x,e.z));const d=e.clone().sub(a).normalize();if(g.n%2===0){fx.muzzle(a,d,a.distanceTo(cam.position)>45?3:1.4);fx.tracer(a,e.clone().addScaledVector(d,2))}A.mg(a.distanceTo(cam.position),pan(a));
  const b=blk(a,e,1),hp=b?b.p:e.clone();if(!b){const t=(H(e.x,e.z)-e.y)/d.y;if(t>0&&t<30)hp.addScaledVector(d,t);hp.y=Math.max(H(hp.x,hp.z),hp.z>0?0:-9)}
  later(a.distanceTo(hp)/420,()=>{if(b&&b.c&&/hedge|gun|ring/.test(b.c.k)){fx.spark(hp);if(hp.distanceTo(cam.position)<14)A.ping(pan(hp))}else fx.impact(hp);near(hp);
    if(!b){if(mine){for(const m of foe)if(!m.dead&&!m.gone&&dist(m.x,m.z,e.x,e.z)<.6&&R()<(m.sp>2?MGK[0]:MGK[1])){fx.blood(m.pos(1.2),d);killMan(m,d);G.ks[0]++}}
      else{for(const m of men)if(!m.dead&&(m.st==='run'||m.st==='plt'||m.st==='trail')&&dist(m.x,m.z,e.x,e.z)<.55&&R()<(m.mine?.13:.2)&&(!m.mine||alive()>(FR?3:G.stage<5?15:8))){fx.blood(m.pos(1.2),d);m.kill(d);if(m.mine){UI.hud(G);if(R()<.5&&G.t-(G.said.man??-99)>14)say('man',1.8)}}
        if(!P.boat&&!P.dead&&dist(P.x,P.z,e.x,e.z)<(P.crouch?.35:.6)&&g.zf(P.x,P.z))hurt(close?rr(6,11):rr(7,13))}}})}

// ── 움직임 ──
const step3=(m,tx,tz,sp,dt)=>{const dx=tx-m.x,dz=tz-m.z,L=Math.hypot(dx,dz)||1;let ax=dx/L,az=dz/L;for(const o of m.nat==='de'&&!DE||DE&&m.nat!=='de'?foe:men)if(o!==m&&!o.dead&&o.st!=='res'){const ex=m.x-o.x,ez=m.z-o.z,e=Math.hypot(ex,ez);if(e<1.1&&e>.01){ax+=ex/e*(1.1-e)*1.4;az+=ez/e*(1.1-e)*1.4}}const P=G.pl,px=m.x-P.x,pz=m.z-P.z,pe=Math.hypot(px,pz);if(pe<1.5&&pe>.01){ax+=px/pe*1.2;az+=pz/pe*1.2}const q=Math.hypot(ax,az)||1;m.sp=lerp(m.sp,sp,1-Math.exp(-dt*4));const nx=m.x+ax/q*m.sp*dt,nz=m.z+az/q*m.sp*dt;if(!nav.bad(nx,nz)||nav.bad(m.x,m.z)){m.x=nx;m.z=nz}else if(!nav.bad(nx,m.z))m.x=nx;else if(!nav.bad(m.x,nz))m.z=nz;m.yaw+=wrap(Math.atan2(ax,az)-m.yaw)*Math.min(1,dt*7);m.want=m.sp>4?'run':m.sp>1.6?'run2':'walk';m.y=lerp(m.y,H(m.x,m.z),Math.min(1,dt*12));return L};
function shootAt(m,f,acc){const a=m.muzzle(),t=f?f.pos(1.1):V(m.x+Math.sin(m.yaw)*60,m.y+rr(0,6),m.z+Math.cos(m.yaw)*60),d=t.clone().sub(a).normalize();m.fire=1;fx.muzzle(a,d,.8);if(R()<.5)fx.tracer(a,t);A.rifle(Math.max(4,a.distanceTo(cam.position)),pan(a));if(f&&R()<acc&&!f.dead&&!(f.mg&&f.mg.k==='bk')){fx.blood(f.pos(1.2),d);killMan(f,d)}}
function seen(m,r,L){let b=null,bd=r;for(const f of L){if(f.dead||f.prop||f.gone||f.st==='res'||f.st==='boat')continue;const d=dist(f.x,f.z,m.x,m.z);if(d<bd&&!blk(V(m.x,m.y+1.5,m.z),V(f.x,f.y+(f.up>.5||f.mg?1.5:1.15),f.z))){bd=d;b=f}}return b}
// 몸이 막히는 것에서 밀어낸다(초병과 잠입조)
const shove=o=>{let hit=false;const y=o.y??H(o.x,o.z);for(const c of cov){if(c.z>-84||c.h<.5)continue;const d=dist(o.x,o.z,c.x,c.z),m=c.r+.3;if(d<m&&d>.01){o.x=c.x+(o.x-c.x)/d*m;o.z=c.z+(o.z-c.z)/d*m;hit=true}}for(const q of BX){if(q[6]===1||q[6]===2||q[4]>y+1.2||q[5]<y+.5)continue;const a=o.x-q[0]+.35,b=q[1]+.35-o.x,c=o.z-q[2]+.35,d=q[3]+.35-o.z;if(a>0&&b>0&&c>0&&d>0){hit=true;const k=Math.min(a,b,c,d);if(k===a)o.x-=a;else if(k===b)o.x+=b;else if(k===c)o.z-=c;else o.z+=d}}return hit};
const walk=(o,x,z,v,dt)=>{const dx=x-o.x,dz=z-o.z,d=Math.hypot(dx,dz);if(d<.25){o.mv=0;return d}const ux=dx/d,uz=dz/d,m=Math.min(d,v*dt),k=o.slip>0?o.sd||1:0;o.slip=(o.slip||0)-dt;o.x+=(ux*(k?.25:1)-uz*k)*m;o.z+=(uz*(k?.25:1)+ux*k)*m;const px=o.x,pz=o.z;if(shove(o)&&!(o.slip>0)&&Math.hypot(px-o.x,pz-o.z)>m*.6){o.slip=rr(.8,1.8);o.sd=-(o.sd||1)}o.mv=v;return d};

// ── 위층 이동: 문 → 계단 밑 → 계단 위 → 창 앞. 높이는 lift 가 정한다 ──
const flo=o=>{for(const h of CO.HS)if(!h.brk&&h.st&&o.x>h.x0&&o.x<h.x1&&o.z>h.z0&&o.z<h.z1){const f=Math.round((o.y-h.y)/h.fh);return f>0?[h,Math.min(f,h.F-1)]:null}return null};
const route=(h,f,tx,tz,m)=>{const bk=m.z<h.z,L=[[h.x,bk?h.z0-1.1:h.z1+1.1],[h.x,bk?h.z0+.9:h.z1-.9]];for(let k=0;k<f;k++){const s=h.st[k],sx=(s.x0+s.x1)/2;L.push([h.x,s.a-.6],[sx,s.a-.6],[sx,s.b+.5],[h.x,s.b+.5])}L.push([tx,tz]);return L};
const along=(m,sp,dt)=>{const p=m.path[m.pi],dx=p[0]-m.x,dz=p[1]-m.z,L=Math.hypot(dx,dz);if(L<.15){if(++m.pi>=m.path.length){m.path=null;return 1}return 0}const k=Math.min(L,sp*dt);m.x+=dx/L*k;m.z+=dz/L*k;m.yaw+=wrap(Math.atan2(dx,dz)-m.yaw)*Math.min(1,dt*9);m.sp=sp;m.want=sp>4?'run':sp>1.6?'run2':'walk';m.y=lift(m.x,m.z,m.y+.06);m.port=1;m.aim=lerp(m.aim,0,dt*6);return 0};
const upGo=(m,h,f,tx,tz)=>{m.rt=route(h,f,tx,tz,m);m.path=m.rt.slice();m.pi=0;m.ap=1;m.gt=0;m.hs=h;m.fl=0;m.tf=f;m.dn=0};
const dnGo=m=>{m.path=m.rt.slice().reverse();m.pi=0;m.ap=0;m.fl=0;m.dn=1};
// 0 가는 중, 1 위층에 닿음, 2 다시 밖으로 나옴, -1 문 앞까지 못 감
const upStep=(m,sp,dt)=>{if(m.ap){m.gt+=dt;if(step3(m,m.path[0][0],m.path[0][1],sp+1.4,dt)<1.1)m.ap=0;else if(m.gt>14){m.path=null;m.hs=null;return -1}return 0}if(!along(m,sp,dt))return 0;if(m.dn){m.dn=0;m.hs=null;return 2}m.fl=m.tf;m.fy=m.y;return 1};
const winAt=(h,bk,i)=>[h.x+(i-1)*h.w*.31,bk?h.z0+.75:h.z1-.75];
const winFree=(h,f,bk)=>{const L=[0,1,2].filter(i=>{const [x,z]=winAt(h,bk,i);return !mgs.some(g=>g.k==='up'&&dist(g.x,g.z,x,z)<1.3&&Math.abs(g.slot.y-h.y-f*h.fh)<1)&&![...men,...foe].some(o=>!o.dead&&o.hs===h&&o.rt&&dist(o.rt[o.rt.length-1][0],o.rt[o.rt.length-1][1],x,z)<.8)});return L.length?L[Math.floor(R()*L.length)]:-1};
// 영국 분대원이 가까운 집 위층 창으로 올라간다(내가 위층에 있으면 그 층으로 따라온다)
const tryUp=(m,pf)=>{if(!pf&&R()>.3)return 0;const P=G.pl,hh=pf?pf[0]:CO.HS.find(h=>!h.brk&&h.st&&h.F>1&&dist(h.x,h.z,m.x,m.z)<18&&dist(h.x,h.z,P.x,P.z)<28);if(!hh||dist(hh.x,hh.z,m.x,m.z)>30||men.filter(o=>!o.dead&&o.hs===hh).length>=(pf?3:2)||mgs.some(g=>g.k==='up'&&g.act&&!g.dead&&dist(g.x,g.z,hh.x,hh.z)<hh.d))return 0;
  let e=null,d=1e9;for(const q of foe)if(!q.dead&&!q.gone&&!q.prop){const k=dist(q.x,q.z,hh.x,hh.z);if(k<d){d=k;e=q}}const bk=e?e.z<hh.z:1,f=pf?pf[1]:1+Math.floor(R()*(hh.F-1)),i=winFree(hh,f,bk);if(i<0)return 0;upGo(m,hh,f,...winAt(hh,bk,i));m.wy=bk?Math.PI:0;m.st='up';return 1};
// ── 우리 편 기관총: 브렌 사수는 소총 대신 브렌을 들고, 멈추면 끊어 쏜다. 영국 편에서는 독일 기관총을 누르고 소총수를 쓰러뜨린다. 독일 편에서는 상륙군의 브렌이 참호와 나를 쏜다 ──
const toBren=(m,on)=>{if(!!m.bren===!!on)return;const v=m.gun.visible;scene.remove(m.gun);if(on){m.gunR=m.gun;m.gun=m.gunB||(m.gunB=LD.bren())}else m.gun=m.gunR;m.bren=on?1:0;m.gun.visible=v;scene.add(m.gun)};
function brens(dt){const P=G.pl;if(G.stage<1)return;for(const s of DE?foe:men){if(!s.bren||s.dead||s.gone||s.st==='boat'||s.st==='res')continue;
  if(s.sp>.6||s.path||s.z>-1){s.bt=1.2;s.bb=0;continue}
  if((s.bt=(s.bt??1.2)-dt)<=0){s.bb=rr(.8,1.4);s.bt=s.bb+rr(1.6,3);s.bq=null}if(!(s.bb>0))continue;s.bb-=dt;
  if(!s.bq||s.bq.dead){if(DE){const L=men.filter(e=>!e.dead&&!e.gone&&!e.mg&&dist(e.x,e.z,s.x,s.z)<90);s.bq=R()<BRK[2]&&!P.dead?P:L[Math.floor(R()*L.length)]||null}
    else{const L=mgs.filter(g=>g.act&&!g.dead&&dist(g.x,g.z,s.x,s.z)<75),e=foe.filter(e=>!e.dead&&!e.mg&&!e.prop&&e.up>.5&&dist(e.x,e.z,s.x,s.z)<60);s.bq=L.length&&(R()<.6||!e.length)?L[Math.floor(R()*L.length)]:e[Math.floor(R()*e.length)]||null}
    if(!s.bq){s.bb=0;continue}}
  const q=s.bq,me=q===P,c=me?chest():q.mdl?q.muzzle.clone():q.pos(1.2);s.aim=1;s.port=.3;s.yaw+=wrap(Math.atan2(c.x-s.x,c.z-s.z)-s.yaw)*Math.min(1,dt*25);s.pit=Math.atan2(c.y-s.y-1.2,Math.max(1,dist(c.x,c.z,s.x,s.z)));
  if((s.bn=(s.bn||0)-dt)>0)continue;s.bn=.12;const a=s.muzzle(),e=V(c.x+rr(-.8,.8),c.y+rr(-.3,.5),c.z+rr(-.6,.6)),d=e.clone().sub(a).normalize();s.fire=.6;fx.muzzle(a,d,1.1);fx.tracer(a,e);A.mg(a.distanceTo(cam.position),pan(a));
  if(DE){if(me){if(R()<BRK[1]&&!blk(a,c))hurt(8);else near(e)}else if(R()<BRK[0]&&!blk(a,c)){fx.blood(c,d);q.kill(d);G.ks[3]++;s.bq=null;UI.hud(G)}}
  else if(q.mdl){if(R()<.1)q.sup=Math.max(q.sup,1.6)}else if(R()<.02&&!blk(a,c)){fx.blood(c,d);killMan(q,d);s.bq=null}}}

// ── 영국 분대: 줄지어 내려 장애물에서 장애물로, 방파제에 붙었다가 틈으로 들어가 나를 따라온다 ──
function friends(dt){const P=G.pl,pf=flo(P);for(const m of men){
  if(m.st==='res')continue;const d=dist(m.x,m.z,P.x,P.z);m.show(d<190);
  if(m.dead){if(m.dt<3.2||!m.slp)m.update(dt,cam);m.slp=m.dt>=3?1:0;continue}
  if(m.st==='boat'){const b=m.boat;m.x=b.x+m.sx;m.z=b.z+m.sz_;m.y=b.y+.28;m.yaw=Math.PI+Math.sin(m.t*.4+m.sx*4)*.12;m.want=m.crb&&!b.open?'crouch':'idle';m.port=1;m.sp=0;m.lean=b.open?.1:.12;if(b.open){m.del-=dt;if(m.del<0){m.st='run';m.off=1;m.goal=null}}}
  else if(m.st==='run'){if(!m.goal){let bst=null,bs=1e9;for(const c of cov){if(c.z<-78)continue;const dz=m.z-c.z;if(dz<7||dz>30||c.k==='log'&&R()<.5)continue;const s=Math.abs(c.x-m.x)*2.2+dz*.6+rr(0,16)+(c.who&&!c.who.dead&&c.who!==m?20:0);if(s<bs){bs=s;bst=c}}if(m.z<-62||!bst){let gx=clamp(m.x+rr(-5,5),-44,44);if(Math.abs(gx)<5.5)gx=gx<0?-5.5-rr(0,3):5.5+rr(0,3);m.goal={x:gx,z:-82.9+rr(.1,1.5),end:1}}else{bst.who=m;m.goal={x:bst.x+rr(-.5,.5),z:bst.z+1.45,c:bst}}}
    const dx=m.goal.x-m.x,dz=m.goal.z-m.z,L=Math.hypot(dx,dz);const w=m.z>-2&&!(m.off&&m.z>m.boat?.z-5.2);const bs=m.off&&m.boat&&m.z>m.boat.z-7?3.1:w?2.9:5.3*m.stp;m.sp=lerp(m.sp,bs,1-Math.exp(-dt*4));let ax=dx/L,az=dz/L;if(m.off&&m.boat&&m.z>m.boat.z-7.2){ax=0;az=-1}for(const c of cov){if(c.z<-84)continue;const ex=m.x-c.x,ez=m.z-c.z,e=Math.hypot(ex,ez);if(e<c.r+.7&&c!==m.goal.c){ax+=ex/e*1.4;az+=ez/e*.3}}for(const o of men)if(o!==m&&!o.dead){const ex=m.x-o.x,ez=m.z-o.z,e=Math.hypot(ex,ez);if(e<1.1&&e>.01)ax+=ex/e*(1.1-e)*1.6}
    const q=Math.hypot(ax,az)||1;m.x+=ax/q*m.sp*dt;m.z=Math.max(m.z+az/q*m.sp*dt,-83.3);m.yaw+=wrap(Math.atan2(ax,az)-m.yaw)*Math.min(1,dt*7);m.want=m.sp>4?'run':'run2';m.port=1;m.aim=lerp(m.aim,0,dt*6);
    const b=m.boat;let gy=H(m.x,m.z);if(m.off&&b){const lz=m.z-b.z;if(lz>-5.15)gy=b.y+.28;else if(lz>-7.0)gy=Math.max(gy,b.y+.28-(-5.15-lz)*.42);else m.off=0}m.y=lerp(m.y,gy,Math.min(1,dt*14));
    if(m.z>-1.5&&!m.off&&R()<dt*7)fx.splash(V(m.x,wh(m.x,m.z,G.t),m.z),.5);else if(R()<dt*3&&m.z<-2)fx.add({p:V(m.x,m.y+.05,m.z),v:V(rr(-.6,.6),rr(.8,1.8),rr(0,1.4)),g:6,life:.4,s0:.04,s1:.2,k:2,col:[.24,.2,.14],a:.6});
    if(L<.5){m.st=m.goal.end?'line':'cov';m.wait=rr(.5,2.6);m.cd=rr(1,4);m.rd=rr(.5,7)}}
  else if(m.st==='cov'||m.st==='line'){const up=m.st==='line';m.yaw+=wrap(Math.PI+clamp(-m.x*.012,-.3,.3)-m.yaw)*Math.min(1,dt*6);m.want='crouch';m.sp=0;m.y=lerp(m.y,H(m.x,m.z),dt*12);m.cd-=dt;m.aim=lerp(m.aim,m.cd<1.3?1:0,dt*7);m.port=lerp(m.port,.4,dt*5);m.pit=up?.25:.1;if(m.cd<0&&m.aim>.8){m.cd=rr(2,5);const L=foe.filter(f=>!f.dead&&f.z>-112);const f=L[Math.floor(R()*L.length)];shootAt(m,f,0);if(f&&f.mg&&R()<.12)f.mg.sup=Math.max(f.mg.sup,1.4)}if(m.st==='cov'){m.wait-=dt;if(m.wait<0&&m.aim<.3){m.st='run';m.goal=null}}
    if(up&&m.mine&&G.stage>=5){m.rd-=dt;if(m.rd<0){m.st='plt';m.goal=null;m.wait=0}}}
  else if(m.st==='plt'){const nd=nav.get(G.nf,m.x,m.z);m.wait-=dt;m.cd-=dt;
    if(nd>(m.far?7:13)){m.far=1;const v=nav.dir(G.nf,m.x,m.z);step3(m,m.x+v[0]*3,m.z+v[1]*3,5.6*m.stp,dt);m.aim=lerp(m.aim,0,dt*6);m.port=1;m.goal=null}
    else{m.far=0;if(m.goal){const L=step3(m,m.goal[0],m.goal[1],4.6,dt);m.aim=lerp(m.aim,0,dt*6);m.port=1;m.gt=(m.gt||0)+dt;if(L<.6||m.gt>4){m.goal=null;m.gt=0;m.wait=rr(3,7);m.cd=rr(.5,1.6)}}
      else{m.sp=lerp(m.sp,0,dt*8);m.want='crouch';m.y=lerp(m.y,H(m.x,m.z),dt*10);if((m.lk=(m.lk||0)-dt)<0){m.lk=rr(.5,.9);m.tg=seen(m,62,foe)}const f=m.tg&&!m.tg.dead?m.tg:null;const yw=f?Math.atan2(f.x-m.x,f.z-m.z):Math.PI+.4*Math.sin(m.t*.3);m.yaw+=wrap(yw-m.yaw)*Math.min(1,dt*5);m.pit=f?Math.atan2(f.y+1.2-m.y-1,dist(f.x,f.z,m.x,m.z)):0;m.aim=lerp(m.aim,f?1:0,dt*6);m.port=.4;
        if(f&&m.cd<0&&m.aim>.85){m.cd=rr(1.5,3.2);if(f.mg&&R()<.5)f.mg.sup=Math.max(f.mg.sup,1.6);shootAt(m,f,.085)}
        if(m.wait<0&&!tryUp(m,pf)){m.wait=rr(1,3);let b=null,bs=99;for(let i=0;i<14;i++){const s=G.spots[Math.floor(R()*G.spots.length)];if(!s)break;const e=dist(s[0],s[1],P.x,P.z);if(e>12||e<2)continue;const q=e+rr(0,6)+(men.some(o=>o!==m&&!o.dead&&dist(o.x,o.z,s[0],s[1])<1.6)?20:0);if(q<bs){bs=q;b=s}}if(b&&dist(b[0],b[1],m.x,m.z)>1.5&&!nav.wall(m.x,m.z,b[0],b[1])){m.goal=b;m.gt=0}}}}}
  else if(m.st==='up'){m.cd-=dt;if(m.path){const r=upStep(m,3.2,dt);if(r===1){m.wait=rr(16,28);m.cd=rr(.5,1.5)}else if(r){m.st='plt';m.goal=null;m.wait=rr(2,5)}}
    else{m.sp=lerp(m.sp,0,dt*8);m.want='idle';m.y=m.fy;if((m.lk=(m.lk||0)-dt)<0){m.lk=rr(.5,.9);m.tg=seen(m,70,foe)}const f=m.tg&&!m.tg.dead?m.tg:null;m.yaw+=wrap((f?Math.atan2(f.x-m.x,f.z-m.z):m.wy+.3*Math.sin(m.t*.3))-m.yaw)*Math.min(1,dt*5);m.pit=f?Math.atan2(f.y+1.2-m.y-1.4,dist(f.x,f.z,m.x,m.z)):0;m.aim=lerp(m.aim,f?1:0,dt*6);m.port=.4;
      if(f&&m.cd<0&&m.aim>.85){m.cd=rr(1.5,3.2);if(f.mg&&R()<.5)f.mg.sup=Math.max(f.mg.sup,1.6);shootAt(m,f,.085)}
      m.wait-=dt;if(pf&&pf[0]===m.hs)m.wait=Math.max(m.wait,4);if(m.wait<0||dist(m.x,m.z,P.x,P.z)>45)dnGo(m)}}
  m.update(dt,cam,1)}
  // 브렌 엄호: 가까운 동료가 모래언덕 기관총으로 끊어 쏜다
  if(G.bt2>0){G.bt2-=dt;if((G.be=(G.be||0)-dt)<=0){G.be=.13;const s=men.filter(q=>!q.dead&&q.mine&&q.st!=='boat').sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z))[0],L=mgs.filter(g=>g.g===0&&g.z>-100&&!g.dead),n=L[Math.floor(R()*L.length)];if(s&&n){const a=s.pos(.9);A.mg(a.distanceTo(cam.position),pan(a));fx.tracer(a,V(n.muzzle.x+rr(-1,1),n.muzzle.y+rr(-.4,.6),n.muzzle.z))}}}}

// ── 독일 소총수(영국 편의 적): 숨었다 일어나 쏜다 ──
function enemies(dt){const P=G.pl,pc=chest();let busy=0;for(const m of foe)if(m.onP)busy++;
 for(const m of foe){const d=dist(m.x,m.z,P.x,P.z);m.show(d<190);
  if(m.dead){if(m.dt<3.2||!m.slp)m.update(dt,cam);m.slp=m.dt>=3?1:0;continue}
  if(m.st==='gun'){gunner(m,d,pc,dt);continue}
  const tr=CO.trd(m.x,m.z)<.9?.34:0;
  m.cd-=dt;m.onP=0;if((m.lk=(m.lk||0)-dt)<0){m.lk=rr(.35,.7);const e=V(m.x,m.y+1.55+tr,m.z);m.see=!P.dead&&!P.boat&&d<66&&!blk(e,pc)&&!inSmoke(e,pc);if(m.see)m.las=[P.x,P.z];m.tg=m.see&&(R()<.65||!m.tg)?P:seen(m,60,men.filter(q=>q.st==='plt'||q.st==='up'&&q.fl))||(m.see?P:null)}
  const T=m.tg&&!m.tg.dead?m.tg:null,far=!T&&G.stage<5&&G.stage>0&&m.z>-112;
  if(m.cd<1.5&&(T||far))m.up=1;const u=m.up>.5;m.want=u?'idle':'crouch';m.sp=0;m.y=lerp(m.y,H(m.x,m.z)+(u?tr:0),Math.min(1,dt*9));const ty=T?Math.atan2(T.x-m.x,T.z-m.z):m.las?Math.atan2(m.las[0]-m.x,m.las[1]-m.z):.5*Math.sin(m.t*.35+m.px);m.yaw+=wrap(ty-m.yaw)*Math.min(1,dt*5);m.pit=T?Math.atan2((T===P?pc.y:T.y+1)-m.y-1.4,dist(T.x,T.z,m.x,m.z)):far?-.06:0;m.aim=lerp(m.aim,u&&(T||far)?1:0,dt*5);m.port=.3;
  if(T===P&&m.see&&u)m.onP=1;
  if(m.cd<0){if(!T){m.cd=rr(.6,2);if(far&&m.aim>.8){m.cd=rr(1.5,2.4);const a=m.muzzle(),e=V(rr(-24,24),1,rr(-70,-20));m.fire=1;fx.muzzle(a,e.clone().sub(a).normalize(),.9);if(R()<.5)fx.tracer(a,e);A.rifle(Math.max(6,a.distanceTo(cam.position)),pan(a));
        if(R()<.035*alive()/(TOT-1)*.7){const L=men.filter(q=>!q.dead&&q.mine&&q.st==='run'&&dist(q.x,q.z,m.x,m.z)<62),t=L[Math.floor(R()*L.length)];if(t&&alive()>15&&!inSmoke(a,t.pos(1))){fx.tracer(a,t.pos(1));t.kill();UI.hud(G);if(R()<.4)say('man',1.4)}}}else if(R()<.3)m.up=0}
    else if(m.aim>.8){const more=m.n>0;m.n=more?m.n-1:Math.floor(rr(1,4));m.cd=more?rr(1.0,1.7):rr(2.6,5.2);if(!more)later(.5,()=>{if(!m.dead)m.up=0});
      const a=m.muzzle(),dd=a.distanceTo(T===P?pc:T.pos(1)),tp=T===P?pc:T.pos(1.1);let hit=T===P?R()<.34*(P.sp>3?.55:1)*(P.crouch?.72:1)*clamp(26/dd,.45,1.35)/Math.max(1,busy*.45):R()<.10&&alive()>5;const e=hit?tp.clone():V(tp.x+rr(-1.2,1.2),tp.y+rr(-.3,.7),tp.z+rr(-1,1)),q=e.clone().sub(a).normalize();m.fire=1;fx.muzzle(a,q,.9);if(R()<.6)fx.tracer(a,e.clone().addScaledVector(q,hit?0:12));A.rifle(Math.max(5,dd),pan(a));
      if(T===P){near(e);if(hit&&!blk(a,pc))hurt(rr(10,15))}else if(hit&&!blk(a,tp)){fx.blood(tp,q);T.kill(q);UI.hud(G);if(G.t-(G.said.man??-99)>16)say('man',1.8)}}}
  if(m.las&&!P.dead&&G.stage>=5&&d>9&&d<26&&G.t>G.esc&&P.still>6&&m.vis&&R()<dt*.25){G.esc=G.t+rr(11,18);const a=m.pos(1.7),t=V(P.x+rr(-1.6,1.6),P.y,P.z+rr(-1.6,1.6)),T_=.9+d*.035,v=t.sub(a).divideScalar(T_);v.y+=4.9*T_;throwN(0,a,v,3.6);m.up=1;m.cd=1}
  m.update(dt,cam,1)}}
// 기관총 사수: 뒤로 돌아온 사람을 알아채고 돌아 쏜다
function gunner(m,d,pc,dt){const g=m.mg,P=G.pl;m.want=g.k==='up'?'crouch':'idle';m.y=g.slot.y;m.yaw=g.mdl.rotation.y;m.pit=-g.mdl.rotation.x;m.aim=1;
  if(!DE&&d<9&&!P.dead&&!(FR&&G.al<=0&&P.crouch)&&!blk(V(m.x,m.y+1.5,m.z),pc)){m.al=(m.al||0)+dt;m.yaw=Math.atan2(P.x-m.x,P.z-m.z);if(m.al>1.6){m.al=.6;m.fire=1;A.rifle(6,pan(m.pos()));if(R()<.4)hurt(14);if(FR&&G.al<=0)alarm()}}m.update(dt,cam)}

// ── 프랑스: 잠입 ── 초병은 등불 쪽만 본다. 숙이면 조용하고 멀리서 안 보인다. 뛰거나 쏘면 들킨다
const turn=(f,dx,dz)=>{const k=Math.atan2(-dx,-dz)-f;return Math.atan2(Math.sin(k),Math.cos(k))};
function alarm(){G.al=12;G.rs=3;say(G.cut?'spot2':'spot',3);const P=G.pl;for(const e of foe)if(!e.dead&&!e.mg&&dist(e.x,e.z,P.x,P.z)<(G.cut?28:40)){e.hunt=1;e.sh=rr(.7,1.5)}}
function noise2(x,z,r){if(!FR||G.stage<31||G.stage>36)return;for(const e of foe)if(!e.dead&&!e.mg&&dist(e.x,e.z,x,z)<r){if(G.al>0){e.hunt=1;G.al=Math.max(G.al,9)}else e.sus=2}}
function quietAll(){G.al=0;G.tr=[];const P=G.pl;for(const e of foe){if(e.dead||e.mg)continue;e.hunt=0;e.sus=0;e.via=null;e.path=null;e.hs=null;e.fl=0;if(e.rush){G.ft--;e.dead=1;e.gone=1;e.show(false)}else{e.x=e.p[0][0];e.z=e.p[0][1];e.k2=0}}let k=0;for(const s of men)if(!s.dead){s.x=P.x+1.6+k;s.z=P.z+(k++%2?1:-.6);shove(s);s.y=H(s.x,s.z)}}
function stealth(dt){const P=G.pl,pc=chest(),pf=flo(P),v=P.sp,calm=G.t<G.calm,loud=v>5?13:v>1.2&&!P.crouch?5:0,rng=P.crouch?v<.4?7:11:24,hot=G.al>0;let mx=0,sn=false;
  for(const e of foe){if(e.mg){gunner(e,dist(e.x,e.z,P.x,P.z),pc,dt);continue}if(e.gone)continue;if(e.dead){if(e.dt<3.2||!e.slp)e.update(dt,cam);e.slp=e.dt>=3?1:0;continue}
    if(e.path){if(upStep(e,3.4,dt)<0)e.hs=null;e.face=e.yaw-Math.PI;e.show(true);e.update(dt,cam,1);continue}
    const dx=P.x-e.x,dz=P.z-e.z,d=Math.hypot(dx,dz),t=turn(e.face,dx,dz),head=V(e.x,e.y+1.55,e.z),see=!calm&&!P.dead&&d<(hot&&e.hunt?45:rng)&&(hot&&e.hunt||Math.abs(t)<.95)&&!blk(head,pc);let go=0,look=null;e.show(d<150);
    if(e.fl&&!(hot&&e.hunt&&pf&&pf[0]===e.hs&&pf[1]===e.fl)){dnGo(e);continue}// 위층까지 쫓아왔다가 내가 떠나면 내려간다
    if(hot&&e.hunt&&pf&&!e.fl&&!e.via&&d<14&&foe.filter(o=>!o.dead&&o.hs===pf[0]).length<2){upGo(e,pf[0],pf[1],pf[0].x+rr(-.8,.8),pf[0].z+rr(-1.5,1.5));continue}
    if(hot&&e.hunt){sn=sn||see;if(e.via&&walk(e,...e.via,4,dt)<1)e.via=null;go=e.via?4:0;if(!e.via){if(see&&d<(e.stop||12)||e.fl)look=t;else if(d>2){walk(e,P.x,P.z,3.6,dt);go=3.6}else look=t}
      if(go){const w=e.via||[P.x,P.z];look=turn(e.face,w[0]-e.x,w[1]-e.z)}e.sh-=dt;
      if(see&&!go&&e.sh<=0){e.sh=rr(1.3,2.1);const a=e.muzzle();e.fire=1;A.rifle(Math.max(5,a.distanceTo(cam.position)),pan(a));const m=men.filter(s=>!s.dead&&dist(s.x,s.z,e.x,e.z)<30),s=m.length&&R()<.3?m[Math.floor(R()*m.length)]:null;
        if(s){fx.muzzle(a,s.pos(1).sub(a).normalize(),.9);fx.tracer(a,s.pos(1));if(R()<.1&&alive()>2){s.kill();UI.hud(G);say('man',1.4)}}
        else{const h=R()<.36*(v>3?.55:1)*(P.crouch?.8:1)*clamp(16/d,.4,1),tp=h?pc:V(pc.x+rr(-1.5,1.5),pc.y+rr(-.6,.6),pc.z+rr(-1,1));fx.muzzle(a,tp.clone().sub(a).normalize(),.9);fx.tracer(a,tp);near(tp);if(h)hurt(13)}}}
    else{if(see)e.sus+=dt*(.4+1.6*(1-d/rng));else if(loud>d&&!calm)e.sus+=dt*.9;else e.sus=Math.max(0,e.sus-dt*.3);
      if(e.sus>.3&&(see||loud>d))look=t;else if(e.sus<.3){if(e.wt>0){e.wt-=dt;if(e.wt<1.2)look=turn(e.face,e.p[e.k2][0]-e.x,e.p[e.k2][1]-e.z)}else{const w=e.p[e.k2];go=1.15;look=turn(e.face,w[0]-e.x,w[1]-e.z);if(walk(e,...w,1.15,dt)<.4){e.k2=1-e.k2;e.wt=rr(3,5)}}}
      mx=Math.max(mx,e.sus);if(e.sus>=1&&G.al<=0){alarm();sn=true}}
    if(look!==null)e.face+=look*Math.min(1,dt*(hot?7:3.2));if(!e.fl)e.y=H(e.x,e.z);e.yaw=e.face+Math.PI;e.sp=go;e.want=go>3?'run2':go?'walk':'idle';const am=hot&&e.hunt&&!go?1:0;e.aim=lerp(e.aim,am,dt*6);e.port=am?.3:1;e.pit=am?Math.atan2(pc.y-e.y-1.4,Math.max(1,d)):0;e.update(dt,cam,1)}
  if(G.al>0){if(sn)G.al=Math.max(G.al,9);if(!foe.some(e=>!e.dead&&e.hunt)&&(G.cut||G.rn>11))G.al=Math.min(G.al,2);G.al-=dt;
    if(!G.cut&&G.al>0&&G.rn<12&&(G.rs-=dt)<=0){G.rs=11;const gap=[0,-15.2,-31,15.2,-46].filter(x=>Math.abs(x-P.x)>12).sort((a,b)=>Math.abs(a-P.x)-Math.abs(b-P.x));let k=0;for(const e of foe)if(k<3&&e.dead&&!e.mg&&(e.gone||e.rush&&e.slp)){const x=gap[k++%2]+rr(-1,1),z=-141+rr(-1,1);G.rn++;G.ft++;e.revive({st:'sen',x,z,p:[[x,-155],[x+4,-155]],k2:0,wt:0,rush:1,hunt:1,via:[x,-154.5],sus:0,face:0,sh:1,stop:rr(8,15),gone:0,slp:0,sp:0});e.show(true)}UI.hud(G)}
    if(G.al<=0){for(const e of foe){e.hunt=0;e.sus=0;e.via=null}say('lost',2.4)}}
  G.mx=G.al>0?1:mx;
  // 함께 가는 동료는 내가 지나온 길을 그대로 따라온다
  const T=G.tr,l=T[T.length-1];if(!l||dist(l[0],l[1],P.x,P.z)>.7){T.push([P.x,P.z]);if(T.length>40)T.shift()}let k=0;
  for(const s of men){if(s.gone)continue;if(s.dead){if(s.dt<3.2||!s.slp)s.update(dt,cam);s.slp=s.dt>=3?1:0;continue}
    const w=T[T.length-1-++k*3],x0=s.x,z0=s.z;let a=null;s.sh-=dt;
    if(G.al>0){let b=32;for(const e of foe)if(!e.dead&&e.hunt){const q=dist(e.x,e.z,s.x,s.z);if(q<b){b=q;a=e}}if(a&&s.sh<=0){s.sh=rr(2,3.4);if(!blk(s.pos(1.2),a.pos(1.1)))shootAt(s,a,.22)}}
    if(w&&dist(w[0],w[1],s.x,s.z)>.5)walk(s,w[0],w[1],P.crouch?2.7:5.4,dt);const m=Math.hypot(s.x-x0,s.z-z0)/Math.max(dt,.001),f=m>.4?Math.atan2(s.x-x0,s.z-z0):a?Math.atan2(a.x-s.x,a.z-s.z):s.yaw;
    s.yaw+=wrap(f-s.yaw)*Math.min(1,dt*8);s.y=lerp(s.y,lift(s.x,s.z,s.y+.12),Math.min(1,dt*14));s.sp=m;s.want=m>3.4?'run':m>.4?(P.crouch?'walk':'run2'):(P.crouch||a?'crouch':'idle');s.aim=lerp(s.aim,a&&m<.4?1:0,dt*6);s.port=a?.4:1;s.pit=0;s.show(true);s.update(dt,cam,1)}}

// ── 독일 편: 참호의 동료와 밀려오는 상륙군 ──
function defenders(dt){const P=G.pl;for(const e of men){if(e.mg){gunner(e,99,null,dt);continue}if(e.gone)continue;if(e.dead){if(e.dt<3.2||!e.slp)e.update(dt,cam);e.slp=e.dt>=3?1:0;continue}
  if(e.path){if(upStep(e,3.4,dt)<0)e.hs=null;e.show(true);e.update(dt,cam,1);continue}
  e.cd-=dt;if(e.cd<0){e.up=e.up?0:1;e.cd=e.up?rr(2,3.6):rr(1.5,3)}let b=null,d=75;for(const q of foe)if(!q.dead&&!q.gone){const k=dist(q.x,q.z,e.x,e.z);if(k<d){d=k;b=q}}
  const tr=CO.trd(e.x,e.z)<.9?.34:0;e.want=e.up?'idle':'crouch';e.sp=0;e.y=lerp(e.y,e.fl?e.fy:H(e.x,e.z)+(e.up?tr:0),Math.min(1,dt*9));if(b)e.yaw+=wrap(Math.atan2(b.x-e.x,b.z-e.z)-e.yaw)*Math.min(1,dt*5);e.aim=lerp(e.aim,e.up&&b?1:0,dt*5);e.port=.3;e.pit=b?Math.atan2(b.y+1-e.y-1.4,d):0;e.show(true);e.update(dt,cam,1);
  if(!e.up||!b||(e.sh-=dt)>0||e.aim<.8)continue;e.sh=rr(1.6,2.8);const a=e.muzzle(),c=b.pos(b.sp>2?1.1:.6),q=c.clone().sub(a).normalize();e.fire=1;fx.muzzle(a,q,.9);if(R()<.6)fx.tracer(a,c);A.rifle(Math.max(5,a.distanceTo(cam.position)),pan(a));if(R()<clamp(1.7/d,.02,.21)*DR&&(G.clock>180||!blk(a,c))){fx.blood(c,q);killMan(b,q);G.ks[1]++}}}
const nearDef=s=>{const P=G.pl;let b=P.dead?null:P,d=b?dist(P.x,P.z,s.x,s.z):1e9;for(const e of men)if(!e.dead&&!e.gone){const q=dist(e.x,e.z,s.x,s.z);if(q<d){d=q;b=e}}return b};
function spawn(i){let m=foe.find(q=>q.gone&&q.nat===(i<33?'gb':i<53?'us':'fr'))||foe.find(q=>q.gone)||foe.filter(q=>q.dead&&q.slp).sort((a,b)=>b.z-a.z)[0];if(!m)return false;const x=rr(-32,32);m.revive({st:'land',x,z:rr(6,14),yaw:Math.PI,gone:0,slp:0,goal:null,sp:3,wait:0,cd:rr(1,4),stp:rr(.95,1.1),path:null,hs:null,fl:0});toBren(m,m.nat==='gb'&&foe.filter(q=>q!==m&&q.bren&&!q.dead&&!q.gone).length<2);m.show(true);return true}
// 상륙군 한 발: 가까운 수비병이나 나를 겨눈다. 해변에서는 잘 안 맞지만 기관총을 잠시 눌러 놓는다
function allyShot(s,press,k){const P=G.pl,f=nearDef(s);if(!f)return;const me=f===P||R()<.2&&!P.dead,t=me?P:f,a=s.muzzle(),c=me?V(P.x,P.y+P.eye-.14,P.z):t.pos(t.up?1.55:.8),dd=a.distanceTo(c),h=(!me&&(G.clock>180||dd<4.5)||!blk(a,c))&&R()<(me?clamp(9/dd,.1,.5):clamp(6/dd,.05,.6)*press)*k,e=h?c:V(c.x+rr(-2,2),c.y+rr(-.4,1.2),c.z+rr(-1,1)),q=e.clone().sub(a).normalize();s.fire=1;fx.muzzle(a,q,.9);if(R()<.6)fx.tracer(a,e);A.rifle(Math.max(5,a.distanceTo(cam.position)),pan(a));
  if(h&&!me){fx.blood(c,q);t.kill(q);G.ks[3]++;UI.hud(G);if(R()<.5&&G.t-(G.said.man??-99)>8)say('man',1.4)}else if(h)hurt(12);else if(me)near(e);
  if(s.z<-30&&R()<SUP){const L=mgs.filter(g=>g.act&&!g.dead&&dist(g.x,g.z,s.x,s.z)<85),g=L[Math.floor(R()*L.length)];if(g)g.sup=Math.max(g.sup,1.4)}}
function invaders(dt){const P=G.pl,quiet=mgs.every(g=>!g.on||g.sup>0||g.dead),press=clamp((foe.filter(s=>!s.dead&&!s.gone&&s.z<-91).length/(8+Math.min(G.downs,10)*1.2))**2,G.downs<4&&G.left<80?1.3:.5,3);
  for(const s of foe){if(s.gone)continue;if(s.dead){if(s.dt<3.2||!s.slp)s.update(dt,cam);s.slp=s.dt>=3?1:0;continue}s.show(true);s.wait-=dt;s.cd-=dt;
    if(s.path){const r=upStep(s,3.6,dt);if(r===1)s.wait=rr(14,24);else if(r)s.wait=rr(1,2);s.update(dt,cam,1);continue}
    if(s.st==='land'){// 해변: 장애물에서 장애물로
      if(!s.goal){if(s.wait>0){s.want='crouch';s.sp=0;s.aim=lerp(s.aim,s.cd<1?1:0,dt*6);s.port=.4;s.yaw+=wrap(Math.PI-s.yaw)*Math.min(1,dt*5);if(s.cd<0&&s.aim>.7){s.cd=rr(2.4,4.6);allyShot(s,press,.5)}s.y=lerp(s.y,H(s.x,s.z),dt*10);s.update(dt,cam,1);continue}
        if(s.z<-78){if(G.blown){s.st='gap';s.goal=[rr(-2,2),-82]}else{s.wait=1}s.update(dt,cam,1);continue}
        let bst=null,bs=1e9;for(const c of cov){if(c.z<-78)continue;const dz=s.z-c.z;if(dz<7||dz>30)continue;const q=Math.abs(c.x-s.x)*2.2+dz*.6+rr(0,16);if(q<bs){bs=q;bst=c}}
        if(s.z<-62||!bst){let gx=clamp(s.x+rr(-5,5),-40,40);if(Math.abs(gx)<5.5)gx=gx<0?-5.5-rr(0,3):5.5+rr(0,3);s.goal=[gx,-82.9+rr(.1,1.5)]}else s.goal=[bst.x+rr(-.5,.5),bst.z+1.45]}
      const dx=s.goal[0]-s.x,dz=s.goal[1]-s.z,L=Math.hypot(dx,dz)||1,w=s.z>-2;s.sp=lerp(s.sp,w?2.9:4.6*s.stp,1-Math.exp(-dt*4));let ax=dx/L,az=dz/L;for(const c of cov){if(c.z<-84)continue;const ex=s.x-c.x,ez=s.z-c.z,e=Math.hypot(ex,ez);if(e<c.r+.7){ax+=ex/e*1.4;az+=ez/e*.3}}const q=Math.hypot(ax,az)||1;s.x+=ax/q*s.sp*dt;s.z=Math.max(s.z+az/q*s.sp*dt,-83.3);s.yaw+=wrap(Math.atan2(ax,az)-s.yaw)*Math.min(1,dt*7);s.want=s.sp>4?'run':'run2';s.port=1;s.aim=lerp(s.aim,0,dt*6);s.y=lerp(s.y,Math.max(H(s.x,s.z),-.75),Math.min(1,dt*14));
      if(s.z>-1.5&&R()<dt*5)fx.splash(V(s.x,wh(s.x,s.z,G.t),s.z),.5);if(L<.6){s.goal=null;s.wait=rr(1.2,5)*(quiet?.4:1)}}
    else if(s.st==='gap'){const L=step3(s,s.goal[0],s.goal[1],5*s.stp,dt);s.port=1;s.aim=lerp(s.aim,0,dt*6);if(L<1.2){if(s.goal[1]>-85)s.goal=[rr(-2,2),-91];else{s.st='in';G.ks[2]++;s.goal=[clamp(s.x+rr(-14,14),-16,16),rr(-94,-96.5)];s.gt=0}}}
    else{// 모래언덕: 참호 앞까지 와서 가까운 수비병을 쏘고, 참호 안으로 들어온다
      const f=nearDef(s),d=f?dist(f.x,f.z,s.x,s.z):99;
      if(s.goal){const L=step3(s,s.goal[0],s.goal[1],4.6*s.stp,dt);s.port=1;s.aim=lerp(s.aim,0,dt*6);s.gt+=dt;if(L<.8||s.gt>6){s.goal=null;s.wait=rr(1,2.5);if(!G.inn&&s.z<-94){G.inn=1;say('d4',2)}}}
      else{s.sp=lerp(s.sp,0,dt*8);s.want=s.fl?'idle':'crouch';s.y=lerp(s.y,s.fl?s.fy:H(s.x,s.z),dt*10);if(f){s.yaw+=wrap(Math.atan2(f.x-s.x,f.z-s.z)-s.yaw)*Math.min(1,dt*5);s.pit=Math.atan2((f===P?P.y+P.eye*.7:f.y+1)-s.y-1,Math.max(1,d))}s.aim=lerp(s.aim,f?1:0,dt*6);s.port=.4;
        if(f&&R()<dt*.62&&s.aim>.8)allyShot(s,press,1);
        const tf=f===P?flo(P):f&&f.fl?[f.hs,f.fl]:null;// 위층에 있는 수비병을 쫓아 계단으로 올라간다
        if(s.fl){if(s.wait<0)dnGo(s)}else if(s.wait<0&&tf&&d<10&&foe.filter(o=>!o.dead&&!o.gone&&o.hs===tf[0]).length<2)upGo(s,tf[0],tf[1],tf[0].x+rr(-.8,.8),tf[0].z+rr(-1.5,1.5));
        else if(s.wait<0&&f){if(d>3){const k=(d-1.6)/d;s.goal=[s.x+(f.x-s.x)*k+rr(-3,3),Math.max(-112,s.z+(f.z-s.z)*k)];s.gt=0}else s.wait=rr(1,2.5)}}}
    s.update(dt,cam,1)}}

// ── 쏘기 ──
function shoot(){const P=G.pl;if(P.cd>0||P.rl>0||P.dead||vm.th>0||G.stage<1)return;if(P.ammo<=0){A.n(0,.03,'highpass',3000,2500,.2,4);P.cd=.3;reload();return}P.ammo--;P.cd=DE?.95:.82;P.bolt=0;P.bs=0;vm.kv+=1;G.shake=Math.max(G.shake,.22);vm.r=1;A.rifle(0);const o=cam.position.clone(),d=V(0,0,-1).applyQuaternion(cam.quaternion);const sp=P.ads>.7?(DE?.0012:.0008):(DE?.018:.014)+P.sp*.004;d.x+=rr(-sp,sp);d.y+=rr(-sp,sp);d.z+=rr(-sp,sp);d.normalize();const mz=V(.62,.057,0).applyQuaternion(vm.gun.quaternion).add(vm.gun.position);fx.muzzle(mz,d,1.0);G.mf=.05;noise2(P.x,P.z,45);
  let bt=1e9,bm=null;for(const m of foe){if(m.dead||m.gone||!m.vis)continue;const st=m.mg&&m.mg.k!=='up'||m.want!=='crouch',hi=st?1.85:1.3;for(let h=m.mg?.9:.2;h<=hi;h+=.17){const c=V(m.x,m.y+h,m.z).sub(o),t=c.dot(d);if(t<0)continue;const e=c.lengthSq()-t*t,r=(touch?.36:.29)+t*.0028;if(e<r*r&&t<bt){bt=t;bm=m}}}
  const far=o.clone().addScaledVector(d,320),w=blk(o,far),lt=w?w.t*320:400;
  if(bm&&(bt<lt+1.2||bm.mg&&bt<lt+7&&w&&!w.land)){const p=o.clone().addScaledVector(d,bt);fx.blood(p,d);const mg=bm.mg;killMan(bm,d);G.kills++;if(!DE)G.downs++;UI.hit();A.n(0,.05,'highpass',3000,2500,.4,4);later(.05,()=>A.n(0,.05,'highpass',3600,3000,.3,4));if(mg&&mg.dead&&!(GB&&mg.k==='bk'))say('mg1',2.4);else if(mg)once('sup');if(FR&&G.al<=0)alarm()}
  else if(w){const p=w.p;if(w.land)p.y=H(p.x,p.z);if(w.c&&/hedge|gun/.test(w.c.k))fx.spark(p);else fx.impact(p)}
  if(!DE){for(const g of mgs)if(g.on&&!g.dead&&(!bm||bm!==g.man)){const c=g.muzzle.clone().sub(o),t=c.dot(d);if(t>0&&t<lt+8&&c.lengthSq()-t*t<4){g.sup=Math.max(g.sup,2.6);once('sup')}}if(!FR)for(const m of foe)if(!m.dead&&m!==bm&&m.vis&&!m.mg){const c=V(m.x,m.y+1.2,m.z).sub(o),t=c.dot(d);if(t>0&&c.lengthSq()-t*t<1.4&&R()<.6){m.up=0;m.cd=Math.max(m.cd,rr(1.6,2.6))}}}UI.hud(G)}
export function reload(){const P=G.pl;if(P.rl>0||P.ammo>=MAG||P.dead||vm.th>0)return;P.rl=DE?2.3:2.9;A.bolt();later(1.3,()=>A.n(0,.1,'bandpass',1800,1100,.35,3));later(P.rl-.55,()=>A.bolt());UI.hud(G)}

// ── 나 ──
function push(nx,nz,P){for(const c of cov){const ex=nx-c.x,ez=nz-c.z,e=Math.hypot(ex,ez),r=c.r*(c.k==='tree'||c.k==='bag'||c.k==='hay'?1:.8)+.28;if(e<r&&e>.001&&P.y<H(c.x,c.z)+c.h-.3){nx=c.x+ex/e*r;nz=c.z+ez/e*r}}
  for(const b of BX){if(b[6]===1||b[6]===2||P.y+1.4<b[4]||P.y+.5>b[5])continue;const m=.3,a=nx-b[0]+m,c=b[1]+m-nx,d=nz-b[2]+m,f=b[3]+m-nz;if(a>0&&c>0&&d>0&&f>0){const k=Math.min(a,c,d,f);if(k===a)nx-=a;else if(k===c)nx+=c;else if(k===d)nz-=d;else nz+=f}}return [nx,nz]}
// 설 높이: 집 안에서는 층 바닥과 계단. 지금 높이보다 0.55m 넘게 높은 바닥은 못 오른다
function lift(x,z,py){const g=H(x,z);for(const h of CO.HS){if(h.brk||!h.st||x<h.x0+.3||x>h.x1-.3||z<h.z0+.3||z>h.z1-.3)continue;let best=g;const ok=v=>{if(v<=py+.55&&v>best)best=v};
    for(let f=1;f<h.F;f++){const s=h.st[f-1];if(!(x>s.x0&&x<s.x1&&z>s.a-.1&&z<s.b))ok(h.y+f*h.fh)}for(const s of h.st)if(x>s.x0&&x<s.x1&&z>=s.a&&z<=s.b)ok(lerp(s.y0,s.y1,(z-s.a)/(s.b-s.a)));return best}return g}
// 기관총 잡기: 사수가 쓰러진 기관총 앞에서 [E]. 움직이면 놓는다
function mount(g){const P=G.pl;G.mt=g;G.mc=0;G.mq=null;P.crouch=0;P.ads=0;G.key.ads=0;P.yaw=g.ry+Math.PI;P.pitch=0;vm.gun.visible=false;vm.gn.visible=false;say('mgon',2.4)}
// 기관총을 쥔 두 손: 오른손은 손잡이, 왼손은 개머리판 위(기관총 모형 좌표: 앞이 +z). [손목 자리, 손가락 방향, 손바닥이 보는 쪽]. 방향은 기관총 기준(보는 사람 오른쪽, 위, 총구 쪽). 손목 자리는 손 뼈대가 총을 뚫지 않는 곳을 pen() 으로 훑어 골랐다
const MH={R:[[-.08,-.12,-.32],[-.15,.2,1],[-1,0,-.1]],L:[[.04,.125,-.5],[.5,-.1,.85],[.3,-.95,.1]],body:[0,-1.7,-.2]};// 모형의 +x 는 보는 사람 왼쪽이다
function unmount(){const g=G.mt;if(!g)return;G.mt=null;vm.g.visible=true;const P=G.pl;P.x=g.slot.x;P.z=g.slot.z;P.y=g.slot.y}
function mounted(dt){const P=G.pl,k=G.key,g=G.mt;if(k.w||k.s||k.a||k.d||Math.hypot(k.jx||0,k.jy||0)>.5||P.dead||G.ending){unmount();return}
  const y0=g.ry+Math.PI;P.yaw=y0+clamp(wrap(P.yaw-y0),-1,1);P.pitch=clamp(P.pitch,-.4,.35);const m=g.mdl;m.rotation.order='YXZ';m.rotation.y=P.yaw-Math.PI;m.rotation.x=-P.pitch;const mp=m.getWorldPosition(V()),f=V(-Math.sin(P.yaw)*Math.cos(P.pitch),Math.sin(P.pitch),-Math.cos(P.yaw)*Math.cos(P.pitch));
  P.x=mp.x-f.x*1.12;P.z=mp.z-f.z*1.12;P.y=g.slot.y;P.eye=mp.y+.27-f.y*1.12-P.y;P.sp=0;P.spr=0;P.still=0;camera(dt,0,null);G.mc-=dt;
  {const q=cam.quaternion,M=window.__MH||MH,mq=m.getWorldQuaternion(new THREE.Quaternion()),ax=[V(-1,0,0).applyQuaternion(mq),V(0,1,0).applyQuaternion(mq),V(0,0,1).applyQuaternion(mq)],dir=a=>V().addScaledVector(ax[0],a[0]).addScaledVector(ax[1],a[1]).addScaledVector(ax[2],a[2]),kk=Math.max(0,G.mc)/.085*.012;
    vm.g.visible=true;vm.g.quaternion.copy(q).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI));vm.g.position.copy(V(...M.body).applyQuaternion(q).add(cam.position));vm.g.updateMatrixWorld(true);m.updateMatrixWorld(true);
    // 손이 기관총에 닿게: 어깨에서 손목 자리까지가 팔 길이보다 멀면 몸을 그만큼 당긴다(안 그러면 손이 총에서 떨어져 뜬다)
    for(let i=0;i<2;i++){let sh=null,mo=0;const wpos=n=>V().setFromMatrixPosition(vm.b[n].matrixWorld);for(const s of ['R','L']){const h=M[s],a=wpos(s+'_UpperArm'),fo=wpos(s+'_Forearm'),L=a.distanceTo(fo)+fo.distanceTo(wpos(s+'_Hand')),d=m.localToWorld(V(h[0][0],h[0][1],h[0][2])).sub(a),ov=d.length()-L*.96;if(ov>mo){mo=ov;sh=d.normalize().multiplyScalar(ov)}}if(!sh)break;vm.g.position.add(sh);vm.g.updateMatrixWorld(true)}
    for(const [s,pl] of [['R',.7],['L',-.55]]){const h=M[s],T=m.localToWorld(V(h[0][0],h[0][1],h[0][2]-kk));ik(vm.b[s+'_UpperArm'],vm.b[s+'_Forearm'],vm.b[s+'_Hand'],T,ax[1].clone().negate().addScaledVector(ax[0],pl),kit.handQ(s,dir(h[1]).normalize(),dir(h[2]).normalize()));
      // 손가락: 잡은 뒤 한 번, 기관총 겉면에 닿기 직전까지 굽혀 둔다
      if(!G.mq)G.mq={};if(!G.mq[s])G.mq[s]=curlFit(kit,vm.o,[m],s);for(const [n,qq] of G.mq[s])vm.b[n].quaternion.copy(qq)}}
  if(k.fire&&G.mc<=0){G.mc=.085;const o=cam.position.clone(),d=V(0,0,-1).applyQuaternion(cam.quaternion);d.x+=rr(-.012,.012);d.y+=rr(-.012,.012);d.normalize();const mz=mp.clone().addScaledVector(f,.95);fx.muzzle(mz,d,1.4);G.mf=.05;G.shake=Math.max(G.shake,.13);A.mg(0,0);noise2(P.x,P.z,60);
    let bt=1e9,bm=null;for(const q of foe){if(q.dead||q.gone||!q.vis)continue;for(let h=.2;h<=1.8;h+=.2){const c=V(q.x,q.y+h,q.z).sub(o),t=c.dot(d);if(t<0)continue;const e=c.lengthSq()-t*t,r=.3+t*.003;if(e<r*r&&t<bt){bt=t;bm=q}}}
    const w=blk(o,o.clone().addScaledVector(d,320),1),lt=w?w.t*320:400;fx.tracer(mz,o.clone().addScaledVector(d,Math.min(bm?bt:400,lt,220)));
    if(bm&&bt<lt+1.2){fx.blood(o.clone().addScaledVector(d,bt),d);killMan(bm,d);G.kills++;if(!DE)G.downs++;UI.hit();if(FR&&G.al<=0)alarm()}else if(w)fx.impact(w.p);UI.hud(G)}}
function player(dt){const P=G.pl,k=G.key,b=P.boat;if(k.yl||k.yr||k.pu||k.pd){G.lk=Math.min(1,(G.lk||0)+dt*2.2);const s=lerp(.5,2.3,G.lk)*UI.sens*(P.ads>.5?.45:1)*dt;P.yaw+=((k.yl?1:0)-(k.yr?1:0))*s;P.pitch=clamp(P.pitch+((k.pu?1:0)-(k.pd?1:0))*s*.6,-1.35,1.35)}else G.lk=0;
  if(G.mt){mounted(dt);if(G.mt)return}
  const go=(k.w?1:0)-(k.s?1:0)+(k.jy||0),st=(k.d?1:0)-(k.a?1:0)+(k.jx||0);const q=Math.min(1,Math.hypot(go,st)),spr=(k.run||k.jr)&&go>.5&&!k.ads&&!k.fire&&!P.crouch;
  const wade=P.z>-1&&!b;let mv=(P.crouch?2.2:spr?6.3:4.4)*(k.ads?.55:1)*(wade?.62:1)*q*(G.hold>0?.2:1);if(P.dead||G.ending)mv=0;P.sp=lerp(P.sp,mv,1-Math.exp(-dt*9));P.spr=lerp(P.spr,spr&&P.sp>4.6?1:0,1-Math.exp(-dt*9));P.still=P.sp>1?0:(P.still||0)+dt;
  if(q>.05&&!P.dead){const a=Math.atan2(st,go);P.vx=-Math.sin(P.yaw-a);P.vz=-Math.cos(P.yaw-a)}let nx=P.x+(P.vx||0)*P.sp*dt,nz=P.z+(P.vz||0)*P.sp*dt;
  if(b){nz+=b.dz||0;const lx=nx-b.x,lz=nz-b.z;nx=b.x+clamp(lx,-1.2,1.2);if(!b.open)nz=b.z+clamp(lz,-1.0,3);else nz=b.z+Math.min(lz,3.2);const L=nz-b.z;P.y=b.y+.28-(L<-5.15?(-5.15-L)*.42:0);if(L<-6.8||P.y<H(nx,nz))P.boat=null}
  else{[nx,nz]=push(nx,nz,P);nz=clamp(nz,-192.3,8);nx=nz>-114.3?clamp(nx,-57.6,57.6):clamp(nx,-80.4,58.2);const g=lift(nx,nz,P.y)+(!P.crouch&&!P.dead&&CO.trd(nx,nz)<.8?.42:0);P.y=g>P.y?lerp(P.y,g,Math.min(1,dt*13)):Math.max(g,P.y-dt*9)}
  P.x=nx;P.z=nz;P.top=P.z<-86?1:0;P.bob+=P.sp*dt*(P.spr>.5?1.28:1.55);const ph=Math.floor(P.bob/Math.PI);if(ph!==P.bp&&P.sp>1&&!(FR&&P.crouch)){P.bp=ph;A.step(P.z>-1.5&&!b,P.top);if(P.z>-1.5&&!b)fx.splash(V(P.x+(P.vx||0)*.6,.0,P.z+(P.vz||0)*.6),.45)}
  P.ads=lerp(P.ads,(k.ads&&P.rl<=0&&!P.dead&&P.spr<.4&&vm.th<=0&&!(G.hold>0))?1:0,1-Math.exp(-dt*11));P.eye=lerp(P.eye,P.dead?.25:P.crouch?1.02:1.66,1-Math.exp(-dt*8));
  P.cd-=dt;if(P.bolt<1&&P.cd<(DE?.70:.60)){if(!P.bs){P.bs=1;A.bolt()}P.bolt=Math.min(1,P.bolt+dt/.58)}if(P.rl>0){P.rl-=dt;if(P.rl<=0){P.ammo=MAG;UI.hud(G)}}if(k.fire)shoot();
  if(vm.th>0){vm.th-=dt;vm.tk+=dt;if(vm.tk>.52&&!vm.rel){vm.rel=1;const d=V(0,0,-1).applyQuaternion(cam.quaternion);throwN(1,vm.gn.position.clone(),d.multiplyScalar(vm.smk?13:15.5).add(V((P.vx||0)*P.sp*.5,vm.smk?4:3.2,(P.vz||0)*P.sp*.5)),vm.smk?1.5:3.0,vm.smk)}if(vm.th<=0)vm.rel=0}
  camera(dt,st,b);view(dt)}
function camera(dt,st,b){const P=G.pl;P.sup=Math.max(0,P.sup-dt*.42);P.ht-=dt;if(P.ht<0&&P.hp<100&&!P.dead)P.hp=Math.min(100,P.hp+dt*24);if(P.hp<45&&!P.dead){G.hb=(G.hb||0)-dt;if(G.hb<0){G.hb=.85;A.heart()}}
  const sh=G.shake*G.shake,t=G.t;G.shake=Math.max(0,G.shake-dt*1.5);const am=(P.spr>.5?.055:.026)*clamp(P.sp/4,0,1.2)*(1-P.ads*.75);const rl=b?b.roll:0;cam.position.set(P.x+Math.cos(P.bob)*am*.8,P.y+P.eye+Math.abs(Math.sin(P.bob))*am*1.3-am+Math.sin(t*1.4)*.004,P.z);
  cam.rotation.set(P.pitch+(noise(t*17,1)-.5)*sh*.10+vm.r*.012*(1-P.ads*.4)+(b?b.pit:0)+Math.sin(P.bob*2)*am*.10,P.yaw+(noise(t*17,9)-.5)*sh*.09,(noise(t*14,5)-.5)*sh*.10+rl*.8+Math.cos(P.bob)*am*.16-st*.012*P.sp/4+(P.dead?1.1*ss(0,.7,2.4-G.over):0),'YXZ');
  cam.fov=lerp(G.fov,G.fov*.60,P.ads)+P.spr*4;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
const HP=V(.140,-.128,-.72),AP=V(0,-.0745,-.47);
function view(dt){const P=G.pl,g=vm;g.kv-=(g.k*210+g.kv*19)*dt;g.k+=g.kv*dt*7.5;g.r=Math.max(0,g.r-dt*5);const a=P.ads*P.ads*(3-2*P.ads),t=G.t;const am=clamp(P.sp/4.2,0,1.3)*(1-a*.9);
  const th=g.th>0?ss(0,.16,g.tk)*ss(0,.22,g.th):0;g.dn=lerp(g.dn||0,G.hold>0||G.actT>0||G.ending?1:0,1-Math.exp(-dt*9));const dw=Math.max(g.dn,th*.9);
  const lx=clamp(((P.yaw-(g.ly??P.yaw))/Math.max(dt,.001)),-6,6),lp=clamp((P.pitch-(g.lp??P.pitch))/Math.max(dt,.001),-6,6);g.ly=P.yaw;g.lp=P.pitch;g.sw.x=lerp(g.sw.x,lx*.010,1-Math.exp(-dt*9));g.sw.y=lerp(g.sw.y,lp*.008,1-Math.exp(-dt*9));
  const RL=DE?2.3:2.9,sp=P.spr,rl=P.rl>0?ss(.06,.36,RL-P.rl)*ss(0,.35,P.rl):0,bl=P.bolt<1?Math.sin(P.bolt*Math.PI):0;const p=HP.clone().lerp(AP,a);p.x+=g.sw.x*(1-a*.7)+Math.cos(P.bob)*.013*am+sp*-.02-rl*.03-th*.20;p.y+=-g.sw.y*(1-a*.7)-Math.abs(Math.sin(P.bob))*.014*am+Math.sin(t*1.5)*.0022*(1-a*.7)-sp*.025-rl*.05+(P.dead?-.5:0)-bl*(.012+.055*a)-P.crouch*.008-g.dn*.5-th*.10;p.z+=g.k*.42-bl*.07*a+sp*.09+rl*.04;
  const e=new THREE.Euler(g.k*.75*(1-a*.55)+g.sw.y*1.6-sp*.10+Math.sin(P.bob*2)*.02*sp+rl*.30+bl*.02-dw*.35,g.sw.x*2.2+sp*.14+Math.cos(P.bob)*.05*sp+rl*.28+th*.35,-g.sw.x*2.4+Math.cos(P.bob)*.018*am+rl*-.55+sp*-.15-bl*.10*(1-a*.6),'YXZ');
  const q=cam.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(e)),yq=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2);g.gun.quaternion.copy(q).multiply(yq);g.gun.position.copy(p).applyQuaternion(cam.quaternion).add(cam.position);g.gun.visible=g.dn<.97;
  const bz=P.rl>0?1:P.bolt<1?ss(.12,.42,P.bolt)*(1-ss(.52,.80,P.bolt)):0,br=P.rl>0?1:P.bolt<1?ss(0,.13,P.bolt)*(1-ss(.82,.97,P.bolt)):0;g.bolt.position.set(-.237-bz*.085,.0507,0);g.ba.rotation.x=-br*1.25;
  g.gun.updateMatrixWorld(true);const Gq=g.gun.quaternion,gx=V(1,0,0).applyQuaternion(Gq),gy=V(0,1,0).applyQuaternion(Gq),gz=V(0,0,1).applyQuaternion(Gq),at=(x,y,z)=>g.gun.position.clone().addScaledVector(gx,x).addScaledVector(gy,y).addScaledVector(gz,z);
  g.g.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI-.6));const VB=window.__VB||[.03,-1.82,-.21],o=V(VB[0]+.02*a,VB[1]+.03*(1-a),VB[2]).applyQuaternion(cam.quaternion).add(cam.position);g.g.position.copy(o);g.g.updateMatrixWorld(true);
  const dn=V(0,-1,0).applyQuaternion(cam.quaternion),rt=V(1,0,0).applyQuaternion(cam.quaternion),fw=V(0,0,-1).applyQuaternion(cam.quaternion),C=(x,y,z)=>V(x,y,z).applyQuaternion(cam.quaternion).add(cam.position);g.gn.visible=false;
  {const f=1-Math.exp(-dt*14),hr0=P.bolt<1?ss(0,.10,P.bolt)*(1-ss(.86,1,P.bolt)):0,m0=Math.max(hr0,rl*.9,g.rel?th:0),gp=th>0&&!g.rel?'nade':g.r>.45?'pull':'trig';g.o.fing('R',gp,m0>0?1:f);if(m0>0&&gp!=='nade'&&gp!=='fist')g.o.fing('R','bolt',ss(.02,.25,m0));g.o.fing('L','cup',f)}
  const hr=P.bolt<1?ss(0,.10,P.bolt)*(1-ss(.86,1,P.bolt)):0,rh=P.rl>0?rl:0;const T=gripT(kit,g.gun.position,gx,gy,gz);const mR=Math.max(hr,rh*.9),arc=Math.sin(mR*Math.PI),RT=T.R.p.lerp(at(-.30-bz*.085,.055+br*.05,.085),mR).addScaledVector(gz,.085*arc+.010*mR+.03*Math.sin(Math.PI*Math.min(1,mR*3))).addScaledVector(gy,.06*arc+.004*mR-.055*Math.sin(Math.PI*Math.min(1,mR*3))).add(V(0,rh*Math.sin(t*9)*.02,0)),LT=T.L.p;
  let RQ=T.R.q.slerp(kit.handQ('R',gx.clone().addScaledVector(gy,.05).addScaledVector(gz,-.18),gz.clone().negate().addScaledVector(gy,-.65)),Math.max(hr,rh*.9));
  if(th>0){const k=g.tk,w=ss(.14,.34,k)*(1-ss(.44,.60,k)),f=ss(.42,.58,k);const c=C(.24+.10*w-.12*f,-.20+.34*w+.16*f,-.40+.28*w-.24*f);RT.lerp(c,th);if(g.rel){const e2=Math.sin(Math.PI*Math.min(1,th*1.5));RT.addScaledVector(gy,-.07*e2).addScaledVector(gz,.05*e2)}RQ.slerp(kit.handQ('R',fw.clone().multiplyScalar(.35).add(V(0,1,0)),fw.clone().addScaledVector(rt,-.5)),th);if(!g.rel){g.gn.visible=true}}
  ik(g.b.R_UpperArm,g.b.R_Forearm,g.b.R_Hand,RT,dn.clone().addScaledVector(rt,.7),RQ);if(g.gn.visible){g.b.R_Hand.updateWorldMatrix(true,false);const m=g.b.R_Hand.matrixWorld,hp=V().setFromMatrixPosition(m);g.gn.position.copy(hp).addScaledVector(fw,.055).add(V(0,.075,0).applyQuaternion(cam.quaternion)).addScaledVector(rt,-.035);g.gn.quaternion.copy(cam.quaternion)}
  ik(g.b.L_UpperArm,g.b.L_Forearm,g.b.L_Hand,LT,dn.clone().addScaledVector(rt,-.55),T.L.q)
  // 손가락을 총에 닿을 때까지 굽혀 쥔 모양을 맞춘다(한 번)
  if(!g.fit&&G.t>.4&&P.ads<.05&&P.rl<=0&&P.bolt>=1&&th<=0&&!(g.dn>.02)){g.fit=1;if(!Qs.has('nofit')){g.gun.updateMatrixWorld(true);g.g.updateMatrixWorld(true);G.fitL=fitGrip(kit,g.o,[g.gun],'L','cup',[1,2,3,4])}}}

// ── 배 ──
function boatsStep(dt){boats.forEach((b,i)=>U.uB.value[i]?.set(b.x,b.z,b.yaw));for(let i=boats.length;i<8;i++)U.uB.value[i].set(0,9999,0);for(const b of boats){const z=b.z;if(b.z>b.z1){const nr=clamp((b.z-b.z1)/9,.18,1);b.z-=b.sp*nr*dt;if(b.z<=b.z1+.02)b.z=b.z1}else if(!b.stop)b.stop=G.t;b.dz=b.z-z;const mv=b.z>b.z1+1?1:.25;const t=G.t;const h0=wh(b.x,b.z-4,t),h1=wh(b.x,b.z+4,t);b.pit=lerp(b.pit||0,clamp((h0-h1)*.11,-.05,.05)*mv*1.2+.012*mv,dt*3);b.roll=lerp(b.roll||0,Math.sin(t*1.1+b.x)*.035*mv,dt*2);const gr=H(b.x,b.z-4)+.12;b.y=Math.max((h0+h1)*.5*(.3+.7*mv)-.18,gr-.10);b.g.position.set(b.x,b.y,b.z);b.g.rotation.set(b.pit*.6,b.yaw,b.roll,'YXZ');
    if(b.stop&&G.t-b.stop>.5){if(!b.ro){b.ro=1;if(b.me){A.ramp();say('ramp',2.4)}}b.ramp=Math.min(1,b.ramp+dt*1.15);if(b.ramp>=1&&!b.open){b.open=1;for(let i=0;i<8;i++)fx.splash(V(b.x+rr(-1.3,1.3),0,b.z-6.6),1.0);if(b.me){G.shake=.5;stage(1)}}}b.g.userData.ramp.rotation.x=-(b.ramp*b.ramp)*1.98;
    if(b.z>b.z1+1){if(R()<dt*16)fx.splash(V(b.x+(R()<.5?-1.75:1.75),b.y+.2,b.z-4.6+rr(0,1.5)),.7);if(b.me&&R()<dt*3.2)for(let i=0;i<3;i++)fx.add({p:V(b.x+rr(-1.5,1.5),b.y+1.9,b.z-5.4),v:V(rr(-.5,.5),rr(1.6,3.4),rr(2,4.5)),g:8,life:.7,s0:.08,s1:.45,k:2,col:[.62,.66,.67],a:.6,drag:.4})}}
  if(A.eng)A.eng.gain.value=GB&&boats[0].z>boats[0].z1+1?.11:GB&&G.pl.z>-86?.04:0;if(A.sea)A.sea.gain.value=G.pl.z>-90?.10:.03}

// ── 임무 ──
function mission(dt){const P=G.pl;let mk=null,act='',need=0;const dp=(x,z)=>dist(P.x,P.z,x,z),mh=(x,z,h=1.7)=>[x,z,H(x,z)+h];
  if(GB){if(G.stage===0){if(!G.said.b2&&G.clock>5)say('b2',3.4);if(!G.said.b3&&G.clock>9&&!boats[0].stop)say('b3',3)}
    if(G.stage===1){mk=mh(0,-81.4);if(P.z<-79){P.gr=4;stage(5);say('gap')}}
    if(G.stage===5){const L=mgs.filter(g=>g.k==='bk'&&g.g===0&&!g.dead).sort((a,b)=>dp(a.x,a.z)-dp(b.x,b.z)),n=L[0];if(P.z>-88)mk=mh(0,-90);else if(n)mk=[n.x,n.z-2.5,H(n.x,n.z-4)+2.9];for(const g of L)if(dp(g.x,g.z-2.2)<3&&P.z<g.z-.4){act='nest';need=1.4;G.q=g}if(P.z>-83&&P.z<-79&&P.gr<2)P.gr=4}
    if(G.stage===6){mk=mh(0,-135);if(dp(0,-135)<4){act='flare';need=1.4}}}
  if(DE){G.left-=dt;once('d1',3.4);if(G.spn<20){while(G.spn<20&&spawn(G.spn))G.spn++}else if(G.spn<ALLY&&(G.st_=(G.st_||0)-dt)<=0){if(spawn(G.spn)){G.spn++;G.st_=.9}else G.st_=.5}
    if(!G.blown&&G.left<88&&foe.some(q=>!q.dead&&!q.gone&&q.z<-79)){G.blown=1;W.gap.visible=false;W.gapB[0]=900;W.gapB[1]=901;bomb(0,-89,1.6);say('d2');mkNav()}
    if(P.gr<1&&(G.gt+=dt)>15){P.gr=2;G.gt=0;UI.hud(G)}
    if(!G.ending&&G.spn>=ALLY&&!foes()){say('d3',3.4);G.ending=2.2}
    if(!G.ending&&!alive()&&P.dead&&G.ph==='play'){}}
  if(FR){if(G.stage===31){mk=mh(-15,-160);if(P.x<-12){stage(32);say('f2',3.4)}}
    if(G.stage===32){const e=foe[2];mk=[e.x,e.z,e.y+2.3];if(e.dead)stage(33)}
    if(G.stage===33){mk=mh(PH[0],PH[1],1.9);if(dp(...PH)<2){act='cut';need=1.6}}
    if(G.stage===34){mk=P.x>-57&&P.z>-154&&P.z<-142||P.x<-57?mh(SAT[0],SAT[1],1.9):mh(-58,-154);if(dp(...SAT)<2){act='sat';need=2}}
    if(G.stage===35){G.fuse-=dt;mk=mh(-60,-153);if(R()<.5)fx.add({p:V(SAT[0],H(...SAT)+.5,SAT[1]),v:V(rr(-.4,.4),rr(.5,1.6),rr(-.4,.4)),life:.4,s0:.06,s1:.2,k:3,add:1,col:[4,2,.6],a:.9});
      if(G.fuse<=0){ruin(true);W.sat.visible=false;const g=mgs.find(g=>g.cas);g.dead=1;g.on=0;g.hp=0;if(g.man&&!g.man.dead){g.man.kill();g.man.gone=1;g.man.show(false)}for(let i=0;i<6;i++)bomb(-52+rr(-6,7),-135+rr(-6,6),1.5);G.fires=[[V(-55,H(-55,-138)+.6,-138),2.2],[V(-50,H(-50,-133)+.5,-133),1.4]];for(const e of foe)if(!e.dead&&!e.mg&&dist(e.x,e.z,-52,-135)<13){e.kill()}stage(36);say('cas',3.4);noise2(-52,-135,60);const d=dp(...SAT);if(d<10)hurt((10-d)*20);mkNav();UI.hud(G)}}
    if(G.stage===36){mk=mh(-58,-152);if(dp(-58,-152)<4){act='flare';need=1.4}}
    if(G.stage===37&&G.tkx!==null){const x=G.tkx-=6*dt,k=Math.exp(-(((x+52)/8)**2)),y=H(x,-135);W.tk.visible=true;W.tk.position.set(x,y+k*.85,-135);W.tk.rotation.z=-.16*clamp((x+52)/6,-1,1)*k*1.6;W.tc.x=x;W.tc.z=-135;mk=[x,-135,y+3.4];if(R()<dt*9)fx.add({p:V(x+3,y+1.2,-135+rr(-1.5,1.5)),v:V(rr(.4,1.5),rr(.4,1.2),rr(-.5,.5)),life:1.8,s0:.4,s1:1.8,k:R()<.5?0:1,col:[.2,.2,.2],a:.4});if(A.eng)A.eng.gain.value=.12;for(const e of foe)if(!e.dead&&!e.gone&&dist(e.x,e.z,x,-135)<5)killMan(e,null,1);if(k>.3&&!G.cr){G.cr=1;G.shake=.5;A.clang()}if(x<-61&&!G.ending){G.ending=.3}}
    if(!act&&G.stage<37&&G.al<=0){const e=foe.find(e=>!e.dead&&!e.gone&&!e.mg&&dp(e.x,e.z)<2.2&&Math.abs(turn(e.face,P.x-e.x,P.z-e.z))>1.45);if(e){act='knife';need=.2;G.q=e}}}
  if(!DE&&!act&&G.stage>0)for(const g of mgs)if(g.on&&!g.dead&&g.k==='nest'&&dp(g.x,g.z)<2.5&&dist(P.x,P.z,g.muzzle.x,g.muzzle.z)>dp(g.x,g.z)){act='nest';need=.9;G.q=g}
  if(!act&&!G.mt&&G.stage>0&&!P.boat){const g=mgs.find(g=>g.act&&g.dead&&!(g.cas&&!W.cas.g.visible)&&dp(g.slot.x,g.slot.z)<1.9&&Math.abs(P.y-g.slot.y)<1.2);if(g){act='mg';need=.25;G.q=g}}
  G.act=act;G.mkp=mk;const on=act&&G.key.e&&!P.dead;
  if(on){G.hold+=dt;if(G.hold>=need){G.hold=0;G.key.e=0;G.actT=.25;
      if(act==='nest'){const g=G.q;g.hp=1;if(g.man&&!g.man.dead){killMan(g.man,null,.5)}else{g.dead=1;g.on=0;if(GB&&g.k==='bk')nestDown()}G.kills++;G.downs++;A.hit(.9);if(g.k==='bk'){fx.bomb(g.muzzle.clone(),.5);A.boom(4,0)}else say('mg1',2.4)}
      if(act==='mg')mount(G.q);
      if(act==='knife'){const e=G.q;e.sus=0;killMan(e,null,.3);G.downs++;A.hit(.5);say('fk',1.8)}
      if(act==='cut'){G.cut=1;W.line.visible=false;A.clang();stage(34);say('fc',3)}
      if(act==='sat'){W.sat.visible=true;W.sat.position.set(SAT[0]+.9,H(...SAT),SAT[1]);G.fuse=9;stage(35);say('fs')}
      if(act==='flare'){A.flare();G.flare={p:V(P.x,P.y+1.6,P.z-1),v:V(.6,34,2),t:0};if(FR){stage(37);G.tkx=-6;say('tk1',3.4)}else G.ending=6}}}
  else G.hold=Math.max(0,G.hold-dt*3);
  UI.act(act,need>.6?G.hold/need:0);
  if(G.flare){const f=G.flare;f.t+=dt;f.v.y-=(f.t<1.7?15:f.v.y>-2?15:0)*dt;f.v.multiplyScalar(Math.exp(-dt*.25));if(f.v.y<-2)f.v.y=-2;f.p.addScaledVector(f.v,dt);for(let i=0;i<2;i++)fx.add({p:f.p.clone(),v:V(rr(-1,1),rr(-1,0),rr(-1,1)),life:rr(.2,.5),s0:.5,s1:.05,k:3,add:1,col:[1.5,9,3],a:1,fin:.01});fx.add({p:f.p.clone(),v:V(0,.2,0),life:rr(3,5),s0:.25,s1:rr(1,2.2),k:R()<.5?0:1,col:[.5,.56,.5],a:.5});G.lt=.02;G.lp=f.p.clone()}
  if(!DE&&!G.ending&&G.stage>0&&G.stage!==37&&!P.dead&&!P.boat&&!foes()){G.wipe=1;G.ending=2.5}
  if(G.ending&&!G.win){G.ending-=dt;if(G.ending<=.05){G.win=1;finish(0)}}}
function finish(lost){G.ph='end';G.lost=lost;UI.end(lost,{clock:G.clock,alive:lost?0:alive()+1,tot:TOT,deaths:G.deaths,wipe:G.wipe,downs:G.downs})}
// 쓰러지면 남은 동료 한 명이 이어받는다
export function revive(){unmount();const P=G.pl,L=men.filter(m=>m.mine&&!m.dead).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z)),m=L[0];if(m){m.dead=1;m.gone=1;m.st='res';m.show(false)}const c=G.cp||{stage:1,x:0,z:-3.5};
  Object.assign(P,{x:c.x,z:c.z,hp:100,dead:0,sup:0,ammo:MAG,gr:Math.max(P.gr,2),rl:0,bolt:1,cd:0,crouch:c.stage>1?1:0,ads:0,sp:0,ht:0,boat:null,pitch:0,yaw:DE?Math.PI:FR?c.stage>35?Math.PI:Math.PI/2:0});P.y=H(P.x,P.z);if(FR)quietAll();G.stage=c.stage;G.shake=0;G.calm=G.t+3.5;for(const e of foe)if(!e.dead&&!FR){e.up=0;e.cd=Math.max(e.cd,rr(2,4));e.tg=null}for(const q of nades.splice(0))scene.remove(q.m);for(const g of mgs){g.n=0;g.cd=Math.max(g.cd,.6)}G.fire=0;G.fph=3;G.ph='play';UI.play()}

// ── 한 걸음 ──
function step(dt){G.t+=dt;G.clock+=dt;U.uT.value=G.t;for(let i=Tm.length-1;i>=0;i--){Tm[i][0]-=dt;if(Tm[i][0]<=0){const f=Tm[i][1];Tm.splice(i,1);f()}}const P=G.pl;
  if(!FR){G.fph-=dt;if(G.fph<=0){G.fire=!G.fire;G.fph=DE?(G.fire?rr(3,4):rr(2.4,3.2)):G.fire?rr(4,5.4):rr(2.6,3.4);if(GB&&!G.fire&&G.stage===1&&P.z<-4&&G.t-(G.said.go??-99)>12&&mgs.some(g=>g.k==='bk'&&g.on&&!g.dead))say('go',1.8)}}
  if(GB&&G.stage>=5||DE&&G.blown){G.nt=(G.nt||0)-dt;if(G.nt<0){G.nt=.9;G.nf=nav.field(P.x,P.z)}}
  boatsStep(dt);if(G.auto)G.auto(dt);player(dt);
  if(GB){friends(dt);enemies(dt)}else if(FR)stealth(dt);else{defenders(dt);invaders(dt)}if(!FR)brens(dt);
  for(const g of mgs)if(g.act)mgFire(g,dt);nadeStep(dt);amb(dt);for(const g of grassO)g.visible=Math.abs(g.userData.z-P.z)<60;
  G.actT=Math.max(0,G.actT-dt);
  if(!FR){G.shell-=dt;if(G.shell<0){const b=P.boat&&!P.boat.open;G.shell=b?rr(1.1,2.4):P.top?rr(3.5,8):rr(1.6,3.4);let x,z;if(b){x=P.x+(R()<.5?-1:1)*rr(6,22);z=P.z-rr(4,34)}else if(DE){x=rr(-40,40);z=R()<.7?rr(-80,-10):rr(-96,-86);if(dist(x,z,P.x,P.z)<8)z+=16}else if(P.top){const a=R()*6.28,r=rr(16,46);x=clamp(P.x+Math.cos(a)*r,-60,60);z=clamp(P.z+Math.sin(a)*r,-190,-88)}else{do{x=P.x+rr(-24,24);z=P.z-rr(-2,40)}while(dist(x,z,P.x,P.z)<7.5);z=Math.max(z,-82)}if(!G.ending){A.n(0,.7,'bandpass',2400,700,.10,8,clamp((x-P.x)/20,-1,1));later(.65,()=>bomb(x,z,rr(.8,1.25)))}}if(R()<dt*.22)A.far()}
  mission(dt);dawn();
  G.mf=Math.max(0,G.mf-dt);G.lt=Math.max(0,G.lt-dt);if(!G.pt){G.pt=new THREE.PointLight(0xffa95a,0,40,1.6);scene.add(G.pt)}if(G.mf>0){G.pt.color.set(0xffa95a);G.pt.position.copy(vm.gun.position).add(V(0,.1,-.8).applyQuaternion(cam.quaternion));G.pt.intensity=14}else if(G.lt>0){G.pt.color.set(G.flare?0x7dff9a:0xffa95a);G.pt.position.copy(G.lp).add(V(0,1.5,0));G.pt.intensity=G.flare?500:900*G.lt}else G.pt.intensity=0;
  light();fx.step(dt,cam);
  if(P.dead){G.over-=dt;if(G.over<=0&&G.ph==='play'){if(!alive())finish(1);else{G.ph='dead';UI.dead(alive())}}}
  if((G.hc=(G.hc||0)-dt)<0){G.hc=.25;if(FR)UI.tag(G.al>0?'al':G.mx>.3?'sus':P.crouch?'hid':'',G.al>0||G.mx>.3);else{const pc=chest();let thr=0;if(!DE)for(const g of mgs)if(g.on&&!g.dead&&g.act&&g.zf(P.x,P.z)&&!P.boat){thr=Math.max(thr,1);if(!blk(g.muzzle,pc,1))thr=2}for(const m of foe)if(!DE&&m.see&&!m.dead)thr=2;if(DE)thr=foe.some(m=>!m.dead&&!m.gone&&m.z<-40&&dist(m.x,m.z,P.x,P.z)<70&&!blk(m.pos(1.4),V(P.x,P.y+P.eye-.14,P.z)))?2:1;UI.cov(P.boat?0:thr,P.crouch)}}
  UI.tick(G,dt,cam)}
function light(){const P=G.pl;const c=V(P.x-13*Math.sin(P.yaw),P.y,P.z-13*Math.cos(P.yaw));const s=68/Q.sh;c.x=Math.round(c.x/s)*s;c.z=Math.round(c.z/s)*s;c.y=Math.round(c.y/s)*s;sun.target.position.copy(c);sun.position.copy(c).addScaledVector(G.sd,80);G.sky.position.set(cam.position.x,cam.position.y*.9,cam.position.z)}
function render(){const P=G.pl;post.render(scene,fx,cam,{T:G.t%10,ads:P.ads,hurt:clamp((70-P.hp)/70,0,1),sup:P.sup,exp_:G.exp||1.22,fl:0})}
let last=0,fa=0,fn=0;function loop(n){requestAnimationFrame(loop);if(G.hold_)return;let dt=clamp((n-last)/1000,0,.05);last=n;if(G.ph==='pause'||document.hidden)return;if(G.ph==='play')step(dt);else if(G.ph==='menu'){G.t+=dt;U.uT.value=G.t;const z=boats.map(b=>b.z);boatsStep(dt);boats.forEach((b,i)=>b.z=z[i]);player(dt);for(const m of [...men,...foe])if(!m.gone&&!m.dead&&m.st!=='res'){if(m.st==='boat'){const b=m.boat;m.x=b.x+m.sx;m.z=b.z+m.sz_;m.y=b.y+.28}m.update(dt,cam,1)}fx.step(dt,cam);light()}else{G.t+=dt;U.uT.value=G.t;fx.step(dt,cam);amb(dt)}render();
  fa+=dt;fn++;if(fa>2.5&&G.ph==='play'){const f=fn/fa;if(f<34&&Q.pr>.6){Q.pr=Math.max(.6,Math.min(Q.pr,devicePixelRatio)*.8);if(Q.pr<.8)Q.ao=0;size()}fa=fn=0}}
// 시험용: 손 뼈대가 총을 뚫는 마디 목록(양방향 광선). 손 모양을 고칠 때 쓴다
function pen(r=.011,o=vm.o,gun=vm.gun){const rc=new THREE.Raycaster(),out=[],one=(a,b)=>{const d=b.clone().sub(a),L=d.length();if(L<1e-4)return 0;d.normalize();rc.far=L;rc.set(a,d);if(rc.intersectObject(gun,true).length)return 1;rc.set(b,d.clone().negate());return rc.intersectObject(gun,true).length?1:0},wp=b=>V().setFromMatrixPosition(b.matrixWorld);gun.updateMatrixWorld(true);o.g.updateMatrixWorld(true);
  // 살 두께 r 만큼 둘레 네 쪽으로 옮긴 선도 함께 본다
  const hit=(a,b)=>{if(one(a,b))return 1;if(!r)return 0;const d=b.clone().sub(a).normalize(),u=d.clone().cross(Math.abs(d.y)<.9?V(0,1,0):V(1,0,0)).normalize(),w=d.clone().cross(u);for(const q of [u,w,u.clone().negate(),w.clone().negate()]){const e=q.clone().multiplyScalar(r);if(one(a.clone().add(e),b.clone().add(e)))return 1}return 0};
  for(const s of ['R','L']){const h=wp(o.b[s+'_Hand']);for(let i=0;i<5;i++){const p=['','1','2'].map(j=>wp(o.b[s+'_Finger'+i+j])),tip=p[2].clone().add(p[2].clone().sub(p[1]).multiplyScalar(.8)),S=[[h,p[0]],[p[0],p[1]],[p[1],p[2]],[p[2],tip]];S.forEach((q,k)=>{if(hit(q[0],q[1]))out.push(s+i+'.'+k)})}if(hit(wp(o.b[s+'_Forearm']),h))out.push(s+'arm')}return out}
// 화면에 보일 글의 재료
const info=()=>({n:NAT,tot:TOT,gun:GUN,suf:G.stage===5?` (${mgs.filter(g=>g.k==='bk'&&g.g===0&&g.dead).length}/2)`:'',them:DE?'ally':'DE',ex:GB?[G.sm,canS(),canB()]:null,key:[G.sm,canS(),canB(),mgs.filter(g=>g.dead).length].join()});
window.__g={G,NAT,GT,pen,R,flo,upGo,dnGo,winAt,toBren,get kit(){return kit},lift,mount,unmount,step,render,begin,setup,bomb,reload,toss,smoke,cover,revive,stage,blk,chest,foes,alive,canS,canB,turn,PH,SAT,SEN,ruin,mkNav,get men(){return men},get foe(){return foe},get boats(){return boats},get cam(){return cam},get scene(){return scene},get vm(){return vm},get mgs(){return mgs},get nav(){return nav},get ren(){return ren},get nades(){return nades},cov,BX,V,H,size,Q,UI,A,CO,W,fx:()=>fx};
Soldier.lod=touch&&!Qs.has('nolod');UI.init({G,begin,revive,reload,toss,smoke,cover,info,touch,A});
load().catch(e=>{console.error(e);UI.fail(e)});
