from PIL import Image,ImageEnhance,ImageDraw
import subprocess,numpy as np
W,H=1080,1920;T=Image.open('title_en.png').convert('RGB');E=Image.open('end_text.png').convert('RGBA');A=E.crop((0,0,W,1000));B=E.crop((0,1000,W,H))
g=np.interp(np.arange(H),[0,H*.5,H],[.30,.52,.18])[:,None,None]
P=T.copy();m=Image.new('L',(W,H),0);ImageDraw.Draw(m).rounded_rectangle([190,1380,890,1500],60,fill=255);P=Image.composite(ImageEnhance.Brightness(T).enhance(.72),T,m)
def fr(i):return Image.open(f'fr/{i:04d}.jpg').convert('RGB')
def zoom(im,z):
    w,h=W/z,H/z;return im.resize((W,H),Image.BICUBIC,box=((W-w)/2,(H-h)/2,(W+w)/2,(H+h)/2))
def fade(im,a):
    r,gg,b,al=im.split();return Image.merge('RGBA',(r,gg,b,al.point(lambda v:int(v*a))))
def frame(i):
    t=i/30
    if i<40:
        x=zoom(P if 25<=i<=31 else T,1+.03*i/36+(0 if i<32 else .02*(i-31)))
        if i>=34:x=Image.blend(x,fr(max(36,i)),(i-33)/7)
        return x
    if i<375:
        x=fr(i);return Image.blend(x,Image.new('RGB',(W,H)),min(1,max(0,(i-370)/4))) if i>370 else x
    x=Image.fromarray((np.asarray(fr(i))*g*min(1,(i-375)/14)).astype('uint8')).convert('RGBA');ease=lambda a:max(0,min(1,a))
    a=ease((t-12.75)/.4);b=ease((t-13.3)/.4)
    if a:x.alpha_composite(fade(A,a),(0,0))
    if b:x.alpha_composite(fade(B,b),(0,1000))
    return x.convert('RGB')
if __name__=='__main__':
    p=subprocess.Popen('ffmpeg -v error -y -f rawvideo -pix_fmt rgb24 -s 1080x1920 -r 30 -i - -i out/a.wav -af loudnorm=I=-14:TP=-1.2:LRA=11 -ar 48000 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -c:a aac -b:a 192k -t 15 -movflags +faststart out/tmp.mp4'.split(),stdin=subprocess.PIPE)
    for i in range(450):p.stdin.write(frame(i).tobytes())
    p.stdin.close();assert p.wait()==0
    import os;os.replace('out/tmp.mp4','out/redsand_reel_15s.mp4')
