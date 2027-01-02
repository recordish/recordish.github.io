// 게임 index.html 글을 받아 외계인을 하나로 이어진 비대칭 살덩이 생물로 바꾼다(촬영용 사본)
const V=process.env.V||'A';
module.exports=h=>{const R=(a,b)=>{if(h.split(a).length!==2)throw Error('자리 못 찾음: '+a.slice(0,60));h=h.replace(a,()=>b)};
R("L(0x09090c,{roughness:.22,env:.55}));b.castShadow","SKIN());b.castShadow");
R("const aCyl=",`const SKIN=()=>{const lg=[0,1,2,3].map(()=>new THREE.Vector3()),m=mat(0xffffff,{roughness:.94},s=>{s.uniforms.uLg={value:lg};
 const N=\`float h1(vec3 p){p=fract(p*.1031);p+=dot(p,p.zyx+31.32);return fract((p.x+p.y)*p.z);}
 float vn(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(h1(i),h1(i+vec3(1,0,0)),f.x),mix(h1(i+vec3(0,1,0)),h1(i+vec3(1,1,0)),f.x),f.y),mix(mix(h1(i+vec3(0,0,1)),h1(i+vec3(1,0,1)),f.x),mix(h1(i+vec3(0,1,1)),h1(i+vec3(1,1,1)),f.x),f.y),f.z);}
 \`;
 s.vertexShader='attribute vec4 aK;uniform vec3 uLg[4];varying vec3 vS;\\n'+s.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\\nvS=position;transformed+=uLg[0]*aK.x+uLg[1]*aK.y+uLg[2]*aK.z+uLg[3]*aK.w;');
 s.fragmentShader=N+\`varying vec3 vS;
 // 살가죽: 잔주름과 땀구멍만. 무늬 없음
 float skin(vec3 p){vec3 w=p+.09*(vec3(vn(p*4.),vn(p*4.+9.),vn(p*4.+21.))-.5);float a=vn(w*vec3(7.,20.,7.)),b=vn(w*vec3(15.,42.,15.)+5.),d=vn(w*80.);return (abs(a*2.-1.)*.55+abs(b*2.-1.)*.3+d*.14)*.0085;}
 \`+s.fragmentShader.replace('#include <color_fragment>',\`#include <color_fragment>
  float sH=skin(vS),sHx=skin(vS+dFdx(vS)),sHy=skin(vS+dFdy(vS));float n1=vn(vS*1.2+11.),n2=vn(vS*1.6+31.);
  diffuseColor.rgb=mix(mix(vec3(.022,.018,.019),vec3(.046,.018,.016),smoothstep(.25,.8,n1)*.8),vec3(.020,.023,.025),smoothstep(.4,.9,n2)*.7)*(.82+sH*42.);\`)
 .replace('#include <normal_fragment_maps>',\`#include <normal_fragment_maps>
  {vec3 vx=dFdx(-vViewPosition),vy=dFdy(-vViewPosition);float k=length(vx)/max(length(dFdx(vS)),1e-6);float dx=(sHx-sH)*k,dy=(sHy-sH)*k;vec3 r1=cross(vy,normal),r2=cross(normal,vx);float det=dot(vx,r1);vec3 gr=sign(det)*(dx*r1+dy*r2);normal=normalize(abs(det)*normal-gr);}\`)
 .replace('#include <aomap_fragment>',\`#include <aomap_fragment>
  {float rim=pow(1.-clamp(dot(normal,normalize(vViewPosition)),0.,1.),3.);reflectedLight.indirectDiffuse+=skyRim*rim;}\`).replace('void main() {','const vec3 skyRim=vec3(.10,.052,.030);\\nvoid main() {');
});m.lg=lg;return m};
// 살덩이 모양: 둥근 막대(끝마다 굵기가 다름)를 부드럽게 붙인 것의 겉을 그물로 뽑는다
const FLESH=(()=>{const A='${V}'==='A',
 T=[[[-.02,1.72,0,.38],[.10,2.15,-.03,.46],[-.06,2.62,.02,.43],[.05,3.06,-.03,.35],[.13,3.28,-.02,.24]],[[-.38,2.28,.04,.24],[-.1,2.2,0,.35]],[[.42,2.70,.02,.20],[.1,2.6,0,.35]],[[.30,1.74,.10,.22],[.05,1.9,.0,.35]],[[-.24,3.02,.02,.20],[0,2.9,0,.3]]],
 LGS=A?[[[-.26,1.48,.14,.20],[-.42,.96,.27,.125],[-.36,.42,.23,.09],[-.46,.04,.32,.10]],[[.28,1.46,.14,.19],[.40,.98,.24,.105],[.49,.45,.30,.075],[.47,.03,.35,.085]],[[.22,1.48,-.20,.20],[.27,.9,-.34,.14],[.20,.06,-.30,.12]],[[-.24,1.5,-.20,.17],[-.20,.92,-.36,.095],[-.27,.05,-.36,.08]]]
  :[[[-.28,1.48,.10,.21],[-.50,.98,.22,.13],[-.43,.42,.19,.10],[-.54,.04,.27,.11]],[[.28,1.46,.08,.20],[.47,1.0,.16,.115],[.56,.45,.22,.085],[.53,.03,.27,.095]],[[.03,1.46,-.14,.22],[-.03,.9,-.24,.15],[.06,.06,-.16,.13]]],AR=[];
 const cone=(x,y,z,a,b)=>{const bx=b[0]-a[0],by=b[1]-a[1],bz=b[2]-a[2],t=clamp(((x-a[0])*bx+(y-a[1])*by+(z-a[2])*bz)/(bx*bx+by*by+bz*bz),0,1);return Math.hypot(x-a[0]-bx*t,y-a[1]-by*t,z-a[2]-bz*t)-(a[3]+(b[3]-a[3])*t)},
  sm=(a,b,k)=>{const q=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-q*q*k*.25},ch=(c,x,y,z,k)=>{let d=9;for(let i=0;i+1<c.length;i++)d=sm(d,cone(x,y,z,c[i],c[i+1]),k);return d},
  D=(x,y,z)=>{let d=9;for(const c of T)d=sm(d,ch(c,x,y,z,.12),.2);for(const c of LGS)d=sm(d,ch(c,x,y,z,.08),.2);for(const c of AR)d=sm(d,ch(c,x,y,z,.05),.1);
   return d+.022*Math.sin(x*7.1+y*3.3+1)*Math.sin(y*5.7-z*4+.5)*Math.sin(z*6.3+x*2.1+2)*Math.min(1,y)+.012*Math.sin(y*13+x*5)*Math.sin(x*9-z*11)};
 const S=.032,O=[-.95,-.08,-.75],nx=60,ny=114,nz=52,F=new Float32Array(nx*ny*nz),I=(i,j,k)=>i+nx*(j+ny*k);for(let k=0;k<nz;k++)for(let j=0;j<ny;j++)for(let i=0;i<nx;i++)F[I(i,j,k)]=D(O[0]+i*S,O[1]+j*S,O[2]+k*S);
 const P=[],ix=new Int32Array(nx*ny*nz).fill(-1),T2=[];for(let k=0;k<nz-1;k++)for(let j=0;j<ny-1;j++)for(let i=0;i<nx-1;i++){let n=0,x=0,y=0,z=0;const c=q=>F[I(i+(q&1),j+(q>>1&1),k+(q>>2&1))];
  for(let a=0;a<8;a++)for(const e of[1,2,4])if(!(a&e)){const u=c(a),v=c(a|e);if(u<0!==v<0){const t=u/(u-v);n++;x+=(a&1)+(e===1?t:0);y+=(a>>1&1)+(e===2?t:0);z+=(a>>2&1)+(e===4?t:0)}}
  if(n){ix[I(i,j,k)]=P.length/3;P.push(O[0]+(i+x/n)*S,O[1]+(j+y/n)*S,O[2]+(k+z/n)*S)}}
 for(let k=1;k<nz-1;k++)for(let j=1;j<ny-1;j++)for(let i=1;i<nx-1;i++){const a=F[I(i,j,k)]<0;[[1,0,0],[0,1,0],[0,0,1]].forEach(([x,y,z],ax)=>{if(a===F[I(i+x,j+y,k+z)]<0)return;const u=ax===0?[0,1,0]:ax===1?[0,0,1]:[1,0,0],v=ax===0?[0,0,1]:ax===1?[1,0,0]:[0,1,0],g=(p,q)=>ix[I(i-p*u[0]-q*v[0],j-p*u[1]-q*v[1],k-p*u[2]-q*v[2])],[q0,q1,q2,q3]=[g(0,0),g(1,0),g(1,1),g(0,1)];a?T2.push(q0,q1,q2,q0,q2,q3):T2.push(q0,q2,q1,q0,q3,q2)})}
 const n=P.length/3,No=new Float32Array(n*3),K=new Float32Array(n*4),e=.012;for(let i=0;i<n;i++){const[x,y,z]=P.slice(i*3,i*3+3),gx=D(x+e,y,z)-D(x-e,y,z),gy=D(x,y+e,z)-D(x,y-e,z),gz=D(x,y,z+e)-D(x,y,z-e),l=Math.hypot(gx,gy,gz)||1;No.set([gx/l,gy/l,gz/l],i*3);
  const ds=LGS.map(c=>ch(c,x,y,z,.06)),b=ds.indexOf(Math.min(...ds)),t=clamp((1.42-y)/1.3,0,1);K[i*4+b%4]=t*t*(3-2*t);P[i*3+1]-=1.93}
 const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setAttribute('normal',new THREE.BufferAttribute(No,3));g.setAttribute('aK',new THREE.BufferAttribute(K,4));g.setIndex(T2);g.computeBoundingSphere();return g})();
const aCyl=`);
const i=h.indexOf("function aShape(){"),j=h.indexOf("// 서서 볼 자리에서",i);if(i<0||j<0)throw Error('aShape');
h=h.slice(0,i)+"function aShape(){return{g:FLESH.clone(),h:1.95,w:.85,L:1,sp:1,th:1}}\n"+h.slice(j);
// 다리: 막대 대신 살가죽의 발을 움직인다
const p=h.indexOf("   aA.set(lx*.26*a.w/.82"),q=h.indexOf("  a.gy+=(gs/4-a.gy)",p);if(p<0||q<0)throw Error('LEG');
h=h.slice(0,p)+"   const fx=lx*.36,fz=lz*.3+off,X=a.x+(fx*c+fz*n)*s,Z=a.z+(-fx*n+fz*c)*s,gh=H(X,Z);gs+=gh;a.b.material.lg[[3,0,1,2][k]].set(0,(gh-a.gy)/s+up,off)});\n"+h.slice(q);
return h};
