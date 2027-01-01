import bpy,bmesh,math,numpy as np,sys
from mathutils import Vector,Matrix,Quaternion
from mathutils.kdtree import KDTree
from PIL import Image,ImageFilter
U='/tmp/claude-0/s/039921468173/scratchpad/us/'; R='/home/user/microsoft/microsoft-rocketbox/Assets/'
src=open(U+'s1.py').read().split("if __name__")[0].replace('math.radians(-a if','math.radians(a if').replace('else -a)','else a)').replace("math.radians(-a))","math.radians(a))")
exec(src)
dg=bpy.context.evaluated_depsgraph_get(); me=bpy.data.meshes.new_from_object(ob.evaluated_get(dg)); me.transform(ob.matrix_world)
names=[g.name for g in ob.vertex_groups]
def red(n):
    n=n.replace('Bip01 ','')
    keep='Pelvis Spine Spine1 Spine2 Neck Head'.split()+[s+' '+b for s in 'LR' for b in 'Clavicle,UpperArm,Forearm,Hand,Thigh,Calf,Foot,Toe0'.split(',')]+[s+' Finger'+str(i)+j for s in 'LR' for i in range(5) for j in ('','1','2')]
    return n if n in keep else 'Head'
KEEP='Pelvis Spine Spine1 Spine2 Neck Head'.split()+[s+' '+b for s in 'LR' for b in 'Clavicle,UpperArm,Forearm,Hand,Thigh,Calf,Foot,Toe0'.split(',')]+[s+' Finger'+str(i)+j for s in 'LR' for i in range(5) for j in ('','1','2')]
W=np.zeros((len(ob.data.vertices),len(KEEP)))
for v in ob.data.vertices:
    for g in v.groups: W[v.index,KEEP.index(red(names[g.group]))]+=g.weight
W/=W.sum(1,keepdims=True)+1e-9
P=np.array([v.co[:] for v in me.vertices])
# 새 뼈대: 줄인 뼈만
AM=arm.matrix_world.copy(); rest={b:(AM@arm.data.bones['Bip01 '+b].matrix_local) for b in KEEP}
par={b:(red(arm.data.bones['Bip01 '+b].parent.name) if b!='Pelvis' else None) for b in KEEP}
for b in KEEP:
    if 'Clavicle' in b: par[b]='Spine2'
    if 'Thigh' in b: par[b]='Pelvis'
print(par)
A=bpy.data.armatures.new('rig'); rig=bpy.data.objects.new('rig',A); bpy.context.scene.collection.objects.link(rig); act(rig); bpy.ops.object.mode_set(mode='EDIT')
for b in KEEP:
    e=A.edit_bones.new(b.replace(' ','_')); m=rest[b].normalized(); e.head=m.translation; e.tail=m.translation+m.col[1].to_3d()*.08; e.align_roll(m.col[2].to_3d())
for b in KEEP:
    if par[b]: A.edit_bones[b.replace(' ','_')].parent=A.edit_bones[par[b].replace(' ','_')]
bpy.ops.object.mode_set(mode='OBJECT')
print('뼈 방향 오차',max((A.bones[b.replace(' ','_')].matrix_local.to_quaternion().rotation_difference(rest[b].to_quaternion()).angle) for b in KEEP))
# 모자 조각 떼기
bm=bmesh.new(); bm.from_mesh(me); [bm.verts.layers.deform.remove(l) for l in list(bm.verts.layers.deform.values())]; bm.verts.layers.int.new('oi'); oi=bm.verts.layers.int['oi']
for i,v in enumerate(bm.verts): v[oi]=i
seen=set(); bm.faces.ensure_lookup_table(); kill=[]
for f in bm.faces:
    if f.index in seen: continue
    st=[f]; seen.add(f.index); isl=[]
    while st:
        g=st.pop(); isl.append(g)
        for e in g.edges:
            for h in e.link_faces:
                if h.index not in seen: seen.add(h.index); st.append(h)
    if len(isl)==366: kill+=isl
bmesh.ops.delete(bm,geom=kill,context='FACES'); bm.faces.ensure_lookup_table()
bm.normal_update()
# 위치 지도(몸)
S=1024; L=bm.loops.layers.uv.active; pm=np.full((S,S,3),np.nan)
for t in bm.calc_loop_triangles():
    if t[0].face.material_index: continue
    uv=np.array([l[L].uv[:] for l in t]); uv=np.c_[uv[:,0]*S,(1-uv[:,1])*S]; p=np.array([l.vert.co[:] for l in t])
    lo=np.floor(uv.min(0)).astype(int)-1; hi=np.ceil(uv.max(0)).astype(int)+2; lo=np.clip(lo,0,S-1); hi=np.clip(hi,1,S)
    yy,xx=np.mgrid[lo[1]:hi[1],lo[0]:hi[0]]; d=(uv[1,1]-uv[2,1])*(uv[0,0]-uv[2,0])+(uv[2,0]-uv[1,0])*(uv[0,1]-uv[2,1])
    if abs(d)<1e-9: continue
    a=((uv[1,1]-uv[2,1])*(xx+.5-uv[2,0])+(uv[2,0]-uv[1,0])*(yy+.5-uv[2,1]))/d; b=((uv[2,1]-uv[0,1])*(xx+.5-uv[2,0])+(uv[0,0]-uv[2,0])*(yy+.5-uv[2,1]))/d; c=1-a-b
    k=(a>-.08)&(b>-.08)&(c>-.08); q=a[...,None]*p[0]+b[...,None]*p[1]+c[...,None]*p[2]; pm[lo[1]:hi[1],lo[0]:hi[0]][k]=q[k]
np.save(U+'pm3.npy',pm)
def mkmesh(name,bm_,w=None,mats=()):
    m=bpy.data.meshes.new(name); bm_.to_mesh(m); o=bpy.data.objects.new(name,m); bpy.context.scene.collection.objects.link(o)
    for x in mats: m.materials.append(x)
    return o
def mat(n): return bpy.data.materials.get(n) or bpy.data.materials.new(n)
def skin(o,w):
    for b in KEEP: o.vertex_groups.new(name=b.replace(' ','_'))
    for i in range(len(w)):
        idx=np.argsort(w[i])[-4:]; s=w[i][idx].sum()
        for j in idx:
            if w[i][j]>.005: o.vertex_groups[int(j)].add([i],w[i][j]/s,'REPLACE')
    o.parent=rig; md=o.modifiers.new('a','ARMATURE'); md.object=rig
orig=[v[oi] for v in bm.verts]; me.materials.clear()
body=mkmesh('body',bm,mats=(mat('body'),mat('head'))); skin(body,W[orig])
for p in body.data.polygons: p.use_smooth=True
# 1인칭 팔: 팔꿈치 위까지
bv=bm.copy(); bv.verts.ensure_lookup_table(); hw=W[orig]; fi=[KEEP.index(k) for k in KEEP if 'Arm' in k or 'arm' in k or 'Hand' in k or 'Finger' in k]
s=hw[:,fi].sum(1); bv.verts.index_update()
bv.faces.ensure_lookup_table(); bmesh.ops.delete(bv,geom=[f for f in bv.faces if min(s[v.index] for v in f.verts)<.6],context='FACES')
arms=mkmesh('arms',bv,mats=(mat('body'),mat('head'))); oi2=bv.verts.layers.int['oi']; skin(arms,W[[v[oi2] for v in bv.verts]])
for p in arms.data.polygons: p.use_smooth=True
# ---- 장비
kd=KDTree(len(P)); [kd.insert(p,i) for i,p in enumerate(P)]; kd.balance()
arm_i=[KEEP.index(k) for k in KEEP if 'Arm' in k or 'arm' in k or 'Hand' in k or 'Finger' in k]; tors=W[:,arm_i].sum(1)<.3
class G:
    def __init__(s): s.bm=bmesh.new(); s.w=[]; s.uv=s.bm.loops.layers.uv.new('UVMap'); s.col=s.bm.loops.layers.color.new('Col')
    def fin(s,verts,faces,col,wf,uvs=6.):
        for v in verts: s.w.append(wf(v.co))
        for f in faces:
            f.smooth=True; n=f.normal if f.normal.length>0 else Vector((0,0,1)); f.normal_update(); n=f.normal; ax=max(range(3),key=lambda i:abs(n[i]))
            for l in f.loops:
                c=l.vert.co; u=[(c.y,c.z),(c.x,c.z),(c.x,c.y)][ax]; l[s.uv].uv=(u[0]*uvs,u[1]*uvs); l[s.col]=(*col,1)
    def box(s,c,sz,col,rot=None,bev=.012,wf=None,taper=0,bulge=0,noise=0):
        b=bmesh.new(); bmesh.ops.create_cube(b,size=1); bmesh.ops.scale(b,vec=sz,verts=b.verts)
        bmesh.ops.bevel(b,geom=b.edges[:],offset=min(bev,min(sz)*.45),segments=3,profile=.6,affect='EDGES')
        if bulge or noise:
            bmesh.ops.subdivide_edges(b,edges=[e for e in b.edges if e.calc_length()>.04],cuts=3,use_grid_fill=True)
            rng=np.random.RandomState(3)
            for v in b.verts:
                q=Vector((v.co.x/sz[0]*2,v.co.y/sz[1]*2,v.co.z/sz[2]*2)); v.co+=Vector((v.co.x*(1-q.z**2)*(1-q.y**2),v.co.y*(1-q.x**2)*(1-q.z**2)*1.6,v.co.z*(1-q.x**2)*.5))*bulge+Vector(rng.randn(3))*noise
        M=(rot.to_matrix().to_4x4() if rot else Matrix()); M.translation=Vector(c); b.transform(M)
        i=kd.find(Vector(c))[1]; w=wf or (lambda co,i=i:W[i]); s._add(b,col,w)
    def _add(s,b,col,wf,uvs=6.):
        mp=[]; b.normal_update(); b.verts.ensure_lookup_table(); b.verts.index_update()
        for v in b.verts: mp.append(s.bm.verts.new(v.co))
        fs=[]
        for f in b.faces:
            try: fs.append(s.bm.faces.new([mp[v.index] for v in f.verts]))
            except ValueError: pass
        s.fin(mp,fs,col,wf,uvs)
    def cyl(s,c,r,h,col,rot=None,seg=16,wf=None,sy=1):
        b=bmesh.new(); bmesh.ops.create_cone(b,cap_ends=True,segments=seg,radius1=r,radius2=r,depth=h); bmesh.ops.bevel(b,geom=[e for e in b.edges if abs(e.verts[0].co.z-e.verts[1].co.z)<1e-6],offset=r*.22,segments=2,affect='EDGES'); bmesh.ops.scale(b,vec=(1,sy,1),verts=b.verts)
        M=(rot.to_matrix().to_4x4() if rot else Matrix()); M.translation=Vector(c); b.transform(M); i=kd.find(Vector(c))[1]; s._add(b,col,wf or (lambda co:W[i]))
    def strip(s,pts,nor,wid,col,th=.004,closed=False):
        b=bmesh.new(); rows=[]; n=len(pts)
        for i in range(n):
            t=(Vector(pts[(i+1)%n if closed else min(i+1,n-1)])-Vector(pts[i-1 if closed else max(i-1,0)])).normalized(); no=Vector(nor[i]).normalized(); sd=t.cross(no).normalized()
            rows.append([b.verts.new(Vector(pts[i])+sd*wid*.5*a+no*z) for a,z in ((-1,0),(-.92,th),(.92,th),(1,0))])
        for i in range(n if closed else n-1):
            for k in range(3): b.faces.new([rows[i][k],rows[i][k+1],rows[(i+1)%n][k+1],rows[(i+1)%n][k]])
        bmesh.ops.recalc_face_normals(b,faces=b.faces); s._add(b,col,lambda co:W[kd.find(co)[1]])
def ring(z,ex=.008,n=48,h=.03):
    out=[];no=[]; sel=tors&(abs(P[:,2]-z)<h); q=P[sel]; cy=q[:,1].mean()
    r=np.zeros(n)
    for i in range(n):
        a=i/n*2*math.pi; d=np.array([math.sin(a),-math.cos(a)]); pr=(q[:,:2]-[0,cy])@d; r[i]=pr.max()
    # 지지함수 → 볼록 테두리
    for i in range(n):
        a=i/n*2*math.pi; rr=min(r[j]/max(.15,math.cos(a-j/n*2*math.pi)) for j in range(n) if math.cos(a-j/n*2*math.pi)>.2)+ex; out.append((math.sin(a)*rr,cy-math.cos(a)*rr,z)); no.append((math.sin(a),-math.cos(a),0))
    return out,no
KH=(.30,.25,.145); OD=(.155,.145,.082); DK=(.05,.047,.035); RUB=(.022,.023,.022); BR=(.10,.055,.03)
def quat(n): return Vector((0,-1,0)).rotation_difference(Vector(n))
def shoulder(x,ex=.01):
    q=P[tors&(abs(P[:,0]-x)<.03)&(P[:,2]>.93)&(P[:,2]<1.50)&(W[:,KEEP.index('Head')]<.1)]; c=np.array([.03,1.22]); pts=[];no=[]
    for i in range(27):
        a=math.radians(-118+i*236/26); d=np.array([math.sin(-a) if False else -math.sin(a),math.cos(a)]); pr=(q[:,1:]-c); al=pr@d; pe=abs(pr@np.array([d[1],-d[0]])); k=pe<.035
        if not k.any(): continue
        r=al[k].max()+ex; pts.append((x,c[0]+d[0]*r,c[1]+d[1]*r)); no.append((0,d[0],d[1]))
    return pts,no
def belt(g,col,z=.985):
    p,n=ring(z,.012); g.strip(p,n,.058,col,.005,True); return p,n
us=G(); p,n=belt(us,KH); N=len(p)
for k in (3,7,-3,-7,11,-11): us.box(Vector(p[k])+Vector(n[k])*.02+Vector((0,0,-.012)),(.068,.042,.088),KH,quat(n[k]),.01); us.box(Vector(p[k])+Vector(n[k])*.026+Vector((0,0,.018)),(.072,.04,.038),tuple(c*.88 for c in KH),quat(n[k]),.008); us.cyl(Vector(p[k])+Vector(n[k])*.047+Vector((0,0,.008)),.006,.006,DK,Vector((0,0,1)).rotation_difference(Vector(n[k])),8)
us.box(Vector(p[0])+Vector(n[0])*.006,(.05,.008,.05),DK,None,.003)
k=17; us.cyl(Vector(p[k])+Vector(n[k])*.04+Vector((0,0,-.09)),.075,.19,OD,None,18,None,.62); us.cyl(Vector(p[k])+Vector(n[k])*.04+Vector((0,0,.02)),.02,.04,DK,None,10)
k=-17; us.box(Vector(p[k])+Vector(n[k])*.03+Vector((0,0,-.11)),(.15,.03,.2),OD,quat(n[k]),.02); us.cyl(Vector(p[k])+Vector(n[k])*.035+Vector((0,0,-.32)),.013,.26,(.25,.17,.09),None,8)
for x in (.095,-.095): a,b=shoulder(x); us.strip(a,b,.04,KH,.004)
# 제1보병사단 어깨 휘장(왼쪽 위팔)
from mathutils.bvhtree import BVHTree
bvt=BVHTree.FromPolygons([tuple(p) for p in P],[tuple(f.vertices) for f in me.polygons])
def patch(g,side):
    j=next(i for i,k in enumerate(KEEP) if side in k.replace('_',' ').split() and 'UpperArm' in k); q=P[W[:,j]>.6]; sx=np.sign(q[:,0].mean()); o=np.argsort(abs(q[:,0])); A0=q[o[:12]].mean(0); A1=q[o[-12:]].mean(0); ax=(A1-A0)/np.linalg.norm(A1-A0)
    f=np.array([0,-1.,0]); f-=ax*(f@ax); f/=np.linalg.norm(f); out=np.cross(ax,f); out*=np.sign(out[2]) or 1
    c=A0+ax*np.linalg.norm(A1-A0)*.30; nu,nv=20,26; w,h=.052,.072; L=[]
    for b in range(nv+1):
        for a in range(nu+1):
            u=(a/nu-.5)*w; v=(b/nv-.5)*h; p0=c+f*u+ax*v; h_=bvt.ray_cast(Vector(p0+out*.25),Vector(-out),.3)[0]; L.append(Vector(h_)+Vector(out)*.004 if h_ else Vector(p0+out*.05))
    b=bmesh.new(); vs=[b.verts.new(p) for p in L]; tag=[]
    for y in range(nv):
        for x in range(nu):
            u=((x+.5)/nu-.5)*2; v=(y+.5)/nv; lim=1 if v<.62 else 1-(v-.62)/.38
            if abs(u)>lim+.05: continue
            fc=b.faces.new([vs[y*(nu+1)+x],vs[y*(nu+1)+x+1],vs[(y+1)*(nu+1)+x+1],vs[(y+1)*(nu+1)+x]]); tag.append((.50,.045,.03) if (abs(u)<.20 and .14<v<.80) or (.0<u*(1)<.42 and .14<v<.24) else (.115,.145,.07))
    b.normal_update(); fl=np.array(b.faces[0].normal[:] if False else sum((Vector(f_.normal) for f_ in b.faces),Vector()))@out
    if fl<0: bmesh.ops.reverse_faces(b,faces=b.faces[:]); b.normal_update()
    i=j; ww=np.zeros(W.shape[1]); ww[j]=1
    n0=len(g.bm.faces); g._add(b,(1,1,1),lambda co:W[kd.find(co)[1]]); g.bm.faces.ensure_lookup_table()
    for m,t in enumerate(tag):
        for l in g.bm.faces[n0+m].loops: l[g.col]=(*t,1)
patch(us,'L')
by=P[tors&(P[:,2]>1.1)&(P[:,2]<1.45)&(abs(P[:,0])<.15)][:,1].max(); wf=lambda co:W[kd.find(Vector((0,by,min(1.38,co.z))))[1]]
us.box((0,by+.06,1.27),(.27,.12,.36),OD,None,.035,wf,bulge=.12,noise=.0015); us.box((0,by+.075,1.37),(.285,.12,.13),tuple(c*1.12 for c in OD),None,.03,wf,bulge=.15,noise=.001)
us.box((0,by+.14,1.24),(.17,.05,.15),KH,None,.015,wf,bulge=.1)
for x in (-.08,.08): us.box((x,by+.128,1.27),(.022,.03,.33),KH,None,.004,wf)
us.cyl((0,by+.05,1.485),.058,.33,(.17,.15,.10),Quaternion((0,1,0),math.pi/2),16,wf); us.box((0.02,by+.15,1.22),(.05,.03,.27),(.24,.16,.09),None,.012,wf)
for x in (-.1,.1): us.cyl((x,by+.05,1.485),.062,.022,KH,Quaternion((0,1,0),math.pi/2),16,wf)
fy=P[tors&(P[:,2]>1.15)&(P[:,2]<1.4)&(abs(P[:,0])<.12)][:,1].min(); wc=lambda co:W[kd.find(Vector((0,fy,1.27)))[1]]
mb=G(); mb.box((0,fy-.03,1.22),(.20,.085,.20),(.045,.045,.040),None,.034,wc,bulge=.1,noise=.0012); mb.box((0,fy-.04,1.315),(.19,.075,.055),(.06,.058,.05),None,.024,wc)
de=G(); p,n=belt(de,BR)
for k in (4,8,-4,-8): de.box(Vector(p[k])+Vector(n[k])*.02+Vector((0,0,-.008)),(.066,.04,.075),(.035,.027,.02),quat(n[k]),.01)
de.box(Vector(p[0])+Vector(n[0])*.006,(.055,.01,.045),(.25,.25,.24),None,.003); de.cyl(Vector(p[-19])+Vector(n[-19])*.05+Vector((0,0,-.1)),.055,.24,(.12,.13,.10),None,16)
for x in (.09,-.09): a,b=shoulder(x); de.strip(a,b,.032,BR,.004)
# ---- 철모
def helmet(kind):
    g=G(); b=bmesh.new(); n=40; cz=1.684; hy=-.018; prof=[]
    for i in range(12): t=i/11*math.pi/2; prof.append((math.cos(t)**.82 if i<11 else 0,math.sin(t)))
    rows=[]
    for (r,z) in prof:
        row=[]
        for i in range(n):
            a=i/n*2*math.pi; fx,fy_=math.sin(a),-math.cos(a); front=max(0,-fy_)**3; back=max(0,fy_)**2; side=abs(fx)
            if kind=='us': rx,ry,top,rim=.118,.140,.156,.016*front+(-.004)*back-.012*side
            else: rx,ry,top,rim=.120,.141,.150,.018*front-.05*back-.055*side**2
            zz=cz+rim*(1-z)**1.5+z*(top); k=1
            row.append(b.verts.new((fx*rx*r*k,hy+fy_*ry*r*k,zz)))
        rows.append(row)
    # 챙
    lip=[];lip2=[]
    for i in range(n):
        a=i/n*2*math.pi; fx,fy_=math.sin(a),-math.cos(a); front=max(0,-fy_)**2; back=max(0,fy_); v=rows[0][i].co
        o=(.006+.022*front+.004*back) if kind=='us' else (.004+.024*front+.02*back); d=(.004+.004*front) if kind=='us' else .012+.004*back
        lip.append(b.verts.new(v+Vector((fx*o,fy_*o,-d)))); lip2.append(b.verts.new(v+Vector((fx*(-.006),fy_*(-.006),-d*.3))))
    for i in range(n):
        j=(i+1)%n; b.faces.new([lip[i],lip[j],rows[0][j],rows[0][i]]); b.faces.new([lip2[i],lip2[j],lip[j],lip[i]])
        for k in range(len(rows)-1): b.faces.new([rows[k][i],rows[k][j],rows[k+1][j],rows[k+1][i]])
    bmesh.ops.remove_doubles(b,verts=b.verts,dist=1e-5); 
    hw=np.zeros(len(KEEP)); hw[KEEP.index('Head')]=1
    g._add(b,(.105,.10,.058) if kind=='us' else (.075,.082,.072),lambda co:hw,5.)
    for f in g.bm.faces: f.normal_update()
    # 턱끈
    q=P[(P[:,2]>1.55)&(P[:,2]<1.7)&(W[:,KEEP.index('Head')]>.5)]
    pts=[];no=[]; c=np.array([0,1.64])
    q2=q[abs(q[:,1]+.045)<.03]
    for i in range(25):
        a=math.radians(-100+i*200/24); d=np.array([math.sin(a),-math.cos(a)]); pr=(q2[:,[0,2]]-c)@d; r=(pr/1).max()*.0+min(.098,max(pr.max(),.05))+.004; pts.append((d[0]*r,-.045-.02*max(0,-d[1]),c[1]+d[1]*r)); no.append((d[0],0,d[1]))
    g.strip(pts,no,.016,KH if kind=='us' else (.04,.03,.02),.003); return g
objs={'body':body,'arms':arms}
for nme,g,m in (('us_gear',us,'gear'),('us_mask',mb,'gear'),('de_gear',de,'gear'),('us_helmet',helmet('us'),'helmet'),('de_helmet',helmet('de'),'helmet')):
    bmesh.ops.recalc_face_normals(g.bm,faces=g.bm.faces); o=mkmesh(nme,g.bm,mats=(mat(m),)); o.data.color_attributes.active_color_index=0; o.data.color_attributes.render_color_index=0; skin(o,np.array(g.w)); objs[nme]=o
# 멀리서 쓰는 가벼운 판
def low(o,ratio,name):
    c=o.copy(); c.data=o.data.copy(); c.name=name; c.data.name=name; bpy.context.scene.collection.objects.link(c); c.modifiers.clear(); act(c); d=c.modifiers.new('d','DECIMATE'); d.ratio=ratio; bpy.ops.object.modifier_apply(modifier='d'); md=c.modifiers.new('a','ARMATURE'); md.object=rig; objs[name]=c
low(body,.22,'body_lo'); low(objs['us_gear'],.2,'us_gear_lo'); low(objs['de_gear'],.25,'de_gear_lo')
for k,o in objs.items(): print(k,len(o.data.polygons),sum(len(p.vertices)-2 for p in o.data.polygons))
# ---- 동작
for o in list(bpy.data.objects):
    if o in (arm,ob): bpy.data.objects.remove(o)
CL={'run':'xy/m_run_fast_01','run2':'xy/m_run_neutral_01','hurt':'xy/m_run_injured','walk':'xy/m_walk_neutral_01','crouch':'static/m_crouch_idle','crin':'xy/m_crouch_in','idle':'static/m_idle_nervous_01','stop':'xy/m_run_stop'}
import json; info={}; rig.animation_data_create()
for b in rig.pose.bones: b.rotation_mode='QUATERNION'
for nme,f in CL.items():
    before=set(bpy.data.objects); bpy.ops.import_scene.fbx(filepath=f'{R}Animations/all_animations_max_motextr_{f}.max.fbx'); new=[o for o in bpy.data.objects if o not in before]; a=[o for o in new if o.type=='ARMATURE'][0]
    f0,f1=[int(x) for x in a.animation_data.action.frame_range]; f1=min(f1,f0+(150 if nme in('crouch','idle') else 80)); act_=bpy.data.actions.new(nme); rig.animation_data.action=act_; prev={}
    D={}
    for fr in range(f0,f1+1):
        bpy.context.scene.frame_set(fr); D[fr]={b:(a.matrix_world@a.pose.bones['Bip01 '+b].matrix).copy() for b in KEEP if 'Finger' not in b}
    y0=D[f0]['Pelvis'].translation.y; y1=D[f1]['Pelvis'].translation.y; T=(f1-f0)/30; loop=nme in('run','run2','hurt','walk'); info[nme]={'speed':round((y0-y1)/T,3),'dur':round(T,3)}
    if fr and nme=='run':
        e=max(((a.matrix_world@a.data.bones['Bip01 '+b].matrix_local).to_quaternion().rotation_difference(rest[b].to_quaternion()).angle) for b in KEEP); print('동작 뼈대와 기본 자세 차이(rad)',round(e,3))
    for fr in range(f0,f1+1):
        t=(fr-f0)/(f1-f0); gl={}
        for b in KEEP:
            if 'Finger' in b: continue
            m=D[fr][b].normalized()
            if loop: m.translation.y-=(y1-y0)*t+0
            gl[b]=m; pb=rig.pose.bones[b.replace(' ','_')]; r=pb.bone.matrix_local
            if par[b]: rp=rig.pose.bones[par[b].replace(' ','_')].bone.matrix_local; bas=(rp.inverted()@r).inverted()@(gl[par[b]].inverted()@m)
            else: bas=r.inverted()@m; pb.location=bas.translation; pb.keyframe_insert('location',frame=fr-f0)
            q=bas.to_quaternion(); 
            if b in prev and prev[b].dot(q)<0: q.negate()
            prev[b]=q.copy(); pb.rotation_quaternion=q; pb.keyframe_insert('rotation_quaternion',frame=fr-f0)
    act_.use_fake_user=True
    tr=rig.animation_data.nla_tracks.new(); tr.name=nme; tr.strips.new(nme,0,act_); tr.mute=True
    rig.animation_data.action=None
    for o in new: bpy.data.objects.remove(o)
print(json.dumps(info)); json.dump(info,open(U+'out3/clips.json','w'))
for o in list(bpy.data.objects):
    if o.type=='EMPTY': bpy.data.objects.remove(o)
for b in rig.pose.bones: b.matrix_basis=Matrix()
bpy.context.scene.frame_set(0)
bpy.ops.wm.save_as_mainfile(filepath=U+'s3.blend')
bpy.ops.export_scene.gltf(filepath=U+'out3/soldier.glb',export_format='GLB',export_animations=True,export_animation_mode='NLA_TRACKS',export_materials='EXPORT',export_vertex_color='ACTIVE',export_active_vertex_color_when_no_material=True,export_all_vertex_colors=False,export_yup=True,export_force_sampling=True,export_optimize_animation_size=True,export_tangents=False)
import os; print('GLB',os.path.getsize(U+'out3/soldier.glb')//1024,'KB')
