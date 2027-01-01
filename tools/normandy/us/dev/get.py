import json,urllib.request,concurrent.futures as c,sys,os
U={'User-Agent':'Mozilla/5.0'}
def j(u): return json.load(urllib.request.urlopen(urllib.request.Request(u,headers=U),timeout=40))
def d(u,f):
    if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers=U),timeout=80).read())
def tex(n):
    f=j('https://api.polyhaven.com/files/'+n); o=[]
    for k in ['Diffuse','nor_gl','arm','Rough','AO']:
        if k in f and '1k' in f[k]: d(f[k]['1k']['jpg']['url'],f'tex/{n}_{k}.jpg'); o.append(k)
    return n,o
def mdl(n):
    f=j('https://api.polyhaven.com/files/'+n)['gltf']['1k']['gltf']; p=f'mdl/{n}'; os.makedirs(p+'/textures',exist_ok=True); d(f['url'],f'{p}/{n}.gltf')
    for k,v in f['include'].items(): os.makedirs(os.path.dirname(f'{p}/{k}') or p,exist_ok=True); d(v['url'],f'{p}/{k}')
    return n,sum(v['size'] for v in f['include'].values())//1024
T='damp_beach_sand damp_beach_sand_02 aerial_beach_01 coast_sand_01 coast_sand_05 clean_pebbles large_pebbles concrete_floor_worn_001 brushed_concrete_03 rusty_metal_02 rusty_metal_04 green_metal_rust rusty_painted_metal old_planks_02 brown_planks_03 plywood denim_fabric aerial_grass_rock withered_grass sparse_grass cliff_side coast_land_rocks_01'.split()
M='bolt_action_rifle_7_62 stick_grenade old_military_crate wooden_military_crate ammo_box coast_rocks_01 coast_rocks_05 coast_land_rocks_02 namaqualand_boulder_02 namaqualand_boulder_05 dead_tree_trunk grass_medium_01'.split()
with c.ThreadPoolExecutor(8) as e:
    for r in [e.submit(tex,n) for n in T]+[e.submit(mdl,n) for n in M]:
        try: print(*r.result())
        except Exception as x: print('실패',x)
