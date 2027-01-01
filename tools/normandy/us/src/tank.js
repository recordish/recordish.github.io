import * as THREE from 'three';
import {V,H,N,rr,bx,merge,std,gray,noise} from './world.js';
// 격파된 M4 셔먼: 용접 차체, 주조 포탑, 보기륜, 궤도, 그을음
// 법선을 살려 합치고 상자 투영 UV를 붙인다
export function join(L){let n=0;L=L.map(g=>{g=g.index?g.toNonIndexed():g;n+=g.attributes.position.count;return g});const P=new Float32Array(n*3),Q=new Float32Array(n*3),U=new Float32Array(n*2);let o=0;for(const g of L){const p=g.attributes.position,q=g.attributes.normal;for(let i=0;i<p.count;i++,o++){const a=[p.getX(i),p.getY(i),p.getZ(i)],b=[q.getX(i),q.getY(i),q.getZ(i)];P.set(a,o*3);Q.set(b,o*3);const x=Math.abs(b[0]),y=Math.abs(b[1]),z=Math.abs(b[2]);U.set(x>y&&x>z?[a[2],a[1]]:y>z?[a[0],a[2]]:[a[0],a[1]],o*2)}}for(let i=0;i<U.length;i++)U[i]*=.7;const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(Q,3));g.setAttribute('uv',new THREE.BufferAttribute(U,2));return g}
export function tank(sc,cov,x,z,ry,tr,o={}){
  const A=[],T=[],K=[],M=(g,p,r=[0,0,0])=>{g.applyMatrix4(new THREE.Matrix4().compose(V(...p),new THREE.Quaternion().setFromEuler(new THREE.Euler(...r)),V(1,1,1)));return g};
  const cy=(r1,r2,h,n,p,r)=>M(new THREE.CylinderGeometry(r1,r2,h,n),p,r);
  // 차체 옆모습(앞이 -z)
  const side=(pts,w)=>{const s=new THREE.Shape();pts.forEach((p,i)=>i?s.lineTo(p[0],p[1]):s.moveTo(p[0],p[1]));const g=new THREE.ExtrudeGeometry(s,{depth:w,bevelEnabled:true,bevelSize:.025,bevelThickness:.025,bevelSegments:2});g.translate(0,0,-w/2);g.rotateY(-Math.PI/2);return g};
  A.push(side([[-2.55,1.12],[-1.60,1.94],[-.6,2.02],[1.5,2.0],[2.72,1.80],[2.86,1.12]],2.52));
  A.push(side([[-2.62,.72],[-2.72,.98],[-2.45,1.2],[2.86,1.2],[2.72,.62],[2.2,.48],[-2.1,.48]],1.58));
  A.push(M(new THREE.CylinderGeometry(.36,.36,1.60,18),[0,.86,-2.50],[0,0,Math.PI/2]));
  for(const s of [-1,1]){A.push(bx(.60,.03,5.5,s*1.0,1.22,.1),bx(.5,.03,.55,s*1.0,1.10,-2.85,.45),bx(.03,.22,5.0,s*1.31,1.14,.2));
    A.push(M(new THREE.SphereGeometry(.24,14,10),[s*.62,1.80,-1.92]));A.push(cy(.09,.09,.10,12,[s*.98,1.52,-2.24],[1.2,0,0]));A.push(cy(.26,.27,.07,18,[s*.62,2.05,-1.30],[0,0,0]));
    A.push(bx(.34,.30,.95,s*1.05,1.72,1.35),bx(.05,.05,1.4,s*1.29,1.75,.1),bx(.06,.30,.05,s*.8,1.0,2.95),cy(.10,.10,.75,12,[s*.45,1.22,2.92],[1.35,0,0]))}
  A.push(cy(.035,.03,.5,8,[.62,1.80,-2.28],[1.5,0,0]));for(let i=0;i<9;i++)A.push(bx(1.5,.035,.05,0,2.03,.95+i*.13));A.push(bx(1.7,.06,1.35,0,1.99,1.5));
  // 포탑
  {const g=new THREE.SphereGeometry(1,36,22),p=g.attributes.position;for(let i=0;i<p.count;i++){let a=p.getX(i),b=p.getY(i),c=p.getZ(i);const q=v=>Math.sign(v)*Math.pow(Math.abs(v),.62);b=q(b);a*=1.0+.10*(1-b*b);const back=c>0?1.38:1.06;p.setXYZ(i,a*1.02*(1-.16*Math.max(0,b)),b*.46+(c>.55?.04:0),c*back*(1-.10*Math.max(0,b)))}g.computeVertexNormals();const TU=[g];
    TU.push(cy(.86,.92,.12,30,[0,-.46,0]));TU.push(bx(.92,.52,.26,0,-.02,-1.06),bx(.62,.42,.2,0,-.02,-1.22));const G=o.pit??.06;TU.push(cy(.125,.15,.5,16,[0,.0+.45*G,-1.5],[Math.PI/2+G,0,0]),cy(.075,.095,2.0,18,[0,1.55*G,-2.6],[Math.PI/2+G,0,0]),cy(.10,.10,.16,16,[0,2.5*G,-3.6],[Math.PI/2+G,0,0]));
    TU.push(cy(.36,.38,.16,22,[.36,.50,.22]),cy(.30,.30,.05,18,[-.36,.48,.1]));TU.push(M(new THREE.CylinderGeometry(.33,.33,.05,20),[.36,.78,.52],[1.35,0,0]));TU.push(bx(.06,.22,.06,.1,.55,.55),bx(.09,.12,.8,.1,.70,.3),cy(.018,.018,.75,8,[.1,.70,-.4],[Math.PI/2,0,0]),bx(.9,.28,.34,0,.0,1.44));
    for(const s of [-1,1])TU.push(bx(.06,.1,.3,s*1.0,.2,.2));for(const g of TU){g.rotateY(o.tur||0);g.rotateZ(o.tilt||0);g.translate(0,2.50,-.15);A.push(g)}}
  // 바퀴와 궤도
  for(const s of [-1,1]){const sx=s*1.06;for(let b=0;b<3;b++){const zc=-1.42+b*1.42;for(const d of [-.34,.34]){K.push(cy(.255,.255,.36,22,[sx,.33,zc+d],[0,0,Math.PI/2]));K.push(cy(.10,.12,.44,12,[sx,.33,zc+d],[0,0,Math.PI/2]));for(let k=0;k<5;k++){const a=k*1.2566;K.push(bx(.40,.13,.035,sx,.33+Math.cos(a)*.15,zc+d+Math.sin(a)*.15,-a))}}K.push(bx(.26,.34,.34,sx,.64,zc),bx(.12,.12,.9,sx+s*.08,.42,zc),cy(.09,.09,.34,12,[sx,.90,zc+.2],[0,0,Math.PI/2]))}
    K.push(cy(.31,.31,.34,22,[sx,.74,-2.42],[0,0,Math.PI/2]),cy(.33,.33,.10,13,[sx-.14,.74,-2.42],[0,0,Math.PI/2]),cy(.33,.33,.10,13,[sx+.14,.74,-2.42],[0,0,Math.PI/2]),cy(.29,.29,.34,20,[sx,.60,2.52],[0,0,Math.PI/2]));
    const c=new THREE.CatmullRomCurve3([[-1.8,.05],[0,.05],[1.8,.05],[2.55,.22],[2.86,.60],[2.55,.93],[1.4,1.0],[0,1.0],[-1.4,1.02],[-2.42,1.10],[-2.80,.76],[-2.50,.38]].map(p=>V(0,p[1],p[0])),true,'centripetal'),L=c.getLength(),n=Math.round(L/.155);
    for(let i=0;i<n;i++){const u=i/n,p=c.getPointAt(u),t=c.getTangentAt(u),a=Math.atan2(-t.y,t.z);if(o.broke===s&&p.y>.8&&p.z<.6&&p.z>-2)continue;K.push(bx(.42,.045,.135,sx,p.y,p.z,a));K.push(bx(.44,.035,.04,sx,p.y-Math.cos(a)*.03,p.z,a));K.push(bx(.05,.10,.06,sx,p.y+Math.cos(a)*.05,p.z+Math.sin(a)*.05,a))}}
  // 용접선과 상자 짐
  for(const [a,b,c,w,h,d,r] of [[-.7,1.62,2.98,.7,.36,.34,.1],[.5,1.64,2.98,.5,.42,.36,-.15]])A.push(bx(w,h,d,a,b,c,0,r,0));
  const sh=(m)=>{const f=m.onBeforeCompile;m.onBeforeCompile=s=>{f(s);s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vL;').replace('#include <begin_vertex>','#include <begin_vertex>\nvL=position;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vL;float tn_(vec3 p){return .5+.25*(sin(p.x*3.1+sin(p.y*4.3)*1.3)+sin(p.z*2.7+p.y*2.1+sin(p.x*5.)));}').replace('#include <roughnessmap_fragment>',`float roughnessFactor=.82;float so=smoothstep(.28,.75,tn_(vL)+.30*smoothstep(1.4,2.7,vL.y)+.35*smoothstep(-1.6,1.8,vL.z)+.12);float l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));vec3 ol=vec3(.088,.080,.052)*(.45+l_*2.4);vec3 bu=mix(vec3(.018,.017,.016),diffuseColor.rgb*vec3(.62,.36,.22),smoothstep(.38,.72,l_*2.2+.45*tn_(vL*1.7+2.)-.12));diffuseColor.rgb=mix(ol,bu,so);diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.20,.165,.12)*(.6+l_),smoothstep(.95,.15,vL.y+.3*tn_(vL*3.))*.65);`)};return m};
  const mt=sh(gray(std('rust',1,{color:0xffffff,metalness:.2}),'.7','1.,1.,1.')),mk=sh(gray(std('rust',1,{color:0x99928c,metalness:.3}),'.5','1.,1.,1.'));
  const g=new THREE.Group();for(const [L,m] of [[A,mt],[K,mk]]){const e=new THREE.Mesh(join(L),m);e.castShadow=e.receiveShadow=true;g.add(e)}
  const n=N(x,z,1.6),q=new THREE.Quaternion().setFromUnitVectors(V(0,1,0),n).multiply(new THREE.Quaternion().setFromAxisAngle(V(0,1,0),ry));g.quaternion.copy(q);g.scale.setScalar(1.06);g.position.set(x,H(x,z)-.16,z);sc.add(g);g.updateMatrixWorld(true);
  const f=V(0,0,1).applyQuaternion(q);for(const k of [-1.7,0,1.7])cov.push({x:x+f.x*k,z:z+f.z*k,r:1.75,h:2.4,k:'log'});
  const at=(a,b,c)=>g.localToWorld(V(a,b,c));tr.push({hatch:at(.36,3.0,.05),eng:at(0,2.05,1.7),low:at(-1.1,1.0,1.9),x,z});return g}
