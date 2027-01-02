from PIL import Image,ImageFilter
import numpy as np
b=np.asarray(Image.open('cov/d2.png').convert('RGB')).astype(float);b=np.concatenate([b[26:],np.repeat(b[-1:],26,0)]);y=np.arange(1920);b*=(np.interp(y,[0,620,860],[.42,.62,1])*(1-.82*np.clip((y-1320)/150,0,1)))[:,None,None]
im=Image.fromarray(b.astype('uint8')).convert('RGBA');O=Image.open('cov/rs_orig.png').convert('RGBA');A=np.asarray(O)[...,3];rows=np.where(A[266:743].max(1)==0)[0]+266;m=int(rows[len(rows)//2]);print('두 줄 사이',m)
L=Image.new('RGBA',O.size,(0,0,0,0))
for y0,y1 in((0,m),(m,1920)):
    c=O.crop((0,y0,1080,y1));x0,_,x1,_=c.getbbox();L.paste(c.crop((x0,0,x1,y1-y0)),((1080-(x1-x0))//2,y0-12 if y0 else 0)) if y0 else L.paste(c.crop((x0,12,x1,y1)),((1080-(x1-x0))//2,0))
c=L.crop(L.getbbox());c=c.resize((516,round(c.height*516/c.width)),1);L=Image.new('RGBA',O.size,(0,0,0,0));L.paste(c,(282,276));sh=Image.new('RGBA',im.size,(0,0,0,0));sh.putalpha(L.split()[3].filter(ImageFilter.GaussianBlur(18)).point(lambda v:int(v*.5)));im.alpha_composite(sh);im.alpha_composite(L)
T=Image.open('cov/sub5.png').convert('RGBA');S=Image.new('RGBA',T.size);S.paste(T,(0,-22));im.alpha_composite(S)
G=Image.open('cov/studio_logo.png');W=204;G=G.resize((W,round(G.height*W/G.width)),1);im.alpha_composite(G,((1080-W)//2,1604));r=im.convert('RGB');r.save('out/redsand_reel_cover.png')
t=Image.open('title_en.png').convert('RGB')
S=Image.new('RGB',(1500,960));S.paste(r.resize((540,960)),(0,0));S.paste(r.crop((0,240,1080,1680)).resize((360,480)),(560,0));S.paste(r.crop((0,240,1080,1680)).resize((180,240)),(560,500));S.paste(t.resize((540,960)),(950,0));S.save('cand.png');print(L.getbbox())
