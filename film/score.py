"""Original score, 120 BPM. Render with Python 3 + NumPy. No samples."""
from pathlib import Path
import numpy as np
import wave
root=Path(__file__).resolve().parent
sr=48000
N=20*sr
music=np.zeros((N,2)); rhythm=np.zeros_like(music); fx=np.zeros_like(music)
random=np.random.default_rng(16)
tau=2*np.pi
def time(d): return np.arange(round(sr*d))/sr
def hz(m): return 440*2**((m-69)/12)
def note(m,t): return tau*hz(m)*t
def noise(t,f=18000):
    length=max(2,int(t.size/sr*f))
    a=random.normal(0,.84,length+1)
    return np.interp(np.arange(len(t))*length/len(t),np.arange(length+1),a)
def put(a,d,y,pan=0):
    i=round(d*sr)
    if i>=N:return
    q=min(N-i,len(y))
    w=y[:q].copy()
    l=min(q//2,90)
    w[:l]*=np.linspace(0,1,l)
    w[-l:]*=np.linspace(1,0,l)
    a[i:i+q]+=w[:,None]*np.sqrt([1-pan,1+pan])
def keys(d,m,vel=.12,p=0,tail=1.6,bell=False):
    t=time(2.6 if bell else 2.4)
    ph=note(m,t)
    env=(1-np.exp(-t*205))*np.exp(-t*(3.25 if bell else 2.7)/tail)
    y=.69*np.sin(ph+.55*np.sin(2.003*ph)*np.exp(-t*9))+.23*np.sin(1.002*ph)+.1*np.sin(2*ph)*np.exp(-t*4)
    if bell:y+=.35*np.sin(3.008*ph)*np.exp(-t*8)+.12*np.sin(4.01*ph)*np.exp(-t*14)
    put(music,d,vel*env*y,p)
    for lag,x,g in [(.251,-.7,.095),(.375,.7,.13),(.627,-.2,.045)]:
        put(music,d+lag,vel*g*env*y,x)
def bass(d,m,length,v):
    t=time(length)
    ph=note(m,t)
    env=np.minimum(1,t/.016)*np.minimum(1,(length-t)/.085)*np.exp(-t*1.65)
    put(music,d,v*(np.sin(ph)+.25*np.sin(2*ph)+.093*np.sin(3*ph))*env)
def kick(d,v=1):
    t=time(.38)
    y=np.sin(tau*(51*t+2.42*(1-np.exp(-38*t))))*np.exp(-13*t)
    put(rhythm,d,.45*v*(y+noise(t,2400)*.099*np.exp(-147*t)))
def snap(d,v=1):
    t=time(.2)
    for i in [0,.013,.024]:
        a=noise(t,9400)
        put(rhythm,d+i,v*.057*(a-.6*np.roll(a,5))*np.exp(-t*(28 if i else 56)),.18-i*17)
    put(rhythm,d,.11*v*np.sin(tau*(207*t+.8*(1-np.exp(-t*80))))*np.exp(-t*54))
def hat(d,v,pan,openhat=False):
    t=time(.22)
    a=noise(t,18000)
    put(rhythm,d,v*.043*(a-np.roll(a,3))*np.exp(-t*(23 if openhat else 75)),pan)
# Warm suspended voicings, each chord occupies two seconds.
chords=[(38,[54,57,61,64]),(37,[52,57,59,64]),(35,[50,54,57,61]),(40,[52,56,59,62]),
        (33,[52,56,59,61]),(37,[52,57,59,64]),(38,[54,57,61,64]),(35,[50,54,57,61]),
        (40,[52,57,59,62]),(33,[52,56,59,61,66])]
for b,(low,ch) in enumerate(chords):
    d=2*b
    for j,key in enumerate(ch):
        keys(d+j*.016,key,.108,-.45+.22*j,2.1 if b==9 else 1.65)
        if b in [1,2,3,4,5,6,8]:keys(d+1.251+j*.009,key,.061,.4-.22*j,.53)
    bass(d,low,1.8 if b in (7,9) else 1.14,.24)
    if b not in (7,9):bass(d+1.244,low+(7 if b in [2,3,6] else 12),.51,.148)
    if b!=7:kick(d,.97 if b else .7)
    if b in (1,2,3,4,5,6,8):
        kick(d+1,.75)
        if b in (3,4,5,6):kick(d+1.76,.43)
        snap(d+.51,.9);snap(d+1.51,.76)
        for k in range(8):hat(d+k*.25+(k%2)*.012,.44 if k%2==0 else .79,(-1)**k*.32,k==7)
        if b in (4,5):hat(d+1.89,.38,.5)
    elif b==0:
        snap(.5,.53);snap(1.5,.69);kick(1.26,.52)
# Four-note theme, later answered an octave above.
mel=[(0,69),(0.37,73),(.77,76),(1.5,71),(2.5,73),(3,76),(3.75,81),(4.5,78),(5.25,76),
     (5.75,73),(6,71),(6.75,68),(7.5,69),(8,73),(8.38,76),(8.75,80),(9.5,76),
     (10,73),(10.75,71),(11.25,69),(11.75,73),(12,76),(12.51,78),(13.25,81),
     (14,78),(14.76,76),(15.26,73),(16,71),(16.5,68),(17,69),(17.5,73),(18,76),(18.5,81)]
for i,(d,m) in enumerate(mel):keys(d,m,.122 if i%3 else .155,.22*np.sin(i*1.62),1.2 if d<14 else 1.9,True)
def sweep(d,dur,v,side):
    t=time(dur)
    y=(noise(t,1460)+noise(t,6200)*.46)*np.sin(np.pi*t/dur)**2.4
    put(fx,d,v*y*(1-t/dur),-side)
    put(fx,d,v*y*t/dur,side)
def click(d,up):
    t=time(.13)
    put(fx,d,.13*(np.sin(tau*(543 if up else 370)*t)*np.exp(-58*t)+noise(t,6900)*np.exp(-125*t)))
    put(fx,d+.065,.05*noise(t,5100)*np.exp(-91*t),.1)
for d,v in [(.11,.91),(.579,.75),(1.05,.68),(1.52,.63),(2,.57)]:
    for l in [0,.064]:
        t=time(.14)
        put(fx,d+l,.095*v*(noise(t,2500)+.4*np.sin(tau*113*t))*np.exp(-27*t),.45*(d-1))
t=time(2.64)
put(fx,0,(noise(t,210)*.081+noise(t,3500)*.018+.016*np.sin(tau*(301*t+5*t**2)))*np.sin(np.pi*t/2.64)**.74)
for d,du,v in [(2.13,.71,.12),(5.88,.75,.052),(9.66,.47,.074),(11.42,.84,.062),(13.36,.79,.087),(16.54,.59,.095)]:
    sweep(d,du,v,.68)
for d in [6.69,7.81,9.24,11.93]:click(d,True)
for d,m in [(9.29,81),(9.4,85),(12.01,85),(12.16,88),(17.55,85),(18,88)]:
    keys(d,m,.09,0,1.01,True)
for start in (2.54,14):
    t=time(3.13)
    for pan in (-.64,.64):
        wash=noise(t,1300)*.027+noise(t,8900)*.009
        put(fx,start,wash*(.53+.47*np.sin(t*5+pan))*np.sin(t/3.13*np.pi),pan)
# Short stereo room from decaying, cross-fed taps. No non-local plugins.
mix=music+rhythm+fx
for delay,vol in [(.033,.073),(.069,.055),(.119,.041),(.172,.033),(.298,.02)]:
    i=int(sr*delay);mix[i:,:]+=vol*music[:-i,::-1]
mix=np.tanh(1.46*mix)
mix[-int(.71*sr):]*=np.linspace(1,0,int(.71*sr))[:,None]**1.3
mix*=.83/np.max(np.abs(mix))
print('peak / RMS (dB)',20*np.log10(abs(mix).max()),20*np.log10(np.sqrt(np.mean(mix**2))))
with wave.open(str(root/'assets/mix.wav'),'wb') as wav:
    wav.setparams((2,2,sr,0,'NONE','not compressed'))
    wav.writeframes((mix*32767).astype('<i2').tobytes())
