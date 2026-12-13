"""Original score, 160 BPM. Render with Python 3 + NumPy. No samples."""
from pathlib import Path
import numpy as np
import wave
root=Path(__file__).resolve().parent
sr=48000
N=30*sr
music=np.zeros((N,2)); rhythm=np.zeros_like(music); fx=np.zeros_like(music)
random=np.random.default_rng(24)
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
# Synth instruments. Short muted string attacks, keyboard stabs, chromatic walkups.
def chord(d,notes,length=1,vol=.09):
    t=time(length)
    for i,m in enumerate(notes):
        phase=note(m,t)
        sound=.51*np.sin(phase+.54*np.sin(2*phase)*np.exp(-7*t))+.34*np.sin(.996*phase)+.15*np.sin(2.002*phase)
        envelope=np.minimum(1,t/.01)*np.minimum(1,(length-t)/.095)*np.exp(-1.6*t)
        put(music,d+.008*i,sound*vol*envelope,(i-1.6)*.33)
def pluck(d,m,v=.169,length=.42,p=0):
    t=time(length)
    phase=note(m,t)+.47*(1-np.exp(-189*t))+.04*np.sin(33*t)
    env=(1-np.exp(-t*340))*np.exp(-t*4.6)*np.minimum(1,(length-t)/.067)
    w=(np.sin(phase+.61*np.sin(phase*1.999)*np.exp(-8*t))+.29*np.sin(phase*2.002+.046)+.182*np.cos(phase*3.003)*np.exp(-8*t)+.07*np.sin(phase*4.059))
    put(music,d,v*w*env,p)
    put(music,d+.18,v*.15*w*env,-.72)
    put(music,d+.378,v*.137*w*env,.69)
def walk(d,m,l=.24,v=.23):
    t=time(l)
    ph=note(m,t)+.173*(1-np.exp(-180*t))
    env=np.minimum(1,t/.006)*np.minimum(1,(l-t)/.044)*np.exp(-1.54*t)
    put(music,d,v*np.tanh(1.42*(np.sin(ph)+.32*np.sin(ph*1.998)+.17*np.sin(ph*3)*np.exp(-8*t)))*env)
def flick(d,sz,v=1,p=0):
    t=time(.169)
    w=noise(t,14600)*.36+noise(t,2400)*.47
    y=.49*w*np.exp(-179*t)+.43*np.sin(tau*sz*t)*np.exp(-77*t)+.28*np.sin(tau*sz*1.73*t)*np.exp(-101*t)+.126*np.cos(tau*sz*3.4*t)*np.exp(-97*t)
    put(fx,d,v*.381*y,p)
    put(fx,d+.05,v*.041*y,-p)
def paper(d,l,v,p):
    t=time(l)
    y=(noise(t,4200)*.65+noise(t,16400)*.32)*(np.sin(np.pi*t/l)**1.36)*(.52+.28*np.sin(t*118)+.2*np.sin(t*263))
    put(fx,d,v*y,p)
def sweep(d,dur,v,side):
    t=time(dur)
    y=(noise(t,1460)+noise(t,6200)*.46)*np.sin(np.pi*t/dur)**2.4
    put(fx,d,v*y*(1-t/dur),-side)
    put(fx,d,v*y*t/dur,side)
def ding(d,m,v=.11):
    t=time(1.75)
    wave1=sum(g*np.sin(note(m,t)*freq)*np.exp(-t*k) for g,freq,k in [(1,1,4.2),(.46,2.008,8.2),(.14,3.407,7.85),(.158,.996,4.98)])
    put(fx,d,v*wave1,.18)
    put(fx,d+.124,v*.176*wave1,-.38)
def swip(d,high,f,l,v):
    t=time(l)
    put(fx,d,v*np.sin(tau*(high*t+(f-high)*t**2/l/2))*np.sin(np.pi*t/l)**1.7)
# Original 160 BPM track. Two detuned channels of amp saturation, bass and live-feeling drum fills.
def crunch(d,m,length,v=.13,muted=False):
    for k in (-1,1):
        t=time(length)
        b=np.zeros_like(t)
        for j,i in enumerate((0,7,12)):
            ph=note(m+i,t)*(1+k*.0023)+.29*np.sin(t*26)*t
            b+=np.sin(ph+.24*np.exp(-25*t)*np.sin(2*ph))*(1-j*.17)
            b+=.29*np.sin(ph*2+.17*j)*np.exp(-3.45*t)
        b+=noise(t,5160)*.62*np.exp(-134*t)
        drv=np.tanh(b*1.64)
        drv=np.convolve(drv,np.hanning(12)/5.5,mode="same")
        env=np.minimum(1,t/.004)*np.minimum(1,(length-t)/.043)*np.exp(-t*(8.3 if muted else 1.33))
        put(music,d+.007*(k+1),env*drv*v,k*.79)
def lead(d,m,l=.24,v=.137):
    t=time(l)
    ph=note(m,t)+.45*np.sin(34*t)*np.minimum(1,t/.131)+.6*(1-np.exp(-53*t))
    x=np.tanh(1.7*(np.sin(ph)+.28*np.sin(2.001*ph)+.112*np.sin(3.008*ph)))
    env=np.minimum(1,t/.007)*np.minimum(1,(l-t)/.037)*np.exp(-1.781*t)
    put(music,d,x*env*v,-.055);put(music,d+.28125,x*env*v*.235,.48);put(music,d+.5625,x*env*v*.131,-.52)
def snare(d,v):
    t=time(.285);ns=noise(t,14900)
    y=.4*np.sin(tau*(191*t+.33*(1-np.exp(-48*t))))*np.exp(-28*t)
    y+=.383*(ns-.56*np.roll(ns,4))*np.exp(-19*t)
    put(rhythm,d,y*v)
    put(rhythm,d+.042,y*v*.143,.45)
def crash(d,v):
    t=time(1.592);ns=noise(t,21800)
    put(rhythm,d,v*(ns-np.roll(ns,2))*np.exp(-t*3.79),-.37)
def slash(d,v,p):
    paper(max(0,d-.091),.173,v,p)
    flick(d,211+127*p,.57,p)
def step(d,p):
    t=time(.156)
    put(fx,d,.188*(noise(t,1607)+np.sin(tau*(95*t+1.35*(1-np.exp(-46*t)))))*np.exp(-29*t),p)
    paper(d-.037,.193,.173,p)
beat=.375
roots=[38,34,41,36,38,34,36,34,36,38,38,34,41,36,38,34,36,38]
for i,r in enumerate(roots):
    d=i*1.5
    if i==10:continue
    calm=i in (11,12,13,14)
    if calm:
        for j,m in enumerate([[53,57,62,65],[53,57,60,67],[52,55,60,64],[53,57,62,69]][i-11]):
            keys(d+j*.059,m,.119,-.48+.296*j,1.96)
        bass(d,r,1.427,.207)
        if i>11:
            kick(d,.677);snap(d+.756,.85)
            for k in range(8):hat(d+k*.1875,.284,.45)
        continue
    if i==2:
        for j in [0,.5]:
            kick(d+j,.793);flick(d+j+.06,124,.84)
        continue
    if i in (0,4,7,8,15,17):crash(d,.141)
    for k in [0,2,3.54]:
        if i in (1,6,9,16,17) and k>2:continue
        kick(d+k*beat,1.06 if k==0 else .82)
    for k in [1,3]:
        if k==3 and i in (6,9,17):continue
        snare(d+k*beat,.698);snap(d+k*beat+.009,.733)
    for k in range(8):
        if i in (6,9,17) and k>5:continue
        hat(d+.1875*k,.727 if k%2 else .493,.4,k in [3,7])
        walk(d+.1875*k,r+(12 if k==5 else 7 if k==6 else 0),.182,.187)
    for k in [0,1.5,2,2.5,3.5]:
        if i in (1,3,6,9,17) and k>2.42:continue
        crunch(d+k*beat,r+12 if r==34 else r,.473 if k==0 else .159,.095 if i in (0,1,3,4,5,6) else .125,k in (1.5,2.5))
hook=[(0,69,2),(.5,72,1),(1,74,2),(1.72,77,2),(2.21,76,1),(2.5,74,1),(3,72,2)]
for start in [0,6,10.5,22.5]:
    for j,(k,m,l) in enumerate(hook):
        if start==10.5:lead(start+k*.75,m,l*.192,.157)
        elif start==6: keys(start+k*.75,m,.129,.19,1.173,True)
        elif start==0:pluck(start+k*.75,m,.157,.34)
        else:lead(start+k*.75,m,l*.173,.13)
for d,m in [(4.5,65),(4.781,69),(5.07,72),(5.49,74),(8.922,72),(9.287,69),(9.753,72),(16.616,69),(17.287,74),(18.536,72),(19.125,69),(19.498,67),(20.18,65),(21.012,69),(21.701,72),(22.068,74)]:
    keys(d,m,.137,.22,1.37,True)
for k,m in enumerate([77,76,74,72,69,72,74,76]):
    lead(13.5+k*.182,m,.182,.129)
for j,d in enumerate([0,.17,1.31,1.52,2.52,3.052,3.15,4.14,4.34,4.529,5.401,6.031,6.126,6.962,7.867,9.403,10.534,10.889,11.272,12.068,12.397,13.139,13.523,13.893,14.26,16.54,17.05,19.174,22.416,22.62,22.796,23.134,24.273,25.55]):
    slash(d,.226 if j%3 else .29,.63*np.sin(j*3.5))
for d in [.014,.21,6.15,6.276,10.603,10.824]:
    ding(d,86 if d<1 or d>10 else 81,.104)
for d,dur,vol in [(1.168,.426,.074),(2.761,.349,.17),(4.033,.377,.138),(5.775,.467,.168),(8.297,.641,.095),(10.231,.422,.142),(11.837,.38,.16),(12.963,.439,.088),(14.361,.601,.188),(22.32,.847,.105),(25.027,.503,.171)]:
    sweep(d,dur,vol,.72)
crunch(3,38,.44,.155)
swip(3.115,1215,589,.332,.051)
flick(5.408,741,1.131);swip(8.409,625,311,.48,.052)
ding(8.987,81,.079);ding(9.078,86,.086)
for j in range(13):step(10.98+j*.257,.59*np.cos(j*2.7))
for j in range(5):snare(14.25+j*.127,.399+j*.052)
for side in [-.819,.819]:
    t=time(6.75)
    wash=(.026*noise(t,1690)+.044*noise(t,267)+.01*noise(t,12060))
    put(fx,15.791,wash*np.sin(t*np.pi/6.75)**.43*(.65+.35*np.sin(t*5+side)),side)
for d in [16.023,18.336,21.383]:
    swip(d,1460,2310,.164,.022);swip(d+.162,2235,1938,.127,.02)
for i in range(13):
    d=25.584+.086*i
    flick(d,247+28*i,.831,-.7+.109*i)
    if i%2==0:pluck(d,[62,65,69,72,74,77,81][i//2],.109,.213)
sweep(26.548,.661,.14,.488)
swip(26.71,391,1227,.511,.039);swip(27.27,1293,285,.457,.049)
kick(27.75,1.138);snare(27.753,.994);crash(27.753,.147)
flick(27.75,441,1.14);flick(27.932,613,.678);flick(28.128,762,.322)
crunch(27.753,38,1.465,.122);bass(27.75,38,1.61,.251)
for i,m in enumerate([62,69,74,77,81,86]):keys(27.753+i*.063,m,.127,-.51+.179*i,1.92,True)
for d,m in [(27.76,69),(28.117,72),(28.321,74)]:lead(d,m,.58,.128)
for d in [10.113,15.001]:
    lo=round(d*sr);hi=round((10.491 if d<12 else 15.786)*sr)
    for a in [music,rhythm,fx]:
        a[lo-480:lo]*=np.linspace(1,0,480)[:,None]
        a[lo:hi]=0
mix=music+rhythm+fx
for dur,vol in [(.028,.107),(.046,.079),(.099,.044),(.164,.038)]:
    k=round(sr*dur);mix[k:]+=vol*music[:-k,::-1]
mix=np.tanh(1.224*mix)
mix[-round(.838*sr):]*=np.linspace(1,0,round(.838*sr))[:,None]**1.19
mix*=.766/np.max(np.abs(mix))
print('peak / RMS (dB)',20*np.log10(abs(mix).max()),20*np.log10(np.sqrt(np.mean(mix**2))))
with wave.open(str(root/'art/sound.wav'),'wb') as wav:
    wav.setparams((2,2,sr,0,'NONE','not compressed'))
    wav.writeframes((mix*32767).astype('<i2').tobytes())

