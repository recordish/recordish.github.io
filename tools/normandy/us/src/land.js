// 절벽과 그 위: 바위 면, 포대, 참호, 모래주머니 진지, 생울타리, 과수원, 숨긴 대포
import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import {V,R,rr,clamp,lerp,ss,noise,fbm,H,N,TEX,std,gray,merge,bx,boxUV,face,foot,pads,padY,TR,trd,craters,NOISE} from './world.js';
import {join} from './tank.js';
const E=(x,y,z,o)=>new THREE.Euler(x,y,z,o),Qe=(x,y,z,o)=>new THREE.Quaternion().setFromEuler(E(x,y,z,o)),M4=(p,q,s=1)=>new THREE.Matrix4().compose(p,q,typeof s==='number'?V(s,s,s):s);
const at=(g,p,r=[0,0,0],s=1)=>{g.applyMatrix4(M4(V(...p),Qe(...r),s));return g};
const cyl=(r1,r2,h,n,p,r)=>at(new THREE.CylinderGeometry(r1,r2,h,n),p,r);
const add=(sc,g,m,c=1)=>{const o=new THREE.Mesh(g,m);o.castShadow=!!c;o.receiveShadow=true;sc.add(o);return o};
// 막는 상자: [x0,x1,z0,z1,y0,y1,종류]
export const BX=[];const box=(x,z,w,d,y0,y1,k=0)=>BX.push([x-w/2,x+w/2,z-d/2,z+d/2,y0,y1,k]);
const inst=(sc,g,m,L,sh=1)=>{const o=new THREE.InstancedMesh(g,m,L.length);L.forEach((q,i)=>o.setMatrixAt(i,q));o.castShadow=!!sh;o.receiveShadow=true;o.computeBoundingSphere();sc.add(o);return o};
const meshOf=gl=>{let g;gl.scene.updateMatrixWorld(true);gl.scene.traverse(o=>{if(o.isMesh&&!g)g=o.geometry.clone().applyMatrix4(o.matrixWorld)});return g};

export const ROCKS=[];
// 밧줄 자리에 박힌 바위는 치운다
export function clearRocks(x){const z=new THREE.Matrix4().makeScale(0,0,0);for(const r of ROCKS){r.XS.forEach((q,i)=>{if(Math.abs(q-x)<3.4)r.o.setMatrixAt(i,z)});r.o.instanceMatrix.needsUpdate=true}}
export function cliff(sc,hi,rf){
  // 바위 면: 절벽을 따라가는 그물을 안팎으로 밀어 층과 골을 만든다
  const xs=[];for(let x=-76;x<=76;x+=hi?.5:.9)xs.push(x);for(let x=76,s=1;x<330;s*=1.18,x+=s){xs.push(x);xs.unshift(-x-.01)}
  const nv=hi?64:38,P=[],I=[];for(const x of xs){const F=foot(x),y0=H(x,-(F-1.2))-1.2,y1=H(x,-(F+4.6));for(let j=0;j<=nv+4;j++){const t=Math.min(1,j/nv),y=lerp(y0,y1,t);let d=face(x,y-3.4);if(t>.93)d+=(t-.93)*(t-.93)*260;if(j>nv)d=F+3.4+(j-nv)*.9;P.push(x,j>nv?H(x,-d)-.02-(j-nv)*.12:y-(t>.93?(t-.93)*3*noise(x*.6,2):0),-d)}}
  const w=nv+5;for(let i=0;i<xs.length-1;i++)for(let j=0;j<w-1;j++){const a=i*w+j;I.push(a,a+w,a+1,a+1,a+w,a+w+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));
  const m=new THREE.MeshStandardMaterial({roughness:.93,metalness:0,normalMap:TEX.cliff_n});m.onBeforeCompile=s=>{Object.assign(s.uniforms,{tC:{value:TEX.cliff_d},tK:{value:TEX.cliff_n},tU:{value:TEX.mud_d},tS:{value:TEX.grass_d}});
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vWn=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWn;uniform sampler2D tC,tK,tU,tS;'+NOISE).replace('#include <map_fragment>',`vec3 n_=normalize(vWn);vec2 a_=vec2(vW.x+vW.z*.35,vW.y)*vec2(.115,.135),b_=vec2(vW.y*.9+3.,vW.x*.8-vW.z*.5+7.)*.21;float k_=smoothstep(.35,.65,fb(vW.xy*.17));
      vec3 c_=mix(texture2D(tC,a_).rgb,texture2D(tC,b_).rgb,.30+.5*k_);float l_=dot(c_,vec3(.3,.6,.1));c_=mix(vec3(l_),c_,.10);
      float bd=fb(vec2(vW.x*.07+1.6*fb(vW.xy*.11),vW.y*.30+.9*fb(vW.xy*.2+5.)));vec3 pale=vec3(1.22,1.13,.98),ochr=vec3(1.05,.90,.70),dk=vec3(.66,.64,.60);c_*=mix(mix(pale,ochr,smoothstep(.40,.64,bd)),dk,smoothstep(.52,.74,fb(vW.xy*vec2(.26,.13)+9.)))*1.30;float crk=fb(vec2(vW.x*1.1+2.*fb(vW.xy*.3),vW.y*.16));c_*=.62+.5*smoothstep(.30,.46,crk);
      vec3 dt_=texture2D(tC,vec2(vW.x+vW.z*.4,vW.y)*.83).rgb;c_*=clamp(.5+dot(dt_,vec3(.333))*4.5,.55,1.5);float cav=fb(vec2(vW.x*.55,vW.y*.22)+3.);c_*=.55+.85*smoothstep(.25,.6,cav);
      float soil=smoothstep(.10,.55,n_.y+.35*(fb(vW.xz*.9)-.5)+smoothstep(22.,26.,vW.y)*.28);vec3 e_=texture2D(tU,vec2(vW.x*.22+vW.z*.05,vW.z*.22+vW.y*.22)).rgb*vec3(1.5,1.28,1.);float gs=smoothstep(.45,.75,n_.y+.5*(fb(vW.xz*.5+4.)-.5)+smoothstep(23.,27.,vW.y)*.25);e_=mix(e_,texture2D(tS,vW.xz*.3).rgb*vec3(.80,1.10,.66),gs*.85);c_=mix(c_,e_,soil*.92);
      float wet=1.-smoothstep(4.5,9.,vW.y+4.*fb(vW.xy*.2));c_*=mix(1.,.62,wet);diffuseColor.rgb=c_;`)
    .replace('#include <normal_fragment_maps>',`vec3 q_=mix(texture2D(tK,a_).xyz,texture2D(tK,b_).xyz,.5)*2.-1.;vec3 t_=normalize(vec3(1,0,0)-n_*n_.x),u_=cross(n_,t_);vec3 w_=normalize(t_*q_.x*1.15+u_*q_.y*1.15+n_*max(q_.z,.25));normal=normalize((viewMatrix*vec4(w_,0.)).xyz);`).replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.95,.62,wet);')};
  m.side=THREE.DoubleSide;add(sc,g,m);
  // 실제로 찍은 바위를 면에 박아 넣는다
  const mk=k=>gray(new THREE.MeshStandardMaterial({map:TEX['rf'+k+'_d'],normalMap:TEX['rf'+k+'_n'],roughness:.92,color:0xffffff}),'.30','1.16,1.06,.90');
  for(const k of [1,2]){const XS=[];const gg=meshOf(rf[k-1]);gg.computeBoundingBox();const c=gg.boundingBox.getCenter(V());gg.translate(-c.x,-c.y,-c.z);const L=[],n=hi?34:20;for(let i=0;i<n;i++){const x=i<n*.8?rr(-62,62):rr(-130,130),y=rr(4.5,24),s=rr(1.2,2.9)*(k===1?.95:1.45);if(Math.abs(x)<1.2)continue;const d=face(x,y-3.4);XS.push(x);L.push(M4(V(x,y,-(d+.75*s*(k===1?1.0:.55))),Qe(rr(-.12,.18),rr(-.45,.45)+(k===1?0:0),rr(-.25,.25)),V(s*rr(.9,1.3),s*rr(.8,1.2),s)))}ROCKS.push({o:inst(sc,gg,mk(k),L),XS})}
}
// 줄기와 가시: 철조망 두루마리
export function wire(sc,lines){const wm=new THREE.MeshStandardMaterial({color:0x3a332d,roughness:.7,metalness:.6}),W=[],S=[];for(const [x0,z0,x1,z1] of lines){const L=Math.hypot(x1-x0,z1-z0),n=Math.round(L*9),c=[],ux=(x1-x0)/L,uz=(z1-z0)/L;for(let i=0;i<=n;i++){const t=i/n,a=i*.66,x=lerp(x0,x1,t)+noise(t*L*.3,x0)*.7,z=lerp(z0,z1,t)+noise(t*L*.3,z0)*.7;c.push(V(x-uz*Math.cos(a)*.42,H(x,z)+.40+Math.sin(a)*.44,z+ux*Math.cos(a)*.42))}W.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c),n*2,.010,3));for(let q=0;q<L;q+=2.8){const x=lerp(x0,x1,q/L),z=lerp(z0,z1,q/L);S.push(bx(.045,1.4,.045,x,H(x,z)+.55,z,rr(-.14,.14),0,rr(-.14,.14)))}}
  add(sc,merge(W),wm,0);add(sc,merge(S,1),wm)}
export const conc=()=>{const m=std('conc',1,{color:0xffffff});m.onBeforeCompile=s=>{s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vWn=mat3(modelMatrix)*normal;');
  s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW,vWn;'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>
    vec2 w_=abs(vWn.y)>.6?vW.xz:vec2(vW.x+vW.z,vW.y);float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 c_=mix(vec3(l_),diffuseColor.rgb,.5)*vec3(1.12,1.06,.94);
    // 거푸집 줄, 빗물 자국, 이끼, 파편 자국
    float bd=abs(fract(w_.y*2.2)-.5);c_*=1.-.16*smoothstep(.46,.5,bd)*step(abs(vWn.y),.6);float st=fb(vec2(w_.x*1.4,w_.y*.16));c_*=mix(1.,.55,smoothstep(.45,.72,st)*step(abs(vWn.y),.6));float ms=fb(w_*.55+4.);c_=mix(c_,c_*vec3(.62,.72,.42),smoothstep(.50,.72,ms)*.75);
    vec2 cp=w_*1.15;vec2 ci=floor(cp);vec2 cf=fract(cp)-.5-(vec2(h21(ci),h21(ci+7.))-.5)*.6;float cr=h21(ci+3.);float ch=step(.72,cr)*(1.-smoothstep(.05,.05+.17*cr,length(cf)+.09*(vn(w_*9.)-.5)));c_=mix(c_,c_*.48+.02,ch*.85);diffuseColor.rgb=c_*.92;`)};return m};
export function mgBunker(sc,m,x,z,ry){const y=H(x-2*Math.sin(ry),z-2*Math.cos(ry))+.05,g=new THREE.Group();
  const A=[bx(8.4,1.25,.9,0,.05,.1),bx(8.6,.9,2.6,0,2.95,-.45),bx(2.4,1.7,.95,-3.0,1.65,.1),bx(2.4,1.7,.95,3.0,1.65,.1),bx(1,3.4,5,-3.7,1.2,-2.6),bx(1,3.4,5,3.7,1.2,-2.6),bx(2.9,3.4,.9,-2.75,1.2,-5),bx(2.9,3.4,.9,2.75,1.2,-5),bx(8.6,.55,5.6,0,3.05,-2.8),bx(.45,1.1,1.5,-1.75,1.6,.55,0,.5,0),bx(.45,1.1,1.5,1.75,1.6,.55,0,-.5,0),bx(11,2.6,3,0,-1.4,-.6)];
  add(g,merge(A,.22),m);g.position.set(x,y,z);g.rotation.y=ry;sc.add(g);g.updateMatrixWorld();
  // 옆을 보는 벙커(카지노 옆)는 막는 상자도 돌려 놓는다
  const q=Math.abs(Math.sin(ry))>.7?Math.sign(Math.sin(ry)):0,rb=(dx,dz,w,d,y0,y1,k)=>q?box(x+dz*q,z-dx*q,d,w,y0,y1,k):box(x+dx,z+dz,w,d,y0,y1,k);
  rb(-3.5,-2.6,1.6,6,y-1,y+3.3);rb(3.5,-2.6,1.6,6,y-1,y+3.3);rb(-2.75,-5,2.9,1.1,y-1,y+3.3);rb(2.75,-5,2.9,1.1,y-1,y+3.3);rb(0,0,8.4,1.0,y-1,y+.7);rb(0,-2.8,8.6,5.6,y+2.6,y+3.4,1);
  return {g,muzzle:g.localToWorld(V(0,1.28,.95)),slot:g.localToWorld(V(0,-.05,-.75))}}
// 모래주머니
// 휴대폰(LOWG.v)은 모래주머니 한 개를 216 → 80 삼각형으로 줄인다
export const LOWG={v:0};
const bagG=()=>{const g=LOWG.v?new THREE.BoxGeometry(.58,.19,.33,4,2,2):new THREE.BoxGeometry(.58,.19,.33,6,3,4),p=g.attributes.position;for(let i=0;i<p.count;i++){let x=p.getX(i)/.29,y=p.getY(i)/.095,z=p.getZ(i)/.165;const k=1-.38*Math.pow(Math.abs(x),3.2);const r=1-.16*(z*z)*(y*y);p.setXYZ(i,x*.29*(1-.06*y*y),y*.095*k*(1-.22*z*z)+.006*Math.sin(x*9+z*7),z*.165*(1-.30*Math.pow(Math.abs(x),4))*r*(1-.12*y*y))}g.computeVertexNormals();const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)*2.2,p.getZ(i)*2.2+p.getY(i)*2);return g};
export function bags(sc,sets){const L=[];for(const s of sets){if(s.r){for(let k=0;k<(s.n||5);k++){const r=s.r,n=Math.round(r*(s.a1-s.a0)/.53);for(let i=0;i<n;i++){const a=s.a0+(i+(k%2)*.5)/n*(s.a1-s.a0);if(s.gap&&k>s.gap[2]&&a>s.gap[0]&&a<s.gap[1])continue;const x=s.x+Math.sin(a)*r,z=s.z+Math.cos(a)*r;L.push(M4(V(x,(s.y??H(x,z))+.08+k*.165,z),Qe(rr(-.06,.06),a+rr(-.1,.1),rr(-.05,.05)),V(rr(.95,1.1),rr(.9,1.1),rr(.95,1.1))))}}}
    else{const Ln=Math.hypot(s.x1-s.x,s.z1-s.z),a=Math.atan2(-(s.z1-s.z),s.x1-s.x);for(let k=0;k<(s.n||4);k++)for(let q=(k%2)*.27;q<Ln;q+=.54){const x=lerp(s.x,s.x1,q/Ln),z=lerp(s.z,s.z1,q/Ln);L.push(M4(V(x,H(x,z)+.08+k*.165,z),Qe(rr(-.06,.06),a+rr(-.1,.1),rr(-.05,.05)),V(rr(.95,1.1),rr(.9,1.1),rr(.95,1.1))))}}}
  const m=gray(new THREE.MeshStandardMaterial({map:TEX.sack_d,normalMap:TEX.sack_n,roughness:.95,color:0xb5a88c}),'.6','1.,.97,.88');inst(sc,bagG(),m,L)}
// 참호 나무 벽과 바닥 널
function trench(sc,wood){const P=[],D=[];for(const L of TR)for(let i=0;i<L.length-1;i++){const [a,b]=L[i],[c,d]=L[i+1],n=Math.hypot(c-a,d-b),ux=(c-a)/n,uz=(d-b)/n,ry=Math.atan2(-uz,ux);
    for(let q=.2;q<n;q+=.24){const x=a+ux*q,z=b+uz*q;if(z<-145&&z>-157.6&&Math.abs(x)<7)continue;D.push(bx(.19,.035,1.0,x,H(x,z)+.05,z,0,ry,0));}
    for(const s of [-1,1])for(let q=.1;q<n;q+=.9){const x=a+ux*q-uz*s*.80,z=b+uz*q+ux*s*.80;if(trd(x,z)<.68)continue;const y=H(a+ux*q,b+uz*q);if(R()<.9)P.push(bx(.085,1.75,.085,x,y+.72,z,rr(-.05,.05),ry,rr(-.05,.05)));for(let k=0;k<4;k++)if(R()<.86)P.push(bx(.95,.25,.028,x+ux*.45-uz*s*.05,y+.2+k*.30+rr(-.03,.03),z+uz*.45+ux*s*.05,0,ry+rr(-.02,.02),rr(-.035,.035)))}}
  add(sc,merge(P,.55),wood);add(sc,merge(D,.6),wood,0)}
// 포곽: 바다를 보는 큰 콘크리트 방. 안에는 대포 대신 전신주가 있다
export function battery(sc,m,wood,cov){const X=0,Z=-151,y=padY[0],A=[];
  A.push(bx(3.4,4.3,9.6,-4.9,1.85,0),bx(3.4,4.3,9.6,4.9,1.85,0),bx(13.6,1.5,10.6,0,4.55,.2),bx(12.6,.5,9.4,0,5.45,0),bx(3.3,4.3,1.5,-2.3+ -.2,1.85,-4.6),bx(3.3,4.3,1.5,2.5,1.85,-4.6),bx(6.6,1.05,1.3,0,.15,4.2),bx(6.6,.5,1.7,0,3.65,4.1),bx(13.8,.22,11,0,-.16,0),bx(.9,3.2,1.7,-3.3,2.1,5.2,0,.45,0),bx(.9,3.2,1.7,3.3,2.1,5.2,0,-.45,0),bx(14.2,.42,.5,0,5.15,5.55),bx(1.6,.9,3,0,2.9,-5.3));
  const g=merge(A,.22);g.translate(X,y,Z);add(sc,g,m);
  box(-4.9,Z,3.4,9.6,y-1,y+5.8);box(4.9,Z,3.4,9.6,y-1,y+5.8);box(-2.5,Z-4.6,3.3,1.5,y-1,y+5.8);box(2.5,Z-4.6,3.3,1.5,y-1,y+5.8);box(0,Z+4.2,6.6,1.3,y-1,y+.7);box(0,Z+.2,13.6,10.6,y+3.4,y+5.8,1);
  // 전신주와 받침
  const T=[];const pole=(a,b,r)=>{const d=b.clone().sub(a),g=new THREE.CylinderGeometry(r*.8,r,d.length(),12,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.3,u.getY(i)*d.length()*.4);T.push(g)};
  pole(V(.5,y+1.15,Z-2.4),V(-.3,y+1.9,Z+7.4),.17);for(const [s,q] of [[-1,-1.6],[1,-1.6],[-1,1.4],[1,1.4]])T.push(bx(.16,1.4,.16,s*.55+.2,y+.6,Z+q,0,0,-s*.25));T.push(bx(1.5,.16,.16,.2,y+1.0,Z-1.6),bx(1.5,.16,.16,.1,y+1.2,Z+1.4));
  const P=pads[2],py=padY[2];pole(V(28.9,py+.6,-149),V(27.2,py+1.5,-157.8+14),.18);pole(V(28.8,py+1.0,-153.2),V(27.4,py+1.45,-143),.17);for(const s of [-1,1])T.push(bx(.16,1.3,.16,28.4+s*.6,py+.5,-151.5,0,0,-s*.3));
  const tg=merge(T);add(sc,tg,wood);
  // 부서진 포곽
  const bz=-160,bxX=-31,by=padY[1],B=[];const c=(w,h,d,x,yy,z,rx=0,ry=0,rz=0)=>B.push(bx(w,h,d,bxX+x,by+yy,bz+z,rx,ry,rz));c(3.2,4,8.6,-4.4,1.7,0,0,0,.03);c(3.2,2.3,5,4.4,.8,-1.6,0,0,-.06);c(11,1.3,5.2,-.8,4.0,-2.2,0,0,-.16);c(6,1.3,4.6,2.6,1.2,3.4,.42,.3,-.38);c(7,4,1.4,-.6,1.7,-4.2);c(2.4,1.1,1.8,5.6,.3,2.8,.3,.8,.2);c(1.5,.9,1.3,1.2,.3,6.2,.2,1.1,.3);c(1.8,.8,1.2,-3.2,.2,6.6,.1,.4,-.2);c(1.1,.7,.9,7.6,.2,5,.5,.2,.1);
  add(sc,merge(B,.22),m);box(bxX-4.4,bz,3.4,8.8,by-1,by+4.5);box(bxX+4.4,bz-1.6,3.4,5.4,by-1,by+2.6);box(bxX-.6,bz-4.2,7,1.8,by-1,by+4.5);cov.push({x:bxX+2.6,z:bz+3.4,r:2.9,h:2.4,k:'rub'});
  const re=new THREE.MeshStandardMaterial({color:0x3b2a20,roughness:.8,metalness:.5}),RB=[];for(let i=0;i<26;i++){const a=V(bxX+rr(-1,5.5),by+rr(1.6,3.9),bz+rr(.2,1.4));RB.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([a,a.clone().add(V(rr(-.2,.3),rr(-.3,.2),.5)),a.clone().add(V(rr(-.4,.6),rr(-.9,.3),rr(.7,1.4)))]),6,.014,4))}add(sc,merge(RB),re);
  // 둥근 포상
  {const ring=new THREE.LatheGeometry([[4.6,-.4],[4.6,1.05],[5.5,1.05],[5.9,-.4]].map(p=>new THREE.Vector2(...p)),40);const q=ring.toNonIndexed();q.computeVertexNormals();const rg=boxUV(q,.22);rg.translate(28,py,-152);add(sc,rg,m);for(let i=0;i<26;i++){const a=i/26*6.283;if(Math.abs(a-Math.PI)<.42)continue;cov.push({x:28+Math.sin(a)*5.05,z:-152+Math.cos(a)*5.05,r:.62,h:1.1,k:'ring',y:py})}}
  trench(sc,wood)}
// 숨긴 155mm 대포. 앞이 +z
export function gun155(sc,x,z,ry,cov){const g=new THREE.Group(),A=[],K=[];
  A.push(cyl(.135,.19,4.6,20,[0,1.62,3.0],[Math.PI/2-.10,0,0]),cyl(.215,.235,1.7,20,[0,1.34,.0],[Math.PI/2-.10,0,0]),cyl(.165,.155,.22,20,[0,1.85,5.25],[Math.PI/2-.10,0,0]),bx(.52,.34,2.5,0,1.02,.45,-.10),cyl(.11,.11,2.3,14,[-.14,1.68,.55],[Math.PI/2-.10,0,0]),cyl(.11,.11,2.3,14,[.14,1.68,.55],[Math.PI/2-.10,0,0]),bx(.46,.50,.42,0,1.25,-1.0,-.10));
  for(const s of [-1,1]){A.push(bx(.10,.95,1.15,s*.42,1.02,.1),bx(.24,.30,4.3,s*.95,.52,-2.6,-.06,s*-.28),bx(.55,.50,.10,s*1.55,.35,-4.65,.2,s*-.28),bx(.5,.16,.5,s*.72,.66,.15),bx(.06,1.05,1.3,s*.92,1.45,.72,-.16,s*.12))
    K.push(at(new THREE.TorusGeometry(.43,.14,12,30),[s*1.22,.56,.25],[0,Math.PI/2,0]),at(new THREE.TorusGeometry(.43,.14,12,30),[s*1.45,.56,.25],[0,Math.PI/2,0]));A.push(cyl(.33,.33,.34,22,[s*1.33,.56,.25],[0,0,Math.PI/2]),cyl(.13,.15,.50,14,[s*1.33,.56,.25],[0,0,Math.PI/2]));for(let i=0;i<8;i++){const a=i*.785;A.push(bx(.36,.05,.20,s*1.33,.56+Math.cos(a)*.22,.25+Math.sin(a)*.22,-a))}
    A.push(at(new THREE.TorusGeometry(.17,.018,8,22),[s*.60,1.35,-.15],[0,Math.PI/2,0]),cyl(.02,.02,.2,6,[s*.66,1.50,-.15],[0,0,Math.PI/2]))}
  A.push(cyl(.10,.10,2.5,12,[0,.56,.25],[0,0,Math.PI/2]),bx(.9,.05,.05,0,1.78,.9),bx(.95,.9,.05,0,1.05,.95,-.16));
  const U={k:{value:0}};const sh=(m,rub)=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.uniforms.uK=U.k;s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;uniform float uK;'+NOISE).replace('#include <roughnessmap_fragment>',`float roughnessFactor=.66;float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 dy=vec3(.34,.27,.135),gn=vec3(.105,.125,.058),rb=vec3(.16,.075,.045);float p1=fb(vL.xz*1.5+vL.y*.9),p2=fb(vL.zx*1.3+vL.y*1.1+20.);vec3 c_=mix(dy,gn,smoothstep(.49,.53,p1));c_=mix(c_,rb,smoothstep(.55,.58,p2)*.85);${rub?'c_=vec3(.045,.043,.04);':''}c_*=.55+l_*1.9;c_=mix(c_,vec3(.17,.13,.085)*(.5+l_),smoothstep(.75,.1,vL.y+.3*fb(vL.xz*4.))*.7);
      float bu=uK*smoothstep(.25,.6,fb(vL.xz*1.1+vL.y)+uK*.25);c_=mix(c_,mix(vec3(.016),vec3(.20,.085,.04),smoothstep(.45,.7,l_*1.4+fb(vL.xy*4.)*.5))*1.,bu);diffuseColor.rgb=c_;`)};return m};
  const a=new THREE.Mesh(join(A),sh(gray(std('rust',1,{color:0xffffff,metalness:.25}),'.6','1.,1.,1.'))),b=new THREE.Mesh(join(K),sh(gray(std('rust',1,{color:0xffffff,metalness:0}),'.3','1.,1.,1.'),1));for(const o of [a,b]){o.castShadow=o.receiveShadow=true;g.add(o)}
  g.scale.setScalar(1.12);g.position.set(x,H(x,z)-.05,z);g.rotation.y=ry;sc.add(g);g.updateMatrixWorld(true);const w=(a,b,c)=>g.localToWorld(V(a,b,c));for(const k of [-.2,1.0]){const p=w(0,0,k);cov.push({x:p.x,z:p.z,r:1.5,h:1.7,k:'gun'})}for(const s of [-1,1]){const p=w(s*1.2,0,-3.2);cov.push({x:p.x,z:p.z,r:.55,h:.7,k:'gun'})}
  return {g,U,x,z,breech:w(0,1.35,-1.15),mid:w(0,1.7,.8),base:w(0,.6,0),hit:0}}
// 위장망: 처진 천에 구멍과 잎
export function nets(sc,L,card){const G=[],C=[];const poles=[];for(const [x,z,ry,w,d] of L){const nx=22,nz=26,g=new THREE.PlaneGeometry(w,d,nx,nz);g.rotateX(-Math.PI/2);const p=g.attributes.position,u=g.attributes.uv,cs=Math.cos(ry),sn=Math.sin(ry);const ps=[[-.5,-.5],[.5,-.5],[-.5,.5],[.5,.5],[0,-.5],[0,.5],[-.5,0],[.5,0],[0,0]].map(q=>[q[0]*w*.92,q[1]*d*.92]);
    for(let i=0;i<p.count;i++){const a=p.getX(i),b=p.getZ(i);let m=9;for(const q of ps)m=Math.min(m,Math.hypot(a-q[0],b-q[1]));const wx=x+a*cs+b*sn,wz=z-a*sn+b*cs;const ed=Math.max(Math.abs(a)/w,Math.abs(b)/d)*2;const y=H(x,z)+3.35-Math.min(1,m/3)*.55-ss(.93,1,ed)*1.2+.12*noise(a*1.3,b*1.3);p.setXYZ(i,wx,y,wz);u.setXY(i,a*.5,b*.5);if(R()<.85){const s=rr(.5,1.0);C.push(M4(V(wx+rr(-.3,.3),y+rr(-.1,.12),wz+rr(-.3,.3)),Qe(rr(-.9,-.3)*(R()<.5?1:-1),R()*6.28,rr(-.6,.6)),s))}}
    for(const q of ps.slice(0,8)){const wx=x+q[0]*cs+q[1]*sn,wz=z-q[0]*sn+q[1]*cs,gy=H(wx,wz);poles.push(cyl(.05,.06,3.9,8,[wx,gy+1.5,wz],[rr(-.06,.06),0,rr(-.06,.06)]))}g.computeVertexNormals();G.push(g)}
  const m=new THREE.MeshStandardMaterial({map:TEX.sack_d,normalMap:TEX.sack_n,color:0x6d7146,roughness:1,side:THREE.DoubleSide,alphaTest:.5});m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\n'+NOISE).replace('#include <map_fragment>',`#include <map_fragment>
    vec2 q_=vMapUv*2.;vec2 i_=floor(q_*3.2),f_=fract(q_*3.2);float st=step(.30,abs(f_.x-.5+.35*(h21(i_)-.5))+.0)*0.;float grid=min(abs(fract(q_.x*5.)-.5),abs(fract(q_.y*5.)-.5));float a_=step(grid,.045);float rg=smoothstep(.44,.46,fb(q_*vec2(1.1,2.6)+h21(i_)*.15));diffuseColor.a=max(a_,rg);diffuseColor.rgb*=mix(vec3(.5,.52,.36),mix(vec3(.8,.9,.5),vec3(1.05,.82,.5),step(.5,vn(q_*.8))),rg);`)};
  const o=add(sc,merge(G.map(g=>g)),m);o.customDepthMaterial=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:TEX.card_d,alphaTest:.5});add(sc,merge(poles),std('bark',1));inst(sc,card.g(3),card.m,C,0)}
// 잎 판: 네 칸 그림 가운데 하나
export function foliage(U){const m=new THREE.MeshStandardMaterial({map:TEX.card_d,alphaTest:.42,side:THREE.DoubleSide,roughness:1,color:0xffffff,envMapIntensity:.55});
  const sway=`vec3 transformed=position;vec4 o_=instanceMatrix*vec4(0.,0.,0.,1.);float k_=.035+.05*max(0.,o_.y-27.)*.25;transformed.xy+=k_*vec2(sin(uT*1.9+o_.x*.7+o_.z*.4+position.y*2.),.5*sin(uT*2.7+o_.z))*(position.y+.6);`;
  m.onBeforeCompile=s=>{s.uniforms.uT=U.uT;s.vertexShader='uniform float uT;varying vec3 vI;attribute vec3 nI;\n'+s.vertexShader.replace('#include <begin_vertex>',sway+'vI=nI;').replace('#include <defaultnormal_vertex>','vec3 transformedNormal=normalize((viewMatrix*vec4(nI,0.)).xyz);');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vI;').replace('#include <map_fragment>',`vec4 t_=texture2D(map,vMapUv);float w_=length(fwidth(vMapUv))*1024.;t_.a*=1.+clamp(w_*.12,0.,.9);float l_=dot(t_.rgb,vec3(.3,.6,.1));diffuseColor=vec4(mix(vec3(l_),t_.rgb,1.15)*vec3(.47,.60,.30)*mix(.45,1.12,clamp(vI.y*.55+.45,0.,1.)),t_.a);`).replace('#include <normal_fragment_begin>','vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;').replace('#include <normal_fragment_maps>','')};
  const dep=new THREE.MeshDepthMaterial({depthPacking:THREE.RGBADepthPacking,map:TEX.card_d,alphaTest:.4});
  const g=(k,w=1,h=1)=>{const q=new THREE.PlaneGeometry(w,h,1,1),u=q.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,(k+lerp(.01,.99,u.getX(i)))/4);return q};
  const put=(sc,geo,L,sh=1)=>{if(!L.length)return;const q=geo.clone();q.setAttribute('nI',new THREE.InstancedBufferAttribute(new Float32Array(L.flatMap(l=>l.n.toArray())),3));const o=inst(sc,q,m,L.map(l=>l.m),sh);o.customDepthMaterial=dep;return o};
  return {m:new THREE.MeshStandardMaterial({map:TEX.card_d,alphaTest:.42,side:THREE.DoubleSide,roughness:.95,color:0x7f9a55}),g,put}}
// 생울타리: 흙둑 위에 덤불
export function hedges(sc,lines,F,mud,hi,tall=1){const C=[[],[],[]],E=[];for(const [x0,z0,x1,z1,o={}] of lines){const L=Math.hypot(x1-x0,z1-z0),ux=(x1-x0)/L,uz=(z1-z0)/L;const ht=o.h||2.9;
    const n=Math.ceil(L/1.2),P=[],I=[];for(let i=0;i<=n;i++)for(let j=0;j<=8;j++){const q=i/n*L,s=(j/8-.5)*2,x=x0+ux*q-uz*s*1.5,z=z0+uz*q+ux*s*1.5,e=ss(0,1.1,Math.min(q,L-q)+.15);P.push(x,H(x,z)-.15+(1.25*Math.pow(1-s*s,.8)*(.75+.5*noise(q*.6,s+x0)))*e,z)}for(let i=0;i<n;i++)for(let j=0;j<8;j++){const a=i*9+j;I.push(a,a+1,a+9,a+1,a+10,a+9)}const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();const uv=[];for(let i=0;i<=n;i++)for(let j=0;j<=8;j++)uv.push(i/n*L*.42,j*.20);g.setAttribute('uv',new THREE.Float32BufferAttribute(uv,2));E.push(g);
    const N_=Math.round(L*(hi?11:6));for(let i=0;i<N_;i++){const q=rr(.1,L-.1),s=rr(-1,1),y=Math.pow(R(),.85),b=s*(1.25-.5*y),x=x0+ux*q-uz*b,z=z0+uz*q+ux*b;const top=ht*(.8+.45*noise(q*.35,x0+3));const sc_=rr(1.1,1.9)*(hi?1:1.3),h=H(x0+ux*q,z0+uz*q)+.5+y*(top-.9);const nn=V(-uz*s*1.1+rr(-.25,.25),.35+y*.9,ux*s*1.1+rr(-.25,.25)).normalize();C[R()<.5?0:R()<.5?1:2].push({m:M4(V(x,h,z),Qe(rr(-.3,.3),Math.atan2(ux,uz)+Math.PI/2+rr(-1.1,1.1),rr(-.5,.5)),sc_),n:nn})}
    if(o.k!==0){const k=Math.ceil(L/4);for(let i=0;i<k;i++){const a=i/k*L,b=(i+1)/k*L,X0=x0+ux*a,X1=x0+ux*b,Z0=z0+uz*a,Z1=z0+uz*b,y=H((X0+X1)/2,(Z0+Z1)/2);BX.push([Math.min(X0,X1)-Math.abs(uz)*.95,Math.max(X0,X1)+Math.abs(uz)*.95,Math.min(Z0,Z1)-Math.abs(ux)*.95,Math.max(Z0,Z1)+Math.abs(ux)*.95,y-1,y+ht-.3,2])}}}
  add(sc,mergeGeometries(E),mud);C.forEach((c,i)=>F.put(sc,F.g(i),c))}
// 과수원 나무
export function trees(sc,L,F,bark,cov,hi){const T=[],C=[[],[]];for(const [x,z,s=1,br=0] of L){const y=H(x,z);const limb=(a,d,len,r,k)=>{const pts=[a.clone()];let p=a.clone(),q=d.clone();const n=4;for(let i=0;i<n;i++){q.add(V(rr(-.28,.28),rr(-.02,.22),rr(-.28,.28))).normalize();p=p.clone().addScaledVector(q,len/n);pts.push(p)}const cv=new THREE.CatmullRomCurve3(pts),lo=!hi&&k>1,ts=lo?3:n*2,rd=lo?3:k>1?5:8,g=new THREE.TubeGeometry(cv,ts,r,rd);const po=g.attributes.position,uv=g.attributes.uv,rs=rd+1;for(let i=0;i<po.count;i++){const t=Math.floor(i/rs)/ts,c=cv.getPoint(Math.min(1,t)),f=1-.5*t;po.setXYZ(i,c.x+(po.getX(i)-c.x)*f,c.y+(po.getY(i)-c.y)*f,c.z+(po.getZ(i)-c.z)*f);uv.setXY(i,uv.getX(i)*len*.45,uv.getY(i)*1.2)}g.computeVertexNormals();T.push(g);
      if(k<3){const m=k===0?5:3;for(let i=0;i<m;i++){const t=rr(.55,1);limb(cv.getPoint(t),q.clone().multiplyScalar(.5).add(V(Math.cos(i/m*6.28+R())*1,rr(.15,.8),Math.sin(i/m*6.28+R())*1)).normalize(),len*rr(.55,.78),r*.5,k+1)}}
      if(k>=2&&!br){const e=pts[pts.length-1];const n=hi?3:2;for(let i=0;i<n;i++){const c=e.clone().add(V(rr(-.5,.5),rr(-.3,.5),rr(-.5,.5)).multiplyScalar(s));C[R()<.6?0:1].push({m:M4(c,Qe(rr(-.5,.5),R()*6.28,rr(-.7,.7)),rr(1.0,1.7)*s*(hi?1:1.3)),n:c.clone().sub(V(x,y+2.2*s,z)).normalize().add(V(0,.35,0)).normalize()})}}};
    limb(V(x,y-.3,z),V(rr(-.15,.15),1,rr(-.15,.15)).normalize(),2.1*s,.19*s,0);cov.push({x,z,r:.34*s,h:3,k:'tree'})}
  add(sc,merge(T),bark);C.forEach((c,i)=>F.put(sc,F.g(i),c))}
// 떨어진 콘크리트·바위 조각
export function rubble(sc,g,m,n,f){const L=[];for(let i=0;i<n;i++){const [x,z,s]=f(i);L.push(M4(V(x,H(x,z)-.1*s,z),Qe(rr(-.4,.4),R()*6.28,rr(-.4,.4)),s))}inst(sc,g,m,L)}
// 갈고리와 밧줄
export function grapnel(){const A=[cyl(.03,.03,.34,8,[0,.1,0])];for(let i=0;i<4;i++){const a=i*1.571,c=new THREE.CatmullRomCurve3([V(0,.2,0),V(Math.cos(a)*.14,.30,Math.sin(a)*.14),V(Math.cos(a)*.24,.14,Math.sin(a)*.24),V(Math.cos(a)*.22,.0,Math.sin(a)*.22)]);A.push(new THREE.TubeGeometry(c,10,.014,6))}return new THREE.Mesh(merge(A),new THREE.MeshStandardMaterial({color:0x4a4a48,roughness:.5,metalness:.8}))}
export function ropeMesh(pts,r=.019){const c=new THREE.CatmullRomCurve3(pts),L=c.getLength(),g=new THREE.TubeGeometry(c,Math.max(20,Math.round(L*5)),r,6);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*L*6,u.getY(i)*2);const m=gray(new THREE.MeshStandardMaterial({map:TEX.sack_d,normalMap:TEX.sack_n,roughness:1,color:0xc9b58e}),'.7','1.,1.,1.');const o=new THREE.Mesh(g,m);o.castShadow=true;return o}
export function grenade(){const A=[at(new THREE.SphereGeometry(.034,14,10),[0,0,0],[0,0,0],V(1,1.35,1)),cyl(.013,.016,.03,10,[0,.052,0])],B=[bx(.014,.075,.005,.020,.035,0,0,0,-.25)];const g=new THREE.Group();const p=A[0].attributes.position;for(let i=0;i<p.count;i++){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+.05*Math.sign(Math.sin(a*8))*1;p.setX(i,p.getX(i)*k);p.setZ(i,p.getZ(i)*k)}A[0].computeVertexNormals();g.add(new THREE.Mesh(merge(A),new THREE.MeshStandardMaterial({color:0x3c4228,roughness:.6,metalness:.3})),new THREE.Mesh(merge(B),new THREE.MeshStandardMaterial({color:0x77776a,roughness:.4,metalness:.7})));g.traverse(o=>o.castShadow=true);return g}
// MG42: 구멍 뚫린 네모 총열 덮개, 나팔 모양 소염기, 둥근 몸통과 덮개, 가늠쇠·가늠자, 장전 손잡이, 권총 손잡이와 방아쇠울, 물고기 꼬리 개머리판, 두 발, 탄띠. 앞이 +z, 총구 z 0.86, 손잡이 (0,-.10,-.24)
export function mg42(){const A=[],D=[],W=[],B=[],rx=Math.PI/2;
  // 총열 덮개: 모서리를 깎은 네모 통과 옆·위의 길쭉한 구멍
  A.push(at(new THREE.CylinderGeometry(.046,.046,.56,8,1),[0,0,.42],[rx,Math.PI/8,0]),cyl(.016,.016,.10,10,[0,0,.74],[rx,0,0]),cyl(.020,.031,.075,14,[0,0,.825],[rx,0,0]),cyl(.033,.033,.012,14,[0,0,.865],[rx,0,0]),cyl(.048,.048,.018,8,[0,0,.145],[rx,Math.PI/8,0]),cyl(.048,.048,.018,8,[0,0,.695],[rx,Math.PI/8,0]));
  for(let i=0;i<6;i++){const z=.215+i*.082;for(const s of [-1,1])D.push(bx(.004,.026,.058,s*.0435,0,z));D.push(bx(.026,.004,.058,0,.0435,z))}D.push(cyl(.0105,.0105,.03,10,[0,0,.872],[rx,0,0]));
  // 몸통: 둥근 통, 위 덮개, 왼쪽 급탄구, 오른쪽 장전 손잡이, 가늠자·가늠쇠
  A.push(at(new THREE.CylinderGeometry(.047,.044,.50,12,1),[0,-.004,-.10],[rx,0,0]),bx(.078,.030,.25,0,.046,-.03),bx(.070,.012,.20,0,.064,-.03),bx(.050,.034,.11,-.058,.018,-.02),bx(.030,.022,.10,.052,.012,-.02),cyl(.008,.008,.07,8,[.075,-.002,-.15],[0,0,rx]),cyl(.013,.013,.03,10,[.118,-.002,-.15],[0,0,rx]),
    bx(.030,.012,.05,0,.075,.055),bx(.022,.038,.008,0,.096,.075,-.25),bx(.010,.05,.012,0,.072,.655),bx(.018,.010,.03,0,.048,.655),cyl(.040,.047,.05,12,[0,-.004,-.372],[rx,0,0]));
  // 권총 손잡이와 방아쇠울, 방아쇠
  W.push(bx(.036,.115,.052,0,-.108,-.245,.27),bx(.038,.02,.058,0,-.165,-.262,.27));A.push(bx(.014,.006,.10,0,-.098,-.16),bx(.014,.05,.006,0,-.075,-.112),bx(.008,.04,.010,0,-.07,-.165,-.35),bx(.03,.028,.09,0,-.048,-.2));
  // 개머리판: 뒤로 갈수록 아래로 넓어지는 물고기 꼬리 모양
  {const q=new THREE.Shape();q.moveTo(-.385,.030);q.lineTo(-.66,.040);q.lineTo(-.665,-.105);q.quadraticCurveTo(-.60,-.085,-.52,-.045);q.lineTo(-.385,-.036);const g=new THREE.ExtrudeGeometry(q,{depth:.044,bevelEnabled:true,bevelSize:.006,bevelThickness:.006,bevelSegments:2});g.translate(0,0,-.022);g.rotateY(-rx);W.push(g)}A.push(bx(.052,.155,.012,0,-.032,-.672));
  // 두 발
  for(const s of [-1,1])A.push(cyl(.0095,.008,.36,8,[s*.105,-.185,.60],[.16,0,s*.52]),bx(.05,.008,.03,s*.195,-.345,.572,0,0,s*.2));A.push(cyl(.02,.02,.05,10,[0,-.03,.60],[0,0,rx]));
  // 탄띠: 급탄구에서 왼쪽으로 늘어진다
  for(let i=0;i<18;i++){const a=i/17,x=-.085-.17*Math.sin(a*1.5),y=.018-.36*a*a;B.push(cyl(.0062,.0062,.046,7,[x,y,-.02+.008*Math.sin(i*2)],[rx,0,0]),cyl(.0042,.002,.022,7,[x,y,.012+.008*Math.sin(i*2)],[rx,0,0]));if(i<17)D.push(bx(.02,.004,.028,x-.006,y-.01,-.025,0,0,.9))}
  const g=new THREE.Group(),S=THREE.MeshStandardMaterial;for(const [L,m] of [[A,new S({color:0x2f3133,roughness:.40,metalness:.8})],[D,new S({color:0x0b0b0c,roughness:.7,metalness:.3})],[W,new S({color:0x4b3322,roughness:.62})],[B,new S({color:0x9a7a3a,roughness:.35,metalness:.85})]])g.add(new THREE.Mesh(merge(L),m));g.traverse(o=>o.castShadow=true);g.scale.setScalar(1.08);return g}
// 브렌 경기관총(영국 분대 사수가 소총 대신 든다). 소총과 같은 좌표(+x 가 총구, 총구 끝 x .62, 오른손은 개머리판 목, 왼손은 몸통 앞 아래)라 쥔 손 자세를 그대로 쓴다
let BRN;export function bren(){if(BRN)return BRN.clone();const A=[],D=[],W=[],rx=Math.PI/2;
  A.push(cyl(.0105,.0115,.47,10,[0,.057,.345],[rx,0,0]),cyl(.019,.012,.055,10,[0,.057,.593],[rx,0,0]),cyl(.0075,.0075,.26,8,[0,.034,.36],[rx,0,0]),cyl(.012,.012,.03,8,[0,.034,.48],[rx,0,0]));// 총열, 나팔 모양 소염기, 가스통
  A.push(bx(.042,.062,.24,0,.036,-.16),bx(.036,.012,.16,0,.071,-.16),bx(.006,.03,.006,0,.094,.50),bx(.02,.03,.008,0,.10,-.255,-.3));// 몸통, 덮개, 가늠쇠, 가늠자
  for(let i=0;i<6;i++){const a=i*.17;D.push(bx(.028,.05,.062,0,.100+.040*i*Math.cos(a*.5),-.13+.010*i*i*.5,a))}// 위로 꽂는 굽은 탄창
  A.push(cyl(.006,.006,.09,6,[.03,.075,.27],[rx,0,0]));// 운반 손잡이
  for(const s of [-1,1])A.push(cyl(.005,.005,.24,6,[s*.011,.026,.45],[rx,0,0]));A.push(bx(.04,.010,.02,0,.026,.575));// 접은 두 발
  W.push(bx(.030,.050,.15,0,.011,-.35),bx(.034,.10,.19,0,-.022,-.515,-.16),bx(.024,.040,.27,0,.043,.095));A.push(bx(.038,.112,.012,0,-.034,-.612,-.16));// 개머리판 목과 개머리판, 앞 손잡이 나무, 어깨판
  const g=new THREE.Group(),S=THREE.MeshStandardMaterial;for(const [L,m] of [[A,new S({color:0x2b2d2f,roughness:.42,metalness:.8})],[D,new S({color:0x1a1b1c,roughness:.5,metalness:.7})],[W,new S({color:0x5a3d26,roughness:.6})]]){const q=merge(L);q.rotateY(rx);const o=new THREE.Mesh(q,m);o.castShadow=true;g.add(o)}BRN=g;return g.clone()}
