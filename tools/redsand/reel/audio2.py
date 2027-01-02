import numpy as np,json,wave
R=48000;N=23*R;rng=np.random.default_rng(7);t=np.arange(N)/R;mix=np.zeros((N,2))
def band(n,lo,hi,sl=1.):
    F=np.fft.rfft(rng.standard_normal(n));f=np.fft.rfftfreq(n,1/R);g=np.exp(-(np.maximum(0,lo-f)/(lo*.35+1))**2-(np.maximum(0,f-hi)/(hi*.35))**2)/np.maximum(f,lo)**(sl/2);x=np.fft.irfft(F*g,n);return x/np.abs(x).max()
def env(p):return np.interp(t,[a for a,_ in p],[b for _,b in p])
def put(x,at,g,pan=0.):
    i=int(at*R);x=x[:max(0,N-i)];mix[i:i+len(x),0]+=x*g*(1-max(0,pan));mix[i:i+len(x),1]+=x*g*(1+min(0,pan))
# 바람: 밖에서만 크게, 두 겹
out=env([(0,.35),(1.0,.35),(1.15,.06),(2.2,.2),(3.1,.8),(12.9,.9),(16.9,.8),(17.4,.35),(18.3,.35),(19.4,.03),(20.1,0),(20.7,.22),(22.4,.2),(23,0)])
gu=.55+.45*np.interp(t,np.arange(0,24,.8),rng.random(30));
for ch in(0,1):mix[:,ch]+=band(N,70,420)*out*gu*.34
h=band(N,900,2600)*out*np.interp(t,np.arange(0,24,.6),rng.random(40)**2)*.07;mix[:,0]+=h;mix[:,1]+=h*.8
hum=(np.sin(2*np.pi*58*t)+.4*np.sin(2*np.pi*116*t))*env([(0,0),(1.1,0),(1.25,.05),(2.6,.05),(3.3,0),(17.1,0),(17.5,.05),(19.6,.05),(20,0),(23,0)]);mix+=hum[:,None]
# 단추 누르는 소리
n=int(.12*R);q=np.arange(n)/R;put(np.sin(2*np.pi*(880-1800*q)*q)*np.exp(-q*38),.76,.25)
d=np.fromfile('door.raw',dtype=np.float32);d=d/np.abs(d).max();put(d,1.1,.55);
e=d[max(0,len(d)-int(1.1*R)):];put(d[:int(.8*R)]*np.linspace(1,0,int(.8*R)),18.55,.5)
# 쾅 닫힘
n=int(1.1*R);q=np.arange(n)/R;put(np.sin(2*np.pi*(62*q-14*q*q))*np.exp(-q*6)+.6*band(n,120,900)*np.exp(-q*16)+.2*np.sin(2*np.pi*415*q)*np.exp(-q*9),19.52,.9)
ev=json.load(open('events2.json'));k=0
for x in ev:
    a=x[0]
    if x[1] in('walk','run'):
        ins=a<3.3 or a>17.35;n=int(.2*R);q=np.arange(n)/R;r=x[1]=='run';p=.18*(1 if k%2 else -1);k+=1;f=rng.uniform(.9,1.1)
        put((np.sin(2*np.pi*(150 if ins else 78)*f*q)*np.exp(-q*30)+(.25 if ins else .8)*band(n,300 if not ins else 700,1900)*np.exp(-q*(22 if not ins else 45))*np.minimum(1,q*120)),a,.30 if r else .17,p)
    elif a>5:
        g=min(1,(13/max(6,x[2]))**1.1);n=int(.9*R);q=np.arange(n)/R;put(np.sin(2*np.pi*(44*q-9*q*q))*np.exp(-q*5)*np.minimum(1,q*200)+.35*band(n,40,240)*np.exp(-q*8),a,.95*g)
# 긴장: 낮게 깔리다 커지는 울림
dr=sum(np.sin(2*np.pi*f*t+p)*g for f,p,g in[(41.2,0,1),(43.6,1,.8),(61.7,2,.4),(87.3,.5,.22)])*env([(0,0),(5.4,0),(8.5,.05),(11.5,.17),(12.9,.27),(13.6,.13),(14.9,.14),(15.3,.24),(16.2,.14),(18.2,.1),(19.45,.07),(19.6,0),(23,0)]);mix+=dr[:,None]
# 놀라는 순간
n=int(1.6*R);q=np.arange(n)/R;st=sum(np.sign(np.sin(2*np.pi*f*q))*.2+np.sin(2*np.pi*f*q) for f in(55,58.3,82.4,116.5))/4;F=np.fft.rfft(st);F*=1/(1+(np.fft.rfftfreq(n,1/R)/650)**4);st=np.fft.irfft(F,n);put(st*np.minimum(1,q*25)*np.exp(-q*2.3)+.3*band(n,2200,6000)*np.exp(-q*12),12.95,.5);put(st*np.minimum(1,q*40)*np.exp(-q*3)+.25*band(n,2200,6000)*np.exp(-q*14),15.0,.55)
# 숨: 걸을 때 차분, 놀란 뒤 가쁨, 문 닫힌 뒤 한 번 내쉼
def br(at,du,g,inn):
    n=int(du*R);q=np.arange(n)/n;put(band(n,700 if inn else 380,2100 if inn else 1300,1.)*np.sin(np.pi*q)**1.6,at,g,.05)
for a in(3.9,6.6,9.4):br(a,.9,.07,1);br(a+1.05,1.2,.08,0)
br(12.62,.42,.28,1);a=13.4
while a<19.2:br(a,.26,.15,1);br(a+.29,.30,.17,0);a+=.62
br(19.95,1.3,.16,0)
# 마지막: 잔잔한 화음
q=np.maximum(0,t-20.3);pad=sum(np.sin(2*np.pi*f*t+i)*g for i,(f,g) in enumerate([(110,.5),(164.8,.4),(220,.35),(277.2,.25),(329.6,.18),(440.6,.08)]))*np.minimum(1,q/1.)*env([(0,0),(20.25,0),(20.3,1),(22.3,1),(23,0)])*.085;mix+=pad[:,None]
mix=np.tanh(mix*1.15);mix*=.89/np.abs(mix).max();mix[-int(.05*R):]*=np.linspace(1,0,int(.05*R))[:,None]
w=wave.open('out/a2.wav','wb');w.setnchannels(2);w.setsampwidth(2);w.setframerate(R);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
