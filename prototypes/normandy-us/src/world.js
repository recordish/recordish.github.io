import * as THREE from 'three';
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js';
export const V=(x=0,y=0,z=0)=>new THREE.Vector3(x,y,z);
export const clamp=(x,a,b)=>x<a?a:x>b?b:x, lerp=(a,b,t)=>a+(b-a)*t, ss=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
let seed=7; export const R=()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}; export const rr=(a,b)=>a+(b-a)*R();
const h2=(x,y)=>{let n=Math.sin(x*127.1+y*311.7)*43758.5453;return n-Math.floor(n)};
export const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,u=f*f*(3-2*f),v=g*g*(3-2*g);return lerp(lerp(h2(i,j),h2(i+1,j),u),lerp(h2(i,j+1),h2(i+1,j+1),u),v)};
export const fbm=(x,y,o=4)=>{let s=0,a=.5;for(let k=0;k<o;k++){s+=a*noise(x,y);x=x*2.03+7.1;y=y*2.03+3.7;a*=.5}return s};
// 포탄 구덩이
export const craters=[]; {const pre=[[-9,-30,3.6],[7,-47,4.2],[-3,-66,3.4],[19,-60,4],[-24,-52,3.8],[26,-33,3.2],[-40,-70,4],[38,-78,4.2],[-15,-84,3.2],[12,-82,3]];for(const c of pre)craters.push({x:c[0],z:c[1],r:c[2]})}
// 땅 높이: 바다(z>0) → 모래(-95) → 자갈 둑 → 풀밭 → 절벽 언덕
export function H(x,z){
  let d=-z, h;
  if(d<0)h=d*.045; else h=2.1*Math.pow(clamp(d/95,0,1),1.15);
  const w=d+3*Math.sin(x*.05)+2*noise(x*.07,3.3);
  h+=2.0*ss(95,101,w)-.35*ss(102,106,w);
  const bl=d+16*(fbm(x*.022+5,1.7,3)-.45);
  h+=5*ss(112,140,bl)+22*ss(134,182,bl)+7*(fbm(x*.045,z*.03,4)-.5)*ss(108,150,d);
  {const gl=1-Math.abs(2*noise(x*.028+9+.4*noise(x*.06,z*.05),2.2)-1);h-=Math.pow(gl,5)*9*ss(120,165,bl)*(1-.4*ss(180,230,d));h+=(Math.abs(fbm(x*.13+3,z*.13,3)-.5)*3.2)*ss(118,140,bl)}
  h+=(fbm(x*.11,z*.05,3)-.44)*.55*ss(-4,16,d)*(1-.4*ss(80,100,d))+(noise(x*.9,z*.9)-.5)*.07*ss(0,10,d);
  for(const c of craters){const q=Math.hypot(x-c.x,z-c.z)/c.r;if(q<1.7){h+=q<1?-(1-q*q)*c.r*.27:0;h+=Math.exp(-((q-1.08)**2)*22)*c.r*.1}}
  return h;
}
export const N=(x,z,e=.4)=>V(H(x-e,z)-H(x+e,z),2*e,H(x,z-e)-H(x,z+e)).normalize();

export const TEX={};
export function std(d,rep,o={}){const m=new THREE.MeshStandardMaterial({map:TEX[d+'_d'],normalMap:TEX[d+'_n'],roughnessMap:TEX[d+'_r']||null,roughness:1,metalness:0,...o});return m}
export const gray=(m,k,t)=>{m.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>',`#include <map_fragment>\ndiffuseColor.rgb=mix(vec3(dot(diffuseColor.rgb,vec3(.3,.6,.1))),diffuseColor.rgb,${k})*vec3(${t});`)};return m};
// 월드 크기에 맞춘 상자 UV
export function boxUV(g,s=1){g=g.index?g.toNonIndexed():g;g.computeVertexNormals();const p=g.attributes.position,n=g.attributes.normal,uv=new Float32Array(p.count*2);for(let i=0;i<p.count;i+=3){const ax=Math.abs(n.getX(i)),ay=Math.abs(n.getY(i)),az=Math.abs(n.getZ(i));for(let k=i;k<i+3;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k);const a=ax>ay&&ax>az?[z,y]:ay>az?[x,z]:[x,y];uv[k*2]=a[0]*s;uv[k*2+1]=a[1]*s}}g.setAttribute('uv',new THREE.BufferAttribute(uv,2));return g}
export function bx(w,h,d,x=0,y=0,z=0,rx=0,ry=0,rz=0){const g=new THREE.BoxGeometry(w,h,d);g.applyMatrix4(new THREE.Matrix4().compose(V(x,y,z),new THREE.Quaternion().setFromEuler(new THREE.Euler(rx,ry,rz)),V(1,1,1)));return g}
export const merge=(a,s)=>{a=a.map(g=>{g=g.index?g.toNonIndexed():g;for(const k in g.attributes)if(k!=='position'&&k!=='normal'&&k!=='uv')g.deleteAttribute(k);return g});const g=mergeGeometries(a);return s?boxUV(g,s):g};

function texArray(names,size){
  const c=document.createElement('canvas');c.width=c.height=size;const x=c.getContext('2d',{willReadFrequently:true});const D=new Uint8Array(size*size*4*names.length);
  names.forEach((n,i)=>{x.drawImage(TEX[n].image,0,0,size,size);D.set(x.getImageData(0,0,size,size).data,i*size*size*4)});
  const t=new THREE.DataArrayTexture(D,size,size,names.length);t.format=THREE.RGBAFormat;t.wrapS=t.wrapT=THREE.RepeatWrapping;t.minFilter=THREE.LinearMipmapLinearFilter;t.magFilter=THREE.LinearFilter;t.generateMipmaps=true;t.anisotropy=8;t.needsUpdate=true;return t}
export const NOISE=`float h21(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float s=0.,a=.5;for(int i=0;i<4;i++){s+=a*vn(p);p=p*2.03+vec2(7.1,3.7);a*=.5;}return s;}`;
export function terrain(U,hi){
  const nx=hi?260:170,zs=[];for(let z=70;z>-34;z-=hi?.8:1.4)zs.push(z);for(let z=-34;z>-118;z-=hi?.55:1)zs.push(z);for(let z=-118;z>-250;z-=hi?1.3:2.2)zs.push(z);
  const xs=[];for(let i=0;i<=nx;i++){const t=i/nx*2-1;xs.push(Math.sign(t)*(Math.abs(t)*58+Math.pow(Math.abs(t),3)*190))}
  const P=new Float32Array(xs.length*zs.length*3),I=[];let k=0;for(const z of zs)for(const x of xs){P[k++]=x;P[k++]=H(x,z);P[k++]=z}
  const w=xs.length;for(let j=0;j<zs.length-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;I.push(a,a+1,a+w,a+1,a+w+1,a+w)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();
  const m=new THREE.MeshStandardMaterial({roughness:1,metalness:0,normalMap:TEX.sand_n});g.setAttribute('uv',new THREE.BufferAttribute(new Float32Array(P.length/3*2),2));
  const S=hi?1024:512,L=['sand','wet','peb','grass','cliff'];U.tD={value:texArray(L.map(n=>n+'_d'),S)};U.tN={value:texArray(L.map(n=>n+'_n'),S)};U.tR={value:texArray(L.map(n=>n+'_r'),S/2)};U.uCr={value:craters.map(c=>new THREE.Vector3(c.x,c.z,c.r))};
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying vec3 vWn;').replace('#include <begin_vertex>','#include <begin_vertex>\nvW=position;vWn=normal;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>',`#include <common>
      varying vec3 vW;varying vec3 vWn;precision highp sampler2DArray;uniform sampler2DArray tD,tN,tR;uniform float uT;uniform vec3 uCr[${craters.length}];${NOISE}
      vec4 gW;float gC,gWet,gPud,gScorch;vec2 gA,gB;float gM;vec3 gG;float gR;
      vec3 td(float l,vec2 a,vec2 b,float m){vec3 c=mix(texture(tD,vec3(a,l)).rgb,texture(tD,vec3(b,l)).rgb,m);return pow(c,vec3(2.2));}
      vec3 tn(float l,vec2 a,vec2 b,float m){return mix(texture(tN,vec3(a,l)).rgb,texture(tN,vec3(b,l)).rgb,m);}`)
    .replace('#include <map_fragment>',`
      vec2 p=vW.xz;float d=-p.y;float n1=fb(p*.09),n2=vn(p*.6),n3=fb(p*.35+9.);gM=smoothstep(.35,.65,vn(p*.23));gA=p*.30;gB=mat2(.8,.6,-.6,.8)*p*.19+.37;
      float w=d+3.*sin(p.x*.05)+2.*n1;float slope=1.-normalize(vWn).y;
      float peb=smoothstep(92.,97.,w+n3*5.)*(1.-smoothstep(103.,109.,w+n3*6.));peb=max(peb,smoothstep(.60,.68,n3)*.8*smoothstep(12.,30.,d)*(1.-smoothstep(100.,104.,d)));
      float gr=smoothstep(104.,112.,w+n3*7.-3.);float cl=smoothstep(.36,.50,slope+n3*.14)*step(105.,d);
      gWet=1.-smoothstep(26.,88.,d+n1*30.-12.);
      gPud=smoothstep(.50,.56,fb(vec2(p.x*.10,p.y*.045)+3.))*(1.-smoothstep(38.,72.,d))*smoothstep(-2.,6.,d)*(1.-peb);
      gScorch=0.;for(int i=0;i<${craters.length};i++){float q=length(p-uCr[i].xy)/uCr[i].z;gScorch=max(gScorch,1.-smoothstep(.5,1.9,q+n3*.7-.3));}
      vec3 cs=mix(td(0.,gA,gB,gM)*1.18,td(1.,gA*.8,gB*.9,gM)*vec3(1.12,1.06,1.0),clamp(gWet*.75+.25*smoothstep(.45,.6,n1),0.,1.));
      vec3 cp=td(2.,p*.42,gB*2.2,gM)*vec3(.66,.66,.65);vec3 cg=td(3.,gA*1.1,gB,gM);cg=mix(vec3(dot(cg,vec3(.3,.6,.1))),cg,.75)*vec3(.82,1.22,.72);
      vec2 cu=vec2(p.x+p.y*.4,vW.y*1.3)*.11;vec3 cc=pow(texture(tD,vec3(cu,4.)).rgb,vec3(2.2));cc=mix(vec3(dot(cc,vec3(.3,.6,.1))),cc,.22)*vec3(.62,.58,.47);
      cg*=.55+.9*fb(p*.16+20.);cg=mix(cg,cs*.7,smoothstep(.52,.62,n3)*.8*(1.-smoothstep(112.,126.,d)));
      vec3 c=mix(cs,cp,peb);c=mix(c,cg,gr);c=mix(c,cc,cl);
      vec3 q=mix(tn(0.,gA,gB,gM),tn(1.,gA*.8,gB*.9,gM),gWet);q=mix(q,tn(2.,p*.42,gB*2.2,gM),peb);q=mix(q,tn(3.,gA*1.1,gB,gM),gr);q=mix(q,texture(tN,vec3(cu,4.)).rgb,cl);
      // 물결 자국
      float rp=sin((p.y+2.2*n1*2.+.25*sin(p.x*1.3))*9.);q.y+=rp*.055*smoothstep(.35,.6,n1)*(1.-peb)*(1.-gr)*smoothstep(6.,20.,d);
      gR=mix(.95,.60,gWet);gR=mix(gR,.75,peb);gR=mix(gR,.96,gr);{float l_=dot(c,vec3(.3,.6,.1));float bl_=smoothstep(.30,.62,fb(p*vec2(.05,.13)+7.));vec3 dry=vec3(1.20,.98,.72),dmp=vec3(1.10,.86,.62);vec3 sc_=mix(vec3(l_),c,.55)*mix(dry,dmp,gWet);sc_=pow(max(sc_,0.),vec3(1.18))*1.22;sc_*=mix(1.04,.60,bl_*.75);
      // 발자국과 끌린 자국
      vec2 f_=p*vec2(1.5,1.15);vec2 fi=floor(f_),ff=fract(f_)-.5;float hh=h21(fi+3.);vec2 of=vec2(hh-.5,h21(fi+9.)-.5)*.5;float ft=1.-smoothstep(.10,.24,length((ff-of)*vec2(1.7,1.)));ft*=step(.45,hh)*smoothstep(.44,.56,fb(p*.12+31.))*(1.-peb)*(1.-gr);sc_*=1.-.42*ft;q.xy+=(ff-of)*ft*.9;
      c=mix(mix(sc_,c*vec3(1.04,.97,.86),peb),c,max(gr,cl));c*=mix(1.,.66,gWet*(1.-gr)*(1.-gPud*.3));}
      float swash=smoothstep(3.5,-1.,d+1.4*sin(uT*.55+p.x*.03)+n1*2.);gPud=max(gPud,swash*.9);
      c=mix(c,c*vec3(.42,.40,.38),gScorch*.75);gPud*=1.-gScorch*.6;
      c*=mix(1.,.50,gPud);gR=mix(gR,.13,gPud);q=mix(q,vec3(.5,.5,1.),gPud*.93);c*=.86+.3*n1;gG=q*2.-1.;
      c*=mix(vec3(.88,.86,.83),vec3(1.),gr);c*=1.-gr*.62*smoothstep(.50,.60,fb(p*.21+40.))*smoothstep(112.,124.,d);diffuseColor.rgb=c;`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=gR;')
    .replace('#include <normal_fragment_maps>',`vec3 wn=normalize(vWn);vec3 tt=normalize(vec3(1,0,0)-wn*wn.x),bb=normalize(cross(tt,wn));wn=normalize(tt*gG.x*1.25+bb*-gG.y*1.25+wn*max(gG.z,.2));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)};
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;return o}

export function water(U){
  // 반복되는 물결 노멀
  const S=256,c=document.createElement('canvas');c.width=c.height=S;const x=c.getContext('2d'),im=x.createImageData(S,S),h=new Float32Array(S*S),W=[];for(let i=0;i<46;i++){const k=1+Math.floor(Math.pow(R(),1.6)*26),a=R()*6.28;W.push([Math.round(Math.cos(a)*k),Math.round(Math.sin(a)*k),R()*6.28,1/Math.pow(k,1.05)])}
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){let s=0;for(const w of W){const v=Math.sin((i*w[0]+j*w[1])/S*6.28318+w[2]);s+=w[3]*(1-Math.abs(v))*1.6}h[j*S+i]=s}
  for(let j=0;j<S;j++)for(let i=0;i<S;i++){const a=h[j*S+(i+1)%S]-h[j*S+(i+S-1)%S],b=h[((j+1)%S)*S+i]-h[((j+S-1)%S)*S+i],n=V(-a*3,-b*3,1).normalize(),k=(j*S+i)*4;im.data[k]=n.x*127+128;im.data[k+1]=n.y*127+128;im.data[k+2]=n.z*127+128;im.data[k+3]=255}
  x.putImageData(im,0,0);const nt=new THREE.CanvasTexture(c);nt.wrapS=nt.wrapT=THREE.RepeatWrapping;nt.anisotropy=8;nt.generateMipmaps=true;U.tW={value:nt};U.uB={value:Array.from({length:8},()=>new THREE.Vector3(0,9999,0))};
  const zs=[],xs=[];for(let z=-6;z<30;z+=.7)zs.push(z);for(let z=30;z<180;z+=1.6)zs.push(z);for(let z=180;z<2600;z*=1.12)zs.push(z);for(let i=0;i<=150;i++){const t=i/75-1;xs.push(Math.sign(t)*(Math.abs(t)*70+Math.pow(Math.abs(t),4)*2400))}
  const P=[],I=[];for(const z of zs)for(const q of xs)P.push(q,0,z);const w=xs.length;for(let j=0;j<zs.length-1;j++)for(let i=0;i<w-1;i++){const a=j*w+i;I.push(a,a+w,a+1,a+1,a+w,a+w+1)}
  const g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.Float32BufferAttribute(P,3));g.setIndex(I);g.computeVertexNormals();g.setAttribute('uv',new THREE.Float32BufferAttribute(new Float32Array(P.length/3*2),2));
  const m=new THREE.MeshStandardMaterial({color:0x1c2a2a,roughness:.12,metalness:0,transparent:true,normalMap:nt,envMapIntensity:1.15});
  m.onBeforeCompile=s=>{Object.assign(s.uniforms,U);const wv=`uniform float uT;
    vec3 wave(vec2 p,out vec2 gd){float a=smoothstep(-4.,26.,p.y)*.9+.1;float t=uT;float h=0.;gd=vec2(0.);vec4 A[5];A[0]=vec4(.05,-.16,1.0,.34);A[1]=vec4(-.09,-.27,1.35,.20);A[2]=vec4(.31,-.33,1.8,.10);A[3]=vec4(-.42,-.21,2.0,.08);A[4]=vec4(.12,-.75,2.7,.05);
      for(int i=0;i<5;i++){float f=dot(A[i].xy,p)*-1.+t*A[i].z;float q=sin(f);h+=A[i].w*q*a;gd+=A[i].w*a*cos(f)*-A[i].xy;}
      return vec3(0.,h,0.);}`;
    s.vertexShader=s.vertexShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vH;'+wv).replace('#include <begin_vertex>','vec2 gd;vec3 wo=wave(position.xz,gd);vec3 transformed=position+wo;vW=transformed;vH=wo.y;');
    s.fragmentShader=s.fragmentShader.replace('#include <common>','#include <common>\nvarying vec3 vW;varying float vH;uniform sampler2D tW;uniform vec3 uB[8];'+wv+NOISE)
    .replace('#include <map_fragment>',`vec2 p=vW.xz;for(int i=0;i<8;i++){vec2 q=p-uB[i].xy;float s_=sin(uB[i].z),c_=cos(uB[i].z);q=vec2(c_*q.x-s_*q.y,s_*q.x+c_*q.y);if(abs(q.x)<1.58&&abs(q.y)<5.12)discard;}float dep=p.y*.045+vW.y;float fo=fb(p*.8+vec2(uT*.12,-uT*.3)),fd=fb(p*2.6-vec2(0.,uT*.35));
      float lace=smoothstep(.42,.62,fo*.55+fd*.5);float ph=fract((p.y+3.*vn(p*.06)+uT*1.7)/13.);float br=smoothstep(26.,4.,p.y)*smoothstep(.55,.98,ph)*(1.-smoothstep(.985,1.,ph));
      float edge=smoothstep(.34,.0,dep);float cap=smoothstep(.34,.62,vH)*smoothstep(8.,40.,p.y);float foam=clamp(br*1.1*lace+edge*lace*1.0+cap*smoothstep(.5,.75,fd)*.45*smoothstep(160.,40.,length(p-cameraPosition.xz))+smoothstep(16.,0.,p.y)*smoothstep(.5,.7,fd)*.3,0.,1.);
      diffuseColor.rgb=mix(mix(vec3(.034,.042,.040),vec3(.10,.095,.07),smoothstep(28.,2.,p.y)),vec3(.44,.46,.45),foam);diffuseColor.a=clamp(smoothstep(.0,.55,dep)*.93+foam,0.,1.)*smoothstep(-.02,.05,dep+.03);`)
    .replace('#include <roughnessmap_fragment>','float roughnessFactor=mix(.10+.12*smoothstep(20.,260.,length(p-cameraPosition.xz)),.8,foam);')
    .replace('#include <normal_fragment_maps>',`vec2 gd;wave(p,gd);float ds=length(p-cameraPosition.xz);vec3 a1=texture2D(tW,p*.11+uT*vec2(.012,-.02)).xyz*2.-1.,a2=texture2D(tW,p*.037-uT*vec2(.006,.011)).xyz*2.-1.,a3=texture2D(tW,p*.31+uT*vec2(-.03,-.04)).xyz*2.-1.;vec2 dn=(a1.xy*.55+a2.xy*.6+a3.xy*.35*smoothstep(50.,5.,ds))*mix(.62,.28,smoothstep(20.,300.,ds));
      vec3 wn=normalize(vec3(-gd.x+dn.x,1.,-gd.y+dn.y));normal=normalize((viewMatrix*vec4(wn,0.)).xyz);`)};
  const o=new THREE.Mesh(g,m);o.receiveShadow=true;o.renderOrder=2;return o}
export function wh(x,z,t){const a=ss(-4,26,z)*.9+.1,A=[[.05,-.16,1,.34],[-.09,-.27,1.35,.2],[.31,-.33,1.8,.1],[-.42,-.21,2,.08],[.12,-.75,2.7,.05]];let h=0;for(const w of A)h+=w[3]*Math.sin(-(w[0]*x+w[1]*z)+t*w[2])*a;return h}

// 상륙정(LCVP): 앞이 -z
export function lcvp(){
  const g=new THREE.Group(),hull=std('hull',1,{color:0xb9bdb8,roughness:.75});hull.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nfloat l_=dot(diffuseColor.rgb,vec3(.3,.6,.1));diffuseColor.rgb=mix(vec3(l_),diffuseColor.rgb,.12)*vec3(1.45,1.52,1.55);')};
  const wood=std('wood',1,{color:0x9a9486}),dark=new THREE.MeshStandardMaterial({color:0x24272a,roughness:.55,metalness:.7});
  const A=[],B=[],C=[];const L=10.4,hw=1.62;
  for(const s of [-1,1]){A.push(bx(.07,1.55,L-.2,s*hw,1.02,.1));A.push(bx(.06,.8,L-1.2,s*(hw-.13),-.02,.4,0,0,s*.38));A.push(bx(.2,.07,L-.1,s*(hw+.02),1.82,.1));A.push(bx(.09,.10,L-.4,s*(hw+.05),1.25,.1));A.push(bx(.09,.10,L-.4,s*(hw+.05),.62,.1));
    for(let i=0;i<11;i++)C.push(bx(.07,1.5,.09,s*(hw-.07),1.03,-4.7+i*.92));for(let i=0;i<3;i++)C.push(bx(.05,.12,L-.8,s*(hw-.06),.55+i*.42,.1));
    A.push(bx(.10,1.75,.22,s*(hw-.02),1.0,-L/2+.12))}
  C.push(bx(3.1,.08,L-.6,0,.22,0));for(let i=0;i<22;i++)C.push(bx(3.05,.02,.05,0,.27,-4.8+i*.45));
  A.push(bx(3.2,1.6,.08,0,1.0,L/2-.1),bx(3.2,.08,2.0,0,1.35,4.2),bx(1.1,.75,1.2,.75,1.75,4.2),bx(.5,1.1,.5,-.9,1.6,4.0));
  const a=new THREE.Mesh(merge(A,.35),hull),c=new THREE.Mesh(merge(C,.6),wood);g.add(a,c);
  const D=[];for(const s of [-1,1]){const t=new THREE.CylinderGeometry(.07,.07,.5,12);t.rotateX(Math.PI/2);t.translate(s*.9,2.2,3.4);D.push(t)}g.add(new THREE.Mesh(merge(D),dark));
  const ramp=new THREE.Group();ramp.position.set(0,.24,-L/2+.05);const Q=[bx(2.95,1.95,.09,0,.98,0)],E=[];for(let i=0;i<4;i++)Q.push(bx(.10,1.9,.09,-1.2+i*.8,.98,-.08));for(let i=0;i<7;i++)E.push(bx(2.7,.045,.05,0,.2+i*.28,.07));Q.push(bx(2.95,.12,.11,0,1.92,0),bx(2.95,.10,.11,0,.06,0));
  ramp.add(new THREE.Mesh(merge(Q,.35),hull),new THREE.Mesh(merge(E,.6),wood));g.add(ramp);g.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});g.userData.ramp=ramp;return g}

export function obstacles(sc,cov){
  const rust=gray(std('rust',1,{color:0x9d958e,roughness:.85,metalness:.15}),'.45','1.15,1.1,1.05'),wood=std('wood',1,{color:0xc6bba8});
  // 체코 고슴도치: L자 강철 세 개
  const L=[];const beam=q=>{const a=bx(.14,.018,1.9,0,-.06,0),b=bx(.018,.14,1.9,-.06,0,0),c=bx(.14,.018,1.9,0,.06,0);for(const g of [a,b,c]){g.applyQuaternion(q);L.push(g)}};
  const e=(x,y,z)=>new THREE.Quaternion().setFromEuler(new THREE.Euler(x,y,z));beam(e(.78,.0,.0));beam(e(-.72,2.09,.35));beam(e(.70,4.19,-.35));L.push(bx(.3,.3,.02,0,0,.09,0,0,.5),bx(.02,.3,.3,.09,0,0,.4,0,0));
  const hg=merge(L,1.1),P=[];const add=(x,z,s=1.25)=>{P.push([x,z,s]);cov.push({x,z,r:.75*s,h:1.25*s,k:'hedge'})};
  [[-3.2,-19],[5.5,-24],[-12,-24],[14,-18],[1.6,-37],[-8.5,-43],[11.5,-39],[22,-46],[-19,-38],[-1.8,-55],[6.8,-61],[-12.5,-62],[17,-70],[-27,-66],[30,-58],[-34,-30],[34,-24],[2.8,-76],[-7,-77],[46,-44],[-46,-48],[-52,-20],[56,-26],[-22,-14],[26,-12]].forEach(p=>add(...p));
  const im=new THREE.InstancedMesh(hg,rust,P.length),m=new THREE.Matrix4();P.forEach((p,i)=>{m.compose(V(p[0],H(p[0],p[1])+.52*p[2],p[1]),e(rr(-.15,.15),R()*6.28,rr(-.15,.15)),V(1,1,1).multiplyScalar(p[2]));im.setMatrixAt(i,m)});im.castShadow=im.receiveShadow=true;sc.add(im);
  // 통나무 경사대
  const T=[];const lg=(a,b,r)=>{const d=b.clone().sub(a),g=new THREE.CylinderGeometry(r*.85,r,d.length(),9,1);g.applyQuaternion(new THREE.Quaternion().setFromUnitVectors(V(0,1,0),d.clone().normalize()));g.translate(...a.clone().add(b).multiplyScalar(.5).toArray());const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*1.1,u.getY(i)*d.length()*.45);T.push(g)};
  for(const [x,z] of [[-6,-9],[9,-7],[-17,-6],[20,-9],[-29,-10],[33,-8],[44,-10],[-42,-9],[-15,-32],[17,-30],[-30,-42],[38,-40]]){const y=H(x,z);lg(V(x,y-.4,z+3.4),V(x+rr(-.2,.2),y+2.4,z-1.6),.15);lg(V(x-.9,y-.4,z-2),V(x,y+2.2,z-1.2),.12);lg(V(x+.9,y-.4,z-2),V(x,y+2.2,z-1.2),.12);cov.push({x,z:z-1.4,r:.5,h:1.6,k:'log'})}
  for(let i=0;i<26;i++){const x=rr(-62,62),z=rr(-16,-2)+(i%2?-22:0),y=H(x,z);lg(V(x,y-.5,z),V(x+rr(-.25,.25),y+rr(1.4,2.5),z+rr(-.3,.3)),.11)}
  // 자갈 둑 위 말뚝 벽
  for(let x=-90;x<90;x+=.36){const zz=-(98.6-3*Math.sin(x*.05)-2*noise(x*.07,3.3));if(noise(x*.14,8)>.36){const y=H(x,zz);lg(V(x,y-.8,zz),V(x+rr(-.03,.03),y+rr(.45,.95),zz+rr(-.06,.06)),rr(.14,.18))}}
  const w=new THREE.Mesh(merge(T),wood);w.castShadow=w.receiveShadow=true;sc.add(w);
  // 철조망
  const wm=new THREE.MeshStandardMaterial({color:0x3a332d,roughness:.7,metalness:.6}),pts=[];const Wg=[];for(const [z0,rad] of [[-105.5,.5],[-107.2,.45]]){let c=[];for(let i=0;i<3400;i++){const x=-70+i*.041,a=i*.36,z=z0+3*Math.sin(x*.05)*-1*-1+noise(x*.2,1)*.8;c.push(V(x,H(x,z)+rad*.85+Math.sin(a)*rad,z+Math.cos(a)*rad))}Wg.push(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(c),5200,.011,3))}
  const wi=new THREE.Mesh(merge(Wg),wm);wi.castShadow=false;sc.add(wi);
  const st=[];for(let x=-70;x<70;x+=3.1){const z=-106.2+3*Math.sin(x*.05),y=H(x,z);st.push(bx(.05,1.5,.05,x,y+.6,z,rr(-.12,.12),0,rr(-.12,.12)))}const s2=new THREE.Mesh(merge(st,1),rust);s2.castShadow=true;sc.add(s2);
}
export function bunker(sc,x,z,ry){
  const m=std('conc',1,{color:0xe8e0cc});const g=new THREE.Group(),y=H(x,z)+.2;const A=[bx(9,1.5,1.4,0,.3,0),bx(9,.95,3.2,0,3.0,-.8),bx(2.6,1.5,1.4,-3.2,1.75,0),bx(2.6,1.5,1.4,3.2,1.75,0),bx(1.2,4,6,-3.9,1.2,-3),bx(1.2,4,6,3.9,1.2,-3),bx(9,4,1,0,1.2,-6),bx(10,.35,3.6,0,3.6,-1),bx(.5,1.0,2.2,-2.05,1.7,.8,0,.35,0),bx(.5,1.0,2.2,2.05,1.7,.8,0,-.35,0),bx(13,2.6,3,0,-.9,-1),bx(9,.4,5,0,3.1,-3.4)];
  const o=new THREE.Mesh(merge(A,.22),m);o.castShadow=o.receiveShadow=true;g.add(o);const dk=new THREE.Mesh(new THREE.BoxGeometry(5,1.4,.1),new THREE.MeshBasicMaterial({color:0x050505}));dk.position.set(0,1.75,-2.2);g.add(dk);
  // 흙더미
  g.position.set(x,y,z);g.rotation.y=ry;sc.add(g);g.updateMatrixWorld();return {g,muzzle:g.localToWorld(V(0,1.75,1.0)),slot:g.localToWorld(V(0,1.55,-1.0))}}
export function ships(sc){
  const m=new THREE.MeshStandardMaterial({color:0x2c3236,roughness:.9}),A=[];const ship=(x,z,s,ry)=>{const q=[];const sh=new THREE.Shape();sh.moveTo(-60,4);sh.lineTo(-54,-2);sh.lineTo(52,-2);sh.lineTo(66,8);sh.lineTo(30,5.5);sh.lineTo(-40,4.5);const h=new THREE.ExtrudeGeometry(sh,{depth:12,bevelEnabled:false});h.translate(0,0,-6);q.push(h,bx(26,7,9,4,8,0),bx(12,6,8,10,14,0),bx(5,5,6,12,19,0),bx(5,11,5,-8,14,0),bx(5,9,5,-20,12,0),bx(.7,24,.7,8,24,0),bx(.6,18,.6,-14,20,0),bx(9,3.4,7,34,8,0),bx(9,3.4,7,-34,7,0),bx(12,.7,.7,43,9,0,0,0,.2),bx(12,.7,.7,-43,8,0,0,0,-.2));const g=merge(q);g.scale(s,s,s);g.rotateY(ry);g.translate(x,0,z);A.push(g)};
  ship(-330,1050,1.1,.1);ship(120,1300,1.35,-.15);ship(520,1100,1,.2);ship(-760,1350,1.3,.05);ship(-90,820,.55,.5);ship(330,760,.5,-.4);const o=new THREE.Mesh(merge(A),m);sc.add(o)}
