# 군복 질감: 디지털 얼룩무늬를 지우고 1944년 색으로 다시 칠한다
import numpy as np
from PIL import Image,ImageFilter
U='/tmp/claude-0/s/039921468173/scratchpad/us/'; T='/home/user/microsoft/microsoft-rocketbox/Assets/Avatars/Professions/'
from scipy.ndimage import gaussian_filter as gf, median_filter, binary_dilation
def im(f,s=2048): return np.asarray(Image.open(f).convert('RGB').resize((s,s),Image.LANCZOS)).astype(float)/255
B=im(T+'Military_Male_02/Textures/sm024_body_color_acu.tga'); N=im(T+'Military_Male_02/Textures/sm024_body_normal.tga')*2-1
S=2048; pm=np.load(U+'pm.npy'); pm=pm.repeat(2,0).repeat(2,1); ok=~np.isnan(pm[...,0]); pm=np.nan_to_num(pm)
yy,xx=np.mgrid[0:S,0:S]/S
px=np.arange(S); rr=np.random.RandomState(1); tw=.5+.5*np.sin((px[None]+px[:,None])*2*np.pi/6); den=1+.16*(tw-.5)+.10*gf(rr.randn(S,S),(0,3))*2.2+.10*gf(rr.randn(S,S),(3,0))*2.2
rng=np.random.RandomState(5); cl=lambda s:(lambda a:(a-a.mean())/a.std())(gf(rng.randn(S,S),s,mode='wrap'))
big=cl(60)*.6+cl(18)*.4; small=cl(3)
def cloth(img,nrm):
    L=img@[.3,.59,.11]; d=(np.abs(gf(L,2)-gf(L,14)))
    lo=gf(median_filter(L[::2,::2],15).repeat(2,0).repeat(2,1),7); lo=lo/ (np.median(lo[ok if lo.shape==ok.shape else slice(None)])+1e-6)
    fold=1+.55*nrm[...,1]+.25*nrm[...,0]; cav=gf(nrm[...,1],1)-gf(nrm[...,1],9)
    return np.clip(lo,.45,1.35)**.32*np.clip(fold,.45,1.5)*(1+.12*cav)*den**.7
sh=cloth(B,N)
for (x0,x1,y0,y1) in ((.12,.24,.52,.64),(.78,.87,.54,.65),(.47,.53,.57,.63),(.70,.75,.5,.6)):
    k=(xx>x0)&(xx<x1)&(yy>y0)&(yy<y1); sh[k]=np.clip(1+.55*N[...,1]+.25*N[...,0],.5,1.4)[k]*.95*den[k]**.7
hsv_r=B[...,0]-B[...,2]; X=np.abs(pm[...,0]); Z=pm[...,2]
hand=(yy>.855)&((xx<.225)|(xx>.775))&(B[...,0]>B[...,1]*1.12); hand=gf(hand.astype(float),2)[...,None]
legs=((yy<.375)&((xx<.29)|(xx>.68)))|((Z<.80)&ok&(X<.35)&(X>.0)&(yy<.38)&((xx<.3)|(xx>.66)))
g2=gf(B,(2,2,0)); boot=ok&(Z<.33)&(g2[...,0]-g2[...,2]>.055)&(((yy>.375)&(yy<.475))|((yy>.69)&(xx>.2)&(xx<.43))|((yy>.69)&(xx>.57)&(xx<.8)))&~(hand[...,0]>.3)
boot=gf(boot.astype(float),2)[...,None]
def outfit(jk,tr,bt,gait,skinmul=1.):
    c=np.where(legs[...,None],np.array(tr),np.array(jk)); o=c*sh[...,None]
    # 각반(무릎 아래)
    if gait is not None:
        g=np.clip((.40-Z)/.012,0,1)*(Z>.0)*legs*ok; lace=1-.35*np.exp(-((Z*60)%1-.5)**2*30)*0
        o=o*(1-g[...,None])+np.array(gait)*sh[...,None]*.95*g[...,None]
    o*=1+.035*big[...,None]+.02*small[...,None]
    Lb=(B@[.3,.59,.11]); bo=np.array(bt)*np.clip(Lb/.5,.35,1.5)[...,None]*(1+.05*small[...,None]+.12*big[...,None]); o=o*(1-boot)+bo*boot
    sand=np.clip((.55-Z)/.5,0,1)*ok*np.clip(.5+.2*big+.12*small,0,1); o=o*(1-.45*sand[...,None])+np.array((.40,.34,.24))*.45*sand[...,None]*sh[...,None]
    o=o*(1-hand)+(B*.62+(B@[.3,.59,.11])[...,None]*.38*np.array((1.04,1,.94)))*np.array((.86,.83,.79))*(1-.12*np.clip(big,0,2)[...,None])*hand
    return np.clip(o,0,1)
sv=lambda a,f,q=88:Image.fromarray((np.clip(a,0,1)*255).astype(np.uint8)).save(U+'out/'+f,quality=q,method=6)
sv(outfit((.400,.362,.268),(.270,.232,.165),(.24,.15,.085),(.46,.41,.27)),'us_body.webp'); sv(outfit((.285,.305,.265),(.27,.29,.262),(.085,.08,.075),None),'de_body.webp')
nb=(N+1)/2; sv(nb,'body_n.webp',86)
Sp=im(T+'Military_Male_02/Textures/sm024_body_specular.tga')
# 머리: 02의 아래쪽(옷깃)은 다시 칠하고, 얼굴은 네 사람 것을 쓴다
H=im(T+'Military_Male_02/Textures/sm024_head_color_acu.tga',1024); HN=im(T+'Military_Male_02/Textures/sm024_head_normal.tga',1024)
y2,x2=np.mgrid[0:1024,0:1024]/1024; ng=np.asarray(H); green=gf(((ng[...,0]-ng[...,2])<.10).astype(float),3)>.5; coll=green&(y2>.44)&~((x2<.36)&(y2>.8)); 
hs=np.clip(1+.5*(HN[...,1]*2-1),.5,1.4)*np.clip(gf(H@[.3,.59,.11],9)/.5,.6,1.2)
rng=np.random.RandomState(9); dirt=gf(rng.randn(1024,1024),14); dirt/=dirt.std(); fine=gf(rng.randn(1024,1024),2); fine/=fine.std()
for tag,f in (('a',None),('b','Military_Male_03/Textures/sm004'),('c','Military_Male_04/Textures/sm005'),('d','Military_Male_01/Textures/sm002')):
    h=H.copy() if f is None else im(T+f+'_head_color.tga',1024)
    nn=HN if f is None else im(T+f+'_head_normal.tga',1024)
    if f:
        use=(y2<.70)&(h.sum(2)>.12); m=gf((use&~coll).astype(float),3)[...,None]; h=h*m+H*(1-m) ; nn=nn*m+HN*(1-m)
        e=(y2>.82)&(x2<.36); h[e]=im(T+f+'_head_color.tga',1024)[e]
    g_=h@[.3,.59,.11]; sk=(y2<.80)&~coll; h[sk]=(h*.5+g_[...,None]*.5*np.array((1.05,1,.94)))[sk]; face=(y2<.66)&~coll; k=np.clip(dirt*.25+fine*.25+.12,0,1)*face; h=h*(1-.30*k[...,None])+np.array((.17,.14,.10))*.30*k[...,None]; h[face]*=np.array((.93,.90,.88))
    for nat,c in (('us',(.400,.362,.268)),('de',(.17,.21,.18))):
        o=h.copy(); q=gf(coll.astype(float),1.5)[...,None]; o=o*(1-q)+np.array(c)*hs[...,None]*(1+.03*fine[...,None])*q
        if nat=='us' or tag in 'bc': sv(o,f'{nat}_head_{tag}.webp',86)
    if tag in 'ab': sv(nn,f'head_n_{tag}.webp',85)
import os; print({f:os.path.getsize(U+'out/'+f)//1024 for f in os.listdir(U+'out')})
Image.open(U+'out/us_body.webp').resize((800,800)).save(U+'a.png'); Image.open(U+'out/us_head_b.webp').resize((800,800)).save(U+'b.png')
