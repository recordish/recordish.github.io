from PIL import Image
U='/tmp/claude-0/s/039921468173/scratchpad/us/'
def tx(src,dst,s,q=84): Image.open(U+src).convert('RGB').resize((s,s),Image.LANCZOS).save(U+'out/'+dst,quality=q,method=6)
b='mdl/bolt_action_rifle_7_62/textures/bolt_action_rifle_7_62_'
for k in('diff','nor_gl','arm'): tx(b+k+'_1k.jpg',f'rifle_{k}.webp',1024,90); tx(b+'accesories_'+k+'_1k.jpg',f'rifleb_{k}.webp',512)

d=Image.open(U+'mdl/grass_medium_01/textures/grass_medium_01_diff_1k.jpg').convert('RGB'); a=Image.open(U+'galpha.png').resize(d.size); d.putalpha(a); d.resize((512,512),Image.LANCZOS).save(U+'out/tuft.webp',quality=80,exact=True)
Image.open(U+'sky.png').save(U+'out/sky.webp',quality=90,method=4)
Image.open(U+'sky.png').resize((1600,416)).save(U+'a.png')
