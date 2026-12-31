import bpy,os,sys
from PIL import Image
U='/tmp/claude-0/s/039921468173/scratchpad/us/'
def ex(n): bpy.ops.export_scene.gltf(filepath=U+f'out/{n}.glb',export_format='GLB',export_materials='EXPORT',export_image_format='NONE',export_animations=False)
def act(o): bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
import bmesh; D=bpy.data.objects
for n,t in ((sys.argv[1],int(sys.argv[2]) or None),):
    bpy.ops.wm.read_factory_settings(use_empty=True); bpy.ops.import_scene.gltf(filepath=U+f'mdl/{n}/{n}.gltf')
    [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if "tall" not in o.name]
    for x in list(bpy.data.objects):
        if x.type!='MESH': continue
        act(x); tr=sum(len(p.vertices)-2 for p in x.data.polygons)
        if t and tr>t: m=x.modifiers.new('d','DECIMATE'); m.ratio=t/tr; bpy.ops.object.modifier_apply(modifier='d')
        print(n,x.name,[round(v,2) for v in x.dimensions],tr,'→',sum(len(p.vertices)-2 for p in x.data.polygons),[m.name for m in x.data.materials])
    ex(n)
