import numpy as np,cv2,os,glob,urllib.request
from PIL import Image
U='/tmp/claude-0/s/039921468173/scratchpad/us/'
def g(u,f):
    if not os.path.exists(f): open(f,'wb').write(urllib.request.urlopen(urllib.request.Request(u,headers={'User-Agent':'Mozilla/5.0'}),timeout=90).read())
g('https://dl.polyhaven.org/file/ph-assets/HDRIs/hdr/4k/overcast_soil_puresky_4k.hdr',U+'sky.hdr')
h=cv2.imread(U+'sky.hdr',cv2.IMREAD_UNCHANGED); print(h.shape,h.mean(),h.max()); e=cv2.resize(h,(256,128),interpolation=cv2.INTER_AREA); cv2.imwrite(U+'out/env.hdr',np.minimum(e,60).astype(np.float32))
m=np.unravel_index(h[...,1][:h.shape[0]//2].argmax(),h[...,1][:1024].shape); print('해 위치 u,v',m[1]/h.shape[1],m[0]/h.shape[0])
s=h[:int(h.shape[0]*.52)]; k=.18/np.exp(np.log(s.mean(2)+1e-4).mean()); print('노출',k); s=s*k*1.6; s=s/(1+s*.55); s=np.clip(s,0,1)**(1/2.2); cv2.imwrite(U+'sky.png',(s*255).astype(np.uint8)); Image.open(U+'sky.png').save(U+'out/sky.webp',quality=82,method=6)
def tx(n,k,d,s,q=80): Image.open(f'{U}tex/{n}_{k}.jpg').convert('RGB').resize((s,s),Image.LANCZOS).save(f'{U}out/{d}.webp',quality=q,method=6)
for n,d,s in (('damp_beach_sand','sand',1024),('damp_beach_sand_02','wet',1024),('clean_pebbles','peb',1024),('sparse_grass','grass',1024),('concrete_floor_worn_001','conc',1024),('rusty_metal_02','rust',512),('rusty_painted_metal','hull',1024),('old_planks_02','wood',1024),('cliff_side','cliff',1024),('withered_grass','dry',512)):
    tx(n,'Diffuse',d+'_d',s); tx(n,'nor_gl',d+'_n',s,82); tx(n,'arm',d+'_r',s//2,75)
for n in ('namaqualand_boulder_02','namaqualand_boulder_05','wooden_military_crate','grass_medium_01'): print(n,[os.path.basename(f) for f in glob.glob(f'{U}mdl/{n}/textures/*')])
im=[f'{U}tex/{n}_Diffuse.jpg' for n in 'damp_beach_sand damp_beach_sand_02 aerial_beach_01 coast_sand_01 coast_sand_05 clean_pebbles large_pebbles sparse_grass aerial_grass_rock withered_grass cliff_side coast_land_rocks_01 concrete_floor_worn_001 rusty_metal_02 rusty_painted_metal green_metal_rust old_planks_02 plywood'.split()]
Image.fromarray(np.vstack([np.hstack([np.asarray(Image.open(f).convert('RGB').resize((300,300))) for f in im[i:i+6]]) for i in (0,6,12)])).save(U+'swatch.jpg')
