"""Original score, 120 BPM. Render with Python 3 + NumPy. No samples."""
from pathlib import Path
import numpy as np
import wave
root=Path(__file__).resolve().parent
sr=48000
N=30*sr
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
# City-pop score, 120 BPM. Short muted string attacks, keyboard stabs, chromatic walkups.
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
# Signature phrase. Entry, ride, half-time at the water, road, final logo hit.
chords=[
(41,[53,57,60,64,67]),(40,[52,55,59,62,67]),(38,[53,57,60,64]),(43,[53,57,60,64]),
(36,[52,55,59,62,67]),(45,[55,59,60,64]),(41,[53,57,60,64,67]),(40,[52,55,59,62]),(38,[53,57,60,64]),(43,[53,57,59,64]),
(41,[53,57,60,64,69]),(40,[52,55,59,62,67]),(38,[53,57,60,64]),(43,[53,57,59,62])]
for i,(m,notes) in enumerate(chords):
    d=i*2
    if i in (10,11):
        for j,k in enumerate(notes):keys(d+.047*j,k,.122,-.55+j*.25,2.76)
        bass(d,m,1.9,.184)
        if i==10:kick(d,.69)
        continue
    chord(d,notes,.769,.086)
    if i!=13:chord(d+.77,notes[1:],.28,.082);chord(d+1.287,notes,.47,.092)
    if i==2:continue
    walk(d,m,.398,.258)
    kick(d,.923)
    if i==13:walk(d+.501,m+12,.5,.136);continue
    if i in (0,1,12):
        snap(d+.51,.89);kick(d+1.248,.638);walk(d+.778,m+7,.283);walk(d+1.253,m+12,.39)
        if i==12:snap(d+1.507,.98)
    else:
        for j in [0,1]:
            snap(d+.512+j,.99)
            hat(d+.753+j,.625,(-1)**j*.446,True)
        kick(d+1,.91);kick(d+1.754,.574)
        if i%2: kick(d+.744,.424)
        for j in range(16):
            if j%2 and j%5:continue
            hat(d+j*.125+.009*(j%2),(.53 if j%4 else .328)*random.uniform(.771,1.289),.41*np.sin(j*4.19))
        walk(d+.524,m+12,.146,.147);walk(d+.776,m+7,.186,.181)
        walk(d+1,m,.319,.254);walk(d+1.388,m+12,.173,.206);walk(d+1.773,chords[i+1][0]-1,.181,.207)
phrase=[(0,72),(.259,76),(.511,79),(1.008,81),(1.37,79),(1.746,76),(2.028,74),(2.508,71),(2.782,72),(3.255,67)]
for i,(d,n) in enumerate(phrase):
    pluck(d,n,.146 if i%3 else .202,.44,.142*np.cos(i))
    if i in (0,2,3,6):keys(d+.01,n-12,.088,.43,.89)
# Plucked hook over moving tram
for k,n in enumerate([69,72,76,79,81,79,76,72,74,71,67,71,72,76,79,81,79,76,72,76,74,71,67,69]):
    d=6.5+(k//6)*2+[0,.255,.501,.763,1.159,1.507][k%6]
    pluck(d,n,.159 if k%3 else .187,.38 if k%3 else .573,.32*np.sin(k*1.62))
    if k%3==0:keys(d+.011,n-12,.098,-.1,1.05)
for d,n in [(14.51,74),(14.79,76),(15.26,79),(15.63,74),(16,69),(16.52,72),(17.022,76),(17.77,79),(18.282,76),(18.79,71),(19.14,72),(19.51,74)]:
    pluck(d,n,.151,.44,.14*np.sin(d*3.87))
for d,n in [(20.275,76),(20.55,79),(21.012,81),(21.792,84),(22.278,83),(22.776,79),(23.535,74),(24.12,76)]:
    keys(d,n,.116,.257*np.cos(2*d),1.81,True)
# Stingers and environmental effects
paper(0,.274,.156,.39);flick(.19,519,.83);flick(.33,884,.7);paper(.42,.34,.211,-.36);flick(.717,446,.668)
sweep(2.532,.647,.184,.731);paper(2.786,.596,.184,.6)
for i,n in enumerate([1,10,24,36,47,57,67,76,86,95,104,121]):
    d=3.5+n/48
    flick(d,294+i*29,1.14,-.69+.118*i)
    flick(d+.027,164+i*16,.61,.112*i-.64)
    if i%2==0:pluck(d,[65,69,72,76,81,84][i//2],.113,.26)
ding(6.11,79,.103);sweep(6.17,.54,.129,.474)
# Wheel clicks and a metal tram bell
for i in range(22):
    d=6.54+i*.291
    flick(d,164,.52,-.412+i*.031);flick(d+.075,201,.396,-.412+i*.031)
    paper(d+.077,.206,.066,.19)
for d in [6.643,6.897,9.481,9.748]:
    ding(d,84,.076);ding(d+.021,83.76,.046)
for d in [7.54,8.72,10.164,11.67]:paper(d,.479,.178,.43)
sweep(12.705,.617,.158,.658)
for i,d in enumerate([13.131,13.4,13.66,15.417,15.612,15.789,16.08]):
    paper(d-.106,.264,.195,(i%3-1)*.52);flick(d+.077,376+i*47,.72)
sweep(16,.633,.124,.83);flick(16.44,470,.974,.34)
sweep(17.076,.65,.131,-.42);swip(17.21,740,243,.46,.046)
ding(17.661,81,.092);ding(17.763,84,.108)
flick(18.731,872,.88);swip(18.713,442,899,.157,.098);ding(18.88,79,.07)
sweep(19.912,.77,.147,-.37)
for side in [-.79,.79]:
    t=time(4.491); wash=noise(t,780)*.041+noise(t,6640)*.013+noise(t,177)*.024
    put(fx,20.02,wash*(.68+.32*np.sin(t*4.95+side))*np.sin(t/4.491*np.pi),side)
for d in [20.701,21.772,23.149]:
    swip(d,1530,2230,.171,.025);swip(d+.178,2123,1662,.129,.021)
# The final folding strip becomes the accent, then lands on the last vowel
sweep(24.238,.613,.134,.55)
for i in range(12):
    d=24.548+i*.1817
    flick(d,218+i*41,.835,.614*np.sin(i*.68))
    paper(d-.088,.173,.127,.451*np.sin(i*.68))
    if i%2==0:pluck(d,[62,65,69,72,74,79][i//2],.144,.26)
sweep(26.296,.67,.159,.59)
swip(26.386,338,1089,.677,.053);swip(27.093,1318,347,.402,.047)
kick(27.5,1.16);flick(27.50,426,1.23);flick(27.539,834,.838)
flick(27.704,551,.622);flick(27.854,684,.359)
for i,n in enumerate([48,55,59,62,64,67,72]):
    keys(27.496+.023*i,n,.129,-.55+i*.168,2.08)
bass(27.501,36,1.84,.27);ding(27.508,84,.094);ding(27.778,91,.053)
for i,n in enumerate([72,76,79,84]):pluck(27.996+.139*i,n,.119,.69,-.4+.22*i)

# Short stereo room from decaying, cross-fed taps. No non-local plugins.
mix=music+rhythm+fx
for delay,vol in [(.033,.073),(.069,.055),(.119,.041),(.172,.033),(.298,.02)]:
    i=int(sr*delay);mix[i:,:]+=vol*music[:-i,::-1]
mix=np.tanh(1.65*mix)
mix[-int(.71*sr):]*=np.linspace(1,0,int(.71*sr))[:,None]**1.3
mix*=.83/np.max(np.abs(mix))
print('peak / RMS (dB)',20*np.log10(abs(mix).max()),20*np.log10(np.sqrt(np.mean(mix**2))))
with wave.open(str(root/'public/score.wav'),'wb') as wav:
    wav.setparams((2,2,sr,0,'NONE','not compressed'))
    wav.writeframes((mix*32767).astype('<i2').tobytes())

