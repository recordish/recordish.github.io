# 1) 02번 몸을 불러와 모자를 떼고 손을 쥔 모양으로 굳힌 뒤, 뼈를 줄이고 위치 지도를 만든다
import bpy,bmesh,math,numpy as np,pickle
from mathutils import Vector,Matrix,Quaternion
R='/home/user/microsoft/microsoft-rocketbox/Assets/'
bpy.ops.wm.read_factory_settings(use_empty=True)
bpy.ops.import_scene.fbx(filepath=R+'Avatars/Professions/Military_Male_02/Export/Military_Male_02.fbx')
arm=[o for o in bpy.data.objects if o.type=='ARMATURE'][0]; ob=[o for o in bpy.data.objects if o.type=='MESH'][0]
for o in list(bpy.data.objects):
    if o.type=='EMPTY': bpy.data.objects.remove(o)
arm.animation_data_clear()
for b in arm.pose.bones: b.matrix_basis=Matrix()
bpy.context.view_layer.update()
def act(o): 
    bpy.ops.object.select_all(action='DESELECT'); o.select_set(True); bpy.context.view_layer.objects.active=o
# 손가락 쥐기
for s in 'LR':
    for f in range(1,5):
        for k,a in (('',38),('1',62),('2',40)):
            b=arm.pose.bones[f'Bip01 {s} Finger{f}{k}']; b.rotation_mode='QUATERNION'; b.rotation_quaternion=Quaternion((0,0,1),math.radians(-a if s=='L' else -a)) 
    for k,a in (('',12),('1',22),('2',18)):
        b=arm.pose.bones[f'Bip01 {s} Finger0{k}']; b.rotation_mode='QUATERNION'; b.rotation_quaternion=Quaternion((0,0,1),math.radians(-a))
bpy.context.view_layer.update()
if __name__=='__main__':
    import sys
    dg=bpy.context.evaluated_depsgraph_get(); me=ob.evaluated_get(dg).to_mesh()
    P=np.array([ob.matrix_world@v.co for v in me.vertices])
    print('몸 범위',P.min(0),P.max(0))
    uv=me.uv_layers.active.data
    # 머리 재질을 UV 조각별로 나눠 크기와 위치를 본다
    bm=bmesh.new(); bm.from_mesh(me); bm.faces.ensure_lookup_table(); L=bm.loops.layers.uv.active; seen=set(); 
    for f in bm.faces:
        if f.index in seen: continue
        st=[f]; seen.add(f.index); isl=[]
        while st:
            g=st.pop(); isl.append(g)
            for e in g.edges:
                for h in e.link_faces:
                    if h.index not in seen: seen.add(h.index); st.append(h)
        q=np.array([ob.matrix_world@v.co for g in isl for v in g.verts]); u=np.array([l[L].uv[:] for g in isl for l in g.loops])
        print('조각',f.material_index,len(isl),q.min(0).round(3),q.max(0).round(3),'uv',u.min(0).round(2),u.max(0).round(2))
    for n in ['Pelvis','Spine','Spine1','Spine2','Neck','Head','L UpperArm','L Forearm','L Hand','L Thigh','L Calf','L Foot','L Toe0','R Hand']:
        b=arm.pose.bones['Bip01 '+n]; print(n,[round(v,3) for v in arm.matrix_world@b.head])
    bpy.ops.wm.save_as_mainfile(filepath='/tmp/claude-0/s/039921468173/scratchpad/us/s1.blend')
    # 손 확인용 렌더
    s=bpy.context.scene; w=bpy.data.worlds.new('w'); s.world=w; w.use_nodes=True; w.node_tree.nodes['Background'].inputs[0].default_value=(.8,.85,.9,1)
    for m in ob.data.materials: m.use_nodes=True; m.node_tree.nodes.clear(); o=m.node_tree.nodes.new('ShaderNodeOutputMaterial'); d=m.node_tree.nodes.new('ShaderNodeBsdfDiffuse'); m.node_tree.links.new(d.outputs[0],o.inputs[0])
    l=bpy.data.objects.new('l',bpy.data.lights.new('l','SUN')); l.data.energy=3; l.rotation_euler=(.9,.2,.5); s.collection.objects.link(l)
    c=bpy.data.objects.new('c',bpy.data.cameras.new('c')); c.data.type='ORTHO'; s.collection.objects.link(c); s.camera=c; s.render.engine='CYCLES'; s.cycles.samples=8; s.cycles.use_denoising=False; s.render.resolution_x=s.render.resolution_y=500
    h=arm.matrix_world@arm.pose.bones['Bip01 L Hand'].head
    for i,(loc,rot,sc) in enumerate([((h.x+.05,-3,h.z-.06),(math.pi/2,0,0),.35),((3,h.y,h.z-.06),(math.pi/2,0,math.pi/2),.35),((0,-3,1.65),(math.pi/2,0,0),.45),((3,-.0,1.65),(math.pi/2,0,math.pi/2),.45)]):
        c.data.ortho_scale=sc; c.location=loc; c.rotation_euler=rot; s.render.filepath=f'/tmp/claude-0/s/039921468173/scratchpad/us/h{i}.png'; bpy.ops.render.render(write_still=True)
