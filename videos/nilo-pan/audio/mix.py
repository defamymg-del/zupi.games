"""Efectos sintetizados + voces + música -> mezcla estéreo 48 kHz, apertura de boca por fotograma y subtítulos."""
import numpy as np, soundfile as sf, json, sys, os
from scipy.signal import butter, sosfilt, resample_poly, fftconvolve, sosfiltfilt
from fractions import Fraction
import pyloudnorm as pyln
H=os.path.dirname(os.path.abspath(__file__)); MUS=sys.argv[1]; OUT=sys.argv[2]; SR=48000; DUR=60.0; N=int(SR*DUR); R=np.random.default_rng(7)
def filt(x,lo=None,hi=None,o=2):
    if lo and hi: s=butter(o,[lo,hi],'band',fs=SR,output='sos')
    elif lo: s=butter(o,lo,'high',fs=SR,output='sos')
    else: s=butter(o,hi,'low',fs=SR,output='sos')
    return sosfilt(s,x,axis=0)
tl=lambda d: np.arange(int(d*SR))/SR
noise=lambda d: R.standard_normal(int(d*SR))
def env(n,pts):
    t=np.arange(n)/SR; return np.interp(t,[a for a,_ in pts],[b for _,b in pts])
class Bus:
    def __init__(s): s.x=np.zeros((N+SR*6,2))
    def add(s,x,t,g=1.0,pan=0.0):
        i=int(t*SR); x=np.asarray(x)
        if i<0: x=x[-i:]; i=0
        if x.ndim==1: a=(pan+1)*np.pi/4; x=np.stack([x*np.cos(a)*1.414,x*np.sin(a)*1.414],1)
        x=x[:len(s.x)-i]; s.x[i:i+len(x)]+=x*g
def vo(name): x,sr=sf.read(f'{H}/voces/{name}.wav'); x=resample_poly(x,SR//sr if SR%sr==0 else 2,1); return x/np.max(np.abs(x))
def pitch(x,k): f=Fraction(1/k).limit_denominator(60); return resample_poly(x,f.numerator,f.denominator)
def ir(d,dec,hi=6000,pre=.0):
    n=int(d*SR); t=np.arange(n)/SR; x=np.stack([filt(R.standard_normal(n),200,hi),filt(R.standard_normal(n),200,hi)],1)*np.exp(-t/dec)[:,None]; x/=np.sqrt((x**2).sum(0)); return np.concatenate([np.zeros((int(pre*SR),2)),x])
def rev(x,I): x=x if x.ndim==2 else np.stack([x,x],1); return np.stack([fftconvolve(x[:,c],I[:,c]) for c in (0,1)],1)
sfx,amb,voice=Bus(),Bus(),Bus()
# ---- voces -------------------------------------------------------------
VO=[]  # (bus time, clip, gain, pan, tag, text)
def seg(n,a,b,fi=.01,fo=.06): x=vo(n)[int(a*SR):int(b*SR)].copy(); k=int(fi*SR); x[:k]*=np.linspace(0,1,k); k=int(fo*SR); x[-k:]*=np.linspace(1,0,k); return x
def proc(x,lo=80,pres=1.25): x=filt(x,lo); y=x+(pres-1)*filt(x,2500,9000); e=np.sqrt(filt(np.abs(y)**2,None,12)+1e-6) if False else np.sqrt(np.maximum(sosfiltfilt(butter(1,12,fs=SR,output='sos'),y**2),1e-6)); g=np.minimum(1,(.16/e)**.45); y=y*g; return y/np.sqrt(np.mean(y[np.abs(y)>.01]**2))*.13
room=ir(.8,.16,7000,.012); plaza=ir(2.2,.5,4200,.075); hall=ir(1.6,.35,6500,.02)
L=[('n1',0,4.53,1.3,'n'),('n2',0,4.88,9.95,'n'),('idea',0,2.03,14.9,'i'),('mando',0,1.97,19.0,'o'),('normas',0,2.3,23.5,'p'),('normas',2.55,3.5,25.95,'p'),('n4',0,1.75,27.3,'n'),('n4',1.88,2.82,29.75,'n'),('n4',2.93,3.95,31.75,'n'),('n4',4.02,4.98,33.75,'n'),('n4',5.08,6.2,34.95,'n'),('nilo_speech',0,13.52,36.5,'s'),('n6',0,3.75,50.5,'n'),('n6',4.05,6.92,54.5,'n')]
mouth=np.zeros(N+SR)
for n,a,b,t,k in L:
    x=proc(seg(n,a,b)); 
    if k=='n': voice.add(x,t,1.0); voice.add(rev(x,hall),t,.10)
    if k=='i': voice.add(x,t,.95,-.12); voice.add(rev(x,room),t,.22)
    if k=='o': voice.add(np.tanh(x*2.2)/2.0,t,1.05,-.05); voice.add(rev(x,room),t,.10)
    if k in 'ps':
        voice.add(x,t,1.08); voice.add(rev(x,plaza if k=='s' else room),t,.20 if k=='s' else .1); i=int(t*SR); mouth[i:i+len(x)]+=np.abs(x)
# boca: energía por fotograma -> 5 formas
f=24; e=np.array([np.sqrt(np.mean(mouth[max(0,int((k-.35)*SR/f)):int((k+.85)*SR/f)]**2)) for k in range(int(DUR*f))]); m=[]; prev=0
for k,v in enumerate(e):
    q=0 if v<.022 else 1 if v<.07 else 2 if v<.13 else 3
    if q==2 and (k//3)%3==1: q=4
    if q and prev and k%2 and abs(q-prev)>=1: q=prev   # visemas a 12 Hz
    m.append(int(q)); prev=q
json.dump({'m':m,'e':[round(float(min(1,v*5)),3) for v in e]},open(f'{H}/mouth.json','w'))
# ---- biblioteca de efectos ----------------------------------------------
def clap(): d=.05; t=tl(d); return filt(noise(d),900+R.random()*900,3200+R.random()*2500)*np.exp(-t/(.004+R.random()*.006))
CL=[clap() for _ in range(60)]
def applause(d,dens,pts):
    B=np.zeros((int((d+.2)*SR),2)); ne=int(d*dens); E=env(len(B),pts)
    for _ in range(ne):
        t=R.random()*d; i=int(t*SR); c=CL[R.integers(60)]; g=(.3+R.random()*.7)*E[i]; p=R.random(); B[i:i+len(c),0]+=c*g*(1-p); B[i:i+len(c),1]+=c*g*p
    return B/np.sqrt(dens)*3.0
CV=[vo('cheerM'),vo('cheerF'),vo('chantM'),vo('chantF')]
def cheer(d,nv,pts,src=(0,1)):
    B=np.zeros((int((d+4)*SR),2))
    for _ in range(nv):
        x=CV[src[R.integers(len(src))]]; s=R.integers(0,max(1,len(x)-SR)); x=pitch(x[s:s+int(SR*(1.2+R.random()*1.6))],.82+R.random()*.42); k=min(2400,len(x)//4); x=x.copy(); x[:k]*=np.linspace(0,1,k); x[-k:]*=np.linspace(1,0,k); i=int(R.random()*max(.05,d-.6)*SR); p=R.random(); g=.25+R.random()*.6; x=x[:len(B)-i]; B[i:i+len(x),0]+=x*g*(1-p); B[i:i+len(x),1]+=x*g*p
    r=filt(np.stack([noise(d+4),noise(d+4)],1)[:len(B)],350,1700)*.35; B=B/np.sqrt(nv)+r*.5; B=filt(B,220,6500); B=B*.8+rev(B,plaza)[:len(B)]*.35; return B*env(len(B),pts)[:,None]
def chant(times,nv=22):
    B=np.zeros((int((times[-1]+3)*SR),2)); segs=[(vo('chantM'),[(0,1.43),(1.79,3.25),(3.59,5.18),(5.45,6.9)]),(vo('chantF'),[(0,1.82),(2.37,4.31),(5.08,6.83)])]
    for t in times:
        for _ in range(nv):
            x,s=segs[R.integers(2)]; a,b=s[R.integers(len(s))]; x=x[int(a*SR):int(b*SR)]; x=pitch(x,(b-a)/1.0*(.94+R.random()*.12) if (b-a)<1.6 else 1.15+R.random()*.2); i=int((t+R.random()*.07)*SR); p=R.random(); g=.4+R.random()*.6; B[i:i+len(x),0]+=x[:len(B)-i]*g*(1-p); B[i:i+len(x),1]+=x[:len(B)-i]*g*p
    B=filt(B/np.sqrt(nv),200,5000); return B*.7+rev(B,plaza)[:len(B)]*.5
def murmur(d): x=np.stack([noise(d),noise(d)],1); y=sum(filt(x,a,b)*(.6+.4*np.stack([filt(noise(d),None,3)*18+.5 for _ in (0,1)],1)) for a,b in ((280,520),(700,1100),(1500,2300))); return y*.25
def whoosh(d=.7,lo=250,hi=6000,pk=.5):
    t=tl(d)/d; y=np.zeros(len(t))
    for j in range(8):
        f0=lo*(hi/lo)**(j/7); c=pk*(.55+.45*j/7) if j<7 else pk; y+=filt(R.standard_normal(len(t)),f0*.7,min(f0*1.5,20000))*np.exp(-((t-c)/.16)**2)
    return y*np.sin(np.pi*np.clip(t,0,1))**.5*.5
def ping(f,d,dec,h=((1,1),(2.01,.4),(2.99,.2),(4.2,.1))): t=tl(d); return sum(a*np.sin(2*np.pi*f*k*t)*np.exp(-t*k**.6/dec) for k,a in h)
def thud(f=70,d=.5,drop=.6): t=tl(d); ph=2*np.pi*np.cumsum(f*(1+drop*4*np.exp(-t/.025)))/SR; return np.sin(ph)*np.exp(-t/(d*.28))+filt(noise(d),None,900)*np.exp(-t/.03)*.6
def bonk(): d=.9; return thud(85,d)*1.1+ping(410,d,.10,((1,.7),(2.76,.5),(5.4,.3),(8.9,.15)))*.7
def boing(d=.7,f=170): t=tl(d); return np.tanh(2*np.sin(2*np.pi*np.cumsum(f*(1+.55*np.sin(2*np.pi*9*t)*np.exp(-t*3)+.8*t))/SR))*np.exp(-t/.22)*.5
def pop(f=600): t=tl(.12); return np.sin(2*np.pi*np.cumsum(f*(1+2.4*t/.12))/SR)*np.exp(-t/.035)
def plastic(): d=.16; t=tl(d); return (ping(300+R.random()*700,d,.018,((1,1),(2.3,.6),(3.9,.4)))+filt(noise(d),600,4000)*np.exp(-t/.008)*.6)
def engine(d,f0,f1,pts): t=tl(d); f=np.interp(t,[0,d],[f0,f1])*(1+.03*np.sin(2*np.pi*7*t)); ph=2*np.pi*np.cumsum(f)/SR; x=np.tanh(3*(np.sin(ph)+.6*np.sin(2*ph+.3)+.45*np.sin(.5*ph)+.3*np.sin(3*ph)))+filt(noise(d),80,1200)*.25; return filt(x,60,3800)*env(len(t),pts)
def squeal(d): t=tl(d); f=1150+130*np.sin(2*np.pi*3*t)+filt(noise(d),None,30)*600; x=np.sign(np.sin(2*np.pi*np.cumsum(f)/SR))*.4+filt(noise(d),900,3500)*.6; return filt(x,800,5200)*np.sin(np.pi*t/d)**.7
def boom(): d=2.6; t=tl(d); return filt(noise(d),None,170,3)*np.exp(-t/.42)*5+filt(noise(d),None,1400)*np.exp(-t/.09)*1.1
def whistle(d=.85): t=tl(d); return np.sin(2*np.pi*np.cumsum(1500+1500*(t/d)**.6+40*np.sin(2*np.pi*23*t))/SR)*np.sin(np.pi*t/d)**1.4
def crackle(d=1.6):
    y=np.zeros(int(d*SR)+400); 
    for _ in range(90): i=int(R.beta(1.6,2.2)*d*SR); n=int(120+R.random()*200); y[i:i+n]+=R.standard_normal(n)*np.exp(-np.arange(n)/45)*R.random()
    return filt(y,1800,12000)
def bird():
    y=np.zeros(int(.9*SR)); f=2600+R.random()*1800
    for k in range(R.integers(2,6)): t=tl(.09); i=int(k*(.1+R.random()*.04)*SR); y[i:i+len(t)]+=np.sin(2*np.pi*np.cumsum(f*(1+.25*np.sin(np.pi*t/.09*(1+R.random()))))/SR)*np.sin(np.pi*t/.09)**2
    return y
def magic(): return sum(np.pad(ping(f,1.6,.35),(int(j*.045*SR),0))[:int(1.6*SR)] for j,f in enumerate((1174,1480,1760,2349,2960)))*.25
def step(): d=.12; t=tl(d); return filt(noise(d),150,1600)*np.exp(-t/.014)+np.sin(2*np.pi*95*t)*np.exp(-t/.02)*.8
# ---- 1 ----
n=int(10.5*SR); w=np.stack([filt(noise(10.5),120,700),filt(noise(10.5),120,700)],1)*(1+.5*np.sin(np.arange(n)/SR*1.3))[:,None]; amb.add(w*env(n,[(0,0),(1,.5),(5,.3),(10,.15),(10.4,0)])[:,None],0,.10)
for _ in range(15): amb.add(bird(),.3+R.random()*7,.022+R.random()*.03,R.random()*1.6-.8)
amb.add(engine(4,48,66,[(0,0),(1.5,.6),(2.6,.9),(4,0)]),1.4,.03,-.5); sfx.add(whoosh(1.6,150,3000),3.0,.10)
amb.add(applause(8,240,[(0,0),(3,.4),(3.4,1),(6.2,1),(7.0,0)]),3.2,.42); amb.add(cheer(5.5,46,[(0,0),(1.2,.5),(2.4,1),(5,1),(5.8,0),(9.5,0)]),4.8,.30)
for k in range(9): sfx.add(step(),6.1+k*.37,.16,.05)
# ---- 2 ----
amb.add(murmur(3.2)*env(int(3.2*SR),[(0,0),(.4,1),(2.4,.8),(3.2,0)])[:,None],9.9,.10); amb.add(murmur(2.6)*env(int(2.6*SR),[(0,0),(.4,1),(2,.6),(2.6,0)])[:,None],14.2,.05)
sfx.add(boing(.35,260),14.75,.10,-.1)
for j in range(16): sfx.add(pop(520+j*42),17.0+((j*7)%16)*.035,.12,(j%8)/4-.9)
amb.add(cheer(1.4,16,[(0,0),(.2,1),(1.2,.8),(1.6,0),(5.4,0)]),17.1,.18); sfx.add(whoosh(.55),18.22,.30)
# ---- 3 ----
for k in range(4): sfx.add(step()*1.2,18.55+k*.21,.30,-.2)
sfx.add(whoosh(.35,300,4000,.8),19.45,.25); sfx.add(bonk(),19.74,.62,.05); sfx.add(boing(.8,150),19.8,.20,.25); sfx.add(pitch(seg('scream',0,1.0),1.25),19.85,.32,.45); sfx.add(thud(60,.4),21.0,.18,.7)
amb.add(cheer(.9,10,[(0,0),(.08,1),(.5,.4),(.9,0),(4.9,0)],(1,)),19.95,.10)
for k in range(4): sfx.add(step(),21.4+k*.17,.22,.3)
sfx.add(whoosh(.5,400,7000,.5),21.9,.20); sfx.add(magic(),22.35,.42); sfx.add(thud(65,.5),22.35,.35)
for j in range(34): sfx.add(plastic(),22.42+R.beta(1.5,2)*1.1,.06+R.random()*.09,R.random()*1.4-.9)
amb.add(cheer(1.1,16,[(0,0),(.2,1),(.7,.8),(1.3,0),(5.1,0)]),22.5,.18)
for k in range(4): sfx.add(step(),23.45+k*.3,.14,.2)
sfx.add(whoosh(.7,200,8000,.8),26.5,.35)
# ---- 4 ----
for f0,f1,p,g in ((118,150,-.35,.22),(131,168,.4,.22),(96,120,0,.14)): sfx.add(engine(2.4,f0,f1,[(0,.2),(.25,1),(2.0,1),(2.4,0)]),26.95,g,p)
sfx.add(squeal(.6),27.15,.12,-.3); sfx.add(whoosh(1.5,150,2600),27.75,.32); sfx.add(squeal(.5),28.75,.10,.4); amb.add(cheer(2.5,34,[(0,0),(.15,1),(2.1,1),(2.5,0),(6.5,0)]),26.95,.26); sfx.add(whoosh(.4),29.05,.35)
sfx.add(thud(110,.3)*1.2,29.25+.62,.62); sfx.add(whoosh(.5,300,5000,.7),29.85,.3); sfx.add(thud(75,.5),30.27,.6,-.1); sfx.add(boing(.7,190),30.3,.14,-.3); sfx.add(pitch(seg('scream',0,1.0),1.0),30.32,.36,-.3); amb.add(cheer(2.4,56,[(0,.4),(1.0,.5),(1.15,1.3),(2.1,1.1),(2.5,0),(6.4,0)]),29.2,.32); sfx.add(whoosh(.4),31.3,.35)
amb.add(cheer(2.0,60,[(0,0),(.12,1),(1.7,1),(2.0,0),(6,0)]),31.4,.30); sfx.add(whoosh(.4),33.1,.35)
hits=[]; w4,b0=2.6,-1.45
for i in range(9):
    t=33.3+max(.02,(-.35+i*.62-b0)/w4-.1)
    if t<36: sfx.add(thud(90,.3),t,.40,R.random()-.5); sfx.add(boing(.5,150+i*25),t+.03,.12,R.random()-.5); sfx.add(pitch(seg('scream',0,.97),.85+R.random()*.6),t+.03,.20,R.random()*1.4-.7)
for i in range(8):
    t=33.3+.75+i*.15+.72
    for j in range(4): sfx.add(plastic()*1.3,t+j*.09+R.random()*.05,.2,R.random()*1.4-.7)
    sfx.add(thud(80,.3),t,.32,R.random()-.5); (i%3==0) and sfx.add(pitch(seg('scream',0,.97),.95+R.random()*.5),t-.7,.16,R.random()-.5)
for t in (33.9,35.1): sfx.add(whoosh(.8,120,2200),t-.3,.3)
amb.add(cheer(2.6,46,[(0,0),(.12,1),(2.3,1),(2.7,0),(6.6,0)]),33.3,.24)
# ---- 5 ----
amb.add(cheer(1.4,40,[(0,0),(.1,1),(.6,.7),(1.4,0),(5.4,0)]),35.8,.20); n=int(11*SR); amb.add(murmur(11)*env(n,[(0,0),(1,.5),(10,.4),(11,0)])[:,None],36.3,.022)
amb.add(applause(1.6,160,[(0,0),(.3,1),(1.6,0)]),40.5,.16); amb.add(cheer(2.2,30,[(0,0),(.3,1),(1,.7),(2.2,0),(6.2,0)]),43.75,.16); amb.add(applause(2.8,220,[(0,0),(1.2,.7),(2.8,1)]),47.9,.18); amb.add(cheer(3.4,60,[(0,0),(1.3,.35),(2.1,1.1),(3.4,1),(4.5,.0),(7.4,0)]),48.0,.34)
# ---- 6 ----
FW=json.load(open(f'{H}/fw.json'))
for q in FW:
    pan=max(-.9,min(.9,q['x']/75)); g=.6+R.random()*.5
    if q['t']<59.7: sfx.add(whistle(),q['t']-.85,.028*g,pan) if R.random()<.55 else None; sfx.add(boom(),q['t']+.05,.20*g*(1.5 if q['r']>42 else 1),pan); sfx.add(crackle(),q['t']+.45,.07*g,pan)
amb.add(cheer(9,150,[(0,.7),(1,1),(8,.9),(9.4,0),(13,0)]),50.4,.26); amb.add(applause(9,240,[(0,1),(8.4,.8),(9,0)]),50.4,.16); amb.add(chant([51.45-50.4+j*1.0 for j in range(0,8)]),50.4,.24)
# ---- mezcla ----
m0,_=sf.read(f'{MUS}/m0.wav'); m1,_=sf.read(f'{MUS}/m1.wav'); L_=min(len(m0),len(m1)); M=(m0[:L_]+m1[:L_]); M=np.pad(M,((0,max(0,N+SR*6-len(M))),(0,0)))[:N+SR*6]; M=filt(M,28); M+=.18*filt(M,5000)
meter=pyln.Meter(SR); lu=lambda x: meter.integrated_loudness(x[:N]); M*=10**((-18.5-lu(M))/20)
V=voice.x; ve=np.sqrt(np.maximum(sosfiltfilt(butter(1,3,fs=SR,output='sos'),(V**2).mean(1)),0)); act=np.clip(ve/.035,0,1); tt=np.arange(len(V))/SR; duck=lambda *db: 10**(-(act*np.interp(tt,[0,18.4,18.6,26.9,27.1,35.9,36.3,50.3,50.6,60],np.repeat(db,2)))/20)[:,None]
sec=np.interp(np.arange(len(M))/SR,[0,9.9,10.2,18.3,18.6,26.9,27.1,35.9,36.3,47,50.3,50.5,60],[1,1,1.4,1.4,1.3,1.3,.95,.95,1.35,1.3,1,1.0,1.05])[:,None]
print('LUFS voz',lu(V),'música',lu(M),'sfx',lu(sfx.x),'amb',lu(amb.x))
V=V*10**((-17.0-lu(V))/20); S=sfx.x*duck(5,6,12,5,9)*.80; A=amb.x*duck(5,9,14,9,13)*1.45; X=V+M*sec*duck(5,7,10.5,4,9)+S+A
X=X[:N]; X*=10**((-14.5-lu(X))/20)
# limitador con anticipación
pk=np.max(np.abs(X),1); from scipy.ndimage import maximum_filter1d, uniform_filter1d
g=np.minimum(1,.84/np.maximum(maximum_filter1d(pk,481),1e-6)); g=uniform_filter1d(g,481); X*=g[:,None]
k=int(.45*SR); X[-k:]*=np.linspace(1,0,k)[:,None]**1.5; X[:480]*=np.linspace(0,1,480)[:,None]
print('final LUFS',lu(X),'pico',20*np.log10(np.abs(X).max()),'reducción máx dB',20*np.log10(g.min())); sf.write(OUT,X.astype(np.float32),SR,subtype='PCM_24')
for a,b in ((0,10),(10,18.5),(18.5,27),(27,36),(36,50.4),(50.4,60)): print(a,b,round(meter.integrated_loudness(X[int(a*SR):int(b*SR)]),1), 'voz/resto dB', round(float(10*np.log10((V[int(a*SR):int(b*SR)]**2)[act[int(a*SR):int(b*SR)]>.8].mean()/((X/g[:,None]*1)[int(a*SR):int(b*SR)]*0+ (M*sec*duck(5,7,10.5,4,9)+S+A)[int(a*SR):int(b*SR)])[act[int(a*SR):int(b*SR)]>.8].var())),1))
