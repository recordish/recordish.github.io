// 들판 길찾기: 칸마다 목표까지의 거리를 퍼뜨려 적고, 병사는 거리가 줄어드는 쪽으로 간다
export class Nav{
  constructor(x0,x1,z0,z1,s,bad){Object.assign(this,{x0,z0,s,w:Math.ceil((x1-x0)/s),h:Math.ceil((z1-z0)/s)});const B=this.B=new Uint8Array(this.w*this.h);for(let j=0;j<this.h;j++)for(let i=0;i<this.w;i++)if(!i||!j||i===this.w-1||j===this.h-1||bad(x0+(i+.5)*s,z0+(j+.5)*s))B[j*this.w+i]=1;this.q=new Int32Array(this.w*this.h*3)}
  id(x,z){const i=Math.floor((x-this.x0)/this.s),j=Math.floor((z-this.z0)/this.s);return i<0||j<0||i>=this.w||j>=this.h?-1:j*this.w+i}
  bad(x,z){const k=this.id(x,z);return k<0||this.B[k]===1}
  free(x,z){let k=this.id(x,z);if(k>=0&&!this.B[k])return k;for(let r=1;r<9;r++)for(let a=0;a<16;a++){k=this.id(x+Math.cos(a*.3927)*r*this.s*.8,z+Math.sin(a*.3927)*r*this.s*.8);if(k>=0&&!this.B[k])return k}return -1}
  field(x,z){const D=new Float32Array(this.w*this.h).fill(1e6),s=this.free(x,z),w=this.w,Q=this.q,N=Q.length;if(s<0)return D;let a=0,b=0,n=1;D[s]=0;Q[b++]=s;while(n>0){const k=Q[a];a=(a+1)%N;n--;const d=D[k];for(const [o,c] of [[1,1],[-1,1],[w,1],[-w,1],[w+1,1.41],[w-1,1.41],[-w+1,1.41],[-w-1,1.41]]){const q=k+o;if(this.B[q])continue;if(c>1&&(this.B[k+(o>0?w:-w)]||this.B[k+(o>0?o-w:o+w)]))continue;const e=d+c*this.s;if(e<D[q]-.01){D[q]=e;Q[b]=q;b=(b+1)%N;n++}}}return D}
  get(D,x,z){if(!D)return 1e6;const k=this.free(x,z);return k<0?1e6:D[k]}
  // 가장 많이 가까워지는 쪽(둘레 두 칸까지 살핀다)
  dir(D,x,z){const k=this.free(x,z);if(k<0||!D)return [0,0];const w=this.w;let b=D[k],bi=0,bj=0;for(let j=-2;j<=2;j++)for(let i=-2;i<=2;i++){const q=k+j*w+i;if(q<0||q>=D.length||this.B[q])continue;if((Math.abs(i)>1||Math.abs(j)>1)&&this.B[k+Math.round(j/2)*w+Math.round(i/2)])continue;if(D[q]<b){b=D[q];bi=i;bj=j}}const i=k%w+bi,j=Math.floor(k/w)+bj,dx=this.x0+(i+.5)*this.s-x,dz=this.z0+(j+.5)*this.s-z,L=Math.hypot(dx,dz)||1;return [dx/L,dz/L]}
  wall(x0,z0,x1,z1){const L=Math.hypot(x1-x0,z1-z0),n=Math.ceil(L/.4);for(let i=1;i<n;i++)if(this.bad(x0+(x1-x0)*i/n,z0+(z1-z0)*i/n))return true;return false}
}
