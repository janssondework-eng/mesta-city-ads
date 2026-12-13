"""Original score for Места́. 120 BPM. Run with Python 3 and NumPy."""
import numpy as np
from pathlib import Path
import wave,sys
sr=48000
rng=np.random.default_rng(16)
mix=np.zeros((sr*30,2))
pi=np.pi
def seconds(length):
    return np.arange(round(sr*length))/sr
def place(t,w,pan=0):
    i=round(sr*t)
    if i>=len(mix):return
    l=min(len(mix)-i,len(w))
    mix[i:i+l]+=w[:l,None]*np.sqrt([1-pan,1+pan])
def freq(n):return 440*2**((n-69)/12)
def note(at,nn,d,amp=.1,style='bell',pan=0,echo=0,bend=0):
    t=seconds(d)
    f=freq(nn)
    q=f*t + (freq(nn+bend)-f)*t*t/(2*d)
    if style=='flute':q+=.05*np.sin(2*pi*5*t)*np.clip((t-.05)*9,0,1)
    k=2*pi*q
    sq=lambda w: ((q%1)<w)*1.-w
    tri=1-4*np.abs(q%1-.5)
    sn=np.sin(k)
    a=.004
    rel=min(d*.39,.061)
    decay=2.1
    if style=='bass':
        w=tri*.86-.36*np.cos(k)+.11*sq(.5)
        decay=2.0
    elif style=='flute':
        w=sn*.48+sq(.25)*.43+.16*np.sin(2*k+.4)
        decay=1.6
    elif style=='bell':
        w=.73*sn+.23*np.sin(2*k)+.21*sq(.5)
        decay=6.9
    elif style=='pluck':
        w=.56*tri+.63*sq(.25)+.14*np.sin(k)
        decay=10
    elif style=='pad':
        w=.65*tri-.22*np.cos(k*1.004)+.19*sq(.5)
        a=.088;rel=min(.33,d*.41);decay=1.32
    elif style=='lead':
        w=.47*sn+.55*sq(.5)+.22*sq(.25)
        decay=1.25
    else:
        w=.56*sq(.18)+.64*sn
        decay=11
    env=np.minimum(1,t/a)*np.clip((d-t)/rel,0,1)*np.exp(-decay*t)
    w=amp*w*env
    place(at,w,pan)
    if echo:
        place(at+.1875,w*echo,-pan*.45+.36)
        place(at+.375,w*echo**2,-.43)
def noise(at,d,v,pan=0,div=1,fade=5):
    t=seconds(d)
    z=np.repeat(rng.uniform(-1,1,int(len(t)/div)+1),div)[:len(t)]
    w=z*np.exp(-fade*t/d)*np.minimum(1,t*1500)*np.minimum(1,(d-t)*300)
    place(at,w*v,pan)
def kick(at,v=1):
    t=seconds(.24)
    w=np.sin(2*pi*(52*t+2.6*(1-np.exp(-53*t))))*.32*np.exp(-15*t)*np.clip(t*950,0,1)
    place(at,w*v)
    noise(at,.029,.048*v,0,4)
def snare(at,v=1):
    noise(at,.16,v*.17,-.09,4,5.7)
    noise(at,.12,v*.065,.26,1)
    note(at,55,.094,v*.096,'blip',-.07,0,-6)
def arpeggio(start,interval,notes,vol=.09):
    for i,nn in enumerate(notes):
        note(start+i*interval,nn,.29,vol,'bell',(-1)**i*.26,.27)
# Bass, mid voices, picked chord. Meter 4/4.
score=[
 (43,[59,62,69,67]),(40,[59,64,67,74]),(36,[55,59,64,67]),
 (38,[57,62,66,69]),(43,[59,62,67,71]),(36,[55,60,64,67]),
 (38,[57,62,66,69]),(40,[59,62,67,71]),(38,[57,62,66,74]),
 (36,[55,59,64,67]),(43,[59,62,67,69]),(40,[59,64,67,71]),
 (36,[55,60,64,67]),(38,[57,62,66,69]),(31,[55,59,62,69])]
for bar,(root,c) in enumerate(score):
    start=bar*2
    sparse=bar in (0,1,2,9,10,11)
    for i,nn in enumerate(c):
        d=1.88 if bar not in (2,8,13) else [1,.76,1.43][[2,8,13].index(bar)]
        note(start+i*.013,nn,d,.044 if sparse else .034,'pad',[-.7,.3,-.25,.78][i])
    for j in range(16):
        t=start+j/8
        if 5.18<=t<6 or 16.8<=t<17 or 27.61<=t<28 or t>=28:continue
        hush=17<=t<22.75
        if hush or sparse:
            if j in [0,6,8,12]:note(t,root+(7 if j==12 else 0),.57 if j in (0,8) else .19,.123,'bass')
            if j%2==0:
                note(t,c[[0,2,1,3,2,1,3,1][j//2]],.367,.062,'bell',.32*(-1)**(j//2),.27)
            if j in (0,8) and not hush:kick(t,.53)
            if j%8==4 and not hush:snare(t,.57)
            if j%4==2:noise(t,.063,.029,.39)
        else:
            if j in (0,3,6,8,11,14):
                note(t,root+({3:12,6:7,11:12,14:7}.get(j,0)),.31 if j%8==0 else .17,.153,'bass')
            if j in [0,6,8] or j==11 and 10<=t<17:kick(t,.84)
            if j%8==4:snare(t,.91)
            if j%2==0 or 10<=t<17:
                noise(t,.08 if j%4==2 else .038,.058 if j%4==2 else .027,.38*(-1)**(j//2),1)
            if j%4 in (2,3) or 10<=t<17:
                ix=[0,1,2,3,1,3,2,1][j%8]
                note(t,c[ix]+(12 if j%4==3 else 0),.152,.064,'pluck',-.45 if j%2 else .45,.18)
            if j%4==2:
                for i,nn in enumerate(c[:3]):note(t,nn,.12,.046,'lead',.25*i-.25)
# Short motif with answer. Tuple units are eighth notes, then MIDI pitch and duration.
tunes=[
 (0,[(3,71,1),(4,74,1.45),(6,69,.85),(7,67,1)]),
 (2,[(2,76,1),(3,74,1),(4,71,2.4),(7,67,.66)]),
 (4,[(2.75,72,.72),(3.5,76,.93)]),
 (6,[(0,69,1.7),(2,66,1),(3,67,.92),(4,69,2),(6,74,1)]),
 (8,[(0,71,2.2),(5,67,1),(6,69,1),(7,71,1)]),
 (10,[(0,72,1.56),(1.5,71,.56),(2,67,1),(3,64,.85),(4,67,1.5),(6,72,1),(7,76,.95)]),
 (12,[(0,74,2),(2,69,.66),(3,66,.68),(4,69,2),(6,74,1),(7,78,.75)]),
 (14,[(0,79,1.25),(1.5,78,.6),(2,76,1),(3,71,.84),(4,74,1.58),(6,71,1),(7,67,1)]),
 (16,[(0,69,1),(1,74,.68),(2,78,.74)]),
 (17,[(0,79,2.2),(2.6,76,1.35),(4,74,1.7),(6,72,2),(8,71,1.85),(10,67,2)]),
 (20,[(3.5,71,.6),(4,74,1.7),(6,69,1),(7,67,1)]),
 (22,[(0,64,2),(2,67,.65),(5,71,1),(6,74,1),(7,76,.9)]),
 (24,[(0,76,1.6),(2,72,.81),(5,67,1),(6,64,1),(7,67,1)]),
 (26,[(0,69,.84),(1,71,.87),(2,74,.9),(3,78,1.21)])]
for off,mel in tunes:
    for time,n,beats in mel:
        note(off+time*.25,n,beats*.249,.125 if off in [10,12,14,16] else .109,'flute' if off<10 or off>=17 else 'lead',-.11,.29)
# UI and in-world effects.
for t in [.1,.31]:
    note(t,84,.58,.082,'bell',-.42,.15)
    note(t,91,.25,.033,'bell',-.42)
for t in [2,17,18.1,19.5,21]:
    noise(t,.97,.027,-.47,12,3)
    noise(t+.16,.93,.018,.5,7,3)
for t,nn,letters in [(0,60,18),(2,69,9),(4,61,21),(17.5,60,20),(20,69,30),(22.75,64,19)]:
    for j in range(0,letters,2):
        if j==10:continue
        note(t+.034+j/36,nn+[0,4,2,7,0,2,5][(j//2)%7],.047,.063,'blip',.1,0,-2)
note(4.09,68,.21,.115,'lead',.08,.14,13)
note(4.33,83,.19,.075,'bell',.08,.25,1)
for t in [6.07,22.82]:
    note(t,66,.12,.108,'blip',0,0,12)
    note(t+.14,78,.13,.087,'bell')
for t in [8.65,24.66]:
    arpeggio(t,.07,[71,74,79,86],.108)
    noise(t,.055,.07)
for k in range(12):
    note(10+k*.215,48+k*2,.055,.043,'blip',-.36+.054*k,0,4)
arpeggio(13.18,.076,[69,74,78,81],.084)
for i in range(17):
    t=14+i/6
    if 15.1<t<15.73:continue
    noise(t,.065,.09,.18*(-1)**i,7)
    note(t,41,.053,.08,'blip',-.11,0,-5)
note(15.09,60,.27,.112,'lead',-.13,.17,21)
noise(15.78,.11,.115,.1,8)
arpeggio(17.02,.089,[55,62,71,74,79],.085)
for j in range(15):
    noise(25.54+j*.092,.052,.082,-.65+j*.083,7)
for j,n in enumerate([57,62,66,69,74]):
    note(26.14+.16*j,n,.16,.098,'bell',j*.18-.42,.15)
note(26.87,55,.61,.09,'flute',.12,.13,32)
note(27.69,90,.298,.078,'blip',.25,0,-24)
kick(28,1.28)
noise(28,.22,.11,0,4)
note(28,43,1.96,.21,'bass')
for i,n in enumerate([55,59,62,67,71,74,79]):
    note(28+.037*i,n,1.64,.125 if i<4 else .092,'flute',(-1)**i*.47,.25)
arpeggio(28.46,.125,[74,79,83,86],.108)
mix[-12000:]*=np.linspace(1,0,12000)[:,None]
# Conservative soft limiting and a short low-pass FIR for pulse wave edges.
for c in range(2):
    mix[:,c]=np.convolve(mix[:,c],[.04,.08,.14,.16,.16,.16,.14,.08,.04],mode='same')
mix=.823*np.tanh(mix*float(sys.argv[1] if len(sys.argv)>1 else '2.38'))
print('Peak',abs(mix).max(),'RMS',np.mean(mix**2)**.5)
path=Path(__file__).parent/'art'/'sound.wav'
path.parent.mkdir(exist_ok=True)
with wave.open(str(path),'wb') as f:
    f.setparams((2,2,sr,len(mix),'NONE','not compressed'))
    f.writeframes(np.int16(32767*mix).tobytes())
