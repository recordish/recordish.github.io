import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
U='/tmp/claude-0/s/039921468173/scratchpad/us/out/'; S=512; r=np.random.RandomState(2); G=lambda s:(lambda a:a/a.std())(gf(r.randn(S,S),s,mode='wrap'))
y,x=np.mgrid[0:S,0:S]; w=np.sin(x*2*np.pi/8)*np.where((y//4)%2,1,-1); h=.5*w+.6*G((0,4))*.5+.6*G((4,0))*.5+G(20)*2.2+G(7)*.8
n=lambda h,k:(lambda a,b:np.dstack([-a*k,-b*-k,np.ones_like(a)])/np.sqrt((a*k)**2+(b*k)**2+1)[...,None])((np.roll(h,-1,1)-np.roll(h,1,1))/2,(np.roll(h,-1,0)-np.roll(h,1,0))/2)
sv=lambda a,f:Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(U+f,quality=82)
sv(n(h,.55)*.5+.5,'cloth_n.webp'); g=np.clip(.82+.05*w+.07*G(30)+.05*G(5)+.03*G(1),.3,1); sv(np.dstack([g,g*.985,g*.95]),'cloth_d.webp')
sc=np.zeros((S,S)); 
for i in range(60):
    a=r.rand()*6.28; L=r.randint(8,60); p=r.rand(2)*S; t=np.arange(L); sc[(p[0]+np.sin(a)*t).astype(int)%S,(p[1]+np.cos(a)*t).astype(int)%S]=1
g=np.clip(.80+.08*G(24)+.06*G(6)+.03*G(1),0,1)[...,None]*np.array((1,.99,.95)); du=np.clip(G(18)*.5-.15,0,.7)[...,None]; g=g*(1-du*.5)+np.array((1,.88,.66))*du*.5; g+=gf(sc,.6)[...,None]*.5; sv(g,'helm_d.webp')
