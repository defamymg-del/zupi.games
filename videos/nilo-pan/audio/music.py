"""Partitura del spot: genera un MIDI y lo sintetiza con FluidSynth (MuseScore_General, licencia MIT)."""
import mido, subprocess, sys, random
random.seed(4); OUT=sys.argv[1]; SF='/usr/share/sounds/sf3/MuseScore_General_Full.sf3'
I=dict(str=48,slow=49,trem=44,pizz=45,choir=52,tpt=56,tbn=57,tuba=58,horn=60,brass=61,timp=47,harp=46,flute=73,clar=71,bsn=70,glock=9,bell=14,piano=0,lead=81,sbass=38,cb=43,vc=42,taiko=116,cel=8,drum=None)
ch={}; n=0
for k in I:
    if k=='drum': ch[k]=9; continue
    ch[k]=n; n+=1
ev=[]; N={'C':0,'D':2,'E':4,'F':5,'G':7,'A':9,'B':11}
def p(s):
    if isinstance(s,int): return s
    o=int(s[-1]); a=s[1:-1]; return 12*(o+1)+N[s[0]]+(a.count('#')-a.count('b'))
def note(i,t,d,s,v=80):
    for q in (s if isinstance(s,(list,tuple)) else [s]):
        dt=random.uniform(0,.008); ev.append((t+dt,1,i,p(q),max(1,min(127,int(v+random.uniform(-4,4)))))); ev.append((t+d,0,i,p(q),0))
def swell(i,t0,t1,a,b):
    k=int((t1-t0)/.05)
    for j in range(k+1): ev.append((t0+(t1-t0)*j/k,2,i,11,int(a+(b-a)*j/k)))
def roll(t0,t1,a,b,q='D2'):
    t=t0
    while t<t1: note('timp',t,.12,q,a+(b-a)*(t-t0)/(t1-t0)); t+=.06
D=lambda t,k,v: note('drum',t,.1,k,v)
BD,SN,HH,OH,CR,RD,T1,T2,T3,CC=36,38,42,46,49,51,48,45,41,57
# ---------- A 0–10 amanecer
b=2.5
A=[(['D3','A3','D4','F#4'],'D2'),(['C#3','A3','C#4','E4'],'A1'),(['B2','F#3','D4','F#4'],'B1'),(['G2','D3','B3','G4'],'G1')]
swell('str',0,10,45,115); swell('horn',0,10,70,120); swell('choir',5,10,40,110)
for k,(c,bs) in enumerate(A):
    t=k*b; note('str',t,b+.1,c,78+k*6); note('cb',t,b,bs,80); note('slow',t,b,[c[2],c[3]],60)
    for j in range(12): note('harp',t+j*b/12,.5,p(c[j%4])+12*(1+j//4*1 if j<8 else 1),58+k*5)
    if k>1: note('choir',t,b,c[1:],80); note('timp',t,.6,bs[0]+'2',90)
for t,d,q in [(0.2,1.7,'A3'),(1.9,.6,'D4'),(2.5,1.8,'E4'),(4.4,.6,'C#4'),(5,1.2,'D4'),(6.25,.6,'F#4'),(6.87,.6,'A4'),(7.5,1.25,'B4'),(8.75,1.25,'A4')]: note('horn',t,d,q,96); (t>=5) and note('tpt',t,d,q,72)
note('brass',7.5,1.2,['G3','B3','D4'],90); note('brass',8.75,1.2,['A3','C#4','E4'],100); roll(8.4,9.95,50,110,'A2'); D(7.5,CR,85); note('glock',7.5,1,['B6'],60)
# ---------- B 10–18.5 asamblea
b=2.125
B=[(['G3','B3','D4'],'G2'),(['F#3','A3','D4'],'D2'),(['E3','G3','B3'],'E2'),(['E3','A3','C#4'],'A2')]
swell('str',10,18.5,60,100); D(10,CR,60)
for k,(c,bs) in enumerate(B):
    t=10+k*b; note('str',t,b,c,62); note('vc',t,b,bs,70)
    for j in range(8): note('pizz',t+j*b/8,.25,p([bs,c[0],c[1],c[2],c[1],c[2],c[0],c[1]][j])+(12 if j else 0),72+(10 if j%4==0 else 0))
    for j in range(4): note('cel',t+j*b/4+b/8,.4,p(c[(j+k)%3])+24,46)
for t,d,q in [(0,.5,'D5'),(.53,.5,'G5'),(1.06,1.0,'B5'),(2.12,.5,'A5'),(2.65,.5,'F#5'),(3.2,1.0,'D5'),(4.25,.5,'E5'),(4.78,.5,'G5'),(5.3,1.0,'B5'),(6.4,.5,'A5'),(6.9,.5,'B5'),(7.4,1.0,'C#6')]: note('flute',10+t,d,q,74); note('clar',10+t,d,p(q)-12,62)
for j in range(16): note('glock',16.9+j*.035,.3,74+[0,2,4,7,9][j%5]+12*(j//5),40+j*2)
roll(17.6,18.45,40,95,'D2')
# ---------- C 18.5–27 abuso de poder (marcha cómica) y resolución
q=.32
for j in range(12):
    t=18.5+j*q
    if t>22.2: break
    note('tuba',t,.18,['D2','A1','D2','Bb1'][j%4],104); note('bsn',t,.16,['D3','F3','A3','F3'][j%4],96); note('pizz',t+q/2,.15,['A3','D4','F4'],78); note('cb',t,.15,'D2',80)
    if j in (4,5,6,7,8,9,10): note('tbn',t,.2,['F3','E3','Eb3','D3'][j%4],88)
note('brass',19.75,.7,['D3','Ab3','B3','F4'],118); note('timp',19.75,.9,'D2',120); D(19.75,CR,100); D(19.75,BD,120)
for j in range(12): note('trem',21.4+j*.075,.09,62+j,60+j*4)
note('bell',22.36,2.5,['D5','A5'],92)
for j,x in enumerate(['D5','F#5','A5','D6','F#6','A6','D7']): note('glock',22.36+j*.05,1,x,90); note('harp',22.36+j*.04,1,x,84)
for t,d,c,bs in [(22.9,1.35,['Bb2','F3','Bb3','D4'],'Bb1'),(24.25,1.35,['C3','G3','C4','E4'],'C2'),(25.6,1.5,['D3','A3','D4','F#4'],'D2')]: note('str',t,d+.05,c,82); note('cb',t,d,bs,84); note('horn',t,d,c[2:],78); note('harp',t,d,c,62)
swell('horn',22.8,27,70,122); roll(26.1,26.95,60,122,'A2')
for j in range(7): D(26.1+j*.128,SN,60+j*9)
# ---------- D 27–36 fiesta, 133 ppm
e=.45; Dch=[(['D3','A3','D4','F#4'],'D2'),(['B2','F#3','B3','D4'],'B1'),(['G2','D3','G3','B3'],'G1'),(['A2','E3','A3','C#4'],'A1'),(['D3','A3','D4','F#4'],'D2')]
swell('str',27,27.1,120,120)
for k,(c,bs) in enumerate(Dch):
    t=27+k*4*e
    for j in range(4):
        u=t+j*e; club=31.5<=u<33.3
        D(u,BD,122 if club or j%2==0 else 80); (j%2==1) and (D(u,SN,112),D(u,39,90)); D(u,HH,70); D(u+e/2,OH if club else HH,82); D(u+e/4,HH,48); D(u+3*e/4,HH,52)
        note('sbass',u+(e/2 if club else 0),e*.45,bs,110); note('sbass',u+(e*.75 if club else e/2),e*.22,p(bs)+12,92)
        for m in range(4): note('str',u+m*e/4,e/4*.9,p(c[(j+m)%4])+12,86); note('vc',u+m*e/4,.1,p(bs)+12,80)
        if club:
            for m,x in enumerate([0,2,3,1]): note('lead',u+m*e/4,e/5,p(c[x])+24,84)
    D(t,CR,100); note('brass',t,e*1.4,c[1:],108); note('brass',t+e*2.5,e*.4,c[1:],98); note('tbn',t,e*3.5,bs[:-1]+str(int(bs[-1])+1),92); note('timp',t,.5,bs[:-1]+'2',100)
for t,d,x in [(0,1.5,'A4'),(1.5,.5,'B4'),(2,1,'A4'),(3,1,'F#4'),(4,1.5,'D5'),(5.5,.5,'C#5'),(6,2,'B4'),(8,1.5,'D5'),(9.5,.5,'E5'),(10,1,'D5'),(11,1,'B4'),(12,1.5,'C#5'),(13.5,.5,'D5'),(14,2,'E5'),(16,3.5,'F#5')]: note('tpt',27+t*e,d*e*.95,x,104); note('horn',27+t*e,d*e*.95,p(x)-12,96)
for j,t in enumerate([33.65,33.9,34.15,34.4]): D(t,[T1,T1,T2,T3][j],100)
D(36,CR,90); note('timp',36,1.2,'D2',100)
# ---------- E 36–50.4 discurso
b=2.4; E=[(['D3','A3','D4','F#4'],'D2'),(['B2','F#3','B3','D4'],'B1'),(['G2','D3','B3','D4'],'G1'),(['F#2','D3','A3','D4'],'F#1'),(['E2','B2','G3','D4'],'E1'),(['A2','E3','A3','C#4'],'A1')]
swell('slow',36,50.4,48,122); swell('choir',36,43,0,30); swell('choir',43,50.4,40,120); swell('horn',36,50.4,40,120); swell('str',36,43,0,40); swell('str',43,50.4,50,120)
for k,(c,bs) in enumerate(E):
    t=36+k*b; note('slow',t,b+.15,c,74); note('cb',t,b,p(bs)+12 if p(bs)<28 else bs,64+k*4)
    for j,x in enumerate([0,2,3,2]): note('piano',t+j*b/4,b/3,p(c[x])+12,44+k*4)
    if k>=3: note('choir',t,b,c[1:],70+k*4); note('horn',t,b,c[2:],66+k*6)
    if k>=4:
        for j in range(8): note('str',t+j*b/8,b/9,p(c[j%4])+12,56+k*4+j)
roll(48.4,50.35,30,122,'A2')
for j in range(8): D(49.2+j*.15,SN,40+j*10)
# ---------- F 50.4–60 apoteosis
b=2.0; F=[(['D3','A3','D4','F#4'],'D2'),(['B2','F#3','B3','D4'],'B1'),(['G2','D3','G3','B3'],'G1'),(['A2','E3','A3','C#4'],'A1'),(['D3','A3','D4','F#4'],'D2')]
for x in ('str','horn','choir','brass'): swell(x,50.4,50.45,122,122)
for k,(c,bs) in enumerate(F):
    t=50.4+k*b; L=b if k<4 else 2.6
    note('slow',t,L,[p(x)+12 for x in c],100); note('choir',t,L,[p(x)+12 for x in c[1:]],112); note('brass',t,L*.92,c,112); note('tuba',t,L,bs,108); note('cb',t,L,bs,110); note('tbn',t,L,c[:2],100); D(t,CR,112); D(t,CC,90); note('timp',t,.8,bs[:-1]+'2',122); note('bell',t,2,p(c[2])+12,76)
    if k<4:
        for j in range(16): note('str',t+j*b/16,b/17,p(c[[0,1,2,3,2,1,2,3][j%8]])+12,88)
        for j,v in enumerate([120,0,70,90,110,0,80,100]):
            if v: note('taiko',t+j*b/8,.4,'D3',v); D(t+j*b/8,T3,v-20); note('timp',t+j*b/8,.3,bs[:-1]+'2',v-25)
        for j in (2,6): D(t+j*b/8,SN,92)
for t,d,x in [(0,1,'F#4'),(1,.5,'G4'),(1.5,.5,'A4'),(2,1.25,'D5'),(3.25,.75,'C#5'),(4,1,'B4'),(5,.5,'C#5'),(5.5,.5,'D5'),(6,1.25,'E5'),(7.25,.75,'C#5'),(8,2.4,'D5')]: note('tpt',50.4+t,d,x,112); note('horn',50.4+t,d,p(x)-12,118)
roll(57.3,58.35,70,125,'A2'); roll(58.4,59.6,110,40,'D2')
# ---------- volcado
mid=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mid.tracks.append(tr); VOL=dict(str=92,slow=92,choir=96,tpt=88,horn=100,brass=86,harp=88,pizz=96,flute=88,clar=80,glock=74,piano=84,lead=70,sbass=92,cb=100,vc=84,timp=104,taiko=110,tuba=96,tbn=86,bsn=100,cel=80,bell=78,trem=80); PAN=dict(str=50,slow=60,horn=42,tpt=78,tbn=84,tuba=80,harp=30,flute=58,clar=70,bsn=72,pizz=46,cb=92,vc=80,glock=36,cel=34,timp=66,choir=64,brass=76)
# más de 15 instrumentos: se reparten en dos puertos (dos pasadas de FluidSynth)
names=[k for k in I if k!='drum']; ports=[names[:15],names[15:]]
import os
files=[]
for pi,P in enumerate(ports):
    mid=mido.MidiFile(ticks_per_beat=480); tr=mido.MidiTrack(); mid.tracks.append(tr); mp={}
    c=0
    for k in P:
        if c==9: c+=1
        mp[k]=c; tr.append(mido.Message('program_change',channel=c,program=I[k],time=0)); tr.append(mido.Message('control_change',channel=c,control=7,value=VOL.get(k,90),time=0)); tr.append(mido.Message('control_change',channel=c,control=10,value=PAN.get(k,64),time=0)); tr.append(mido.Message('control_change',channel=c,control=91,value=70,time=0)); c+=1
    if pi==0: mp['drum']=9; tr.append(mido.Message('program_change',channel=9,program=48,time=0)); 
    L=sorted([e for e in ev if e[2] in mp],key=lambda e:(e[0],e[1])); last=0
    for t,ty,i,a,v in L:
        k=int(round(t*960)); dt=max(0,k-last); last=max(last,k)
        tr.append(mido.Message('note_on',channel=mp[i],note=a,velocity=v,time=dt) if ty==1 else mido.Message('note_off',channel=mp[i],note=a,time=dt) if ty==0 else mido.Message('control_change',channel=mp[i],control=a,value=v,time=dt))
    f=f'{OUT}/m{pi}.mid'; mid.save(f); subprocess.run(['fluidsynth','-ni','-q','-g','0.5','-r','48000','-R','1','-C','0','-o','synth.reverb.room-size=0.75','-o','synth.reverb.width=60','-o','synth.reverb.level=0.55','-o','synth.reverb.damp=0.3','-o','synth.polyphony=1024','-O','float','-T','wav','-F',f'{OUT}/m{pi}.wav',SF,f],check=True)
