"""Пока кит не высох · Voice bank from Pixel RPG for Места́. 120 BPM. Run with Python 3 and NumPy."""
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
# 6/8. An 8th = 250 ms, dotted quarter = 750 ms.
def water(t,p=0,base=560,v=.112):
    x=seconds(.24)
    wavelet=np.sin(2*pi*(base*x+base*2*x**2)+.18*np.sin(2*pi*x*881))*np.exp(-24*x)*np.clip(x*640,0,1)
    place(t,wavelet*v,p)
    place(t+.19,wavelet*.029,-p)
    noise(t+.033,.085,.043,p,5)
def whale(t,f,d,v):
    x=seconds(d)
    f0=f*(1+.45*np.sin(x*pi/d)+.018*np.sin(17*x))
    phase=np.cumsum(f0*2*pi/sr)
    m=np.sin(pi*x/d)**1.39*(np.sin(phase)+.23*np.sin(2*phase+.3*np.sin(6*x))+.115*np.sin(3*phase))
    place(t,m*v,-.23)
    place(t+.29,m*v*.44,.65)
def shower(t,d,amplitude):
    for i in range(round(10*d)):
        for j in [-1,1]:
            noise(t+i/10+.04*rng.random(),.34,amplitude*(.26+rng.random()),.59*j,int(rng.choice([1,4,9])),3.3)
def footsteps(t,n):
    for j in range(n):
        d=j*.16667
        if .92<d<1.53:continue
        noise(t+d,.092,.098,.31*(-1)**j,6,5)
        note(t+d,44,.087,.104,'blip',0,0,-8)
    note(t+.91,52,.24,.093,'lead',.15,.22,19)
    water(t+1.55,-.11,471)
def ripple(t,notes,rate,v=.09):
    for i,nn in enumerate(notes):
        note(t+i*rate,nn,.48,v,'bell',(-1)**i*.37,.34)
def letters(t,n):
    for j in range(0,n,2):
        if j==12: continue
        note(t+.03+j/36,59+[0,3,7,5,0,7,2][j//2%7],.047,.063,'blip',.04,0,-2)
# Each bar contains bass, upper voices and groove setting.
E=(40,[55,59,64,66])
C=(36,[55,59,62,64])
G=(43,[55,59,62,69])
D=(38,[57,62,66,69])
A=(33,[55,60,64,69])
B=(35,[54,57,63,66])
chords=[E,C,G,D,E,C,A,B,E,C,G,D,E,C,A,D,C,D,E,G]
for bar,(root,c) in enumerate(chords):
    start=bar*1.5
    if bar in [8]:continue
    for j,k in enumerate(c):
        release=.82 if bar==18 else 1.63
        note(start+.017*j,k,release,.048 if bar not in (0,9,10,16) else .067,'pad',[-.7,.32,-.25,.78][j])
    for j in range(12):
        t=start+j*.125
        if 12<=t<13.5 or 27.41<t<28 or t>=28:continue
        running=6.5<=t<9.5 or 21.5<=t<24
        calm=9.5<=t<13.5 or 13.5<=t<15.11
        if j in [0,6] or (j in [4,10] and not calm):
            note(t,root+({4:7,10:12}.get(j,0)),.52 if j%6==0 else .19,.135,'bass')
        if not calm and j in [0,6]:
            kick(t,.91 if running or bar==16 else .62)
        if running:
            if j in (3,9):snare(t,.96 if j==9 else .72)
            if j==11:kick(t,.49)
            noise(t,.056,.06 if j%3==0 else .028,.39*(-1)**j,1)
        elif not calm:
            if j==6:snare(t,.51)
            if j%2==0:noise(t,.063,.041,.37*(-1)**(j//2),2)
        if calm and j%4:continue
        if j%2==0 or running:
            key=c[[0,2,1,3,2,3,0,2,1,2,3,1][j]]
            note(t,key+(12 if j in (5,10) else 0),.24 if running else .47,.064 if not calm else .044,'pluck' if running or bar in [2,3] else 'bell',.43*(-1)**(j//2),.27)
        if running and j in [2,5,8,11]:
            for k,nn in enumerate(c[1:]):note(t,nn,.093,.041,'lead',.16*k-.15)
# The arch in the melody is also the whale's call.
themes=[
 (0,[(0,71,2.4),(2.5,74,.5),(3,78,2),(5,76,1),(6,74,2),(8,71,1),(9,67,2)]),
 (3,[(1,67,1),(2,71,1),(3,74,1.81),(5,71,1),(6,69,2.3),(9,66,.85)]),
 (6,[(0,64,1),(1,66,1),(2,67,1.42),(3.5,71,.52),(4,76,.81),(5,78,.75),(6,79,1.7),(8,76,.85),(9,74,1),(10,71,.86),(11,67,.85),(12,69,1.5),(13.5,72,.5)]),
 (9.5,[(1.5,69,1),(3,64,.67),(4,60,1.6),(6,63,1),(7,66,.74)]),
 (13.5,[(0,67,1),(1,71,1),(2,74,1),(3,76,2.68)]),
 (15,[(0,79,2),(2,78,.88),(3,74,1.5),(5,71,1),(6,69,1.9),(8,74,1),(9,78,1.9),(11,76,1),(12,71,1.92),(14,67,.86),(15,64,1.75)]),
 (19.5,[(1,67,.94),(2,71,.93),(3,74,1.5),(5,76,1)]),
 (21,[(0,69,1.7),(2,72,1),(3,76,1.4),(4.5,72,.51),(5,69,1),(6,74,1),(7,78,1),(8,81,1),(9,78,1.45),(11,74,1)]),
 (24,[(0,79,2.27),(2.5,83,.51),(3,86,1.7),(5,83,.98),(6,81,1.36),(8,78,.9),(9,74,1.3)]),
 (26.5,[(0,66,.74),(1,69,.79),(2,71,1),(3,74,1)])]
for off,mel in themes:
    for m,key,dur in mel:
        lively=off in [6,21]
        note(off+m*.25,key,.246*dur,.111 if off<24 else .102,'lead' if lively else 'flute',-.1,.28)
        if off in [0,15,24] and dur>1.3:note(off+m*.25+.018,key-12,dur*.238,.063,'flute',.22,.19)
whale(.0,133,2.4,.065)
whale(13.23,177,1.69,.105)
whale(23.95,156,2.1,.07)
shower(6.43,5.35,.012)
shower(21.54,2.5,.009)
for i in [1.01,1.16,1.39,1.73,2.0]:
    water(i,.26,476+1250*rng.random(),.053)
for t,n in [(0,23),(9.5,22),(21.5,31)]:letters(t,n)
for t in [3.05,19.55]:
    note(t,61,.19,.096,'blip',0,0,13)
    note(t+.13,78,.19,.091,'bell')
for t in [5.55,20.64]:
    ripple(t,[67,71,74,83],.062,.113)
    noise(t,.064,.075)
footsteps(6.5,17)
footsteps(21.5,14)
for i in [10.33,10.96,11.67]:water(i,.31,814+i*31,.054)
note(12.56,68,.166,.081,'flute',.36,.1,6)
note(12.726,74,.21,.066,'flute',.36,.18,-9)
water(13.25,.26,381,.23)
noise(13.26,.42,.089,.37,11,6)
for i in range(8):water(13.31+i*.047,.12-i*.066,414+103*i,.07)
ripple(13.3,[48,55,60,64,67,71,74,76,83],.085,.087)
ripple(17.16,[69,74,78,86],.081,.088)
ripple(24.07,[48,55,64,67,74,79,83],.117)
for i in range(5):note(26.99+.106*i,[59,64,67,71,74][i],.17,.085,'bell',.17*i-.38,.14)
water(27.29,.35,489,.16)
note(27.305,66,.37,.075,'flute',.27,.1,21)
note(27.78,90,.202,.078,'blip',.24,0,-18)
kick(28,1.28)
water(28,.18,780,.119)
note(28,43,1.967,.21,'bass')
for i,key in enumerate([55,59,62,67,74,79]):
    note(28+.046*i,key,1.61,.109,'flute',(-1)**i*.35,.27)
ripple(28.51,[71,74,79,86],.139,.092)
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
