import * as THREE from 'three';
// 화면 후처리: 반투명 입자 합성, 접촉 그늘(SSAO), 번짐, 영화 색감, 조준 흐림, 필름 입자
const VS='varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,0.,1.);}';
export class Post{
  constructor(r,q){this.r=r;this.q=q;this.cam=new THREE.OrthographicCamera(-1,1,1,-1,0,1);this.sc=new THREE.Scene();this.quad=new THREE.Mesh(new THREE.PlaneGeometry(2,2));this.quad.frustumCulled=false;this.sc.add(this.quad);
    const M=(f,u)=>new THREE.ShaderMaterial({vertexShader:VS,fragmentShader:'varying vec2 v;\n'+f,uniforms:u,depthTest:false,depthWrite:false});
    this.ao=M(`uniform sampler2D tDepth;uniform vec2 res;uniform float n,f,tx,ty,tm;float lz(vec2 u){float d=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-d*(f-n));}
      vec3 vp(vec2 u,float z){return vec3((u*2.-1.)*vec2(tx,ty)*z,-z);}float h(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
      void main(){float z=lz(v);if(z>160.){gl_FragColor=vec4(1.);return;}vec3 p=vp(v,z);vec2 e=1./res;float zr=lz(v+vec2(e.x,0.)),zl=lz(v-vec2(e.x,0.)),zu=lz(v+vec2(0.,e.y)),zd=lz(v-vec2(0.,e.y));
      vec3 dx=abs(zr-z)<abs(zl-z)?vp(v+vec2(e.x,0.),zr)-p:p-vp(v-vec2(e.x,0.),zl),dy=abs(zu-z)<abs(zd-z)?vp(v+vec2(0.,e.y),zu)-p:p-vp(v-vec2(0.,e.y),zd);vec3 N=normalize(cross(dx,dy));
      float a=h(gl_FragCoord.xy)*6.283,o=0.;float R=mix(.12,.75,smoothstep(.5,4.,z));for(int i=0;i<12;i++){float fi=float(i)+.5,r=sqrt(fi/12.),an=a+fi*2.399;vec2 u=v+vec2(cos(an)/tx,sin(an)/ty)*.5*R*r/z;float zz=lz(u);vec3 q=vp(u,zz)-p;float l=length(q);o+=max(0.,dot(N,q/l)-.12)*smoothstep(R*1.6,R*.3,l);}
      gl_FragColor=vec4(vec3(clamp(1.-o/12.*2.3,0.,1.)),1.);}`,{tDepth:{value:null},res:{value:new THREE.Vector2()},n:{value:.05},f:{value:3000},tx:{value:1},ty:{value:1},tm:{value:0}});
    this.bl=M(`uniform sampler2D t,tDepth;uniform vec2 d;uniform float n,f;float lz(vec2 u){float q=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-q*(f-n));}void main(){float z=lz(v),s=0.,w=0.;for(int i=-3;i<=3;i++){vec2 u=v+d*float(i);float k=exp(-abs(lz(u)-z)*6./(1.+z*.12))*(1.-abs(float(i))*.2);s+=texture2D(t,u).r*k;w+=k;}gl_FragColor=vec4(vec3(s/w),1.);}`,{t:{value:null},tDepth:{value:null},d:{value:new THREE.Vector2()},n:{value:.05},f:{value:3000}});
    this.mix=M(`uniform sampler2D tC,tP,tA;void main(){vec3 c=texture2D(tC,v).rgb;float a=texture2D(tA,v).r;c*=mix(1.,a,.92);vec4 p=texture2D(tP,v);gl_FragColor=vec4(c*(1.-clamp(p.a,0.,1.))+p.rgb,1.);}`,{tC:{value:null},tP:{value:null},tA:{value:null}});
    this.dn=M(`uniform sampler2D t;uniform vec2 px;uniform float k;void main(){vec3 s=vec3(0.);float W=0.;for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){vec3 c=min(texture2D(t,v+vec2(x,y)*px*1.1).rgb,vec3(30.));if(k>0.){float l=max(c.r,max(c.g,c.b));c*=smoothstep(k,k*2.2,l);}float w=(x==0?2.:1.)*(y==0?2.:1.);s+=c*w;W+=w;}gl_FragColor=vec4(s/W,1.);}`,{t:{value:null},px:{value:new THREE.Vector2()},k:{value:0}});
    this.up=M(`uniform sampler2D t,b;uniform vec2 px;void main(){vec3 s=vec3(0.);for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++)s+=texture2D(t,v+vec2(x,y)*px).rgb*(x==0?2.:1.)*(y==0?2.:1.);gl_FragColor=vec4(texture2D(b,v).rgb+s/16.*.85,1.);}`,{t:{value:null},b:{value:null},px:{value:new THREE.Vector2()}});
    this.fin=M(`uniform sampler2D t,b,tDepth;uniform float T,ads,hurt,sup,exp_,n,f,wet,fl;uniform vec2 res;float lz(vec2 u){float q=texture2D(tDepth,u).x*2.-1.;return 2.*n*f/(f+n-q*(f-n));}
      float h(vec2 p){p=fract(p*vec2(443.897,441.423));p+=dot(p,p+19.19);return fract(p.x*p.y);}
      vec3 aces(vec3 x){return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);}
      void main(){vec2 c=v-.5;vec2 q=c*vec2(res.x/res.y,1.);float r=dot(q,q);float z=lz(v);
        // 가까운 총은 조준할 때 흐리게, 제압 사격 때는 가장자리가 흐려진다
        float bl=ads*smoothstep(.62,.16,z)*4.5+sup*smoothstep(.05,.5,r)*5.+hurt*smoothstep(.08,.5,r)*4.;vec3 s=vec3(0.);
        if(bl>.25){float W=0.;for(int i=0;i<14;i++){float fi=float(i)+.5,a=fi*2.399+h(v)*0.,rr_=sqrt(fi/14.);vec2 u=v+vec2(cos(a),sin(a))*rr_*bl/res;s+=texture2D(t,u).rgb;W+=1.;}s/=W;}
        else{vec2 ca=c*r*.0014;s=vec3(texture2D(t,v-ca).r,texture2D(t,v).g,texture2D(t,v+ca).b);
          vec3 nb=(texture2D(t,v+vec2(1,0)/res).rgb+texture2D(t,v-vec2(1,0)/res).rgb+texture2D(t,v+vec2(0,1)/res).rgb+texture2D(t,v-vec2(0,1)/res).rgb)*.25;s=max(s+(s-nb)*.30,vec3(0.));}
        s+=texture2D(b,v).rgb*.075;s*=exp_;s=aces(s);
        float l=dot(s,vec3(.3,.59,.11));s=mix(vec3(l),s,.86-.5*hurt);s=mix(s,s*s*(3.-2.*s),.42);
        s*=mix(vec3(.93,1.0,1.045),vec3(1.05,1.0,.92),smoothstep(.12,.72,l));s=s*.985+vec3(.006,.008,.011);
        s*=1.-smoothstep(.18,1.05,r)*.62;s=mix(s,vec3(l*.55,.02,.01),hurt*smoothstep(.10,.75,r)*.75);s*=1.-sup*.12;
        s=pow(max(s,0.),vec3(1./2.2));s+=(h(v*res+fract(T)*91.)-.5)*(.030-.012*l);s=mix(s,vec3(1.),fl);gl_FragColor=vec4(s,1.);}`,{t:{value:null},b:{value:null},tDepth:{value:null},T:{value:0},ads:{value:0},hurt:{value:0},sup:{value:0},exp_:{value:1.0},n:{value:.05},f:{value:3000},wet:{value:0},fl:{value:0},res:{value:new THREE.Vector2()}});
  }
  size(w,h){const H=THREE.HalfFloatType,o={type:H,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter,depthBuffer:false};for(const k of ['A','P','S1','S2','C'])this[k]?.dispose();(this.B||[]).forEach(x=>x.dispose());
    this.w=w;this.h=h;this.A=new THREE.WebGLRenderTarget(w,h,{type:H,samples:this.q.msaa,minFilter:THREE.LinearFilter,magFilter:THREE.LinearFilter});this.A.depthTexture=new THREE.DepthTexture(w,h,THREE.UnsignedIntType);
    const a=w>>1,b=h>>1;this.P=new THREE.WebGLRenderTarget(a,b,o);this.S1=new THREE.WebGLRenderTarget(a,b,{...o,type:THREE.UnsignedByteType});this.S2=this.S1.clone();this.C=new THREE.WebGLRenderTarget(w,h,o);this.B=[];this.B2=[];let x=a,y=b;for(let i=0;i<5;i++){this.B.push(new THREE.WebGLRenderTarget(x,y,o));this.B2.push(new THREE.WebGLRenderTarget(x,y,o));x=Math.max(2,x>>1);y=Math.max(2,y>>1)}}
  pass(m,t){this.quad.material=m;this.r.setRenderTarget(t);this.r.render(this.sc,this.cam)}
  render(scene,fx,cam,o){const r=this.r,D=this.A.depthTexture;r.autoClear=true;r.setRenderTarget(this.A);r.render(scene,cam);
    const cc=r.getClearColor(new THREE.Color()),ca=r.getClearAlpha();r.setClearColor(0,0);fx.dep.value=D;fx.res.value.set(this.P.width,this.P.height);r.setRenderTarget(this.P);r.clear();r.shadowMap.autoUpdate=false;r.render(fx.scene,cam);r.shadowMap.autoUpdate=true;r.setClearColor(cc,ca);
    const ty=Math.tan(cam.fov*Math.PI/360),tx=ty*cam.aspect;let u=this.ao.uniforms;u.tDepth.value=D;u.res.value.set(this.S1.width,this.S1.height);u.tx.value=tx;u.ty.value=ty;
    if(this.q.ao){this.pass(this.ao,this.S1);u=this.bl.uniforms;u.tDepth.value=D;u.t.value=this.S1.texture;u.d.value.set(1.2/this.S1.width,0);this.pass(this.bl,this.S2);u.t.value=this.S2.texture;u.d.value.set(0,1.2/this.S1.height);this.pass(this.bl,this.S1)}else{r.setRenderTarget(this.S1);r.setClearColor(0xffffff,1);r.clear();r.setClearColor(cc,ca)}
    u=this.mix.uniforms;u.tC.value=this.A.texture;u.tP.value=this.P.texture;u.tA.value=this.S1.texture;this.pass(this.mix,this.C);
    let s=this.C;u=this.dn.uniforms;for(let i=0;i<5;i++){u.t.value=s.texture;u.px.value.set(1/s.width,1/s.height);u.k.value=i?0:1.15;this.pass(this.dn,this.B[i]);s=this.B[i]}
    u=this.up.uniforms;let t=this.B[4];for(let i=3;i>=0;i--){u.t.value=t.texture;u.b.value=this.B[i].texture;u.px.value.set(1/t.width,1/t.height);this.pass(this.up,this.B2[i]);t=this.B2[i]}
    u=this.fin.uniforms;u.t.value=this.C.texture;u.b.value=t.texture;u.tDepth.value=D;u.res.value.set(this.w,this.h);for(const k in o)u[k].value=o[k];this.pass(this.fin,null)}
}
