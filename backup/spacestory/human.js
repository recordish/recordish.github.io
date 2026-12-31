// 인물 그래픽: Normandy D-Day 게임(normandy.recordish.com)의 "실물사람그래픽" 코드를 옮긴 것
(function () {
'use strict';
if (!window.THREE || !window.__R) return
const T3 = THREE, V = (x, y, z) => new T3.Vector3(x, y, z), $ = s => document.querySelector(s), R = window.__R
const { sin, cos, min, max, abs, hypot, random, PI, floor, exp } = Math
const clamp = (v, a, b) => min(b, max(a, v)), lerp = (a, b, t) => a + (b - a) * t
const LOW = false, GFX = [.8, .45, .8], F = v => v.toFixed(3)
const HASH = 'float gH0(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}', GL2 = R.capabilities.isWebGL2, uN = { value: null }
if (GL2) { const t = new T3.WebGLRenderTarget(256, 256, { minFilter: T3.NearestFilter, magFilter: T3.NearestFilter, wrapS: T3.RepeatWrapping, wrapT: T3.RepeatWrapping, depthBuffer: false, stencilBuffer: false }), s = new T3.Scene(), q = new T3.Mesh(new T3.PlaneGeometry(2, 2), new T3.ShaderMaterial({ depthTest: false, depthWrite: false, vertexShader: 'void main(){gl_Position=vec4(position.xy,0.,1.);}', fragmentShader: HASH + 'float w(vec2 p){return gH0(mod(p+128.,256.)-128.);}void main(){vec2 i=floor(gl_FragCoord.xy);gl_FragColor=vec4(w(i),w(i+vec2(1,0)),w(i+vec2(0,1)),w(i+vec2(1,1)));}' })), bake = () => { R.setRenderTarget(t); R.render(s, new T3.Camera()); R.setRenderTarget(null) }; q.frustumCulled = false; s.add(q); uN.value = t.texture; bake(); $('#c').addEventListener('webglcontextrestored', () => setTimeout(bake)) }
const SUNL = 'normalize(vec3(-.8,.3,.3))', NTEX = GL2 ? `uniform sampler2D nT;
float gH(vec2 p){return texelFetch(nT,ivec2(p)&255,0).r;}
float gN(vec2 p){vec2 i=floor(p),f=p-i;f=f*f*(3.-2.*f);vec4 t=texelFetch(nT,ivec2(i)&255,0);t.xy=mix(t.xz,t.yw,f.x);return mix(t.x,t.y,f.y);}
` : `${HASH}
float gH(vec2 p){return gH0(p);}
float gN(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(gH(i),gH(i+vec2(1,0)),f.x),mix(gH(i+vec2(0,1)),gH(i+vec2(1,1)),f.x),f.y);}
`, GLSL = `
#if defined(STANDARD)||defined(NTX)
${NTEX}
// 미군 얼룩무늬: 황록 바탕에 풀색·갈색 얼룩, 갈색 둘레에 어두운 점
vec3 gCamo(vec2 p){vec2 w=p+vec2(gN(p*31.),gN(p*31.+7.))*.022;float a=gN(w*17.),b=gN(w*21.+11.),d=gN(w*33.+23.),e=gN(w*27.+37.);vec3 c=vec3(.225,.215,.115);c=mix(c,vec3(.13,.155,.062),smoothstep(.5,.54,e));c=mix(c,vec3(.066,.082,.036),smoothstep(.55,.59,a));c=mix(c,vec3(.088,.054,.029),smoothstep(.6,.64,b));return mix(c,vec3(.03,.026,.016),smoothstep(.72,.75,d));}
#endif
vec3 gHaze(vec3 f,vec3 d){float s=max(dot(normalize(vec3(d.x,d.y*.6,d.z)),normalize(vec3(-.8,.12,.3))),0.);return f+vec3(.62,.33,.12)*(pow(s,5.)*.55+pow(s,26.)*.5)*${F(GFX[1])};}
vec3 gGrade(vec3 c){float k=${F(GFX[2])},l=dot(c,vec3(.299,.587,.114));c=mix(vec3(l),c,1.-.22*k);c*=mix(vec3(1.),mix(vec3(.84,.97,1.1),vec3(1.09,1.01,.88),smoothstep(.12,.72,l)),k);return mix(c,c*c*(3.-2.*c),.3*k);}
#ifdef STANDARD
vec3 gW(){return cameraPosition-vViewPosition*mat3(viewMatrix);}
#endif
`
T3.ShaderChunk.fog_pars_fragment += '\n' + GLSL
const BUMP = `
#ifdef STANDARD
vec3 gB(vec3 N,float h){vec3 p=-vViewPosition,a=dFdx(p),b=dFdy(p),r=cross(b,N),q=cross(N,a);float d=dot(a,r);vec3 g=(dFdx(h)*r+dFdy(h)*q)*sign(d)/max(abs(d),1e-9)*smoothstep(.06,.26,abs(dot(N,normalize(vViewPosition))));float l=length(g);return normalize(N-g*min(1.,.9/max(l,1e-5)));}
vec3 gVo(vec2 p){vec2 i=floor(p),f=fract(p);float a=9.,b=9.,h=0.;for(int y=-1;y<2;y++)for(int x=-1;x<2;x++){vec2 g=vec2(x,y),${GL2 ? 't' : 'o'}=${GL2 ? 'texelFetch(nT,ivec2(i+g)&255,0).ra' : 'vec2(gH(i+g),gH(i+g+17.))'};vec2 q=g+${GL2 ? 't' : 'o'}*.7+.15-f;float d=dot(q,q);if(d<a){b=a;a=d;h=fract(${GL2 ? 't.x*7.3+t.y*3.1' : 'o.x*7.3+o.y*3.1'});}else if(d<b)b=d;}a=sqrt(a);return vec3(a,sqrt(b)-a,h);}
#endif
`
const rimmed = m => { m.onBeforeCompile = q => { q.fragmentShader = q.fragmentShader.replace('gl_FragColor = vec4( outgoingLight, diffuseColor.a );', `
{vec3 V=normalize(vViewPosition),L=normalize((viewMatrix*vec4(${SUNL},0.)).xyz);vec3 gN0=normalize(vNormal);float e=pow(1.-clamp(dot(gN0,V),0.,1.),2.6),b=smoothstep(-.35,.7,dot(gN0,L)),k=.35+.65*smoothstep(.2,-.9,dot(L,V));outgoingLight+=vec3(1.,.72,.42)*e*b*k*${F(GFX[1] * 1.5)};}
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`) }; return m }
const col = c => new T3.Color(c).convertSRGBToLinear()
// ── 사람 ──
const UN = { US: ['#6a7048', '#656a44', '#50533a', '#77704f'], GB: ['#75633f', '#625334', '#4f5236', '#6d6a4c'], FR: ['#75633f', '#625334', '#2f5a3c', '#6d6a4c'], DE: ['#5c6456', '#4c5348', '#474d44', '#2a2a24'] }, GEO = {}
let MANS = 0; const CW = V(0, 0, 0)
// ── 사람 몸 (실물사람그래픽) ── 둥근 단면을 이어 만들고 뼈 10개로 움직인다. 한 사람이 그리기 한 번이다
// loft: [x, y, z, 옆 반지름, 앞뒤 반지름, 색, 뼈a, 뼈b, b의 몫] 고리를 이어 만든다. o.sq 네모난 정도, o.f(각도, 고리)로 모양·색을 바꾼다
const isCam = h => { const v = parseInt(h.slice(1), 16), a = v >> 16, g = v >> 8 & 255, b = v & 255; return abs(g / a - 1.055) < .03 && abs(b / a - .678) < .03 } // 얼룩무늬 천의 색(UN.US)인가
const crv = (P, k, ok) => { const o = []; for (let i = 0; i < P.length - 1; i++) { o.push(P[i]); if (ok && !ok(P[i], P[i + 1])) continue; const a = P[max(i - 1, 0)], b = P[i], c = P[i + 1], d = P[min(i + 2, P.length - 1)]; for (let q = 1; q <= k; q++) { const t = q / (k + 1); o.push(b.map((v, n) => typeof v !== 'number' || n === 6 || n === 7 ? v : .5 * (2 * v + (c[n] - a[n]) * t + (2 * a[n] - 5 * v + 4 * c[n] - d[n]) * t * t + (3 * v - a[n] - 3 * c[n] + d[n]) * t * t * t))) } } o.push(P[P.length - 1]); return o }
class Body {
  constructor(n) { this.n = n; this.p = []; this.c = []; this.u = []; this.si = []; this.sw = []; this.ix = []; this.f = [] }
  head(nu, nv, cap) { const b0 = this.p.length / 3, k = col(SKIN); for (let j = 0; j <= nv; j++) for (let i = 0; i <= nu; i++) { const u = i / nu, v = lerp(.004, .996, j / nv), d = hDir(u, v), x = u * (HW - 1), y = v * (HW - 1), a = min(floor(x), HW - 2), b = min(floor(y), HW - 2), t = lerp(lerp(HR[b * HW + a], HR[b * HW + a + 1], x - a), lerp(HR[(b + 1) * HW + a], HR[(b + 1) * HW + a + 1], x - a), y - b); const hy = d[1] * t + HC0[1]; this.p.push(d[0] * t, cap && hy > 1.68 ? 1.68 + (hy - 1.68) * .3 : hy, -d[2] * t); this.c.push(k.r, k.g, k.b); this.u.push(.5, .5); this.f.push(u, v, 1); this.si.push(2, 0, 0, 0); this.sw.push(1, 0, 0, 0) }
    for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) { const a = b0 + j * (nu + 1) + i, b = a + nu + 1; this.ix.push(a, b, a + 1, a + 1, b, b + 1) } return this }
  // 귀: 바퀴, 오목한 안쪽, 뒷면까지 있는 얇은 조각 [반지름, 바깥으로 나온 높이, 그늘]
  ear(N) { const k = col(SKIN), G = [[0, -.0055, .5], [.3, -.0052, .55], [.5, -.0022, .75], [.62, .0008, .95], [.72, -.0002, .8], [.84, .0024, 1], [.94, .0024, 1], [1, .0004, 1], [.96, -.0022, .9], [.82, -.0045, .75], [.55, -.0105, .6], [.3, -.014, .5]].filter((_, i) => N > 9 || i % 2 === 0 || i === 7); for (const e of [-1, 1]) { const b0 = this.p.length / 3
    for (const [r, h, ao] of G) for (let i = 0; i < N; i++) { const t = i / N * PI * 2, c = cos(t), q = sin(t), lb = q < 0 ? 1 - .3 * q * q : 1, dn = r < .7 ? 1 - r / .7 : 0, f = -.0135 + r * c * .0182 * lb + dn * .003 + (q < 0 ? .0035 * q * q * r : 0), y = 1.6105 + r * q * .0318 - (f + .012) * .16 - dn * .002, w = h * (r > .7 && q < -.6 ? .55 : 1) - (c > .55 ? (c - .55) * .012 * r : 0); this.p.push(e * (.0795 - (f + .02) * .25 + w), y, -f); this.c.push(k.r, k.g, k.b); this.u.push(.5, .5); this.f.push(ao, 0, 6); this.si.push(2, 0, 0, 0); this.sw.push(1, 0, 0, 0) }
    for (let j = 0; j < G.length - 1; j++) for (let i = 0; i < N; i++) { const a = b0 + j * N + i, b = b0 + j * N + (i + 1) % N; e > 0 ? this.ix.push(a, a + N, b, b, a + N, b + N) : this.ix.push(a, b, a + N, b, b + N, a + N) } } return this }
  loft(R, o = {}) {
    if (this.n < 5) { if (o.lo) return this; if (R.length > 4) R = R.filter((q, i) => i % 2 === 0 || i === R.length - 1) } const N = max(4, Math.round((o.n || 1) * this.n)), b0 = this.p.length / 3, D = V(0, 0, 0), A = V(0, 0, 0), E = V(0, 0, 0), ref = o.ref || V(1, 0, 0), L = [...R]; let len = 0
    const e0 = [...R[0]], e1 = [...R[R.length - 1]]; e0[3] = e0[4] = e1[3] = e1[4] = .0005; L.unshift(e0); L.push(e1)
    L.forEach((r, i) => {
      const a = L[max(i - 1, i < 2 ? 1 : 0)], b = L[min(i + 1, i > L.length - 3 ? L.length - 2 : L.length)] ; D.set(b[0] - a[0], b[1] - a[1], b[2] - a[2]); if (o.dir) D.copy(o.dir); D.normalize()
      A.copy(ref).addScaledVector(D, -ref.dot(D)).normalize(); E.crossVectors(D, A); if (i) len += hypot(r[0] - L[i - 1][0], r[1] - L[i - 1][1], r[2] - L[i - 1][2])
      for (let j = 0; j < N; j++) {
        const t = j / N * PI * 2, q = o.sq || 1, cs = cos(t), sn = sin(t), x = Math.sign(cs) * abs(cs) ** q, y = Math.sign(sn) * abs(sn) ** q, m = o.f && i && i < L.length - 1 ? o.f(t, r, i - 1) : null, g = m && m[0] || 1, k = col(m && m[1] || r[5]), h = o.ao ? o.ao(r[1], t) : 1, v = (o.flat ? 1 : 1 + sin(t * 3 + i * 2.1) * .025) * h
        this.p.push(r[0] + A.x * x * r[3] * g + E.x * y * r[4] * g, max(r[1] + A.y * x * r[3] * g + E.y * y * r[4] * g + (m && m[2] || 0), o.min ?? -9), r[2] + A.z * x * r[3] * g + E.z * y * r[4] * g); this.c.push(k.r * v, k.g * v, k.b * v); this.u.push(...o.flat || r[5] === SKIN || r[5] === SKD ? [.5, .5] : [j / N * 1.2, len * 3]); this.f.push(this.cam && isCam(m && m[1] || r[5]) ? 3 : j / N, len, o.k ?? (r[5] === SKIN || r[5] === SKD ? 2 : 0)); this.si.push(r[6] || 0, r[7] || 0, 0, 0); this.sw.push(1 - (r[8] || 0), r[8] || 0, 0, 0)
      }
    })
    for (let i = 0; i < L.length - 1; i++) for (let j = 0; j < N; j++) { const a = b0 + i * N + j, b = b0 + i * N + (j + 1) % N; this.ix.push(a, b, a + N, b, b + N, a + N) } return this
  }
  geo() { const g = new T3.BufferGeometry(), F = (n, a, k) => g.setAttribute(n, new T3.Float32BufferAttribute(a, k)); F('position', this.p, 3); F('color', this.c, 3); F('uv', this.u, 2); F('fu', this.f, 3); g.setAttribute('skinIndex', new T3.Uint16BufferAttribute(this.si, 4)); F('skinWeight', this.sw, 4); g.setIndex(this.ix); g.computeVertexNormals(); return g }
}
// ── 머리 조각 ── 뼈·살 덩어리(광대, 눈두덩, 눈꺼풀, 코, 입술, 턱, 귀)를 부드럽게 이어 붙인 모양을 광선으로 더듬어 표면을 찾는다.
// 정밀한 표면의 방향과 그늘은 그림 한 장(HMAP, 노멀맵)에 굽고, 거리마다 다른 굵기의 머리 모형이 그 그림을 함께 쓴다
const smin = (a, b, k) => { const h = max(k - abs(a - b), 0) / k; return min(a, b) - h * h * k * .25 }, smax = (a, b, k) => -smin(-a, -b, k)
const ell = (x, y, z, a, b, c) => { const k0 = hypot(x / a, y / b, z / c), k1 = hypot(x / (a * a), y / (b * b), z / (c * c)); return k1 < 1e-9 ? -min(a, b, c) : k0 * (k0 - 1) / k1 }
const cap3 = (x, y, z, ax, ay, az, bx, by, bz, r0, r1) => { const dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp(((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (dx * dx + dy * dy + dz * dz), 0, 1); return hypot(x - ax - dx * t, y - ay - dy * t, z - az - dz * t) - lerp(r0, r1, t) }
const headF = (x, y, f) => { x = abs(x); // f는 앞쪽(+)
  let d = ell(x, y - 1.657, f + .012, .0745, .086, .094)
  d = smin(d, ell(x, y - 1.598, f - .017, .0655, .088, .0655), .04); d = smin(d, ell(x, y - 1.545, f - .02, .052, .044, .0575), .045)
  d = smin(d, hypot(x - .0405, y - 1.553, f + .002) - .013, .055); d = smin(d, ell(x, y - 1.5065, f - .0665, .0185, .0125, .0155), .034)
  d = smin(d, ell(x - .04, y - 1.592, f - .05, .02, .017, .0205), .045) // 광대
  d = smin(d, cap3(x, y, f, .006, 1.6395, .0815, .046, 1.6425, .064, .0072, .0065), .026) // 눈두덩
  d = smax(d, -ell(x - .0325, y - 1.6215, f - .0958, .0185, .0125, .0165), .018)
  const ex = x - .0315, ey = y - 1.6225, ez = f - .0655, er = hypot(ex, ey, ez), op = .0047 * (1 - (ex / .0148) ** 2) + .0002, lid = max(er - .0146 - (ey > 0 ? .0006 : 0), (op - abs(ey + ex * .06)) * .75, abs(ex) - .017)
  d = smin(d, lid, .004); d = min(d, er - .0131)
  d = smin(d, cap3(x, y, f, 0, 1.636, .0815, 0, 1.592, .1025, .0058, .0082), .011); d = smin(d, ell(x, y - 1.5885, f - .103, .0092, .0085, .0095), .01); d = smin(d, ell(x - .0102, y - 1.5845, f - .0885, .0056, .0064, .0095), .012)
  d = smax(d, -ell(x - .0056, y - 1.5775, f - .1005, .0029, .0036, .0052), .002) // 콧구멍
  d = smin(d, ell(x, y - 1.556, f - .062, .029, .021, .0225), .034)
  d = smin(d, cap3(x, y, f, .0, 1.5585, .0872, .0245, 1.5545, .0738, .0038, .0018), .007); d = smin(d, cap3(x, y, f, 0, 1.5485, .0866, .0215, 1.553, .075, .005, .002), .007)
  d = smax(d, -cap3(x, y, f, 0, 1.572, .0972, 0, 1.564, .0945, .0022, .0026), .006)
  // 목: 기둥, 귀 뒤에서 쇄골로 내려오는 힘줄, 울대뼈, 뒷목
  if (y < 1.6) { let n = cap3(x, y, f, 0, 1.4, -.012, 0, 1.56, -.014, .049, .0425); n = smin(n, cap3(x, y, f, .046, 1.555, -.02, .012, 1.42, .03, .0045, .005), .03); n = smin(n, ell(x, y - 1.474, f - .027, .008, .012, .0075), .022); n = smin(n, cap3(x, y, f, .016, 1.42, -.0405, .016, 1.555, -.0505, .0105, .012), .05); d = smin(d, n, .018) }
  return d } // 귀는 뒤가 파여 이 방법으로 못 그리므로 Body.ear가 따로 만든다
const HW = LOW ? 192 : 256, HC0 = [0, 1.597, 0], HR = new Float32Array(HW * HW), hDir = (u, v) => { const a = 2 * u - 1, q = Math.sign(a) * PI * (.42 * abs(a) + .58 * abs(a) ** 2.6), t = 2 * v - 1, l = Math.sign(t) * PI / 2 * (.62 * abs(t) + .38 * abs(t) ** 3); return [sin(q) * cos(l), sin(l), cos(q) * cos(l)] }
const hTrace = (d, r0) => { let t = r0; for (let i = 0; i < 48; i++) { const q = headF(d[0] * t, HC0[1] + d[1] * t, d[2] * t); if (q < .00015) break; t -= q * .85; if (t < .02) break } return t }
const HMAP = (() => { const px = new Uint8Array(HW * HW * 4), N2 = HW / 2, pos = (i, j) => { const d = hDir(i / (HW - 1), j / (HW - 1)), t = HR[j * HW + i]; return [d[0] * t, d[1] * t + HC0[1], d[2] * t] }
  for (let j = 0; j < HW; j++) for (let i = 0; i <= N2; i++) { HR[j * HW + i] = hTrace(hDir(i / (HW - 1), j / (HW - 1)), i && j ? min(.21, max(HR[j * HW + i - 1], HR[(j - 1) * HW + i], HR[(j - 1) * HW + i + 1]) + .014) : .21) } for (let k = 0; k < 5; k++) for (let j = 1; j < HW - 1; j++) for (let i = 1; i < N2; i++) { const q = j * HW + i, a = HR[q - 1], b = HR[q + 1], c = HR[q - HW], d = HR[q + HW]; if (max(a, b, c, d) - min(a, b, c, d) > .0032) HR[q] = HR[q] * .4 + (a + b + c + d) * .15 } // 콧방울·귀 뒤처럼 갑자기 꺾이는 곳은 부드럽게 잇는다
  for (let j = 0; j < HW; j++) for (let i = N2; i < HW; i++) HR[j * HW + i] = HR[j * HW + HW - 1 - i]
  for (let j = 0; j < HW; j++) for (let i = 0; i < N2; i++) { const p = pos(i, j), e = .0005, F = headF; let nx = F(p[0] + e, p[1], p[2]) - F(p[0] - e, p[1], p[2]), ny = F(p[0], p[1] + e, p[2]) - F(p[0], p[1] - e, p[2]), nz = F(p[0], p[1], p[2] + e) - F(p[0], p[1], p[2] - e); const l = hypot(nx, ny, nz) || 1; nx /= l; ny /= l; nz /= l
    const a1 = F(p[0] + nx * .004, p[1] + ny * .004, p[2] + nz * .004) / .004, a2 = F(p[0] + nx * .014, p[1] + ny * .014, p[2] + nz * .014) / .014, ao = clamp(.42 + .3 * a1 + .3 * a2, 0, 1)
    for (const [I, m] of [[i, 1], [HW - 1 - i, -1]]) px.set([127.5 + 127 * nx * m, 127.5 + 127 * ny, 127.5 - 127 * nz, 255 * ao], (j * HW + I) * 4) }
  const t = new T3.DataTexture(px, HW, HW, T3.RGBAFormat); t.generateMipmaps = true; t.minFilter = T3.LinearMipmapLinearFilter; t.magFilter = T3.LinearFilter; t.anisotropy = 4; t.needsUpdate = true; return t })()
// 피부 빛 번짐 표(미리 계산한 곡률별 산란): 가로 N·L, 세로 곡률. 빨강이 가장 깊이 번진다
const SKLUT = (() => { const w = 48, h = 8, px = new Uint8Array(w * h * 4), G = [[.0064, .233, .455, .649], [.0484, .1, .336, .344], [.187, .118, .198, 0], [.567, .113, .007, .007], [1.99, .358, .004, 0], [7.41, .078, 0, 0]]
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const th = Math.acos(i / (w - 1) * 2 - 1), rad = 1 / ((j + .5) / h), S3 = [0, 0, 0], T = [0, 0, 0]; for (let a = -PI; a <= PI; a += PI / 24) { const c = max(0, cos(th + a)), q = abs(2 * rad * sin(a / 2)); for (const g of G) { const e = exp(-q * q / (2 * g[0])) / (2 * PI * g[0]); for (let k = 0; k < 3; k++) { S3[k] += c * e * g[k + 1]; T[k] += e * g[k + 1] } } } px.set([...S3.map((v, k) => 255 * Math.sqrt(clamp(v / T[k], 0, 1))), 255], (j * w + i) * 4) }
  const t = new T3.DataTexture(px, w, h, T3.RGBAFormat); t.minFilter = t.magFilter = T3.LinearFilter; t.needsUpdate = true; return t })()
const JO = [[0, .92, 0, -1], [0, 1.06, 0, 0], [0, 1.46, .01, 1], [0, 1.36, 0, 1], [-.095, .9, 0, 0], [-.095, .49, -.005, 4], [-.095, .1, .02, 5], [.095, .9, 0, 0], [.095, .49, -.005, 7], [.095, .1, .02, 8], [0, 1.2, .1, 1], [.17, 1.335, .003, 1], [.285, 1.13, -.03, 11], [-.17, 1.335, .003, 1], [-.215, 1.12, -.165, 13]] // 골반 가슴 머리 총과 손 | 왼 허벅지 정강이 발 | 오른 | 배낭 | 오른 위팔 아래팔 | 왼 위팔 아래팔
const MH = new T3.MeshStandardMaterial({ vertexColors: true, roughness: .88, metalness: 0, skinning: true }); if (GFX[1]) rimmed(MH)
// 얼굴(눈·눈썹·코 그늘·입·수염 자국)과 옷감 결은 몸의 원래 자리(vB)를 보고 셰이더로 그린다. 사람마다 uId로 조금씩 다르다
{ const f0 = MH.onBeforeCompile; MH.onBeforeCompile = q => { f0(q); q.uniforms.nT = uN; q.uniforms.hm = { value: HMAP }; q.uniforms.sl = { value: SKLUT }
  q.vertexShader = q.vertexShader.replace('#include <common>', '#include <common>\nattribute vec3 fu;varying vec3 vB,vF,vN0,vN1,vN2;varying float vI,vG;').replace('#include <skinnormal_vertex>', '#include <skinnormal_vertex>\n#ifdef USE_SKINNING\nmat3 bm=normalMatrix*mat3(skinMatrix);vN0=bm[0];vN1=bm[1];vN2=bm[2];\n#endif').replace('#include <begin_vertex>', `#include <begin_vertex>
vB=position;vF=fu;vI=fract(length(modelMatrix[0].xyz)*137.7);vG=step(.74,fract(vI*53.3+.13));
vec4 k=fract(vI*vec4(7.13,13.7,29.3,51.1))*2.-1.,k2=fract(vI*vec4(71.9,97.3,37.7,19.1))*2.-1.;float bd=k2.w;bd=sign(bd)*pow(abs(bd),.65);{vec3 p=transformed;
if(fu.z>.5&&fu.z<1.5||fu.z>3.5){ // 얼굴형: 폭, 턱, 볼살, 코, 이마, 입술, 귀
float fr=smoothstep(.0,-.06,p.z),nk=smoothstep(1.515,1.485,p.y);p.x*=1.+(k.y*.06+bd*.04)*(1.-nk);p.x*=1.+(.05+k.x*.14+bd*.05)*smoothstep(1.6,1.53,p.y)*(1.-nk);
float ck=exp(-pow(length(vec2(abs(p.x)-.047,p.y-1.562))*30.,2.));p.x+=sign(p.x)*ck*(bd*.6+k2.x*.4)*.0095;p.z-=ck*fr*(bd*.6+k2.x*.4)*.003;
p.y+=(p.y-1.62)*k.z*.12*smoothstep(1.625,1.5,p.y)*(1.-nk);p.z-=(k2.y*.008)*exp(-pow((p.y-1.506)*48.,2.))*fr;
float nm=smoothstep(1.565,1.582,p.y)*smoothstep(1.652,1.61,p.y)*fr,ns=exp(-pow(p.x/.018,2.))*nm;p.z-=ns*k.w*.0105;p.x*=1.+exp(-pow(p.x/.024,2.))*smoothstep(1.565,1.578,p.y)*smoothstep(1.615,1.592,p.y)*fr*k2.z*.42;p.y-=ns*max(k.w,0.)*.005;p.z-=exp(-pow(p.x/.009,2.))*exp(-pow((p.y-1.613)*75.,2.))*fr*max(k2.x,0.)*.006;
p.z-=k.x*.005*exp(-pow((p.y-1.644)*62.,2.))*fr;p.y+=(p.y-1.5535)*exp(-pow((p.y-1.5535)*85.,2.))*k2.y*.55*fr*step(abs(p.x),.03);p.x+=sign(p.x)*smoothstep(.068,.082,abs(p.x))*k.y*.006;p.xz*=1.+bd*.14*nk;
{float bk=fract(vI*67.9+.21),ax=abs(position.x),ye=1.557+.04*smoothstep(.026,.066,ax);float m=bk>.88?smoothstep(ye+.004,ye-.012,position.y)*smoothstep(.01,-.02,position.z):bk>.78?smoothstep(.03,.012,ax)*smoothstep(1.549,1.538,position.y)*fr:0.;m*=smoothstep(1.484,1.5,position.y);p+=normalize(position-vec3(0.,1.56,.0))*m*(bk>.88?.0065:.006);}
if(fu.z>4.5&&fu.z<5.5){if(vG<.5)p=vec3(0.,1.62,0.);else if(fract(vI*19.7)>.5)p+=normal*.0009;}transformed=p;}
#ifdef USE_SKINNING
else if(fu.z<.5||fu.z>1.5&&fu.z<2.5){ // 체형: 마른 몸 ~ 다부진 몸, 어깨 폭, 배
float wT=0.,wL=0.,wA=0.;for(int i=0;i<2;i++){float b=i==0?skinIndex.x:skinIndex.y,w=i==0?skinWeight.x:skinWeight.y;if(b<1.5||b>9.5&&b<10.5)wT+=w;else if(b>2.5&&b<3.5||b>10.5)wA+=w;else if(b>3.5)wL+=w;}
float sh=k2.z*.05*smoothstep(1.15,1.36,p.y);vec3 q=p;q.x*=1.+bd*.19+sh;q.z*=1.+bd*.25;q.z-=max(bd,0.)*.065*exp(-pow((p.y-1.09)*6.5,2.))*smoothstep(.05,-.08,p.z);p=mix(p,q,wT);
float cx=sign(p.x)*.095,tl=smoothstep(.05,.3,p.y);q=p;q.x=cx*(1.+bd*.1)+(p.x-cx)*(1.+bd*.26*tl);q.z*=1.+bd*.24*tl;p=mix(p,q,wL);if(fu.z<.5)p+=normal*bd*.014*wA;transformed=p;}
#endif
}`)
  q.fragmentShader = q.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vB,vF,vN0,vN1,vN2;varying float vI,vG;uniform sampler2D hm,sl;float gSk=0.,gCv=.3,gOil=0.;').replace('#include <fog_pars_fragment>', '#include <fog_pars_fragment>' + BUMP)
  .replace('#include <lights_physical_pars_fragment>', T3.ShaderChunk.lights_physical_pars_fragment.replace('vec3 irradiance = dotNL * directLight.color;', 'vec3 irradiance = dotNL * directLight.color;\nvec3 gLt=texture2D(sl,vec2(dot(geometry.normal,directLight.direction)*.5+.5,gCv)).rgb;gLt*=gLt;').replace('reflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance *', 'if(gSk>.5){reflectedLight.directSpecular+=irradiance*gOil*BRDF_Specular_GGX(directLight,geometry.viewDir,geometry.normal,vec3(.028),.3);irradiance=gLt*directLight.color;\n#ifndef PHYSICALLY_CORRECT_LIGHTS\nirradiance*=PI;\n#endif\n}\nreflectedLight.directDiffuse += ( 1.0 - clearcoatDHR ) * irradiance *'))
  .replace('#include <color_fragment>', `#include <color_fragment>
float gh=0.,gr=0.,gAO=1.,gD=length(vViewPosition),gf=1.-smoothstep(2.,14.,gD);bool hd=vF.z>.5&&vF.z<1.5;vec4 hN=texture2D(hm,vF.xy);{vec3 c=diffuseColor.rgb;bool sk=vF.z>.5&&vF.z<2.5||vF.z>5.5;vec2 nb=hd?vec2(atan(vB.x,-vB.z)*.075,vB.y)*11.:vec2(vB.x+vB.z*.31,vB.y);float n1=gN(nb*9.),n2=gN(nb*60.),n3=gN(nb*420.);
if(sk){gSk=1.;gOil=.1;gr=-.1;float tk=fract(vI*3.7);float tj=fract(vI*59.3);vec3 tone=tk<.13?mix(vec3(.13,.068,.042),vec3(.2,.108,.066),tj):tk<.27?mix(vec3(.25,.138,.082),vec3(.33,.19,.112),tj):tk<.42?mix(vec3(.4,.24,.14),vec3(.46,.285,.172),tj):tk<.6?mix(vec3(.5,.335,.205),vec3(.56,.375,.24),tj):tk<.82?mix(vec3(.56,.36,.25),vec3(.62,.41,.3),tj):mix(vec3(.66,.445,.345),vec3(.72,.51,.42),tj);c=tone*(.975+.05*n1)*(.985+.03*n3*gf);
if(hd){gAO=hN.a;float x=abs(vB.x),y=vB.y,F=-vB.z;gCv=mix(.12,.75,smoothstep(.0,.03,abs(F-.1)<.02?.03:.0)+.5*smoothstep(.035,.07,x)*smoothstep(1.57,1.6,y)*step(F,.02));
float front=smoothstep(.02,.055,F);
// 피가 도는 곳: 볼, 코끝, 귀. 이마는 누렇고 턱은 푸르다
float bl=exp(-pow(length(vec2(x-.041,y-1.588))*42.,2.))*front+.9*exp(-pow(length(vec2(x,y-1.588))*75.,2.))*front+.8*smoothstep(.07,.082,x)*step(F,.03);c=mix(c,c*vec3(1.13,.76,.68),bl*.3);c=mix(c,c*vec3(1.05,1.02,.9),smoothstep(1.645,1.67,y)*.6);
vec2 e=vec2(x-.0315,y-1.6225+(x-.0315)*.06);c=mix(c,c*vec3(.84,.72,.72),front*exp(-pow(length(e*vec2(1.,1.35)+vec2(0.,.004))*48.,2.))*.5);
float bd=smoothstep(1.578,1.556,y+abs(x-.03)*.15)*smoothstep(-.012,.012,F)+exp(-pow((y-1.5685)*110.,2.))*smoothstep(.026,.018,x)*front;bd*=.3+.7*fract(vI*11.3);float st=gN(vF.xy*vec2(1500.,900.));c=mix(c,mix(c*vec3(.56,.58,.62),vec3(.05,.036,.028),smoothstep(.66,.95,st)*gf*.6),bd*.42);
float lid=.0047*(1.-pow(abs(e.x)/.0148,2.));float ew=front*step(abs(e.x),.0148)*smoothstep(lid+.0005,lid-.0006,abs(e.y));
vec2 ir=vec2(vB.x>0.?e.x:-e.x,e.y-.0006)+vec2(sin(vI*90.)*.0014,0.);float dI=length(ir);float ik=fract(vI*83.9+.37);vec3 ic=tk<.6||ik<.4?vec3(.075,.034,.015):ik<.62?vec3(.1,.115,.055):ik<.82?vec3(.07,.13,.17):vec3(.12,.135,.14);ic*=.55+1.1*gN(vec2(atan(ir.y,ir.x)*7.,dI*300.))*smoothstep(.001,.005,dI);
vec3 ey=mix(vec3(.44,.4,.36),vec3(.4,.24,.2),smoothstep(.007,.0145,abs(e.x))*.7);ey=mix(ey,ic,smoothstep(.0061,.0054,dI));ey*=mix(1.,.25,smoothstep(.0012,.0,abs(dI-.0058)));ey=mix(ey,vec3(.003),smoothstep(.0027,.0021,dI));ey*=.35+.65*smoothstep(-.0004,.0032,lid-e.y);c=mix(c,ey,ew);gr=mix(gr,-.82,ew);gSk=mix(1.,0.,step(.5,ew));gAO=mix(gAO,max(gAO,.8),ew);
c*=1.-.78*front*step(abs(e.x),.0162)*smoothstep(.0013,.0003,abs(e.y-lid-.0004));c=mix(c,vec3(.36,.17,.14),front*step(abs(e.x),.0145)*smoothstep(.0011,.0003,abs(e.y+lid+.0005))*.6);
float bt=fract(vI*41.7);float by=y-1.6418-.0032*cos((x-.036)*62.)+.001*sin(vI*50.),hs=gN(vec2(x*520.-y*300.,y*900.));float bw=front*smoothstep(.0036+.003*bt,.0012,abs(by+(x-.034)*(bt-.5)*.22)*(1.+max(0.,x-.04)*60.))*smoothstep(.0115,.0165,x)*smoothstep(.055,.046,x);float hk=fract(vI*17.9),ag=smoothstep(.55,.95,fract(vI*23.3));vec3 hr=hk<.3||tk<.5?vec3(.009,.007,.006):hk<.62?vec3(.035,.019,.01):hk<.8?vec3(.07,.038,.017):hk<.93?vec3(.2,.13,.055):vec3(.13,.042,.013);hr=mix(hr,vec3(.12,.115,.11),ag*.45);c=mix(c,hr*(.6+.8*hs),bw*(.7+.3*hs));
float my=1.5538,mw=.0238;float lp=front*smoothstep(mw,mw-.006,x)*smoothstep(.0078-.004*smoothstep(.004,.02,x),.0045-.003*smoothstep(.004,.02,x),abs(y-my+.0006));c=mix(c,c*vec3(.92,.6,.58)*vec3(1.02,.98,.98),lp*.8);gr=mix(gr,-.42,lp);c*=1.-.7*front*smoothstep(mw+.001,mw-.003,x)*smoothstep(.0011,.0003,abs(y-my));
// 나이 든 얼굴의 옅은 주름, 주근깨, 콧수염
float wr=smoothstep(.0018,.0002,abs(abs(y-1.6625)-.0045-.001*cos(x*60.)))*smoothstep(.045,.025,x)+smoothstep(.0028,.0002,abs(x-.0235-(1.578-y)*.42))*smoothstep(1.546,1.556,y)*smoothstep(1.584,1.574,y)*1.3+smoothstep(.0009,.0002,abs(abs(e.y)-(e.x-.0165)*.55))*smoothstep(.0165,.018,e.x)*smoothstep(.028,.022,e.x);c*=1.-.17*ag*min(wr,1.)*front;
float fk=step(.72,fract(vI*31.9))*step(.6,tk);c=mix(c,c*vec3(.72,.55,.45),fk*smoothstep(.7,.8,gN(vF.xy*620.))*exp(-pow(length(vec2(x-.022,y-1.6))*30.,2.))*front*.8);
float bk=fract(vI*67.9+.21),mu=step(.68,bk)*front*smoothstep(.0315,.027,x)*smoothstep(1.5572-x*.09,1.5588-x*.09,y)*smoothstep(1.5682-x*.2,1.5664-x*.2,y)*(1.-.5*smoothstep(.003,.0,x));float ms=gN(vec2(x*700.+y*260.,y*160.));c=mix(c,hr*(.55+.9*ms),mu*(.8+.2*ms));gr=mix(gr,0.,mu);
{float ye=1.5555+.04*smoothstep(.026,.066,x)+(n2-.5)*.004,full=smoothstep(ye+.003,ye-.003,y)*smoothstep(-.012,.006,F)*smoothstep(1.482,1.492,y),lx=smoothstep(.86,1.08,length(vec2(x/.0215,(y-my+.0008)/.0082))+(n2-.5)*.12),go=max(smoothstep(1.08,.86,length(vec2(x/(.0225-.004*smoothstep(1.52,1.545,y)),(y-1.519)/.0275))+(n2-.5)*.22),step(.83,bk)*smoothstep(.0045,.0025,abs(x-.0238+(y-1.545)*.12)+(n2-.5)*.0015)*smoothstep(1.518,1.53,y)*smoothstep(1.562,1.556,y))*front;
float bm=lx*(bk>.88?full:bk>.78?go:0.),sb=lx*full*step(.52,bk)*step(bk,.68);float bh=gN(vec2(x*620.+y*180.,y*210.-x*160.)),b2=gN(vec2(x*230.,y*90.));c=mix(c,hr*(.4+.75*bh+.45*b2),bm*(.86+.14*bh));c=mix(c,mix(c*.55,hr*1.4,.5),sb*(.45+.5*st));gr=mix(gr,0.,max(bm,sb*.5));gOil*=1.-bm;gSk=mix(gSk,0.,step(.6,bm));}
if(vG>.5){vec2 le=vec2(x-.0325,y-1.6205);float lr=length(le);c=mix(c,c*.86+vec3(.035,.04,.042)*smoothstep(-.006,.012,le.y+le.x*(vB.x>0.?1.:-1.)*.5),front*smoothstep(.019,.0175,lr));}
c=mix(c,vec3(.02,.008,.006),front*smoothstep(.0034,.0016,length(vec2(x-.0056,(y-1.5768)*1.15)))*.85);
gOil+=.14*front*(exp(-pow(x*60.,2.))*smoothstep(1.57,1.6,y)+smoothstep(1.645,1.665,y));
// 머리카락: 옆과 뒤를 짧게 깎은 모양
float hl=max(smoothstep(1.678,1.688,y+.004*n2)*smoothstep(.0,.04,F),smoothstep(.022,.006,F+.05*smoothstep(1.62,1.56,y)-(y-1.66)*.35+.006*n2)*smoothstep(1.545,1.575,y+F*.12));hl*=smoothstep(.85,1.15,length(vec2((F+.006)/.021,(y-1.609)/.033)));float hstr=gN(vec2(vB.x*300.+vB.z*340.,y*70.));c=mix(c,hr*(.45+1.*hstr),hl*(.8+.2*n2)*.95);gSk=mix(gSk,0.,step(.5,hl));gr=mix(gr,-.15,hl);gOil*=1.-hl;}
else if(vF.z>5.5){gCv=.75;gAO=vF.x;c=mix(c*vec3(.72,.55,.5),c*vec3(1.08,.86,.8),vF.x);}
else{gCv=.45;c*=mix(1.,.62,smoothstep(1.47,1.515,vB.y)*step(1.42,vB.y));c=mix(c,c*vec3(1.08,.82,.76),.15*n1);}
c=mix(c,vec3(.1,.072,.047),smoothstep(.45,1.,gN(nb*4.+vI*40.))*.2);}
else if(vF.z>4.5){c=fract(vI*19.7)>.5?vec3(.022,.014,.01):vec3(.3,.28,.24);gr=-.6;}
else if(vB.y>1.655&&vColor.g>vColor.r*1.02&&vColor.g<vColor.r*2.2){float sc=smoothstep(.79,.84,gN(vec2(vB.x*90.+vB.z*40.,vB.y*230.)+vI*30.));c*=.78+.34*n1+.1*n2;c=mix(c,c*1.6,sc*.3*gf);c=mix(c,vec3(.13,.1,.06),smoothstep(.6,.8,gN(vB.xz*13.+vI*50.))*.35);gr=-.12;gh=0.;}
else{if(vF.x>2.5)c=gCamo(vec2(vB.x+vB.z*.8+vI*3.,vB.y+vB.z*.3-vB.x*.15))*clamp(c.g*7.5,.55,1.15);float w=sin(vB.x*900.+vB.z*900.)*sin(vB.y*900.);c*=.9+.16*n1+.06*n2+.07*w*smoothstep(1.5,.7,gD);float md=smoothstep(.62,.0,vB.y+(n1-.5)*.35);c=mix(c,vec3(.13,.1,.06)*(.7+.5*n2),md*.6);float fo=gN(vec2(vB.x*8.+vB.z*5.,vB.y*17.)+vI*9.);vec3 el=vec3(abs(vB.x)-.235,vB.y-1.125,vB.z+.09);float jk=exp(-pow((vB.y-.5)*6.5,2.))+exp(-pow((vB.y-.27)*13.,2.))+.8*exp(-pow((vB.y-1.045)*14.,2.))*step(abs(vB.x),.2)+exp(-dot(el,el)*95.)+.7*exp(-pow((vB.y-.86)*11.,2.))+.5*exp(-pow(length(vec2(abs(vB.x)-.16,vB.y-1.33))*11.,2.));jk=min(jk,1.)*step(vF.z,.5);float wq=gN(vB.xy*6.+vI*20.);float fd=1.-abs(2.*gN(vec2((vB.x+vB.z*.8)*6.+wq*1.5,vB.y*24.+wq*4.+abs(vB.x)*14.))-1.);float f2=1.-abs(2.*gN(vec2((vB.x-vB.z)*9.+wq,vB.y*6.+vB.x*8.))-1.);fd=smoothstep(.15,1.,fd);gh=(fo*.0045+fd*.0036*jk+f2*f2*.0008*(1.-jk)+n2*.0003)*gf*smoothstep(1.47,1.4,vB.y);c*=(.93+.1*fo)*(1.-.1*jk*(1.-fd));gAO=1.-.2*jk*(1.-fd);}
diffuseColor.rgb=c;}`).replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor+gr,.06,1.);').replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nif(hd)normal=normalize(mat3(vN0,vN1,vN2)*(hN.xyz*2.-1.));if(gD<14.)normal=gB(normal,gh);').replace('#include <aomap_fragment>', 'reflectedLight.indirectDiffuse*=mix(vec3(gAO),vec3(1.),gSk>.5?vec3(.18,.04,.02):vec3(0.));reflectedLight.directDiffuse*=.82+.18*gAO;reflectedLight.directSpecular*=gAO;reflectedLight.indirectSpecular*=gAO;') }; MH.extensions = { derivatives: true } }
const dk = (q, m) => { const k = new T3.Color(q); return '#' + k.setRGB(min(1, k.r * m), min(1, k.g * m), min(1, k.b * m)).getHexString() }
const SKIN = '#b9876a', SKD = '#96654c'
const armRig = (b, c, wood = '#54371f') => { // 소총을 쥔 두 팔: 어깨는 가슴에, 위팔과 아래팔은 저마다 뼈에, 손과 총은 총 뼈(3)에 붙는다
  const cd = dk(c, .88), arm = (s, e, h, w) => { const m = (a, b, t) => a.map((v, i) => lerp(v, b[i], t)); const x = Math.sign(s[0]), U = x > 0 ? 11 : 13, F = U + 1; b.loft([[x * .07, 1.392, .01, .02, .04, c, 1], [x * .095, 1.383, .009, .042, .052, c, 1], [x * .122, 1.369, .008, .055, .058, c, 1], [x * .147, 1.351, .006, .062, .062, c, 1], [x * .167, 1.326, .004, .065, .063, c, 1, U, .3], [...m(s, e, .17), .065, .062, c, 1, U, .62], [...m(s, e, .3), .066, .067, c, 1, U, .88], [...m(s, e, .55), .06, .061, c, U], [...m(s, e, .76), .054, .056, cd, U, F, .1], [...e.map((v, i) => v * .2 + m(s, e, .84)[i] * .55 + m(e, h, .2)[i] * .25), .0545, .057, c, U, F, .36], [...e.map((v, i) => v * .2 + m(s, e, .84)[i] * .25 + m(e, h, .2)[i] * .55), .054, .056, c, U, F, .64], [...m(e, h, .3), .052, .053, cd, U, F, .92], [...m(e, h, .55), .045, .046, c, F], [...m(e, h, .78), .039, .041, c, F], [...m(e, h, .82), .041, .043, cd, F], [...m(e, h, .83), .026, .03, SKIN, F, 3, .15], [...m(e, h, .95), .03, .034, SKIN, F, 3, .7], [...h, .04, .043, SKIN, 3], [...w, .03, .035, SKD, 3]], { ref: V(0, .25, 1), n: b.n > 12 ? 1.6 : b.n > 9 ? 1.3 : .75 }) }
  arm([.17, 1.335, .003], [.285, 1.13, -.03], [.125, 1.225, -.27], [.09, 1.25, -.31]); arm([-.17, 1.335, .003], [-.215, 1.12, -.165], [.035, 1.225, -.45], [.075, 1.255, -.48])
  if (b.n > 9) { const fg = (P, w) => b.loft(P.map((p, i) => [...p, w * (i === P.length - 1 ? .8 : i ? 1 : 1.12), w * (i === P.length - 1 ? .8 : 1), i % 2 ? SKD : SKIN, 3]), { ref: V(0, 0, 1), n: .5, k: 2 })
    for (let i = 0; i < 4; i++) { const w = [.0088, .0092, .0088, .0076][i], z = -.421 - i * .0195, y = -.272 - i * .019; fg([[.07, 1.246, z], [.098, 1.2385, z - .003], [.126, 1.249, z - .005], [.1305, 1.273, z - .005], [.122, 1.291, z - .003]], w); fg([[.146, 1.243, y], [.12, 1.24, y - .002], [.093, 1.25, y - .004], [.0875, 1.272, y - .004], [.095, 1.289, y - .002]], w) }
    fg([[.055, 1.25, -.415], [.066, 1.265, -.44], [.0725, 1.286, -.466], [.076, 1.298, -.486]], .0098); fg([[.148, 1.25, -.262], [.153, 1.281, -.276], [.141, 1.307, -.294], [.118, 1.3165, -.308]], .0098) }
  const A = [.15, 1.3, -.02], B = [.02, 1.3, -1.12], g = (t, y, a, h, k) => [lerp(A[0], B[0], t), 1.285 + y, lerp(A[2], B[2], t), a, h, k, 3]
  b.loft([g(0, -.035, .02, .062, '#2b2c2b'), g(.015, -.035, .022, .064, wood), g(.14, -.018, .021, .045, wood), g(.22, -.004, .017, .026, wood), g(.26, 0, .023, .034, wood), g(.42, 0, .024, .034, wood), g(.7, .004, .019, .025, wood), g(.76, .006, .018, .022, '#2b2c2b'), g(.77, .012, .009, .009, '#262726'), g(1, .012, .008, .008, '#262726')], { n: .5, flat: 1, k: 3 })
  b.loft([g(.27, .034, .012, .013, '#2b2c2b'), g(.44, .034, .012, .013, '#2b2c2b')], { n: .4, flat: 1, k: 3 })
}
const soldier = (k, n) => {
  const [c, d, h, gt] = UN[k], en = k === 'DE', b = new Body(n), hi = n > 9, web = en ? '#26261f' : '#7f7650', bt = en ? '#211e19' : '#38281b'
  b.cam = k === 'US'
  const ao = (y, t) => y > 1.3 ? 1 : y < 1.02 && y > .96 ? .8 : 1
  // 웃옷: 허리가 잘록하고 밑단이 퍼진다
  const T = [[0, en ? .77 : .86, 0, .17, .135, dk(c, .7), 0], [0, en ? .785 : .872, 0, en ? .2 : .196, .152, c, 0], [0, .9, 0, .19, .146, c, 0], [0, .955, 0, .173, .134, c, 0], [0, 1.0, 0, .152, .116, dk(c, .8), 0, 1, .3], [0, 1.055, 0, .172, .134, c, 0, 1, .6], [0, 1.12, 0, .182, .14, c, 1], [0, 1.24, -.004, .194, .143, c, 1], [0, 1.32, -.002, .2, .136, c, 1], [0, 1.385, .004, .186, .112, c, 1], [0, 1.422, .012, .128, .088, c, 1], [0, 1.445, .012, .074, .07, dk(c, .75), 1], [0, 1.475, .008, .068, .07, dk(c, 1.08), 1, 2, .4], [0, 1.48, .008, .056, .058, dk(c, .5), 1, 2, .5]]
  b.loft(T, { ao, sq: .86, dir: V(0, 1, 0), f: (t, r) => { const f = sin(t); return [1, hi && f > .985 && r[1] < 1.4 && r[1] > .8 ? dk(c, .72) : null, r[1] > 1.44 ? -max(0, f) * .026 : 0] } })
  b.loft([[0, .985, 0, .163, .127, dk(web, .7), 0], [0, .99, 0, .168, .132, web, 0], [0, 1.035, 0, .167, .131, web, 0], [0, 1.04, 0, .16, .125, dk(web, .7), 0]], { sq: .86, dir: V(0, 1, 0), flat: 1 })
  // 목과 머리: 앞은 -z. 눈두덩·볼·턱의 그늘은 색으로 넣는다
  const cap = k === 'FR', hair = '#4a3626'
  b.head(...(n > 9 ? n < 12 ? [26, 30] : LOW ? [40, 44] : [56, 60] : n > 5 ? [18, 20] : [8, 8]), k === 'FR')
  if (hi) {
    if (!cap) for (const x of [-1, 1]) { const Y = [[1.665, .026], [1.62, .031], [1.58, .036], [1.55, .042], [1.525, .052], [1.507, .064]], o = Y.map(([y, f]) => { let w = .1; for (let i = 0; i < 40; i++) w -= headF(w, y, f) * .8; return [x * (w + .0015), y, -f, .0022, .0068, '#3a2f22', 2] }); b.loft([...o, [x * .008, 1.4915, -.0725, .003, .0068, '#3a2f22', 2], [-x * .006, 1.4908, -.073, .003, .0068, '#3a2f22', 2]], { ref: V(1, 0, .4), n: .4, flat: 1, k: 4 }) } }
  if (n > 4) b.ear(n > 12 ? (LOW ? 16 : 22) : n > 9 ? 12 : 8)
  if (hi) { // 안경은 모두에게 만들어 두고, 쓰지 않는 병사는 셰이더가 접어 감춘다(vG)
    const fz = (x, y) => { let f = .16; for (let i = 0; i < 40; i++) f -= headF(x, y, f) * .8; return f }, sd = (y, f) => { let w = .1; for (let i = 0; i < 40; i++) w -= headF(w, y, f) * .8; return w }, gk = { ref: V(0, 0, 1), n: .3, flat: 1, k: 5 }, N = n > 12 ? 16 : 10, X = .0325, Y = 1.6205, r = .0185, gc = '#8a857a'
    let F = 0; for (let i = 0; i < 12; i++) F = max(F, fz(X + cos(i * PI / 6) * r * (cos(i * PI / 6) < 0 ? .7 : 1), Y + sin(i * PI / 6) * r) - (cos(i * PI / 6) > 0 ? 0 : .004)); F += .0035
    for (const x of [-1, 1]) { b.loft(Array.from({ length: N + 1 }, (_, i) => { const t = i / N * PI * 2; return [x * (X + cos(t) * r), Y + sin(t) * r, -F + max(0, cos(t)) * .003, .0012, .0012, gc, 2] }), gk)
      b.loft([[x * (X + r), Y + .004, -F + .003, .0013, .0013, gc, 2], ...[.06, .035, .01, -.008].map((f, i) => [x * (sd(Y + .004, f) + .0025), Y + .005 + i * .0008, -f, .0013, .0013, gc, 2])], { ...gk, ref: V(0, 1, 0) }) }
    b.loft([[-X + r, Y + .003, -F, .0012, .0012, gc, 2], [-.006, Y + .0065, -fz(.006, Y + .0065) - .003, .0013, .0013, gc, 2], [0, Y + .0075, -fz(0, Y + .0075) - .0035, .0013, .0013, gc, 2], [.006, Y + .0065, -fz(.006, Y + .0065) - .003, .0013, .0013, gc, 2], [X - r, Y + .003, -F, .0012, .0012, gc, 2]], gk) }
  // 철모와 베레
  const hd = dk(h, .55), H2 = (R, f) => b.loft(((P, k) => k ? crv(P, k, (a, c) => c[1] - a[1] > .012) : P)(R.map(r => [0, r[0], r[3] || .004, r[1], r[2], r[4] || h, 2]), n > 12 ? 3 : hi ? 1 : 0), { dir: V(0, 1, 0), n: n > 12 ? 2.7 : hi ? 2 : 1.3, flat: 1, f })
  if (cap) { H2([[1.672, .078, .1, .004, '#1d261e'], [1.676, .081, .103, .004, '#1d261e'], [1.692, .081, .103, .004, '#1d261e'], [1.695, .094, .112, .004], [1.702, .107, .122, .005], [1.714, .115, .13, .006], [1.729, .116, .13, .007], [1.743, .104, .117, .008], [1.754, .08, .092, .008], [1.76, .048, .058, .008], [1.763, .016, .02, .008]], (t, r) => [1 + (r[1] > 1.695 ? cos(t) * .16 : 0), null, r[1] > 1.695 ? -cos(t) * .028 : 0]); if (hi) b.loft([[-.045, 1.706, -.1005, .012, .004, '#b9b08e', 2], [-.045, 1.731, -.1055, .012, .004, '#b9b08e', 2]], { dir: V(0, 1, 0), n: .4, flat: 1 }) }
  else if (k === 'GB') H2([[1.668, .09, .11, .004, hd], [1.662, .15, .165, .004, hd], [1.664, .158, .173, .004], [1.671, .155, .17, .004], [1.688, .112, .132], [1.71, .104, .124], [1.74, .086, .104], [1.765, .052, .064], [1.775, .02, .025]])
  else if (en) H2([[1.64, .085, .106, .006, hd], [1.632, .122, .142, .01, hd], [1.637, .125, .145, .01], [1.668, .105, .127, .006], [1.7, .103, .124], [1.735, .092, .112], [1.765, .06, .075], [1.777, .022, .028]], (t, r) => [1, null, r[1] < 1.66 ? -max(0, .45 - sin(t)) * .036 + .008 : 0])
  else H2([[1.655, .085, .106, .004, hd], [1.646, .112, .136, .004, hd], [1.65, .115, .139, .004], [1.672, .107, .128], [1.705, .105, .125], [1.74, .092, .11], [1.77, .06, .074], [1.782, .022, .028]], (t, r) => [1 + (r[1] < 1.66 && sin(t) > .6 ? .06 : 0)])
  if (hi) { const c2 = dk(c, .9), c3 = dk(c, 1.06)
    for (const x of [-1, 1]) {
      b.loft(crv([[x * .07, 1.468, .03, .006, .02, c3, 1], [x * .073, 1.468, -.015, .006, .021, c3, 1], [x * .06, 1.458, -.055, .007, .023, c3, 1], [x * .042, 1.437, -.088, .008, .024, c3, 1], [x * .034, 1.415, -.106, .006, .017, c3, 1], [x * .034, 1.4, -.113, .003, .006, c3, 1]], n > 12 ? 2 : 1), { ref: V(1, .35, -.35), n: .6, flat: 1, sq: .8 })
      b.loft([[x * .086, 1.225, -.1415, .042, .006, c2, 1], [x * .086, 1.232, -.144, .043, .008, c, 1], [x * .086, 1.3, -.143, .043, .008, c, 1], [x * .086, 1.306, -.142, .0445, .01, c2, 1], [x * .086, 1.33, -.135, .0445, .009, c3, 1], [x * .086, 1.334, -.131, .04, .005, c2, 1]].map(q => (q[2] += .012, q)), { dir: V(0, 1, 0), sq: .45, flat: 1, n: .8 })
      b.loft([[x * .075, 1.446, .008, .018, .005, c3, 1], [x * .12, 1.431, .008, .02, .006, c3, 1], [x * .165, 1.408, .006, .021, .006, c3, 1], [x * .18, 1.394, .006, .02, .004, c2, 1]], { ref: V(0, 0, 1), sq: .5, flat: 1, n: .6 }) }
    b.loft([[0, 1.045, -.122, .017, .006, c2, 0, 1, .6], [0, 1.14, -.1295, .017, .006, c3, 1], [0, 1.25, -.141, .017, .006, c3, 1], [0, 1.33, -.131, .017, .006, c3, 1], [0, 1.4, -.1, .015, .006, c3, 1], [0, 1.425, -.08, .01, .004, c2, 1]], { n: .5, flat: 1, sq: .5 })
    if (k !== 'GB' && k !== 'FR') for (const [y, z] of [[1.09, -.1325], [1.17, -.139], [1.26, -.1475], [1.34, -.1335]]) b.loft([[0, y - .007, z, .004, .003, '#4a4030', 1], [0, y, z - .001, .0072, .0036, '#5a4e3a', 1], [0, y + .007, z, .004, .003, '#4a4030', 1]], { dir: V(0, 1, 0), n: .5, flat: 1 }) }
  // 멜빵·주머니·배낭
  for (const x of [-1, 1]) {
    b.loft(crv([[x * .075, 1.03, -.125, .02, .006, web, 0, 1, .5], [x * .08, 1.15, -.136, .02, .006, web, 1], [x * .085, 1.28, -.14, .02, .006, web, 1], [x * .088, 1.37, -.112, .02, .006, web, 1], [x * .085, 1.425, -.03, .02, .006, web, 1], [x * .08, 1.42, .06, .02, .006, web, 1], [x * .075, 1.36, .118, .02, .006, web, 1]].map(q => q.length < 9 ? [...q, 0, 0].slice(0, 9) : q), hi ? 2 : 0), { n: .4, flat: 1, sq: .5, lo: 1 })
    if (hi) for (const [px, w] of en ? [[.065, .03], [.125, .028]] : [[.085, .042]]) b.loft([[x * px, .955, -.135 + px * .18, w * .92, .02, dk(web, .75), 0], [x * px, .962, -.14 + px * .18, w, .026, web, 0], [x * px, 1.04, -.142 + px * .18, w, .027, web, 0], [x * px, 1.045, -.142 + px * .18, w * 1.04, .029, dk(web, 1.1), 0], [x * px, 1.07, -.14 + px * .18, w * 1.02, .024, dk(web, 1.1), 0]], { dir: V(0, 1, 0), sq: .45, flat: 1, n: .8 })
  }
  const pk = en ? '#6b6549' : '#75704e'; if (en) { b.loft([[.06, .985, .165, .052, .052, '#4b5248', 0], [.06, .99, .165, .055, .055, '#4b5248', 0], [.06, .84, .17, .055, .055, '#4b5248', 0]].sort((a, b) => a[1] - b[1]), { dir: V(0, 1, 0), flat: 1 }); b.loft([[-.07, .84, .16, .07, .03, dk(pk, .7), 0], [-.07, .85, .16, .075, .035, pk, 0], [-.07, 1.0, .155, .072, .032, pk, 0]], { dir: V(0, 1, 0), sq: .5, flat: 1 }) }
  b.loft([[0, 1.06, .175, .115, .05, dk(pk, .65), 10], [0, 1.075, .18, .128, .062, pk, 10], [0, 1.2, .185, .132, .068, pk, 10], [0, 1.235, .186, .136, .072, dk(pk, .78), 10], [0, 1.245, .186, .138, .074, dk(pk, 1.08), 10], [0, 1.36, .178, .13, .064, dk(pk, 1.08), 10], [0, 1.385, .172, .11, .045, pk, 10]], { dir: V(0, 1, 0), sq: .5 })
  if (!en) b.loft([[-.16, 1.41, .165, .042, .042, dk(pk, .95), 10], [-.155, 1.41, .165, .047, .047, dk(pk, .9), 10], [.155, 1.41, .165, .047, .047, dk(pk, .9), 10], [.16, 1.41, .165, .042, .042, dk(pk, .95), 10]], { ref: V(0, 1, 0), n: .7 })
  armRig(b, c)
  // 다리: 무릎과 밑단에 천이 모인다
  for (const [x, t] of [[-.095, 4], [.095, 7]]) {
    const s = t + 1, f = t + 2, q = [x * .7, .95, 0, .07, .09, dk(d, .7), 0]
    b.loft([q, [x * .9, .89, 0, .086, .108, dk(d, .8), 0, t, .4], [x, .84, 0, .102, .117, d, 0, t, .85], [x, .74, -.004, .1, .112, d, t], [x, .63, -.007, .092, .104, d, t], [x, .555, -.01, .084, .096, d, t, s, .2], [x, .515, -.013, .085, .096, d, t, s, .4], [x, .475, -.01, .081, .091, d, t, s, .65], [x, .43, 0, .084, .091, d, t, s, .9], [x, .35, .01, .085, .094, d, s], [x, .285, .01, .083, .09, d, s], [x, .245, .008, .072, .077, dk(d, .85), s], [x, .238, .01, .057, .064, dk(gt, .8), s], [x, .2, .012, .057, .064, gt, s], [x, .14, .014, .053, .061, gt, s], [x, .095, .008, .056, .07, dk(gt, .85), s, f, .5]].map(r => r).reverse(), { dir: V(0, 1, 0) })
    b.loft([[x, .058, .086, .03, .038, bt, f], [x, .064, .076, .042, .056, bt, f], [x, .07, .03, .046, .068, bt, f], [x, .068, -.02, .048, .064, bt, f], [x, .054, -.075, .054, .05, bt, f], [x, .046, -.13, .055, .042, bt, f], [x, .042, -.165, .047, .036, bt, f], [x, .036, -.185, .03, .026, bt, f]], { dir: V(0, 0, -1), min: .002, flat: 1, sq: .8 }); if (hi) b.loft([[x, .003, -.015, .051, .102, '#15120e', f], [x, .02, -.015, .054, .107, '#15120e', f], [x, .027, -.015, .051, .103, '#1c1712', f]].map(q => [q[0], q[1], q[2] - .036, q[3], q[4] + .03, q[5], q[6]]), { dir: V(0, 1, 0), flat: 1, sq: .75 })
  }
  return b.geo()
}
const gear = k => GEO[k] || (GEO[k] = [soldier(k, 14), soldier(k, 6), soldier(k, 4), soldier(k, 10)])

// ── Space Story: Blade 용 인물 ── 위의 실물사람그래픽(Body·머리·재질)을 그대로 쓰고, 옷과 팔만 검투에 맞게 새로 짠다
// 팔은 총을 쥔 모양 대신 어깨에서 곧게 뻗은 모양으로 만들고, 위팔·아래팔 뼈를 게임이 직접 돌린다
const JO2 = JO.map(j => [...j]); JO2[14] = [-.285, 1.13, -.03, 13]
const LOOK = {
  hero: { c: '#b9a88a', d: '#4a3d30', gt: '#3a2a1c', bt: '#2a1f16', web: '#3a2a1c' },
  grunt: { c: '#5a2228', d: '#2c2a30', gt: '#1e1c20', bt: '#141214', web: '#1a1a1c', helm: '#4a1c20' },
  ranged: { c: '#46503c', d: '#2a2e2a', gt: '#1c1e1c', bt: '#141412', web: '#1a1a18', helm: '#3c3a30' },
  shield: { c: '#6a4a1c', d: '#33291c', gt: '#1e1a14', bt: '#14110e', web: '#1c1812', helm: '#5a4018' },
  boss: { c: '#1c1c22', d: '#16161a', gt: '#101012', bt: '#0c0c0e', web: '#3a0a12', helm: '#22080c' }
}
const FIG = {}
const figure = kind => {
  if (FIG[kind]) return FIG[kind]
  const { c, d, gt, bt, web, helm } = LOOK[kind], n = 14, b = new Body(n)
  const ao = (y, t) => y > 1.3 ? 1 : y < 1.02 && y > .96 ? .8 : 1
  // 웃옷과 허리띠
  const T = [[0, .86, 0, .17, .135, dk(c, .7), 0], [0, .872, 0, .196, .152, c, 0], [0, .9, 0, .19, .146, c, 0], [0, .955, 0, .173, .134, c, 0], [0, 1.0, 0, .152, .116, dk(c, .8), 0, 1, .3], [0, 1.055, 0, .172, .134, c, 0, 1, .6], [0, 1.12, 0, .182, .14, c, 1], [0, 1.24, -.004, .194, .143, c, 1], [0, 1.32, -.002, .2, .136, c, 1], [0, 1.385, .004, .186, .112, c, 1], [0, 1.422, .012, .128, .088, c, 1], [0, 1.445, .012, .074, .07, dk(c, .75), 1], [0, 1.475, .008, .068, .07, dk(c, 1.08), 1, 2, .4], [0, 1.48, .008, .056, .058, dk(c, .5), 1, 2, .5]]
  b.loft(T, { ao, sq: .86, dir: V(0, 1, 0), f: (t, r) => { const f = sin(t); return [1, f > .985 && r[1] < 1.4 && r[1] > .8 ? dk(c, .72) : null, r[1] > 1.44 ? -max(0, f) * .026 : 0] } })
  b.loft([[0, .985, 0, .163, .127, dk(web, .7), 0], [0, .99, 0, .168, .132, web, 0], [0, 1.035, 0, .167, .131, web, 0], [0, 1.04, 0, .16, .125, dk(web, .7), 0]], { sq: .86, dir: V(0, 1, 0), flat: 1 })
  // 머리와 귀, 적은 투구
  b.head(56, 60, false); b.ear(22)
  if (helm) {
    const h = helm, hd = dk(h, .55)
    const H2 = (Rg, f) => b.loft(crv(Rg.map(r => [0, r[0], r[3] || .004, r[1], r[2], r[4] || h, 2]), 3, (a, q) => q[1] - a[1] > .012), { dir: V(0, 1, 0), n: 2.7, flat: 1, f })
    H2([[1.655, .085, .106, .004, hd], [1.646, .112, .136, .004, hd], [1.65, .115, .139, .004], [1.672, .107, .128], [1.705, .105, .125], [1.74, .092, .11], [1.77, .06, .074], [1.782, .022, .028]], (t, r) => [1 + (r[1] < 1.66 && sin(t) > .6 ? .06 : 0)])
  }
  // 팔: 어깨 - 팔꿈치 - 손이 한 줄로 뻗은 모양
  const cd = dk(c, .88), m = (a, q, t) => a.map((v, i) => lerp(v, q[i], t))
  for (const x of [1, -1]) {
    const s = [x * .17, 1.335, .003], e = [x * .285, 1.13, -.03], L = hypot(e[0] - s[0], e[1] - s[1], e[2] - s[2]), u = [(e[0] - s[0]) / L, (e[1] - s[1]) / L, (e[2] - s[2]) / L]
    const h = e.map((v, i) => v + u[i] * .3), w = e.map((v, i) => v + u[i] * .35), U = x > 0 ? 11 : 13, F = U + 1
    b.loft([[x * .07, 1.392, .01, .02, .04, c, 1], [x * .095, 1.383, .009, .042, .052, c, 1], [x * .122, 1.369, .008, .055, .058, c, 1], [x * .147, 1.351, .006, .062, .062, c, 1], [x * .167, 1.326, .004, .065, .063, c, 1, U, .3], [...m(s, e, .17), .065, .062, c, 1, U, .62], [...m(s, e, .3), .066, .067, c, 1, U, .88], [...m(s, e, .55), .06, .061, c, U], [...m(s, e, .76), .054, .056, cd, U, F, .1], [...m(s, e, .93), .0545, .057, c, U, F, .36], [...m(e, h, .08), .054, .056, c, U, F, .64], [...m(e, h, .3), .052, .053, cd, U, F, .92], [...m(e, h, .55), .045, .046, c, F], [...m(e, h, .78), .039, .041, c, F], [...m(e, h, .82), .041, .043, cd, F], [...m(e, h, .83), .026, .03, SKIN, F], [...m(e, h, .95), .03, .034, SKIN, F], [...h, .04, .043, SKIN, F], [...w, .03, .035, SKD, F]], { ref: V(0, .25, 1), n: 1.6 })
  }
  // 다리와 장화
  for (const [x, t] of [[-.095, 4], [.095, 7]]) {
    const s = t + 1, f = t + 2, q = [x * .7, .95, 0, .07, .09, dk(d, .7), 0]
    b.loft([q, [x * .9, .89, 0, .086, .108, dk(d, .8), 0, t, .4], [x, .84, 0, .102, .117, d, 0, t, .85], [x, .74, -.004, .1, .112, d, t], [x, .63, -.007, .092, .104, d, t], [x, .555, -.01, .084, .096, d, t, s, .2], [x, .515, -.013, .085, .096, d, t, s, .4], [x, .475, -.01, .081, .091, d, t, s, .65], [x, .43, 0, .084, .091, d, t, s, .9], [x, .35, .01, .085, .094, d, s], [x, .285, .01, .083, .09, d, s], [x, .245, .008, .072, .077, dk(d, .85), s], [x, .238, .01, .057, .064, dk(gt, .8), s], [x, .2, .012, .057, .064, gt, s], [x, .14, .014, .053, .061, gt, s], [x, .095, .008, .056, .07, dk(gt, .85), s, f, .5]].reverse(), { dir: V(0, 1, 0) })
    b.loft([[x, .058, .086, .03, .038, bt, f], [x, .064, .076, .042, .056, bt, f], [x, .07, .03, .046, .068, bt, f], [x, .068, -.02, .048, .064, bt, f], [x, .054, -.075, .054, .05, bt, f], [x, .046, -.13, .055, .042, bt, f], [x, .042, -.165, .047, .036, bt, f], [x, .036, -.185, .03, .026, bt, f]], { dir: V(0, 0, -1), min: .002, flat: 1, sq: .8 })
    b.loft([[x, .003, -.015, .051, .102, '#15120e', f], [x, .02, -.015, .054, .107, '#15120e', f], [x, .027, -.015, .051, .103, '#1c1712', f]].map(r => [r[0], r[1], r[2] - .036, r[3], r[4] + .03, r[5], r[6]]), { dir: V(0, 1, 0), flat: 1, sq: .75 })
  }
  return FIG[kind] = b.geo()
}
const makeMan = kind => {
  const m = new T3.SkinnedMesh(figure(kind), MH), J = JO2.map(([x, y, z, p]) => { const bn = new T3.Bone(), q = JO2[p] || [0, 0, 0]; bn.position.set(x - q[0], y - q[1], z - q[2]); return bn })
  JO2.forEach((j, i) => { if (j[3] < 0) m.add(J[i]); else J[j[3]].add(J[i]) }); m.updateMatrixWorld(true); m.bind(new T3.Skeleton(J)); m.frustumCulled = false
  return { m, J }
}
window.HUMAN = { makeMan, JO: JO2 }

})();
