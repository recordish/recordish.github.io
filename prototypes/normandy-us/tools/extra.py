import urllib.request,json
from PIL import Image
U='/tmp/claude-0/s/039921468173/scratchpad/us/'; H={'User-Agent':'Mozilla/5.0'}
from io import BytesIO
r=lambda u:urllib.request.urlopen(urllib.request.Request(u,headers=H),timeout=60).read()
def tx(n,ks,d,s):
    f=json.loads(r('https://api.polyhaven.com/files/'+n))
    for k,e in ks: Image.open(BytesIO(r(f[k]['1k']['jpg']['url']))).convert('RGB').resize((s,s),Image.LANCZOS).save(f'{U}out/{d}_{e}.webp',quality=80,method=6)
tx('rust_coarse_01',(('Diffuse','d'),('nor_gl','n'),('arm','r')),'rust',512); tx('green_metal_rust',(('Diffuse','d'),('nor_gl','n'),('arm','r')),'hull',1024)
for n,s in (('namaqualand_boulder_02',512),('namaqualand_boulder_05',512),('wooden_military_crate',512)):
    for k,e in (('diff','d'),('nor_gl','n')): Image.open(f'{U}mdl/{n}/textures/{n}_{k}_1k.jpg').convert('RGB').resize((s,s),Image.LANCZOS).save(f"{U}out/{n[:4]+n[-2:]}_{e}.webp",quality=82)
import glob; print(glob.glob(U+'mdl/grass_medium_01/textures/*')); 
g=json.loads(r('https://api.polyhaven.com/files/grass_medium_01')); print(list(g)); 
for k in g:
    if 'lpha' in k or 'pacity' in k: Image.open(BytesIO(r(g[k]['1k']['jpg' if 'jpg' in g[k]['1k'] else 'png']['url']))).convert('L').save(U+'galpha.png'); print(k)
