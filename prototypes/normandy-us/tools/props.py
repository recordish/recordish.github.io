import bpy,os,sys
from PIL import Image
U='/tmp/claude-0/s/039921468173/scratchpad/us/'
def ex(n): bpy.ops.export_scene.gltf(filepath=U+f'out/{n}.glb',export_format='GLB',export_materials='EXPORT',export_image_format='NONE',export_animations=False)
def act(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
import bmesh
bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=U+'mdl/bolt_action_rifle_7_62/bolt_action_rifle_7_62.gltf')
D=bpy.data.objects; pre='bolt_action_rifle_7_62'
for n in ('_wrap','_scope','_bullet_54mm'): D.remove(D[pre+n])
o=D[pre]; bpy.context.view_layer.update(); M=o.matrix_world; bm=bmesh.new(); bm.from_mesh(o.data)
k=[f for f in bm.faces if all(-.245<(M@v.co).x<-.155 and (M@v.co).z<.0112 and abs((M@v.co).y)<.0095 for v in f.verts)]; print('탄창 면',len(k)); bmesh.ops.delete(bm,geom=k,context='FACES'); bm.to_mesh(o.data)
bpy.ops.mesh.primitive_cube_add(size=1,location=(-.2,0,.0035)); c=bpy.context.object; c.scale=(.1,.019,.004); c.name='plate'
for x in D: print(x.name,[m.name for m in x.data.materials],len(x.data.polygons)) if x.type=='MESH' else 0
act(D['plate']); bpy.ops.object.transform_apply(); D['plate'].data.materials.append(o.data.materials[0])
for l in D['plate'].data.uv_layers.active.data: l.uv=(.02,.02)
D['plate'].data.uv_layers.active.name=o.data.uv_layers.active.name
act(o); D['plate'].select_set(True); D[pre+'_trigger'].select_set(True); bpy.ops.object.join(); o.name='rifle'
d=o.copy(); d.data=o.data.copy(); d.name='rifle_lo'; bpy.context.scene.collection.objects.link(d); act(d); m=d.modifiers.new('d','DECIMATE'); m.ratio=.16; bpy.ops.object.modifier_apply(modifier='d')
D[pre+'_bolt_a'].name='bolt_a'; D[pre+'_bolt_b'].name='bolt_b'; ex('rifle')
for x in D: print(x.name,x.location[:],len(x.data.polygons))
for n,t in (('namaqualand_boulder_02',2600),('namaqualand_boulder_05',2600),('wooden_military_crate',3000),('grass_medium_01',None)):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=U+f'mdl/{n}/{n}.gltf')
    for x in list(D):
        if x.type!='MESH': continue
        act(x); tr=sum(len(p.vertices)-2 for p in x.data.polygons)
        if t and tr>t: m=x.modifiers.new('d','DECIMATE'); m.ratio=t/tr; bpy.ops.object.modifier_apply(modifier='d')
        print(n,x.name,[round(v,2) for v in x.dimensions],tr,'→',sum(len(p.vertices)-2 for p in x.data.polygons),[m.name for m in x.data.materials])
    ex(n)
def tx(src,dst,s,q=84): Image.open(U+src).convert('RGB').resize((s,s),Image.LANCZOS).save(U+'out/'+dst,quality=q,method=6)
b='mdl/bolt_action_rifle_7_62/textures/bolt_action_rifle_7_62_'
for k in('diff','nor_gl','arm'): tx(b+k+'_1k.jpg',f'rifle_{k}.webp',1024,90); tx(b+'accesories_'+k+'_1k.jpg',f'rifleb_{k}.webp',512)
