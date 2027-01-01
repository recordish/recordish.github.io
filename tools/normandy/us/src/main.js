// NORMANDY D-DAY 미국 편: 상륙 → 해변 → 절벽 오르기 → 포대 → 숨긴 대포 → 신호탄. 설명은 docs/NormandyHandoff.md
import * as THREE from 'three';
import {GLTFLoader} from 'three/examples/jsm/loaders/GLTFLoader.js';
import {HDRLoader} from 'three/examples/jsm/loaders/HDRLoader.js';
import {V,R,rr,clamp,lerp,ss,noise,H,N,initH,TEX,std,gray,terrain,water,wh,lcvp,obstacles,ships,craters,merge,bx,foot,face,trd} from './world.js';
import * as LD from './land.js';import {BX} from './land.js';
import {tank} from './tank.js';import {Post} from './post.js';import {FX} from './fx.js';import {Kit,Soldier,ik,gripT,fitGrip,GT} from './soldier.js';import {A} from './audio.js';
import {Nav} from './nav.js';import {UI} from './ui.js';
const $=i=>document.getElementById(i),Qs=new URLSearchParams(location.search),touch=matchMedia('(pointer:coarse)').matches||Qs.has('touch');
const Q=touch?{hi:0,msaa:2,ao:0,sh:1024,pr:1.25}:{hi:1,msaa:4,ao:1,sh:2048,pr:1.5};if(Qs.get('q')==='low')Object.assign(Q,{hi:0,msaa:0,ao:0,sh:1024,pr:.6});if(Qs.get('pr'))Q.pr=+Qs.get('pr');
export const TOT=18,MAG=5;
const G={t:0,ph:'load',stage:0,key:{},shake:0,kills:0,pl:{x:.5,z:0,y:0,yaw:0,pitch:0,hp:100,sup:0,ads:0,crouch:0,ammo:5,cd:0,bolt:1,rl:0,bob:0,sp:0,eye:1.66,spr:0,gr:3}};
let ren,scene,cam,post,fx,kit,nav,U={uT:{value:0}},cov=[],men=[],foe=[],boats=[],mgs=[],TK=[],guns=[],ropes=[],nades=[],vm,sun,beachO=[],topO=[],grassO=[],VO={};
const base=new URL('./a/',document.baseURI).href;
const P_=()=>G.pl,dist=(a,b,c,d)=>Math.hypot(a-c,b-d),wrap=a=>((a+9.42477796)%6.28318531+6.28318531)%6.28318531-3.14159265;
const Tm=[],later=(t,f)=>Tm.push([t,f]);

// ── 불러오기 ──
const MAN=window.__M;
async function load(){
  let got=0;const all=MAN.reduce((s,f)=>s+f[1],0),buf={};const get=async([n,sz])=>{for(let k=0;;k++){try{const r=await fetch(base+n+'?v='+window.__V);if(!r.ok)throw Error(n+' '+r.status);const rd=r.body.getReader(),c=[];let s=0;for(;;){const {done,value}=await rd.read();if(done)break;c.push(value);s+=value.length;got+=value.length;UI.bar(got/all*.9)}const o=new Uint8Array(s);let p=0;for(const q of c){o.set(q,p);p+=q.length}buf[n]=o.buffer;return}catch(e){if(k>2)throw e;await new Promise(r=>setTimeout(r,700*(k+1)))}}};
  const q=MAN.slice();await Promise.all(Array.from({length:8},async()=>{while(q.length)await get(q.shift())}));
  await Promise.all(Object.keys(buf).filter(k=>/webp$/.test(k)).map(async k=>{const i=new Image();i.src=URL.createObjectURL(new Blob([buf[k]],{type:'image/webp'}));await i.decode();const t=new THREE.Texture(i);t.wrapS=t.wrapT=THREE.RepeatWrapping;t.anisotropy=8;const n=k.replace('.webp','');if(/_d$|_body$|head_[a-d]$|diff|tuft|sky/.test(n)&&!/head_n/.test(n))t.colorSpace=THREE.SRGBColorSpace;t.needsUpdate=true;TEX[n]=t}));
  for(const k in TEX)if(/^(us|de)_|^body_n|^head_n|^rifle|^nama|^woodte|^rf|^stk/.test(k)&&!/helm/.test(k))TEX[k].flipY=false;
  for(const k in buf)if(/^v_/.test(k))VO[k.slice(2,-4)]=buf[k];
  const L=new GLTFLoader(),gl=async k=>L.parseAsync(buf[k],'');const m=await Promise.all(['soldier','rifle','namaqualand_boulder_02','namaqualand_boulder_05','wooden_military_crate','grass_medium_01','rock_face_01','rock_face_02','stick_grenade'].map(n=>gl(n+'.glb')));
  const env=new HDRLoader().parse(buf['env.hdr']);UI.bar(.93);await new Promise(r=>setTimeout(r,30));build(...m,env)}

function build(so,ri,b2,b5,cr,gr,r1,r2,stk,env){
  initH();
  ren=new THREE.WebGLRenderer({canvas:$('c'),antialias:false,powerPreference:'high-performance'});ren.toneMapping=THREE.NoToneMapping;ren.shadowMap.enabled=true;ren.shadowMap.type=THREE.PCFShadowMap;ren.outputColorSpace=THREE.LinearSRGBColorSpace;
  scene=new THREE.Scene();cam=new THREE.PerspectiveCamera(64,1,.05,3000);const FC=new THREE.Color(.33,.34,.342);scene.fog=new THREE.FogExp2(FC,.0026);
  const et=new THREE.DataTexture(env.data,env.width,env.height,THREE.RGBAFormat,env.type);et.minFilter=et.magFilter=THREE.LinearFilter;et.mapping=THREE.EquirectangularReflectionMapping;et.flipY=true;et.needsUpdate=true;const pm=new THREE.PMREMGenerator(ren);scene.environment=pm.fromEquirectangular(et).texture;scene.environmentIntensity=.95;
  const sky=new THREE.Mesh(new THREE.SphereGeometry(2400,48,24),new THREE.ShaderMaterial({side:THREE.BackSide,depthWrite:false,uniforms:{t:{value:TEX.sky},fc:{value:FC}},vertexShader:'varying vec3 p;void main(){p=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 p;uniform sampler2D t;uniform vec3 fc;void main(){vec3 q=normalize(p);float v=asin(clamp(q.y,-.02,1.))/3.14159*2.;vec2 u=vec2(atan(q.z,q.x)/6.28318+.5+.30,1.-(1.-v)*.5/.52);vec3 c=textureGrad(t,u,vec2(.0003,0.),vec2(0.,.0006)).rgb;c=c*c*1.9+c*.30;c=mix(fc,c,smoothstep(-.01,.16,q.y)*.92+.0);gl_FragColor=vec4(c,1.);}'}));sky.renderOrder=-1;sky.frustumCulled=false;TEX.sky.wrapT=THREE.ClampToEdgeWrapping;scene.add(sky);G.sky=sky;
  sun=new THREE.DirectionalLight(0xffdfba,2.1);sun.castShadow=true;sun.shadow.mapSize.set(Q.sh,Q.sh);Object.assign(sun.shadow.camera,{left:-34,right:34,top:34,bottom:-34,near:1,far:160});sun.shadow.bias=-.0006;sun.shadow.normalBias=.035;sun.shadow.radius=3;scene.add(sun,sun.target);G.sd=V(-.62,.50,-.38).normalize();
  const grp=()=>{const g=new THREE.Group();scene.add(g);return g},beach=grp(),top=grp();edge=grp();beachO.push(beach);topO.push(top);
  scene.add(terrain(U,Q.hi));scene.add(water(U));ships(scene);obstacles(beach,cov);
  tank(beach,cov,-13,-52,-.62,TK,{tur:.5,pit:-.02,broke:1});tank(beach,cov,17.5,-78,.45,TK,{tur:-.35,tilt:.05,pit:.10});tank(beach,cov,40,-34,1.2,TK,{tur:.9,pit:-.05,broke:-1});
  LD.cliff(scene,Q.hi,[r1,r2]);
  const conc=LD.conc(),wood=std('wood',1,{color:0xb5a890}),bark=std('bark',1,{color:0xb9b2a4}),mudm=gray(std('mud',1,{color:0xffffff}),'.8','1.5,1.35,1.0');
  LD.battery(top,conc,wood,cov);
  // 기관총: 절벽 끝 벙커 둘과 들판의 모래주머니 진지 둘
  const mgm=(p,ry)=>{const m=LD.mg42();m.position.copy(p);m.rotation.y=ry;edge.add(m);return m};
  for(const [x,a] of [[-31,.10],[30,-.10]]){const z=-(foot(x)+5.2),b=LD.mgBunker(edge,conc,x,z,a);mgs.push({...b,x,z:z-.7,ry:a,k:'bk',mdl:mgm(b.g.localToWorld(V(0,1.28,-.02)),a)})}
  const nests=[[-20,-179,0],[20,-197,-.12]];for(const [x,z,a] of nests){const y=H(x,z),f=(d,h)=>V(x+Math.sin(a)*d,y+h,z+Math.cos(a)*d);mgs.push({x,z,ry:a,k:'nest',muzzle:f(1.75,1.12),slot:f(.05,0),mdl:mgm(f(.82,1.12),a)})}
  LD.bags(top,[...nests.map(([x,z,a])=>({x,z,r:1.55,a0:a-2.2,a1:a+2.2,n:6,y:H(x,z)-.05,gap:[a-.28,a+.28,3]})),{x:-9,z:-144.2,x1:-4.5,z1:-143.6,n:5},{x:4.5,z:-143.6,x1:8.5,z1:-144.4,n:4},{x:-27.5,z:-166.5,x1:-23.5,z1:-167.5,n:4},{x:9,z:-206,x1:14,z1:-206,n:4},{x:-11,z:-233.5,x1:-7,z1:-235,n:4},{x:25.5,z:-239,x1:29.5,z1:-240,n:4}]);
  for(const [x,z,a] of nests)for(let i=-3;i<=3;i++){const b=a+i*.62;cov.push({x:x+Math.sin(b)*1.55,z:z+Math.cos(b)*1.55,r:.38,h:i?1.0:.72,k:'bag'})}
  for(const [x,z,x1,z1] of [[-9,-144.2,-4.5,-143.6],[4.5,-143.6,8.5,-144.4],[-27.5,-166.5,-23.5,-167.5],[9,-206,14,-206],[-11,-233.5,-7,-235],[25.5,-239,29.5,-240]])for(let k=0;k<=5;k++)cov.push({x:lerp(x,x1,k/5),z:lerp(z,z1,k/5),r:.5,h:.85,k:'bag'});
  const F=LD.foliage(U);LD.hedges(top,[[-52,-208,-7,-208],[0,-208,30,-208],[35,-208,52,-208],[-52,-221,6,-221],[13,-221,52,-221],[-50,-205,-50,-268,{k:1}],[50,-205,50,-268],[-52,-268,-36,-268],[-30,-268,52,-268],[-50,-118,-50,-205,{h:1.7}],[50,-118,50,-205,{h:1.7}]],F,mudm,Q.hi);
  LD.hedges(top,[[-120,-205,-53,-207,{k:0,h:3.4}],[53,-207,120,-202,{k:0,h:3.4}],[-110,-262,110,-292,{k:0,h:4.5}],[-130,-300,130,-310,{k:0,h:6}],[-70,-150,-120,-175,{k:0}],[72,-140,120,-170,{k:0}]],F,mudm,0);
  LD.trees(top,[[-34,-231,1.1],[-25,-246,1.0],[-8,-228,.95],[-5,-246,1.1],[6,-256,1.05],[10,-235,.9],[28,-246,1.05],[32,-229,1.0],[-34,-257,1.15],[-14,-258,1.05],[38,-257,1.1],[22,-260,1],[-42,-240,1],[42,-236,1.1],[-46,-213.5,1.25],[44,-214,1.2],[-24,-204,.9,1],[36,-201,.9,1],[-44,-188,1,1],[24,-212,1.1]],F,bark,cov,Q.hi);
  LD.trees(top,Array.from({length:Q.hi?26:14},(_,i)=>[-104+i*(Q.hi?8:15)+rr(-3,3),rr(-312,-280),rr(1.3,1.9)]),F,bark,[],0);
  for(const [x,z,a] of [[-17,-241,.15],[19,-247,-.2]])guns.push(LD.gun155(top,x,z,a,cov));
  LD.nets(top,guns.map((g,i)=>[g.x,g.z,[.15,-.2][i],7.6,10.5]),F);
  LD.wire(top,[[-46,-203.5,-11,-204.5],[8,-204.5,29,-204],[36,-204,48,-204],[-47,-122,-38,-124],[-22,-120,-9,-122],[10,-122.5,24,-121],[-46,-145,-38,-148],[38,-145,47,-144]]);
  // 바위
  const mt=(d,n)=>gray(new THREE.MeshStandardMaterial({map:TEX[d],normalMap:TEX[n],roughness:.9,color:0xa8a79c}),/nama/.test(d)?'.25':'1.','1.16,1.06,.88');const gm=gl=>{let g;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!g)g=o.geometry.clone().applyMatrix4(o.matrixWorld)});return g};
  const ma=mt('nama02_d','nama02_n'),mb=mt('nama05_d','nama05_n'),ga=gm(b2),gb=gm(b5);
  const big=[];for(let i=0;i<(Q.hi?34:20);i++){const x=rr(-62,62);if(Math.abs(x)<2.2)continue;const s=rr(.7,2.0),d=foot(x)-rr(.6,4.2);big.push([x,-d,s]);if(s>.9)cov.push({x,z:-d,r:.62*s,h:.8*s,k:'rock'})}
  LD.rubble(beach,ga,ma,big.length,i=>big[i]);LD.rubble(beach,gb,mb,Q.hi?70:40,i=>{const x=rr(-70,70);return i%3?[x,-(foot(x)-rr(.3,7)),rr(.3,1.0)]:[x,rr(-101,-93),rr(.3,.7)]});
  const cg=merge([bx(.9,.55,.7),bx(.5,.7,.5,.3,.2,.1,.4,.6,.2)],.4);LD.rubble(top,cg,conc,Q.hi?70:36,i=>{const a=R()*6.28,r=rr(4,13);return i%3?[-30+Math.cos(a)*r,-158+Math.sin(a)*r,rr(.2,.85)]:[Math.cos(a)*r*1.3,-151+Math.sin(a)*r*1.1+(Math.sin(a)>0?4:-5),rr(.15,.5)]});
  LD.rubble(top,gb,mb,Q.hi?30:18,()=>{const c=craters[10+Math.floor(R()*24)],a=R()*6.28,r=c.r*rr(.9,1.5);return [c.x+Math.cos(a)*r,c.z+Math.sin(a)*r,rr(.15,.42)]});
  {const m=mt('woodte_d','woodte_n');cr.scene.traverse(o=>{if(o.isMesh){o.material=m;o.castShadow=o.receiveShadow=true}});for(const [x,z,a,t] of [[4.4,-94.5,.4],[5.3,-93.6,1.3],[-10,-94.2,2],[-30,-33,.8],[9,-12,2.2],[2.4,-148.8,.3,1],[2.5,-150.2,1.2,1],[-2.4,-154,.2,1],[-22.6,-180,1.1,1],[-17.8,-180.6,.5,1],[17.9,-198,.9,1],[-13.2,-244,.6,1],[-13.0,-242.7,.1,1],[-20.6,-246,1.4,1],[15,-248.6,.3,1],[15.2,-250,1.5,1],[23.3,-250.5,.8,1],[-33,-165.5,.4,1],[25.8,-155,2,1]]){const c=cr.scene.clone();c.position.set(x,H(x,z)-.03,z);c.rotation.set(rr(-.07,.07),a,rr(-.07,.07));c.scale.setScalar(1.05);(t?top:beach).add(c);if(t)cov.push({x,z,r:.42,h:.45,k:'box'})}}
  // 풀: 구역마다 따로 묶는다
  {const gs=[];gr.scene.updateMatrixWorld(true);gr.scene.traverse(o=>{if(o.isMesh)gs.push(o.geometry.clone())});TEX.tuft.flipY=false;const m=new THREE.MeshStandardMaterial({map:TEX.tuft,alphaTest:.35,side:THREE.DoubleSide,roughness:.95,color:0x8b9a5c});m.onBeforeCompile=s=>{s.uniforms.uT=U.uT;s.vertexShader='uniform float uT;\n'+s.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;float k_=position.y*position.y*6.;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);transformed.x+=k_*(.10*sin(uT*2.1+o_.x*.5+o_.z*.3)+.05*sin(uT*5.3+o_.x));transformed.z+=k_*.05*sin(uT*3.+o_.z);')};
    const bad=(x,z)=>{for(const c of craters)if(c.z<-115&&dist(x,z,c.x,c.z)<c.r*1.15)return 1;if(trd(x,z)<1.7)return 1;if(Math.abs(z+214.5)<2&&R()<.8)return 1;for(const b of BX)if(!b[6]&&x>b[0]-.3&&x<b[1]+.3&&z>b[2]-.3&&z<b[3]+.3)return 1;if(Math.abs(x)<8&&z<-144&&z>-158)return 1;return 0};
    const n=Q.hi?250:110;for(const [z0,z1] of [[-142,-113],[-172,-142],[-206,-172],[-238,-206],[-267,-238]])gs.forEach((g,j)=>{const L=[];for(let k=0;k<n*5&&L.length<n;k++){const x=rr(-48,48),z=rr(z0,z1);if(noise(x*.35+4,z*.35)<(z0>-210?.40:.25)||bad(x,z)||N(x,z).y<.74)continue;const s=rr(1.3,3.0);L.push(new THREE.Matrix4().compose(V(x,H(x,z)-.03,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rr(-.15,.15),R()*6.28,rr(-.15,.15))),V(s*1.25,s,s*1.25)))}const im=new THREE.InstancedMesh(g,m,L.length);L.forEach((q,i)=>im.setMatrixAt(i,q));im.receiveShadow=true;im.computeBoundingSphere();im.userData.z=(z0+z1)/2;grassO.push(im);top.add(im)})}
  // 총
  const mr=p=>new THREE.MeshStandardMaterial({map:TEX[p+'_diff'],normalMap:TEX[p+'_nor_gl'],roughnessMap:TEX[p+'_arm'],metalnessMap:TEX[p+'_arm'],roughness:1,metalness:1,color:0xa79a8c});const rm=mr('rifle');const RG={};ri.scene.updateMatrixWorld(true);ri.scene.traverse(o=>{if(o.isMesh){const n=/bolt_a|bolt_b|rifle_lo|rifle/.exec(o.name||o.parent.name)[0];const g=o.geometry.clone();if(!/bolt/.test(n))g.applyMatrix4(o.matrixWorld);RG[n]={g,p:o.getWorldPosition(V())}}});
  const lo=new THREE.Mesh(RG.rifle_lo.g,rm);lo.castShadow=true;const hiR=new THREE.Group();const hm=new THREE.Mesh(RG.rifle.g,rm);hiR.add(hm);const bolt=new THREE.Group();bolt.position.copy(RG.bolt_a.p);const ba=new THREE.Mesh(RG.bolt_a.g,rm),bb=new THREE.Mesh(RG.bolt_b.g,rm);bolt.add(ba,bb);hiR.add(bolt);
  kit=new Kit(so,{lo},TEX);
  {const o=new Soldier(kit,scene,{});scene.remove(o.gun);o.g.traverse(k=>{if(k.isSkinnedMesh)k.visible=false});let src;kit.root.traverse(k=>{const p=(k.isSkinnedMesh&&((/arms/.test(k.name)?k.name:k.parent.name)));if(k.isSkinnedMesh&&/arms/.test(p||'')&&k.material.name==='body')src=k});
    const am=new THREE.SkinnedMesh(src.geometry,kit.mat.us[0]);const sk=src.skeleton;am.frustumCulled=false;o.g.add(am);am.bind(new THREE.Skeleton(sk.bones.map(b=>o.b[b.name]),sk.boneInverses),src.bindMatrix);am.receiveShadow=true;o.g.scale.setScalar(1);const gn=LD.grenade();scene.add(gn);vm={o,g:o.g,b:o.b,gun:hiR,bolt,ba,bb,gn,k:0,kv:0,r:0,sw:V(),th:0};hiR.traverse(k=>{if(k.isMesh)k.receiveShadow=true});scene.add(hiR);G.vm=vm}
  // 던지는 것과 밧줄
  const sm=new THREE.MeshStandardMaterial({map:TEX.stk_d,normalMap:TEX.stk_n,roughness:.7}),sg=gm(stk);sg.center();G.mk={us:()=>LD.grenade(),de:()=>{const m=new THREE.Mesh(sg,sm);m.castShadow=true;return m}};
  for(const x of [-11,-6.2,6.6,11.5,-22,22])mkRope(x);
  nav=new Nav(-49,49,-267,-116,.8,(x,z)=>{for(const b of BX)if(b[6]!==1&&x>b[0]-.32&&x<b[1]+.32&&z>b[2]-.32&&z<b[3]+.32)return 1;for(const c of cov)if(c.z<-118&&dist(x,z,c.x,c.z)<c.r+.12)return 1;return z>-(foot(x)+3.9)||Math.abs(x)>47.5});
  // 숨을 만한 자리: 구덩이 가장자리와 물건 뒤
  G.spots=[];for(const c of craters)if(c.z<-120)for(let i=0;i<5;i++){const a=i*1.256,x=c.x+Math.cos(a)*c.r*.62,z=c.z+Math.sin(a)*c.r*.62;if(!nav.bad(x,z))G.spots.push([x,z])}for(const c of cov)if(c.z<-120&&c.h>.7)for(const s of [-1,1]){const z=c.z+s*(c.r+.6);if(!nav.bad(c.x,z))G.spots.push([c.x,z])}
  fx=new FX();post=new Post(ren,Q);addEventListener('resize',size);size();UI.bar(.97);setup();G.ph='menu';G.ready=1;UI.ready();last=performance.now();requestAnimationFrame(loop)}

// 절벽 면의 z (y는 땅에서 잰 높이가 아니라 실제 높이)
const faceZ=(x,y)=>-face(x,y-3.4),footZ=x=>-(foot(x)-1.15),topZ=x=>-(foot(x)+3.9);
function mkRope(x,fly=0){const y0=H(x,footZ(x)),z1=topZ(x),y1=H(x,z1),pts=[];for(let i=0;i<=22;i++){const t=i/22,y=lerp(y0+.1,y1-.2,t);pts.push(V(x+.05*Math.sin(i*1.7),y,faceZ(x,y)+.34+.10*Math.sin(t*9)))}pts.push(V(x,y1+.05,-(foot(x)+2.9)),V(x,y1+.10,z1-.8));
  LD.clearRocks(x);const g=LD.grapnel();g.position.set(x,y1+.12,z1-1.0);g.rotation.set(-1.3,.4,0);const r={x,y0,y1,pts,m:LD.ropeMesh(pts),g};scene.add(r.m,g);ropes.push(r);if(fly){r.fly=.85;r.m.visible=false}return r}

function size(){const w=innerWidth,h=innerHeight,p=Math.min(devicePixelRatio||1,Q.pr);ren.setPixelRatio(1);ren.setSize(Math.round(w*p),Math.round(h*p),false);post.size(Math.round(w*p),Math.round(h*p));cam.aspect=w/h;G.fov=w<h?78:64;cam.updateProjectionMatrix()}

// ── 처음 놓기 ──
// 들판의 적: [x,z,바라보는 곳(0 바다,1 안쪽)]
const POST=[[-20.5,-133.5],[-12.6,-143],[9.2,-129],[22.5,-131],[30,-131],[-11.5,-155],[6,-161.5],[-4.5,-161.8],[14,-166],[-18,-164.5],[24.5,-178],[27,-149],[-25.5,-168.6],[11.5,-207.3],[-4.5,-211],[4,-213.5],[-26,-213],[33,-212],[-9,-236],[-22,-238.5],[-13,-247],[14,-243],[27.5,-241.5],[22,-253]];
function setup(){
  for(const m of [...men,...foe]){scene.remove(m.g,m.gun)}for(const b of boats)scene.remove(b.g);for(const n of nades)scene.remove(n.m);men=[];foe=[];boats=[];nades=[];Tm.length=0;
  for(const r of ropes.splice(6)){scene.remove(r.m,r.g)}for(const g of guns){g.hit=0;g.U.k.value=0}
  const mk=(x,z0,z1,sp,o={})=>{const g=lcvp();scene.add(g);const b={g,x,z:z0,z1,sp,ramp:0,yaw:rr(-.05,.05),...o};boats.push(b);return b};
  const me=mk(0,G.short?34:66,3.4,6.2,{me:1,yaw:0});mk(-15,52,3,6.2);mk(16,72,4,6.2);mk(-34,20,2.5,5);mk(36,38,3,6);mk(-60,90,3,6);mk(62,60,3,6);
  const seat=i=>[[-1.0,-3.6],[1.0,-3.7],[-.95,-2.5],[.05,-3.0],[1.0,-1.3],[-1.0,-1.3],[-.1,-1.9],[1.0,2.0],[-1,.2]][i];
  const add=(b,n)=>{for(let i=0;i<n;i++){const s=seat(i),m=new Soldier(kit,scene,{st:'boat',boat:b,sx:s[0],sz_:s[1],yaw:Math.PI,del:.25+(3.7+s[1]>0?(3.7+s[1])*.42:0)+rr(0,.35),x:b.x+s[0],z:b.z+s[1],mine:1});m.crb=i%3===1;men.push(m)}};
  add(me,7);add(boats[1],5);add(boats[2],5);
  for(const [x,z] of [[-8.5,-41.6],[11.5,-37.4],[1.6,-35.4],[-19,-36.4],[-3.2,-17.4],[14,-16.4]].slice(0,Q.hi?6:2))men.push(new Soldier(kit,scene,{st:'cov',x,z,yaw:Math.PI,wait:rr(8,20)}));
  const corpse=(nat,x,z,yaw)=>{const m=new Soldier(kit,scene,{nat,st:'dead',x,z,y:H(x,z),yaw});m.want='run';m.update(.016,cam);m.sp=.1;m.kill();for(let i=0;i<90;i++)m.fall(.03);(nat==='us'?men:foe).push(m);m.prop=1};
  for(const [x,z] of [[-6,-13],[8,-29],[-14,-50],[-1,-52],[21,-31],[-1,-69],[10,-88]].slice(0,Q.hi?7:3))corpse('us',x,z,Math.PI+rr(-.8,.8));
  for(const [x,z] of [[5,-138],[-27,-151],[17,-173]].slice(0,Q.hi?3:1))corpse('de',x,z,R()*6.28);
  for(let i=0;i<(Q.hi?10:2);i++){const m=new Soldier(kit,scene,{st:'res',x:0,z:60});m.show(false);men.push(m)}
  // 적
  const e=(x,z,o)=>{const m=new Soldier(kit,scene,{nat:'de',st:'foe',x,z,yaw:0,cd:rr(1,5),hp:1,port:0,up:0,n:0,px:x,pz:z,...o});m.y=H(x,z);foe.push(m);return m};
  for(const x of [-19,-10,-3,8,16,23])e(x,-(foot(x)+4.1),{edge:1});for(const [x,z] of POST)e(x,z,{top:1});
  for(const g of mgs){g.on=1;g.hp=g.k==='bk'?2:1;g.cd=rr(.2,1.4);g.n=0;g.aim=V(0,0,-20);g.sup=0;const m=e(g.slot.x,g.slot.z,{st:'gun',yaw:g.ry,mg:g,nogun:1});m.aim=1;m.gun.visible=false;m.y=g.slot.y;g.man=m}
  G.ft=foe.filter(m=>!m.prop).length;
  Object.assign(G,{stage:0,t:0,clock:0,kills:0,deaths:0,shell:1.5,ending:0,wv:0,shake:0,said:{},rs:0,rs0:0,hk:null,cp:null,mf:0,lt:0,fire:1,fph:4,act:'',hold:0,actT:0,win:0,wipe:0,esc:0,calm:0});
  Object.assign(G.pl,{x:.5,z:me.z+.8,y:0,yaw:0,pitch:.02,hp:100,sup:0,ammo:MAG,cd:0,bolt:1,rl:0,crouch:0,ads:0,spr:0,sp:0,boat:me,dead:0,climb:0,gr:3,top:0,ht:0,vx:0,vz:0,bob:0,eye:1.66,low:0});
  fx.p.length=0;for(let i=0;i<(touch?90:200);i++){amb(.12);fx.step(.12,cam)}zone()}
// 절벽 아래와 위 가운데 지금 있는 쪽만 그린다
function zone(){const up=!!(G.pl.top||G.pl.climb&&G.pl.y>14);const z=G.pl.z;for(const g of topO)g.visible=up||G.pl.climb;for(const g of beachO)g.visible=!up||z>-122;for(const g of grassO)g.visible=Math.abs(g.userData.z-z)<44;G.up=up}
const alive=()=>men.reduce((s,m)=>s+(m.mine&&!m.dead?1:0),0),foes=()=>foe.reduce((s,m)=>s+(!m.prop&&!m.dead?1:0),0);
export function begin(){if(G.ph==='play')return;A.start();if(G.ph!=='menu')setup();G.ph='play';UI.play();say('u1',4)}
function say(k,s=3){if(!k)return;G.said[k]=G.t;UI.sub(k,s);A.voice(VO[(UI.L==='ko'?'ko_':'en_')+k])}
const once=(k,s)=>{if(G.said[k]===undefined)say(k,s)};
function stage(n){G.stage=n;if(n>20){const P=G.pl;G.cp={stage:n,x:P.x,z:P.z}}UI.hud(G)}

// ── 늘 있는 연기와 불 ──
function amb(dt){const P=G.pl,up=P.top;if(!up)for(const k of TK){if(dist(k.x,k.z,P.x,P.z)>90)continue;for(const [p,s] of [[k.hatch,1],[k.eng,1.25],[k.low,.6]])for(let j=0;j<2;j++)if(R()<dt*17*s)flame(p,s);if(R()<dt*3.2)soot(k.eng,1)}
  for(const g of guns)if(g.hit&&dist(g.x,g.z,P.x,P.z)<90){for(const [p,s] of [[g.breech,1],[g.mid,.8],[g.base,.9]])if(R()<dt*20*s)flame(p,s);if(R()<dt*2.4)soot(g.mid,1)}
  const C=up?[[-29,-157,1.0,.10],[40,-186,.8,.12],[-38,-226,.6,.13],[8,-330,2.4,.12],[-90,-250,2.0,.10],[95,-230,1.9,.11],[30,-60,1.8,.13]]:[[-48,-150,1.5,.10],[66,-160,1.8,.09],[8,-196,2.2,.12],[-24,-60,.45,.13],[38,-34,.5,.10]];for(const [x,z,s,d] of C)fx.column(V(x,H(x,z)+.5,z),dt*(touch?.6:1),s,d);
  if(R()<dt*1.1)fx.add({p:V(P.x+rr(-34,26),H(P.x,P.z)+rr(.6,2.2),up?P.z-rr(4,45):Math.min(-8,P.z-rr(9,48))),v:V(rr(.5,1.3),.12,0),drag:0,life:rr(9,14),s0:rr(2,4),s1:rr(6,10),k:R()<.5?0:1,col:[.27,.265,.25],a:.17,fin:.25,vr:rr(-.06,.06)})}
const flame=(p,s)=>{const q=R();fx.add({p:p.clone().add(V(rr(-.34,.34)*s,rr(-.05,.1),rr(-.34,.34)*s)),v:V(rr(.2,.8),rr(1.6,3.4)*(1.2-q*.4),rr(-.2,.2)),drag:.3,life:rr(.35,.85),s0:rr(.22,.36)*s,s1:rr(.06,.2)*s,k:R()<.6?2:0,add:.9,col:q<.3?[4.2,2.1,.6]:[2.6,.72,.12],a:.62,fin:.10,vr:rr(-3,3)})};
const soot=(p,s)=>fx.add({p:p.clone().add(V(rr(-.4,.4),.8,rr(-.4,.4))),v:V(rr(.5,1.1),rr(2.6,3.9),rr(-.2,.2)),drag:.1,life:rr(9,14),s0:.9*s,s1:rr(5,9)*s,k:R()<.5?0:1,col:[.045,.045,.05],a:.9,pw:.8,fin:.05,vr:rr(-.14,.14)});

// ── 사선 ──
function hitBox(a,b,q){let t0=0,t1=1;for(const [o,d,l,h] of [[a.x,b.x-a.x,q[0],q[1]],[a.y,b.y-a.y,q[4],q[5]],[a.z,b.z-a.z,q[2],q[3]]]){if(Math.abs(d)<1e-6){if(o<l||o>h)return 2;continue}let u=(l-o)/d,v=(h-o)/d;if(u>v)[u,v]=[v,u];t0=Math.max(t0,u);t1=Math.min(t1,v);if(t0>t1)return 2}return t0}
// 가리는 첫 자리. 없으면 null. skip: 그 총이 놓인 벙커는 건너뛴다
function blk(a,b,skip=0){const dx=b.x-a.x,dz=b.z-a.z,L=Math.hypot(dx,dz)||1e-3;let bt=2,r=null;
  for(const c of cov){const t=((c.x-a.x)*dx+(c.z-a.z)*dz)/(L*L);if(t<(skip?2.6/L:.02)||t>.995||t>bt)continue;if(Math.hypot(a.x+dx*t-c.x,a.z+dz*t-c.z)<c.r){const y=lerp(a.y,b.y,t);if(y<(c.y??H(c.x,c.z))+c.h){bt=t;r={c}}}}
  if(a.y>18||b.y>18)for(const q of BX){const t=hitBox(a,b,q);if(t<bt&&t<.997&&!(skip&&t*L<3.2)){bt=t;r={b:q}}}
  const n=Math.min(70,Math.max(14,Math.round(L/.9))),t0=skip?2.4/L:.015;for(let i=1;i<n;i++){const t=i/n;if(t>=bt)break;if(t<t0||t>.985)continue;const x=a.x+dx*t,z=a.z+dz*t;if(lerp(a.y,b.y,t)<H(x,z)-.02){bt=t;r={land:1};break}}
  if(r)r.p=V(a.x+dx*bt,lerp(a.y,b.y,bt),a.z+dz*bt),r.t=bt;return r}
const pan=p=>{const d=V().copy(p).sub(cam.position),r=V(1,0,0).applyQuaternion(cam.quaternion);return clamp(d.normalize().dot(r),-1,1)*.8};
function near(p){const d=p.distanceTo(cam.position);if(d<7){G.pl.sup=Math.min(1,G.pl.sup+.16*(1-d/9));if(R()<.7)A.crack(pan(p))}}
function hurt(n,src){const P=G.pl;G.dmg=(G.dmg||0)+n;if(P.dead||G.god||G.ending||G.ph!=='play'||G.t<G.calm)return;P.hp-=n;P.ht=4;G.shake=Math.max(G.shake,.5);A.hit(.7);if(P.hp<=0){P.hp=0;P.dead=1;P.climb=0;G.deaths++;G.over=2.4}}
const chest=()=>{const P=G.pl;return V(P.x,P.y+P.eye*.72,P.z)};
function killMan(m,d,sp=.5){if(m.dead)return;m.sp=sp;m.kill(d);if(m.nat==='de'){if(m.mg){const g=m.mg;g.on=0;g.hp--;if(g.hp>0&&G.stage<23)later(5,()=>{if(G.ph!=='play'||G.stage>22||!m.dead)return;m.revive({st:'gun',x:g.slot.x,z:g.slot.z,yaw:g.ry,aim:1,port:0,sp:0});m.y=g.slot.y;g.on=1;g.cd=1.2;g.n=0;UI.hud(G)});else g.hp=0}}UI.hud(G)}

// ── 포탄과 수류탄 ──
function bomb(x,z,s=1){const p=V(x,Math.max(H(x,z),z>0?wh(x,z,G.t):-9),z);fx.bomb(p,s);const d=p.distanceTo(cam.position);A.boom(d,pan(p));G.shake=Math.max(G.shake,clamp(1.5-d/24,0,1.4));if(d<20)G.pl.sup=Math.min(1,G.pl.sup+.5);if(d<30){G.lt=.12;G.lp=p}for(const m of men)if(!m.dead&&m.st!=='res'&&m.st!=='boat'&&!m.clb&&dist(m.x,m.z,x,z)<3.2*s&&(!m.mine||alive()>11)){m.sp=5;m.kill();m.v.set((m.x-x)*1.6,0,(m.z-z)*1.6);if(m.mine)UI.hud(G)}if(d<3.2)hurt(40)}
function blast(p,us){fx.bomb(p,.46);const d=p.distanceTo(cam.position);A.boom(d,pan(p));G.shake=Math.max(G.shake,clamp(1.1-d/16,0,1));G.lt=.09;G.lp=p;
  if(us){for(const m of foe){if(m.dead)continue;const e=Math.hypot(m.x-p.x,m.y+.6-p.y,m.z-p.z);if(e<(m.mg?4.2:5.2)&&(e<2.6||!blk(V(p.x,p.y+.9,p.z),V(m.x,m.y+1.2,m.z)))){const mg=m.mg;if(mg)mg.hp=1;killMan(m,V(m.x-p.x,0,m.z-p.z).normalize(),3);G.kills++;UI.hit();if(mg)once('mg1')}}}
  else if(!G.pl.dead){const q=Math.hypot(G.pl.x-p.x,G.pl.y+.6-p.y,G.pl.z-p.z);if(q<5.5&&!blk(V(p.x,p.y+.8,p.z),chest()))hurt(clamp(78-q*13,8,70));for(const m of men)if(!m.dead&&m.st!=='res'&&dist(m.x,m.z,p.x,p.z)<2.6&&alive()>6){m.kill();UI.hud(G)}}}
function throwN(us,a,v,fuse){const m=us?G.mk.us():G.mk.de();scene.add(m);m.position.copy(a);nades.push({m,us,v,t:fuse,w:V(rr(-9,9),rr(-4,4),rr(-9,9))})}
function nadeStep(dt){for(let i=nades.length-1;i>=0;i--){const n=nades[i],p=n.m.position;n.t-=dt;if(!n.rest){n.v.y-=9.8*dt;const q=p.clone().addScaledVector(n.v,dt);for(const b of BX)if(b[6]!==2&&q.x>b[0]&&q.x<b[1]&&q.z>b[2]&&q.z<b[3]&&q.y>b[4]&&q.y<b[5]){if(p.x<=b[0]||p.x>=b[1])n.v.x*=-.35;else if(p.z<=b[2]||p.z>=b[3])n.v.z*=-.35;else n.v.y*=-.3;q.copy(p)}
      const fz=q.z>-(foot(q.x)+2.5)&&q.z<-(foot(q.x)-2.5)?1:0,g=H(q.x,q.z)+.05;if(q.y<g){if(fz&&g-q.y>1){n.v.z=Math.abs(n.v.z)*.4+1;q.z+=.25}else{q.y=g;n.v.y*=-.32;n.v.x*=.55;n.v.z*=.55;if(Math.abs(n.v.y)>.7)A.n(0,.05,'bandpass',900,500,.12/(1+p.distanceTo(cam.position)*.1),2,pan(p));if(n.v.length()<.5)n.rest=1}}p.copy(q);n.m.rotation.x+=n.w.x*dt;n.m.rotation.z+=n.w.z*dt}
    if(n.t<=0){scene.remove(n.m);nades.splice(i,1);blast(p.clone(),n.us)}}}
export function toss(){const P=G.pl;if(G.ph!=='play'||P.dead||P.climb||P.boat||P.gr<1||vm.th>0||P.rl>0||G.stage<1)return;P.gr--;vm.th=.95;vm.tk=0;A.pin();UI.hud(G)}

// ── 기관총 ──
function mgFire(g,dt){const P=G.pl;g.fl=Math.max(0,(g.fl||0)-dt);if(!g.on)return;if(g.sup>0){g.sup-=dt;g.n=0;g.cd=.6;return}g.cd-=dt;if(g.cd>0)return;const nest=g.k==='nest',a=g.muzzle;
  if(!nest&&!G.fire&&g.n<=0){g.cd=rr(.05,.5);return}
  if(g.n<=0){g.n=Math.floor(rr(14,30));const c=[];if(nest){for(const m of men)if(!m.dead&&m.st==='plt'&&dist(m.x,m.z,g.x,g.z)<70&&!blk(a,m.pos(1),1))c.push(m);const on=P.top&&!P.dead&&dist(P.x,P.z,g.x,g.z)<72&&!blk(a,chest(),1);g.tg=on&&(R()<.6||!c.length)?P:c.length?c[Math.floor(R()*c.length)]:null;if(!g.tg){g.n=0;g.cd=.35;return}g.cd=.45}
    else{for(const m of men)if(!m.dead&&m.st==='run'&&m.z<2&&m.z>-92)c.push(m);const on=!P.boat&&!P.dead&&P.z>-95&&P.z<3&&R()<.45;g.tg=on?P:c.length?c[Math.floor(R()*c.length)]:null;g.cd=rr(.3,.9)}
    const q=g.tg||{x:rr(-14,14),z:rr(-50,-4)};g.aim.set(q.x+rr(-2.5,2.5),0,q.z+rr(-4,1));g.sw=V(rr(-1.2,1.2),0,rr(.5,3));if(g.tg===P)once('mg');return}
  g.n--;g.cd=g.n?.058:nest?rr(1.3,2.9):rr(.5,1.3);const q=g.tg,k=nest?.16:.06;if(q&&!q.dead){g.aim.x=lerp(g.aim.x,q.x,k);g.aim.z=lerp(g.aim.z,q.z,k)}g.aim.addScaledVector(g.sw,nest?.02:.05);const sp=nest?.55:1,e=V(g.aim.x+rr(-.8,.8)*sp,0,g.aim.z+rr(-1.6,1.6)*sp);e.y=(q===P?P.y:H(e.x,e.z))+rr(-.1,q===P?P.eye:1.2);g.man.fire=.6;g.mdl.rotation.y=g.ry+wrap(Math.atan2(e.x-a.x,e.z-a.z)-g.ry);g.mdl.rotation.x=Math.atan2(a.y-e.y,dist(a.x,a.z,e.x,e.z));const d=e.clone().sub(a).normalize();if(g.n%2===0){fx.muzzle(a,d,a.distanceTo(cam.position)>45?3:1.4);fx.tracer(a,e.clone().addScaledVector(d,2))}A.mg(a.distanceTo(cam.position),pan(a));
  const b=blk(a,e,1),hp=b?b.p:e.clone();if(!b){const t=(H(e.x,e.z)-e.y)/d.y;if(t>0&&t<30)hp.addScaledVector(d,t);hp.y=Math.max(H(hp.x,hp.z),hp.z>0?0:-9)}
  later(a.distanceTo(hp)/420,()=>{if(b&&b.c&&/hedge|gun|ring/.test(b.c.k)){fx.spark(hp);if(hp.distanceTo(cam.position)<14)A.ping(pan(hp))}else fx.impact(hp);near(hp);
    if(!b){for(const m of men)if(!m.dead&&(m.st==='run'||m.st==='plt')&&dist(m.x,m.z,e.x,e.z)<.55&&R()<(m.mine?.13:.2)&&(!m.mine||alive()>(nest?6:11))){fx.blood(m.pos(1.2),d);m.kill(d);if(m.mine){UI.hud(G);if(R()<.5&&G.t-(G.said.man??-99)>14)say('man',1.8)}}
      if(!P.boat&&!P.dead&&dist(P.x,P.z,e.x,e.z)<(P.crouch?.35:.6)&&(nest||P.z>-96))hurt(nest?rr(6,11):rr(7,13))}})}

// ── 우리 편 ──
const step3=(m,tx,tz,sp,dt)=>{const dx=tx-m.x,dz=tz-m.z,L=Math.hypot(dx,dz)||1;let ax=dx/L,az=dz/L;for(const o of men)if(o!==m&&!o.dead&&o.st!=='res'){const ex=m.x-o.x,ez=m.z-o.z,e=Math.hypot(ex,ez);if(e<1.1&&e>.01){ax+=ex/e*(1.1-e)*1.4;az+=ez/e*(1.1-e)*1.4}}const P=G.pl,px=m.x-P.x,pz=m.z-P.z,pe=Math.hypot(px,pz);if(pe<1.5&&pe>.01){ax+=px/pe*1.2;az+=pz/pe*1.2}const q=Math.hypot(ax,az)||1;m.sp=lerp(m.sp,sp,1-Math.exp(-dt*4));const nx=m.x+ax/q*m.sp*dt,nz=m.z+az/q*m.sp*dt;if(!nav.bad(nx,nz)||nav.bad(m.x,m.z)){m.x=nx;m.z=nz}else if(!nav.bad(nx,m.z))m.x=nx;else if(!nav.bad(m.x,nz))m.z=nz;m.yaw+=wrap(Math.atan2(ax,az)-m.yaw)*Math.min(1,dt*7);m.want=m.sp>4?'run':m.sp>1.6?'run2':'walk';m.y=lerp(m.y,H(m.x,m.z),Math.min(1,dt*12));return L};
function shootAt(m,f,acc){const a=m.muzzle(),t=f?f.pos(1.1):V(m.x+Math.sin(m.yaw)*60,m.y+rr(0,6),m.z+Math.cos(m.yaw)*60),d=t.clone().sub(a).normalize();m.fire=1;fx.muzzle(a,d,.8);if(R()<.5)fx.tracer(a,t);A.rifle(Math.max(4,a.distanceTo(cam.position)),pan(a));if(f&&R()<acc&&!f.dead&&!f.mg){fx.blood(f.pos(1.2),d);killMan(f,d)}}
function seen(m,r,L){let b=null,bd=r;for(const f of L){if(f.dead||f.prop||f.st==='res')continue;const d=dist(f.x,f.z,m.x,m.z);if(d<bd&&!blk(V(m.x,m.y+1.5,m.z),V(f.x,f.y+(f.up>.5||f.mg?1.5:1.15),f.z))){bd=d;b=f}}return b}
function friends(dt){const P=G.pl;for(const m of men){
  if(m.st==='res')continue;const d=dist(m.x,m.z,P.x,P.z);const vis=G.up?(m.y>16||m.clb||d<60&&P.z>-121):true;m.show(vis&&d<170);
  if(m.dead){if(m.dt<3.2||!m.slp)m.update(dt,cam);if(m.dt>=3)m.slp=1;else m.slp=0;continue}
  if(m.st==='boat'){const b=m.boat;m.x=b.x+m.sx;m.z=b.z+m.sz_;m.y=b.y+.28;m.yaw=Math.PI+Math.sin(m.t*.4+m.sx*4)*.12;m.want=m.crb&&!b.open?'crouch':'idle';m.port=1;m.sp=0;m.lean=b.open?.1:.12;if(b.open){m.del-=dt;if(m.del<0){m.st='run';m.off=1;m.goal=null}}}
  else if(m.st==='run'){if(!m.goal){let bst=null,bs=1e9;for(const c of cov){if(c.z<-100)continue;const dz=m.z-c.z;if(dz<7||dz>30||c.k==='log'&&R()<.5)continue;const s=Math.abs(c.x-m.x)*2.2+dz*.6+rr(0,16)+(c.who&&!c.who.dead&&c.who!==m?20:0);if(s<bs){bs=s;bst=c}}if(m.z<-76||!bst){const gx=clamp(m.x+rr(-5,5),-44,44);m.goal={x:gx,z:footZ(gx)+rr(.8,4.5),end:1}}else{bst.who=m;m.goal={x:bst.x+rr(-.5,.5),z:bst.z+1.45,c:bst}}}
    const dx=m.goal.x-m.x,dz=m.goal.z-m.z,L=Math.hypot(dx,dz);const w=m.z>-2&&!(m.off&&m.z>m.boat?.z-5.2);const bs=m.off&&m.boat&&m.z>m.boat.z-7?3.1:w?2.9:5.3*m.stp;m.sp=lerp(m.sp,bs,1-Math.exp(-dt*4));let ax=dx/L,az=dz/L;if(m.off&&m.boat&&m.z>m.boat.z-7.2){ax=0;az=-1}for(const c of cov){if(c.z<-112)continue;const ex=m.x-c.x,ez=m.z-c.z,e=Math.hypot(ex,ez);if(e<c.r+.7&&c!==m.goal.c){ax+=ex/e*1.4;az+=ez/e*.3}}for(const o of men)if(o!==m&&!o.dead){const ex=m.x-o.x,ez=m.z-o.z,e=Math.hypot(ex,ez);if(e<1.1&&e>.01)ax+=ex/e*(1.1-e)*1.6}
    const q=Math.hypot(ax,az)||1;m.x+=ax/q*m.sp*dt;m.z=Math.max(m.z+az/q*m.sp*dt,footZ(m.x)+.25);m.yaw+=wrap(Math.atan2(ax,az)-m.yaw)*Math.min(1,dt*7);m.want=m.sp>4?'run':'run2';m.port=1;m.aim=lerp(m.aim,0,dt*6);
    const b=m.boat;let gy=H(m.x,m.z);if(m.off&&b){const lz=m.z-b.z;if(lz>-5.15)gy=b.y+.28;else if(lz>-7.0)gy=Math.max(gy,b.y+.28-(-5.15-lz)*.42);else m.off=0}m.y=lerp(m.y,gy,Math.min(1,dt*14));
    if(m.z>-1.5&&!m.off&&R()<dt*7)fx.splash(V(m.x,wh(m.x,m.z,G.t),m.z),.5);else if(R()<dt*3&&m.z<-2)fx.add({p:V(m.x,m.y+.05,m.z),v:V(rr(-.6,.6),rr(.8,1.8),rr(0,1.4)),g:6,life:.4,s0:.04,s1:.2,k:2,col:[.24,.2,.14],a:.6});
    if(L<.5){m.st=m.goal.end?'line':'cov';m.wait=rr(.5,2.6);m.cd=rr(1,4)}}
  else if(m.st==='cov'||m.st==='line'){const up=m.st==='line';m.yaw+=wrap(Math.PI+clamp(-m.x*.012,-.3,.3)-m.yaw)*Math.min(1,dt*6);m.want='crouch';m.sp=0;m.y=lerp(m.y,H(m.x,m.z),dt*12);m.cd-=dt;m.aim=lerp(m.aim,m.cd<1.3?1:0,dt*7);m.port=lerp(m.port,.4,dt*5);m.pit=up?.9:.3;if(m.cd<0&&m.aim>.8){m.cd=rr(2,5);const L=foe.filter(f=>f.edge&&!f.dead);const f=L[Math.floor(R()*L.length)];shootAt(m,f,0);if(f&&R()<.10&&G.stage>21)killMan(f)}if(m.st==='cov'){m.wait-=dt;if(m.wait<0&&m.aim<.3){m.st='run';m.goal=null}}
    if(up&&m.rope){m.rd-=dt;if(m.rd<0){m.st='toR'}}}
  else if(m.st==='toR'){const r=m.rope,z=footZ(r.x);const L=step2(m,r.x,z+.1,4.4,dt);if(L<.5||m.z<z+.35&&Math.abs(m.x-r.x)<.5){m.st='clb';m.clb=1;m.cph=R()*6;m.y=Math.max(H(r.x,z),m.y)}}
  else if(m.st==='clb'){const r=m.rope;m.sp=0;const s=1.75*m.stp;m.cph+=dt*4.4;m.y+=s*dt*(.55+.6*Math.max(0,Math.sin(m.cph*2)));m.x=lerp(m.x,r.x,dt*5);m.z=lerp(m.z,faceZ(r.x,m.y+.9)+.52,Math.min(1,dt*8));m.yaw+=wrap(Math.PI-m.yaw)*dt*8;m.want='idle';m.pit=.5;if(m.y>r.y1-.5){m.clb=0;m.st='plt';m.x=r.x;m.z=topZ(r.x)-.3;m.y=H(m.x,m.z);m.goal=null;m.wait=0;m.port=1}}
  else if(m.st==='plt'){// 들판: 플레이어를 따라가며 숨고 쏜다
    const nd=nav.get(G.nf,m.x,m.z);m.wait-=dt;m.cd-=dt;
    if(nd>(m.far?7:13)&&G.stage>22&&P.top){m.far=1;const v=nav.dir(G.nf,m.x,m.z);step3(m,m.x+v[0]*3,m.z+v[1]*3,5.6*m.stp,dt);m.aim=lerp(m.aim,0,dt*6);m.port=1;m.goal=null}
    else{m.far=0;if(m.goal){const L=step3(m,m.goal[0],m.goal[1],4.6,dt);m.aim=lerp(m.aim,0,dt*6);m.port=1;m.gt=(m.gt||0)+dt;if(L<.6||m.gt>4){m.goal=null;m.gt=0;m.wait=rr(3,7);m.cd=rr(.5,1.6)}}
      else{m.sp=lerp(m.sp,0,dt*8);m.want='crouch';m.y=lerp(m.y,H(m.x,m.z),dt*10);if((m.lk=(m.lk||0)-dt)<0){m.lk=rr(.5,.9);m.tg=seen(m,62,foe)}const f=m.tg&&!m.tg.dead?m.tg:null;const yw=f?Math.atan2(f.x-m.x,f.z-m.z):Math.PI+.4*Math.sin(m.t*.3);m.yaw+=wrap(yw-m.yaw)*Math.min(1,dt*5);m.pit=f?Math.atan2(f.y+1.2-m.y-1,dist(f.x,f.z,m.x,m.z)):0;m.aim=lerp(m.aim,f?1:0,dt*6);m.port=.4;
        if(f&&m.cd<0&&m.aim>.85){m.cd=rr(1.5,3.2);if(f.mg&&R()<.5)f.mg.sup=Math.max(f.mg.sup,1.6);shootAt(m,f,.085)}
        if(m.wait<0){m.wait=rr(1,3);let b=null,bs=99;for(let i=0;i<14;i++){const s=G.spots[Math.floor(R()*G.spots.length)],e=dist(s[0],s[1],P.x,P.z);if(e>12||e<2)continue;const q=e+rr(0,6)+(men.some(o=>o!==m&&!o.dead&&dist(o.x,o.z,s[0],s[1])<1.6)?20:0);if(q<bs){bs=q;b=s}}if(b&&dist(b[0],b[1],m.x,m.z)>1.5&&!nav.wall(m.x,m.z,b[0],b[1])){m.goal=b;m.gt=0}}}}}
  m.update(dt,cam,1)}}
const step2=(m,x,z,sp,dt)=>{const dx=x-m.x,dz=z-m.z,L=Math.hypot(dx,dz)||1;m.sp=lerp(m.sp,sp,dt*4);m.x+=dx/L*Math.min(L,m.sp*dt);m.z+=dz/L*Math.min(L,m.sp*dt);m.y=lerp(m.y,H(m.x,m.z),dt*12);m.yaw+=wrap(Math.atan2(dx,dz)-m.yaw)*dt*8;m.want='run2';m.port=1;m.aim=0;return L};

// ── 적 ──
function enemies(dt){const P=G.pl,pc=chest();let busy=0;for(const m of foe)if(m.onP)busy++;
 for(const m of foe){const d=dist(m.x,m.z,P.x,P.z);m.show(m.edge||m.mg?d<190:P.z<-104&&d<120);
  if(m.dead){if(m.dt<3.2||!m.slp)m.update(dt,cam);m.slp=m.dt>=3?1:0;continue}
  if(!m.vis&&!m.mg)continue;
  if(m.st==='gun'){const g=m.mg;m.want='idle';m.y=g.slot.y;m.yaw=g.mdl.rotation.y;m.pit=-g.mdl.rotation.x;m.aim=1;
    // 뒤로 돌아온 사람을 알아챈다
    if(G.up&&d<9&&!P.dead&&!blk(V(m.x,m.y+1.5,m.z),pc)){m.al=(m.al||0)+dt;m.yaw=Math.atan2(P.x-m.x,P.z-m.z);if(m.al>1.6){m.al=.6;m.fire=1;A.rifle(6,pan(m.pos()));if(R()<.4)hurt(14)}}m.update(dt,cam);continue}
  const tr=trd(m.x,m.z)<.9?.34:0;
  if(m.edge&&!G.up){// 절벽 끝에서 아래로 쏜다
    m.y=H(m.x,m.z)-.25;m.yaw=Math.atan2(P.x-m.x,P.z-m.z)*.6;m.pit=-.35;m.cd-=dt;if(m.cd<2.2)m.up=1;m.want=m.up>.5?'idle':'crouch';m.aim=lerp(m.aim,m.up>.3?1:0,dt*6);
    if(m.cd<0){if(m.n>0){m.n--;m.cd=rr(.9,1.5)}else{m.n=Math.floor(rr(1,4));m.cd=rr(3,7);m.up=0}
      const a=m.muzzle(),onP=(P.z<-40||P.climb)&&!P.boat&&R()<.55;const e=onP?V(P.x+rr(-1.3,1.3),P.y+rr(.2,1.7),P.z):V(rr(-20,20),1,rr(-92,-30));const q=e.clone().sub(a).normalize();m.fire=1;fx.muzzle(a,q,.9);if(R()<.5)fx.tracer(a,e);A.rifle(Math.max(6,a.distanceTo(cam.position)),pan(a));if(onP){near(e);if(Math.abs(P.x-e.x)<(P.climb?.26:.42)&&(P.climb||P.z>-98&&!blk(a,pc)))hurt(rr(8,14));else if(!P.climb)fx.impact(V(e.x,H(e.x,e.z-.5),e.z-.5))}}m.update(dt,cam);continue}
  m.cd-=dt;m.onP=0;if((m.lk=(m.lk||0)-dt)<0){m.lk=rr(.35,.7);const e=V(m.x,m.y+1.55+tr,m.z);m.see=!P.dead&&d<66&&!blk(e,pc);if(m.see)m.las=[P.x,P.z];m.tg=m.see&&(R()<.65||!m.tg)?P:seen(m,60,men.filter(q=>q.st==='plt'))||(m.see?P:null)}
  const T=m.tg&&!m.tg.dead?m.tg:null;
  if(m.rush){// 증원: 길을 따라 몰려온다
    const nd=nav.get(G.nf,m.x,m.z);if(!(T&&nd<m.stop)&&nd>6&&!(m.hd>0)){const v=nav.dir(G.nf,m.x,m.z);step3(m,m.x+v[0]*3,m.z+v[1]*3,5.1*m.stp,dt);m.up=1;m.aim=lerp(m.aim,0,dt*6);m.port=1;if(T&&R()<dt*.25)m.hd=rr(2.5,5);m.update(dt,cam,1);continue}m.hd-=dt;m.sp=lerp(m.sp,0,dt*8)}
  // 숨었다 일어나 쏜다
  if(m.cd<1.5&&T)m.up=1;const u=m.up>.5;m.want=u&&!(m.rush&&m.id%2)?'idle':'crouch';m.sp=0;m.y=lerp(m.y,H(m.x,m.z)+(u?tr:0),Math.min(1,dt*9));const ty=T?Math.atan2(T.x-m.x,T.z-m.z):m.las?Math.atan2(m.las[0]-m.x,m.las[1]-m.z):.5*Math.sin(m.t*.35+m.px);m.yaw+=wrap(ty-m.yaw)*Math.min(1,dt*5);m.pit=T?Math.atan2((T===P?pc.y:T.y+1)-m.y-1.4,dist(T.x,T.z,m.x,m.z)):0;m.aim=lerp(m.aim,u&&T?1:0,dt*5);m.port=.3;
  if(T===P&&m.see&&u)m.onP=1;
  if(m.cd<0){if(!T){m.cd=rr(.6,2);if(R()<.3)m.up=0;}else if(m.aim>.8){const more=m.n>0;m.n=more?m.n-1:Math.floor(rr(1,4));m.cd=more?rr(1.0,1.7):rr(2.6,5.2);if(!more)later(.5,()=>{if(!m.dead)m.up=0});
      const a=m.muzzle(),dd=a.distanceTo(T===P?pc:T.pos(1)),tp=T===P?pc:T.pos(1.1);let hit=T===P?R()<.34*(P.sp>3?.55:1)*(P.crouch?.72:1)*clamp(26/dd,.45,1.35)/Math.max(1,busy*.45):R()<.10&&alive()>5;const e=hit?tp.clone():V(tp.x+rr(-1.2,1.2),tp.y+rr(-.3,.7),tp.z+rr(-1,1)),q=e.clone().sub(a).normalize();m.fire=1;fx.muzzle(a,q,.9);if(R()<.6)fx.tracer(a,e.clone().addScaledVector(q,hit?0:12));A.rifle(Math.max(5,dd),pan(a));
      if(T===P){near(e);if(hit&&!blk(a,pc))hurt(rr(10,15))}else if(hit&&!blk(a,tp)){fx.blood(tp,q);T.kill(q);UI.hud(G);if(G.t-(G.said.man??-99)>16)say('man',1.8)}
      // 오래 숨어 있으면 수류탄을 던진다
      }}
  if(m.las&&!P.dead&&G.stage>22&&d>9&&d<26&&G.t>G.esc&&P.still>6&&m.vis&&R()<dt*.25){G.esc=G.t+rr(11,18);const a=m.pos(1.7),t=V(P.x+rr(-1.6,1.6),P.y,P.z+rr(-1.6,1.6)),T_=.9+d*.035,v=t.sub(a).divideScalar(T_);v.y+=4.9*T_;throwN(0,a,v,3.6);m.up=1;m.cd=1}
  m.update(dt,cam,1)}}

// ── 쏘기 ──
function shoot(){const P=G.pl;if(P.cd>0||P.rl>0||P.dead||P.climb||vm.th>0||G.stage<1)return;if(P.ammo<=0){A.n(0,.03,'highpass',3000,2500,.2,4);P.cd=.3;reload();return}P.ammo--;P.cd=.92;P.bolt=0;P.bs=0;vm.kv+=1;G.shake=Math.max(G.shake,.22);vm.r=1;A.rifle(0);const o=cam.position.clone(),d=V(0,0,-1).applyQuaternion(cam.quaternion);const sp=P.ads>.7?.0012:.018+P.sp*.004;d.x+=rr(-sp,sp);d.y+=rr(-sp,sp);d.z+=rr(-sp,sp);d.normalize();const mz=V(.62,.057,0).applyQuaternion(vm.gun.quaternion).add(vm.gun.position);fx.muzzle(mz,d,1.0);G.mf=.05;
  let bt=1e9,bm=null;for(const m of foe){if(m.dead||!m.vis)continue;const st=m.mg||m.up>.5&&m.want!=='crouch',hi=st?1.85:1.3;for(let h=m.mg?.9:.2;h<=hi;h+=.17){const c=V(m.x,m.y+h,m.z).sub(o),t=c.dot(d);if(t<0)continue;const e=c.lengthSq()-t*t,r=(touch?.36:.29)+t*.0028;if(e<r*r&&t<bt){bt=t;bm=m}}}
  const far=o.clone().addScaledVector(d,320),w=blk(o,far),lt=w?w.t*320:400;
  if(bm&&(bt<lt+1.2||bm.edge&&!G.up||bm.mg&&bt<lt+7&&w&&!w.land)){const p=o.clone().addScaledVector(d,bt);fx.blood(p,d);const mg=bm.mg;killMan(bm,d);G.kills++;UI.hit();A.n(0,.05,'highpass',3000,2500,.4,4);later(.05,()=>A.n(0,.05,'highpass',3600,3000,.3,4));if(mg&&mg.hp<=0)say('mg1',2.4);else if(mg)once('sup')}
  else if(w){const p=w.p;if(w.land)p.y=H(p.x,p.z);if(w.c&&/hedge|gun/.test(w.c.k))fx.spark(p);else fx.impact(p)}
  for(const g of mgs)if(g.on&&bm!==g.man){const c=g.muzzle.clone().sub(o),t=c.dot(d);if(t>0&&t<lt+8&&c.lengthSq()-t*t<4){g.sup=Math.max(g.sup,2.6);once('sup')}}for(const m of foe)if(!m.dead&&m!==bm&&m.vis&&!m.mg){const c=V(m.x,m.y+1.2,m.z).sub(o),t=c.dot(d);if(t>0&&c.lengthSq()-t*t<1.4&&R()<.6){m.up=0;m.cd=Math.max(m.cd,rr(1.6,2.6))}}UI.hud(G)}
export function reload(){const P=G.pl;if(P.rl>0||P.ammo>=MAG||P.dead||P.climb||vm.th>0)return;P.rl=2.3;A.bolt();later(1.3,()=>A.n(0,.1,'bandpass',1800,1100,.35,3));later(1.75,()=>A.bolt());UI.hud(G)}

// ── 나 ──
function push(nx,nz,P){const cl=!P.top;for(const c of cov){if(cl?c.z<-118:c.z>-116)continue;const ex=nx-c.x,ez=nz-c.z,e=Math.hypot(ex,ez),r=c.r*(c.k==='gun'||c.k==='ring'||c.k==='tree'||c.k==='bag'?1:.8)+.28;if(e<r&&e>.001&&P.y<H(c.x,c.z)+c.h-.3+(c.y?9:0)){nx=c.x+ex/e*r;nz=c.z+ez/e*r}}
  if(!cl)for(const b of BX){if(b[6]===1||P.y+1.4<b[4]||P.y+.5>b[5])continue;const m=.3,a=nx-b[0]+m,c=b[1]+m-nx,d=nz-b[2]+m,f=b[3]+m-nz;if(a>0&&c>0&&d>0&&f>0){const k=Math.min(a,c,d,f);if(k===a)nx-=a;else if(k===c)nx+=c;else if(k===d)nz-=d;else nz+=f}}return [nx,nz]}
function player(dt){const P=G.pl,k=G.key,b=P.boat;if(k.yl||k.yr||k.pu||k.pd){G.lk=Math.min(1,(G.lk||0)+dt*2.2);const s=lerp(.5,2.3,G.lk)*UI.sens*(P.ads>.5?.45:1)*dt;P.yaw+=((k.yl?1:0)-(k.yr?1:0))*s;P.pitch=clamp(P.pitch+((k.pu?1:0)-(k.pd?1:0))*s*.6,-1.35,1.35)}else G.lk=0;
  const go=(k.w?1:0)-(k.s?1:0)+(k.jy||0),st=(k.d?1:0)-(k.a?1:0)+(k.jx||0);const q=Math.min(1,Math.hypot(go,st)),spr=(k.run||k.jr)&&go>.5&&!k.ads&&!k.fire&&!P.crouch;
  if(P.climb){climb(dt,go);view(dt);return}
  const wade=P.z>-1&&!b;let mv=(P.crouch?2.2:spr?6.3:4.4)*(k.ads?.55:1)*(wade?.62:1)*q*(G.hold>0?.2:1);if(P.dead||G.ending)mv=0;P.sp=lerp(P.sp,mv,1-Math.exp(-dt*9));P.spr=lerp(P.spr,spr&&P.sp>4.6?1:0,1-Math.exp(-dt*9));P.still=P.sp>1?0:(P.still||0)+dt;
  if(q>.05&&!P.dead){const a=Math.atan2(st,go);P.vx=-Math.sin(P.yaw-a);P.vz=-Math.cos(P.yaw-a)}let nx=P.x+(P.vx||0)*P.sp*dt,nz=P.z+(P.vz||0)*P.sp*dt;
  if(b){nz+=b.dz||0;const lx=nx-b.x,lz=nz-b.z;nx=b.x+clamp(lx,-1.2,1.2);if(!b.open)nz=b.z+clamp(lz,-1.0,3);else nz=b.z+Math.min(lz,3.2);const L=nz-b.z;P.y=b.y+.28-(L<-5.15?(-5.15-L)*.42:0);if(L<-6.8||P.y<H(nx,nz))P.boat=null}
  else{[nx,nz]=push(nx,nz,P);if(!P.top){nx=clamp(nx,-46,46);nz=clamp(nz,footZ(nx)+.1,5)}else{nx=clamp(nx,-46.5,46.5);nz=clamp(nz,-264.5,topZ(nx)+.15)}const g=H(nx,nz);P.y=g>P.y?lerp(P.y,g,Math.min(1,dt*13)):Math.max(g,P.y-dt*9)}
  P.x=nx;P.z=nz;P.bob+=P.sp*dt*(P.spr>.5?1.28:1.55);const ph=Math.floor(P.bob/Math.PI);if(ph!==P.bp&&P.sp>1){P.bp=ph;A.step(P.z>-1.5&&!b,P.top);if(P.z>-1.5&&!b)fx.splash(V(P.x+(P.vx||0)*.6,.0,P.z+(P.vz||0)*.6),.45)}
  P.low=P.z<-144&&P.z>-157&&Math.abs(P.x)<3.2?1:0;
  P.ads=lerp(P.ads,(k.ads&&P.rl<=0&&!P.dead&&P.spr<.4&&vm.th<=0&&!(G.hold>0))?1:0,1-Math.exp(-dt*11));P.eye=lerp(P.eye,P.dead?.25:P.crouch?1.02:1.66,1-Math.exp(-dt*8));
  P.cd-=dt;if(P.bolt<1&&P.cd<.70){if(!P.bs){P.bs=1;A.bolt()}P.bolt=Math.min(1,P.bolt+dt/.62)}if(P.rl>0){P.rl-=dt;if(P.rl<=0){P.ammo=MAG;UI.hud(G)}}if(k.fire)shoot();
  if(vm.th>0){vm.th-=dt;vm.tk+=dt;if(vm.tk>.52&&!vm.rel){vm.rel=1;const d=V(0,0,-1).applyQuaternion(cam.quaternion);throwN(1,vm.gn.position.clone(),d.multiplyScalar(15.5).add(V((P.vx||0)*P.sp*.5,3.2,(P.vz||0)*P.sp*.5)),3.0)}if(vm.th<=0)vm.rel=0}
  camera(dt,st,b);view(dt)}
function camera(dt,st,b){const P=G.pl;P.sup=Math.max(0,P.sup-dt*.42);P.ht-=dt;if(P.ht<0&&P.hp<100&&!P.dead)P.hp=Math.min(100,P.hp+dt*24);if(P.hp<45&&!P.dead){G.hb=(G.hb||0)-dt;if(G.hb<0){G.hb=.85;A.heart()}}
  const sh=G.shake*G.shake,t=G.t;G.shake=Math.max(0,G.shake-dt*1.5);const am=(P.spr>.5?.055:.026)*clamp(P.sp/4,0,1.2)*(1-P.ads*.75);const rl=b?b.roll:0;cam.position.set(P.x+Math.cos(P.bob)*am*.8,P.y+P.eye+Math.abs(Math.sin(P.bob))*am*1.3-am+Math.sin(t*1.4)*.004,P.z);
  cam.rotation.set(P.pitch+(noise(t*17,1)-.5)*sh*.10+vm.r*.012*(1-P.ads*.4)+(b?b.pit:0)+Math.sin(P.bob*2)*am*.10,P.yaw+(noise(t*17,9)-.5)*sh*.09,(noise(t*14,5)-.5)*sh*.10+rl*.8+Math.cos(P.bob)*am*.16-st*.012*P.sp/4+(P.dead?1.1*ss(0,.7,2.4-G.over):0),'YXZ');
  cam.fov=lerp(G.fov,G.fov*.60,P.ads)+P.spr*4;cam.updateProjectionMatrix();cam.updateMatrixWorld()}
// 밧줄 타기: 앞으로 밀면 오르고 뒤로 밀면 내려간다
function climb(dt,go){const P=G.pl,r=P.climb,top=r.y1-.55;P.sp=0;P.ads=lerp(P.ads,0,dt*10);P.crouch=0;P.spr=0;const s=clamp(go,-1,1)*(G.key.run||G.key.jr?2.5:2.05);P.cv=lerp(P.cv||0,s,1-Math.exp(-dt*7));P.cp=(P.cp||0)+P.cv*dt*2.1;const y=P.y+P.cv*dt*(.75+.5*Math.abs(Math.sin(P.cp)));P.y=Math.max(r.y0,y);const pg=Math.floor(P.cp/Math.PI);if(pg!==P.pg){P.pg=pg;A.grip();for(let i=0;i<3;i++)fx.add({p:V(P.x+rr(-.5,.5),P.y+rr(.3,2.2),faceZ(P.x,P.y+1)+.3),v:V(rr(-.3,.3),rr(-.5,.3),rr(.4,1.2)),g:7,drag:.4,life:rr(.5,1),s0:.03,s1:rr(.12,.3),k:2,col:[.30,.25,.17],a:.7})}
  P.z=lerp(P.z,Math.max(faceZ(P.x,P.y+.4),faceZ(P.x,P.y+1.5))+.66,Math.min(1,dt*7));P.x=lerp(P.x,r.x+.06,dt*6);P.eye=lerp(P.eye,1.5,dt*8);if(Math.abs(wrap(P.yaw))>1.35)P.yaw=clamp(wrap(P.yaw),-1.35,1.35);
  if((G.nd=(G.nd??2.2)-dt)<0&&P.y<r.y1-6&&P.y>r.y0+2.5){G.nd=rr(2.6,4.6);const s_=R()<.5?-1:1,x=P.x+s_*rr(2.6,6),y1=r.y1+.3;throwN(0,V(x,y1,topZ(x)+1.6),V(rr(-.5,.5),.5,rr(2.6,4.2)),rr(1.5,2.2))}
  if(P.y>=top){P.y=top;P.man=(P.man||0)+dt/.75;const m=ss(0,1,P.man);P.z=lerp(faceZ(P.x,top+1)+.66,topZ(P.x)-.4,m);P.y=lerp(top,H(P.x,topZ(P.x)-.4),Math.min(1,m*1.3));if(P.man>=1){P.climb=0;P.top=1;P.man=0;P.gr=4;P.y=H(P.x,P.z);G.calm=G.t+1.5;stage(23);say('top',3)}}else P.man=0;
  camera(dt,0,null);cam.position.y+=Math.sin(P.cp*2)*.035;cam.rotation.z+=Math.sin(P.cp)*.028;cam.updateMatrixWorld()}
const HP=V(.140,-.128,-.72),AP=V(0,-.0745,-.47);
function view(dt){const P=G.pl,g=vm;g.kv-=(g.k*210+g.kv*19)*dt;g.k+=g.kv*dt*7.5;g.r=Math.max(0,g.r-dt*5);const a=P.ads*P.ads*(3-2*P.ads),t=G.t;const am=clamp(P.sp/4.2,0,1.3)*(1-a*.9);
  const th=g.th>0?ss(0,.16,g.tk)*ss(0,.22,g.th):0;g.dn=lerp(g.dn||0,G.hold>0||G.actT>0||P.climb||G.ending?1:0,1-Math.exp(-dt*9));const dw=Math.max(g.dn,th*.9);
  const lx=clamp(((P.yaw-(g.ly??P.yaw))/Math.max(dt,.001)),-6,6),lp=clamp((P.pitch-(g.lp??P.pitch))/Math.max(dt,.001),-6,6);g.ly=P.yaw;g.lp=P.pitch;g.sw.x=lerp(g.sw.x,lx*.010,1-Math.exp(-dt*9));g.sw.y=lerp(g.sw.y,lp*.008,1-Math.exp(-dt*9));
  const sp=P.spr,rl=P.rl>0?ss(.06,.36,2.3-P.rl)*ss(0,.35,P.rl):0,bl=P.bolt<1?Math.sin(P.bolt*Math.PI):0;const p=HP.clone().lerp(AP,a);p.x+=g.sw.x*(1-a*.7)+Math.cos(P.bob)*.013*am+sp*-.02-rl*.03-th*.20;p.y+=-g.sw.y*(1-a*.7)-Math.abs(Math.sin(P.bob))*.014*am+Math.sin(t*1.5)*.0022*(1-a*.7)-sp*.025-rl*.05+(P.dead?-.5:0)-bl*(.012+.055*a)-P.crouch*.008-g.dn*.5-th*.10;p.z+=g.k*.42-bl*.07*a+sp*.09+rl*.04;
  const e=new THREE.Euler(g.k*.75*(1-a*.55)+g.sw.y*1.6-sp*.10+Math.sin(P.bob*2)*.02*sp+rl*.30+bl*.02-dw*.35,g.sw.x*2.2+sp*.14+Math.cos(P.bob)*.05*sp+rl*.28+th*.35,-g.sw.x*2.4+Math.cos(P.bob)*.018*am+rl*-.55+sp*-.15-bl*.10*(1-a*.6),'YXZ');
  const q=cam.quaternion.clone().multiply(new THREE.Quaternion().setFromEuler(e)),yq=new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI/2);g.gun.quaternion.copy(q).multiply(yq);g.gun.position.copy(p).applyQuaternion(cam.quaternion).add(cam.position);g.gun.visible=g.dn<.97;
  const bz=P.rl>0?1:P.bolt<1?ss(.12,.42,P.bolt)*(1-ss(.52,.80,P.bolt)):0,br=P.rl>0?1:P.bolt<1?ss(0,.13,P.bolt)*(1-ss(.82,.97,P.bolt)):0;g.bolt.position.set(-.237-bz*.085,.0507,0);g.ba.rotation.x=-br*1.25;
  g.gun.updateMatrixWorld(true);const Gq=g.gun.quaternion,gx=V(1,0,0).applyQuaternion(Gq),gy=V(0,1,0).applyQuaternion(Gq),gz=V(0,0,1).applyQuaternion(Gq),at=(x,y,z)=>g.gun.position.clone().addScaledVector(gx,x).addScaledVector(gy,y).addScaledVector(gz,z);
  g.g.quaternion.copy(cam.quaternion).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),Math.PI-.6));const o=V(.03+.02*a,-1.64+.03*(1-a),-.16).applyQuaternion(cam.quaternion).add(cam.position);g.g.position.copy(o);g.g.updateMatrixWorld(true);
  const dn=V(0,-1,0).applyQuaternion(cam.quaternion),rt=V(1,0,0).applyQuaternion(cam.quaternion),fw=V(0,0,-1).applyQuaternion(cam.quaternion),C=(x,y,z)=>V(x,y,z).applyQuaternion(cam.quaternion).add(cam.position);g.gn.visible=false;
  {const f=1-Math.exp(-dt*14),hr0=P.bolt<1?ss(0,.10,P.bolt)*(1-ss(.86,1,P.bolt)):0,m0=Math.max(hr0,rl*.9,g.rel?th:0),gp=P.climb?'fist':th>0&&!g.rel?'nade':g.r>.45?'pull':'trig';g.o.fing('R',gp,m0>0?1:f);if(m0>0&&gp!=='nade'&&gp!=='fist')g.o.fing('R','bolt',ss(.02,.25,m0));g.o.fing('L',P.climb?'fist':'cup',f)}
  if(P.climb){// 번갈아 밧줄을 잡는 손
    const U_=V(0,1,0),rx=P.climb.x,c=P.cp,ha=s=>{const w=c+(s>0?0:Math.PI),f=((w/(2*Math.PI))%1+1)%1,u=f<.35?ss(0,.35,f):1-(f-.35)/.65,y=cam.position.y-.30+u*.42,pull=f<.35?Math.sin(f/.35*Math.PI)*.07:0;return V(rx+s*.018,y,faceZ(rx,y)+.34+pull+.03)};const Rh=ha(1),Lh=ha(-1),cl=p=>{const d=p.clone().sub(cam.position);const L=d.length();if(L>.62)p.copy(cam.position).addScaledVector(d,.62/L);return p};
    const ww=V(1,0,0);ik(g.b.R_UpperArm,g.b.R_Forearm,g.b.R_Hand,cl(Rh),dn.clone().addScaledVector(rt,.9),kit.handQ('R',U_.clone().multiplyScalar(.75).add(V(-.35,0,-.5)),V(-1,0,-.25)));ik(g.b.L_UpperArm,g.b.L_Forearm,g.b.L_Hand,cl(Lh),dn.clone().addScaledVector(rt,-.9),kit.handQ('L',U_.clone().multiplyScalar(.75).add(V(.35,0,-.5)),V(1,0,-.25)));return}
  const hr=P.bolt<1?ss(0,.10,P.bolt)*(1-ss(.86,1,P.bolt)):0,rh=P.rl>0?rl:0;const T=gripT(kit,g.gun.position,gx,gy,gz);window.__GT=GT;const mR=Math.max(hr,rh*.9),arc=Math.sin(mR*Math.PI),RT=T.R.p.lerp(at(-.30-bz*.085,.055+br*.05,.085),mR).addScaledVector(gz,.085*arc+.010*mR+.03*Math.sin(Math.PI*Math.min(1,mR*3))).addScaledVector(gy,.06*arc+.004*mR-.055*Math.sin(Math.PI*Math.min(1,mR*3))).add(V(0,rh*Math.sin(t*9)*.02,0)),LT=T.L.p;
  let RQ=T.R.q.slerp(kit.handQ('R',gx.clone().addScaledVector(gy,.05).addScaledVector(gz,-.18),gz.clone().negate().addScaledVector(gy,-.65)),Math.max(hr,rh*.9));
  if(th>0){const k=g.tk,w=ss(.14,.34,k)*(1-ss(.44,.60,k)),f=ss(.42,.58,k);const c=C(.24+.10*w-.12*f,-.20+.34*w+.16*f,-.40+.28*w-.24*f);RT.lerp(c,th);if(g.rel){const e2=Math.sin(Math.PI*Math.min(1,th*1.5));RT.addScaledVector(gy,-.07*e2).addScaledVector(gz,.05*e2)}RQ.slerp(kit.handQ('R',fw.clone().multiplyScalar(.35).add(V(0,1,0)),fw.clone().addScaledVector(rt,-.5)),th);if(!g.rel){g.gn.visible=true}}
  ik(g.b.R_UpperArm,g.b.R_Forearm,g.b.R_Hand,RT,dn.clone().addScaledVector(rt,.7),RQ);if(g.gn.visible){g.b.R_Hand.updateWorldMatrix(true,false);const m=g.b.R_Hand.matrixWorld,hp=V().setFromMatrixPosition(m);g.gn.position.copy(hp).addScaledVector(fw,.055).add(V(0,.075,0).applyQuaternion(cam.quaternion)).addScaledVector(rt,-.035);g.gn.quaternion.copy(cam.quaternion)}
  ik(g.b.L_UpperArm,g.b.L_Forearm,g.b.L_Hand,LT,dn.clone().addScaledVector(rt,-.55),T.L.q)
  // 손가락을 총에 닿을 때까지 굽혀 쥔 모양을 맞춘다(한 번)
  if(!g.fit&&G.t>.4&&P.ads<.05&&P.rl<=0&&P.bolt>=1&&th<=0&&!(g.dn>.02)){g.fit=1;if(!Qs.has('nofit')){g.gun.updateMatrixWorld(true);g.g.updateMatrixWorld(true);G.fitL=fitGrip(kit,g.o,[g.gun],'L','cup',[1,2,3,4])}}}

// ── 배 ──
function boatsStep(dt){boats.forEach((b,i)=>U.uB.value[i]?.set(b.x,b.z,b.yaw));for(const b of boats){const z=b.z;if(b.z>b.z1){const nr=clamp((b.z-b.z1)/9,.18,1);b.z-=b.sp*nr*dt;if(b.z<=b.z1+.02)b.z=b.z1}else if(!b.stop)b.stop=G.t;b.dz=b.z-z;const mv=b.z>b.z1+1?1:.25;const t=G.t;const h0=wh(b.x,b.z-4,t),h1=wh(b.x,b.z+4,t);b.pit=lerp(b.pit||0,clamp((h0-h1)*.11,-.05,.05)*mv*1.2+.012*mv,dt*3);b.roll=lerp(b.roll||0,Math.sin(t*1.1+b.x)*.035*mv,dt*2);const gr=H(b.x,b.z-4)+.12;b.y=Math.max((h0+h1)*.5*(.3+.7*mv)-.18,gr-.10);b.g.position.set(b.x,b.y,b.z);b.g.rotation.set(b.pit*.6,b.yaw,b.roll,'YXZ');
    if(b.stop&&G.t-b.stop>.5){if(!b.ro){b.ro=1;if(b.me){A.ramp();say('ramp',2.4)}}b.ramp=Math.min(1,b.ramp+dt*1.15);if(b.ramp>=1&&!b.open){b.open=1;for(let i=0;i<8;i++)fx.splash(V(b.x+rr(-1.3,1.3),0,b.z-6.6),1.0);if(b.me){G.shake=.5;stage(21);G.cp={stage:21,x:0,z:1.5}}}}b.g.userData.ramp.rotation.x=-(b.ramp*b.ramp)*1.98;
    if(b.z>b.z1+1){if(R()<dt*16)fx.splash(V(b.x+(R()<.5?-1.75:1.75),b.y+.2,b.z-4.6+rr(0,1.5)),.7);if(b.me&&R()<dt*3.2)for(let i=0;i<3;i++)fx.add({p:V(b.x+rr(-1.5,1.5),b.y+1.9,b.z-5.4),v:V(rr(-.5,.5),rr(1.6,3.4),rr(2,4.5)),g:8,life:.7,s0:.08,s1:.45,k:2,col:[.62,.66,.67],a:.6,drag:.4})}}
  if(A.eng)A.eng.gain.value=boats[0].z>boats[0].z1+1?.11:G.up?0:.04;if(A.sea)A.sea.gain.value=G.up?.03:.10}

// ── 임무 ──
const BAT=[0,-150.5];
function mission(dt){const P=G.pl;let mk=null,act='',need=0;
  if(G.stage===21){const tx=P.x>24?41:0;mk=[tx,footZ(tx)+1,6];if(P.z<footZ(P.x)+5){P.gr=4;stage(22);say('base',3)}}
  if(G.stage===22&&!P.climb){if(G.hk===null){const tx=P.x>22?41:0;mk=[tx,footZ(tx),H(tx,footZ(tx))+1.5];if(P.z<footZ(P.x)+3.2&&!nearRope(P.x)){act='hook';need=.5}}else{const r=G.hk;mk=[r.x,footZ(r.x),r.y0+1.5];if(!r.fly&&dist(P.x,P.z,r.x,footZ(r.x))<2)act='rope'}}
  if(G.stage===23){mk=[...BAT,H(0,-150)+2.2];if(Math.abs(P.x)<4.2&&P.z<-144.6&&P.z>-157.5||dist(P.x,P.z,0,-157)<2.4){stage(24);say('empty',4)}}
  if(G.stage===24){const L=guns.filter(g=>!g.hit).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z))[0];if(L){mk=[L.x,L.z,H(L.x,L.z)+3];if(dist(L.x,L.z,P.x,P.z)<3.6){act='therm';need=2;G.q=L}}
    if(guns[0].hit+guns[1].hit===1&&(G.rs-=dt)<=0){const n=G.rs0?1:5;if(!G.rs0){G.rs0=1;say('rush',3.4)}G.rs=13;if(foe.filter(m=>m.rush&&!m.dead).length<8)for(let i=0;i<n;i++)rush(i)}}
  if(G.stage===25&&!G.ending){mk=[0,-141.5,H(0,-141.5)+2];if(dist(P.x,P.z,0,-141.5)<3.4||Math.abs(P.x)<4.2&&P.z<-144.6&&P.z>-157.5){act='flare';need=1.4}}
  if(G.stage>22&&!act)for(const g of mgs)if(g.on&&dist(P.x,P.z,g.x,g.z)<2.5&&P.z<g.z){act='nest';need=.9;G.q=g}
  G.act=act;G.mkp=mk;const on=act&&G.key.e&&!P.dead;
  if(on){G.hold+=dt;if(act==='therm'&&R()<dt*20)fx.spark(G.q.breech);if(G.hold>=need){G.hold=0;G.key.e=0;G.actT=.25;
      if(act==='hook'){const r=mkRope(clamp(P.x,-44,44),1);G.hk=r;A.rope();fx.muzzle(V(P.x+.4,P.y+.5,P.z-.8),V(0,.95,-.2),1.6);G.shake=.35;P.yaw=0}
      if(act==='rope'){P.climb=G.hk;P.cp=0;P.cv=0;P.man=0;P.yaw=0;P.pitch=.35;G.key.ads=0;G.nd=2.5;crew()}
      if(act==='therm'){const g=G.q;g.hit=1;g.U.k.value=1;fx.bomb(g.mid.clone(),.7);A.boom(3,0);A.hiss();G.shake=.9;G.lt=.15;G.lp=g.mid;if(guns[0].hit&&guns[1].hit){stage(25);say('g2',3.4)}else{G.rs=3.4;say('g1',3);UI.hud(G)}}
      if(act==='nest'){G.q.hp=1;killMan(G.q.man,null,.5);G.kills++;A.hit(.9);say('mg1',2.4)}
      if(act==='flare'){A.flare();G.flare={p:V(P.x,P.y+1.6,P.z-1),v:V(.6,34,2),t:0};G.ending=6}}}
  else G.hold=Math.max(0,G.hold-dt*3);
  UI.act(act,need>.6?G.hold/need:0);
  if(G.flare){const f=G.flare;f.t+=dt;f.v.y-=(f.t<1.7?15:f.v.y>-2?15:0)*dt;f.v.multiplyScalar(Math.exp(-dt*.25));if(f.v.y<-2)f.v.y=-2;f.p.addScaledVector(f.v,dt);for(let i=0;i<2;i++)fx.add({p:f.p.clone(),v:V(rr(-1,1),rr(-1,0),rr(-1,1)),life:rr(.2,.5),s0:.5,s1:.05,k:3,add:1,col:[1.5,9,3],a:1,fin:.01});fx.add({p:f.p.clone(),v:V(0,.2,0),life:rr(3,5),s0:.25,s1:rr(1,2.2),k:R()<.5?0:1,col:[.5,.56,.5],a:.5});G.lt=.02;G.lp=f.p.clone()}
  if(!G.ending&&G.stage>20&&!P.dead&&!P.climb&&!foes()){G.wipe=1;G.ending=2.5}
  if(G.ending&&!G.win){G.ending-=dt;if(G.ending<=.05){G.win=1;finish(0)}}}
const nearRope=x=>ropes.slice(0,6).some(r=>Math.abs(r.x-x)<1);
// 함께 오를 일곱 명을 밧줄에 붙인다
function crew(){const P=G.pl,L=men.filter(m=>m.mine&&!m.dead&&(m.st==='line'||m.st==='run'||m.st==='cov')).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z)).slice(0,7),rs=ropes.slice(0,6).sort((a,b)=>Math.abs(a.x-P.x)-Math.abs(b.x-P.x)).slice(0,4);L.forEach((m,i)=>{const r=rs[i%rs.length];m.rope=r;m.rd=Math.floor(i/rs.length)*3.4+rr(0,1.2);if(dist(m.x,m.z,r.x,footZ(r.x))>14||m.st!=='line'){m.x=r.x+rr(-2,2);m.z=footZ(r.x)+rr(1.2,3);m.y=H(m.x,m.z)}m.st='line';m.cd=9;m.goal=null})}
function rush(i){let m=foe.find(q=>q.dead&&!q.mg&&!q.prop&&!q.edge&&q.slp&&dist(q.x,q.z,G.pl.x,G.pl.z)>16);if(!m)return;const [x,z]=i%2?[-33+rr(-1.5,1.5),-264+rr(0,1)]:[32.5+rr(-1,1),-213+rr(-1,1)];m.revive({st:'foe',x,z,rush:1,up:1,cd:rr(.5,2),stop:rr(9,20),hd:0,las:null,tg:null,slp:0,id:i,stp:rr(.95,1.1)});G.ft++;UI.hud(G)}
function finish(lost){G.ph='end';G.lost=lost;const P=G.pl;UI.end(lost,{clock:G.clock,alive:lost?0:alive()+1,tot:TOT,deaths:G.deaths,wipe:G.wipe})}
// 쓰러지면 남은 동료 한 명이 이어받는다
export function revive(){const P=G.pl,L=men.filter(m=>m.mine&&!m.dead).sort((a,b)=>dist(a.x,a.z,P.x,P.z)-dist(b.x,b.z,P.x,P.z)),m=L[0];if(m){m.dead=1;m.gone=1;m.mine=1;m.st='res';m.show(false)}const c=G.cp||{stage:21,x:0,z:1.5};let n=c;if(c.stage===22)n={...c,x:clamp(c.x,-44,44)};
  Object.assign(P,{x:n.x,z:n.z,hp:100,dead:0,sup:0,ammo:MAG,gr:Math.max(P.gr,2),rl:0,bolt:1,cd:0,crouch:c.stage>22?1:0,ads:0,climb:0,sp:0,ht:0,boat:null,top:c.stage>22?1:0,pitch:0,yaw:c.stage===25?0:0});P.y=H(P.x,P.z);if(c.stage===25)P.yaw=Math.PI;G.stage=c.stage;G.shake=0;G.calm=G.t+3.5;for(const e of foe)if(!e.dead){e.up=0;e.cd=Math.max(e.cd,rr(2,4));e.tg=null}for(const q of nades.splice(0))scene.remove(q.m);zone();G.ph='play';UI.play()}
function waves(dt){const P=G.pl;G.wv-=dt;if(G.wv>0||P.boat||G.up||P.z>-6||P.z<-90)return;G.wv=rr(.18,.5);const old=men.filter(m=>!m.mine&&(m.dead&&m.dt>2||m.st==='res'||m.st==='line'||m.st==='dead'||m.st==='cov')&&(m.z>P.z+3||m.z<P.z-55&&m.st==='line'));if(old.length){const m=old[Math.floor(R()*old.length)],sd=R()<.5?-1:1;const dz=rr(0,13);m.revive({x:clamp(P.x+sd*(4.5+dz*1.2+rr(0,5)),-44,44),z:Math.min(P.z-dz,-2),yaw:Math.PI,stp:rr(1.12,1.28),slp:0});m.show(true)}}

// ── 한 걸음 ──
function step(dt){G.t+=dt;G.clock+=dt;U.uT.value=G.t;for(let i=Tm.length-1;i>=0;i--){Tm[i][0]-=dt;if(Tm[i][0]<=0){const f=Tm[i][1];Tm.splice(i,1);f()}}const P=G.pl;
  G.fph-=dt;if(G.fph<=0){G.fire=!G.fire;G.fph=G.fire?rr(4,5.4):rr(2.6,3.4);if(!G.fire&&G.stage===21&&P.z<-4&&G.t-(G.said.go??-99)>12&&mgs.some(g=>g.k==='bk'&&g.on))say('go',1.8)}
  if(P.z<-100||P.climb){G.nt=(G.nt||0)-dt;if(G.nt<0){G.nt=.9;G.nf=nav.field(P.x,Math.min(P.z,topZ(P.x)-.8))}}
  boatsStep(dt);if(G.auto)G.auto(dt);player(dt);zone();friends(dt);enemies(dt);for(const g of mgs)mgFire(g,dt);nadeStep(dt);amb(dt);waves(dt);
  G.actT=Math.max(0,G.actT-dt);for(const r of ropes)if(r.fly){r.fly-=dt;const u=1-Math.max(0,r.fly)/.85,a=V(r.x+.4,r.y0+.5,footZ(r.x)+1.4),b=V(r.x,r.y1+.1,topZ(r.x)-1),p=a.clone().lerp(b,u);p.y+=Math.sin(u*Math.PI)*7;p.z+=Math.sin(u*Math.PI)*2.5;r.g.position.copy(p);if(R()<.9)fx.add({p:p.clone(),v:V(0,-.5,.3),life:rr(.5,1.1),s0:.08,s1:.5,k:0,col:[.6,.6,.58],a:.5});if(r.fl)scene.remove(r.fl);if(r.fly<=0){r.fly=0;r.fl=null;r.m.visible=true;r.g.position.set(r.x,r.y1+.12,topZ(r.x)-1);A.clang();say(r.x>28?'side':'hook',2.6)}else{const q=[];for(let i=0;i<=10;i++){const t=i/10;q.push(a.clone().lerp(p,t).add(V(Math.sin(t*9+G.t*20)*.15*(1-t)*t*4,-Math.sin(t*Math.PI)*1.2*(1-u*.6),0)))}r.fl=LD.ropeMesh(q);scene.add(r.fl)}}
  G.shell-=dt;if(G.shell<0&&!P.climb){const b=P.boat&&!P.boat.open;G.shell=b?rr(1.1,2.4):G.up?rr(3.5,8):rr(1.2,3.0);let x,z;if(b){x=P.x+(R()<.5?-1:1)*rr(6,22);z=P.z-rr(4,34)}else if(G.up){const a=R()*6.28,r=rr(16,46);x=clamp(P.x+Math.cos(a)*r,-60,60);z=clamp(P.z+Math.sin(a)*r,-262,-122)}else{do{x=P.x+rr(-24,24);z=P.z-rr(-2,40)}while(dist(x,z,P.x,P.z)<7.5);z=Math.max(z,-101)}if(!G.ending){A.n(0,.7,'bandpass',2400,700,.10,8,clamp((x-P.x)/20,-1,1));const q=G.up;later(.65,()=>{if(q===G.up)bomb(x,z,rr(.8,1.25))})}}
  if(R()<dt*.22)A.far();
  mission(dt);
  G.mf=Math.max(0,G.mf-dt);G.lt=Math.max(0,G.lt-dt);if(!G.pt){G.pt=new THREE.PointLight(0xffa95a,0,40,1.6);scene.add(G.pt)}if(G.mf>0){G.pt.color.set(0xffa95a);G.pt.position.copy(vm.gun.position).add(V(0,.1,-.8).applyQuaternion(cam.quaternion));G.pt.intensity=14}else if(G.lt>0){G.pt.color.set(G.flare?0x7dff9a:0xffa95a);G.pt.position.copy(G.lp).add(V(0,1.5,0));G.pt.intensity=G.flare?500:900*G.lt}else G.pt.intensity=0;
  light();fx.step(dt,cam);
  if(P.dead){G.over-=dt;if(G.over<=0&&G.ph==='play'){if(!alive())finish(1);else{G.ph='dead';UI.dead(alive())}}}
  if((G.hc=(G.hc||0)-dt)<0){G.hc=.25;const pc=chest();let thr=0;for(const g of mgs)if(g.on&&(g.k==='nest'?P.top&&dist(P.x,P.z,g.x,g.z)<72:P.z>-95&&!P.boat)){thr=Math.max(thr,1);if(!blk(g.muzzle,pc,1))thr=2}for(const m of foe)if(m.see&&!m.dead&&G.up)thr=2;UI.cov(P.boat||P.climb?0:thr,P.crouch)}
  UI.tick(G,dt,cam)}
function light(){const P=G.pl;const c=V(P.x,P.y,P.z-13*Math.cos(P.yaw)*(G.up?1:1));if(G.up)c.x-=13*Math.sin(P.yaw);else c.z=P.z-13;const s=68/Q.sh;c.x=Math.round(c.x/s)*s;c.z=Math.round(c.z/s)*s;c.y=Math.round(c.y/s)*s;sun.target.position.copy(c);sun.position.copy(c).addScaledVector(G.sd,80);G.sky.position.set(cam.position.x,cam.position.y*.9,cam.position.z)}
function render(){const P=G.pl;post.render(scene,fx,cam,{T:G.t%10,ads:P.ads,hurt:clamp((70-P.hp)/70,0,1),sup:P.sup,exp_:P.low?1.7:1.22,fl:0})}
let last=0,fa=0,fn=0;function loop(n){requestAnimationFrame(loop);if(G.hold_)return;let dt=clamp((n-last)/1000,0,.05);last=n;if(G.ph==='pause'||document.hidden)return;if(G.ph==='play')step(dt);else if(G.ph==='menu'){G.t+=dt;U.uT.value=G.t;const z=boats.map(b=>b.z);boatsStep(dt);boats.forEach((b,i)=>b.z=z[i]);player(dt);friends(dt);fx.step(dt,cam);light()}else{G.t+=dt;U.uT.value=G.t;fx.step(dt,cam);amb(dt)}render();
  fa+=dt;fn++;if(fa>2.5&&G.ph==='play'){const f=fn/fa;if(f<34&&Q.pr>.6){Q.pr=Math.max(.6,Math.min(Q.pr,devicePixelRatio)*.8);if(Q.pr<.8)Q.ao=0;size()}fa=fn=0}}
window.__g={G,step,render,begin,setup,bomb,reload,toss,revive,stage,rush,blk,chest,crew,mkRope,topZ,footZ,faceZ,foes,alive,get men(){return men},get foe(){return foe},get boats(){return boats},get cam(){return cam},get scene(){return scene},get vm(){return vm},get mgs(){return mgs},get guns(){return guns},get nav(){return nav},get ren(){return ren},get ropes(){return ropes},get nades(){return nades},cov,BX,V,H,size,Q,UI,A,fx:()=>fx};
UI.init({G,begin,revive,reload,toss,touch,A});
load().catch(e=>{console.error(e);UI.fail(e)});
