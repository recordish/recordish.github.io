# 영국·프랑스 군복 질감: 미국 군복(us_body.webp)의 천만 갈색 카키로 다시 칠하고 군화는 검게 한다. python3 gb.py <a 폴더> <나올 파일>
import numpy as np,sys
from PIL import Image
from scipy.ndimage import gaussian_filter as gf
B=np.asarray(Image.open(sys.argv[1]+'/us_body.webp').convert('RGB')).astype(float)/255;S=B.shape[0];yy,xx=np.mgrid[0:S,0:S]/S
L=B@[.3,.59,.11];red=B[...,0]-B[...,2]
hand=(yy>.84)&((xx<.235)|(xx>.765))&(B[...,0]>B[...,1]*1.10);hand=gf(hand.astype(float),2)[...,None]
boot=(red>.085)&(B[...,1]<B[...,0]*.80)&~((yy>.84)&((xx<.235)|(xx>.765)));boot=gf(boot.astype(float),2.5)[...,None]
Lm=np.median(L[(boot[...,0]<.1)&(hand[...,0]<.1)]);k=np.clip(L/Lm,0,2.2)[...,None]
o=np.array((.345,.292,.182))*k**1.05;o=o*(1-boot)+(L[...,None]*np.array((.42,.40,.38)))*boot;o=o*(1-hand)+B*hand
Image.fromarray((np.clip(o,0,1)*255).astype(np.uint8)).save(sys.argv[2],quality=88,method=6)
