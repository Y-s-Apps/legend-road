# 観客音の合成：人の声（声帯パルス＋母音フォルマント）を数百人分重ね、拍手・指笛・スタジアム残響を加える
import numpy as np, scipy.signal as ss, sys
SR=22050
rng=np.random.default_rng(11)
VOW={'a':[(820,90),(1260,100),(2600,140),(3500,200)],'o':[(560,80),(900,90),(2500,140),(3400,200)],
     'e':[(620,80),(1850,110),(2650,140),(3550,200)],'u':[(400,70),(1050,90),(2400,140),(3350,200)],
     'ae':[(720,90),(1650,110),(2550,140),(3500,200)],'w':[(330,70),(700,80),(2400,140),(3300,200)]}
def reson(x,F,B):
    r=np.exp(-np.pi*B/SR);a=[1,-2*r*np.cos(2*np.pi*F/SR),r*r];return ss.lfilter([1-r],a,x)
FG=[1.0,.72,.38,.26]
def bp(x,F,B):
    r=np.exp(-np.pi*B/SR);g=(1-r*r)/2;return ss.lfilter([g,0,-g],[1,-2*r*np.cos(2*np.pi*F/SR),r*r],x)
def formant(x,v,shift=1.0,f1up=1.0,jit=None):
    # 並列フォルマント（各帯域の和）：高域が不自然に落ち込まない
    y=np.zeros_like(x);jit=jit if jit is not None else np.ones(5)
    for i,(F,B) in enumerate(VOW[v]):
        F=F*shift*jit[i]*(f1up if i==0 else 1)
        if F<SR/2-400:y+=bp(x,F,B*(1.3 if i>1 else 1))*FG[i]
    F5=4300*shift*jit[4]
    if F5<SR/2-400:y+=bp(x,F5,500)*.14
    return y
def smooth_noise(n,cut,amp):
    k=max(3,int(SR/cut));w=rng.standard_normal(n//k+3);w=np.interp(np.arange(n)/k,np.arange(len(w)),w);return w[:n]*amp
def glottal(f0,oq,cq,breath):
    ph=np.cumsum(f0)/SR;p=ph%1.0
    g=np.where(p<oq,.5*(1-np.cos(np.pi*p/oq)),np.where(p<oq+cq,np.cos(np.pi*(p-oq)/(2*cq)),0.0))
    d=np.diff(g,prepend=0.0)
    asp=rng.standard_normal(len(f0))*(.3+g)*breath*np.abs(d).max()
    return d+asp
def env_adsr(n,a,s_lvl,rel_start,rel,fl_amp=.18):
    t=np.arange(n)/SR;e=np.clip(t/max(a,1e-3),0,1)**1.5
    e=e*(1+smooth_noise(n,3.5,fl_amp))
    e*=np.where(t>rel_start,np.exp(-(t-rel_start)/max(rel,1e-3)),1.0)
    return np.clip(e,0,None)*s_lvl
def pan_add(out,sig,start,pan,dist):
    if start>=out.shape[1]:return
    sig=sig[:out.shape[1]-start]
    if dist>0:  # 遠い声は高域が落ちる
        al=np.exp(-2*np.pi*(8000-5000*dist)/SR);sig=ss.lfilter([1-al],[1,-al],sig)
    L=np.cos((pan+1)*np.pi/4);R=np.sin((pan+1)*np.pi/4)
    out[0,start:start+len(sig)]+=sig*L;out[1,start:start+len(sig)]+=sig*R
def voice(out,t0,dur,kind,lvl=1.0):
    female=rng.random()<(.28 if kind=='roar' else .18)
    base=rng.uniform(250,430) if female else rng.uniform(125,240)
    shift=(rng.uniform(1.08,1.22) if female else rng.uniform(.86,1.1));jit=rng.uniform(.92,1.08,5)
    n=int(dur*SR);t=np.arange(n)/SR
    if kind in('cheer','roar','swell'):
        rise=rng.uniform(.12,.4) if kind!='swell' else rng.uniform(.6,1.4)
        pk=rng.uniform(1.08,1.35) if kind!='swell' else rng.uniform(1.0,1.15)
        c=np.interp(t,[0,rise,dur*.7,dur],[rng.uniform(.8,.92),pk,pk*rng.uniform(.9,1.02),pk*rng.uniform(.75,.9)])
        vw=rng.choice(['a','o','e','ae','a','o'],p=None);v0='w' if rng.random()<.45 else 'u' if rng.random()<.3 else vw
    elif kind=='groan':
        c=np.interp(t,[0,.08,.35,dur],[1.25,1.35,1.0,.68])*rng.uniform(.95,1.05)
        vw=rng.choice(['a','o','a','ae']);v0=vw
    else:  # 'ooh'
        c=np.interp(t,[0,.25,.6,dur],[.95,1.3,1.15,.8])
        vw=rng.choice(['o','o','u','a']);v0='u'
    f0=base*c*(1+rng.uniform(.006,.022)*np.sin(2*np.pi*rng.uniform(4.5,6.5)*t+rng.uniform(0,6)))*(1+smooth_noise(n,6,.012))
    src=glottal(f0,rng.uniform(.38,.55),rng.uniform(.12,.22),rng.uniform(.04,.16))
    f1up=rng.uniform(1.05,1.22)
    yv=formant(src,vw,shift,f1up,jit)
    hb=ss.lfilter(*ss.butter(1,[1500/(SR/2),5000/(SR/2)],'band'),rng.standard_normal(n));hb*=np.sqrt(np.mean(yv**2))/(np.sqrt(np.mean(hb**2))+1e-9)*rng.uniform(.04,.12)
    yv=yv+hb
    if v0!=vw:
        y0=formant(src,v0,shift,f1up,jit);tr=rng.uniform(.06,.16);w=np.clip(t/tr,0,1);yv=y0*(1-w)+yv*w
    if kind=='swell':a=rng.uniform(.4,1.3);e=env_adsr(n,a,1,dur*rng.uniform(.75,.95),rng.uniform(.3,.6),.12)
    elif kind=='groan':e=env_adsr(n,rng.uniform(.03,.12),1,rng.uniform(.25,.7),rng.uniform(.35,.8),.15)
    elif kind=='ooh':e=env_adsr(n,rng.uniform(.08,.25),1,rng.uniform(.5,1.0),rng.uniform(.3,.6),.15)
    else:e=env_adsr(n,rng.uniform(.06,.28),1,dur*rng.uniform(.45,.85),rng.uniform(.25,.7),.22)
    y=yv*e;y/=np.sqrt(np.mean(y**2))+1e-9
    near=rng.random()<.03;pan_add(out,y*lvl*rng.lognormal(0,.45)*(2.2 if near else 1),int(t0*SR),rng.uniform(-.9,.9),0 if near else rng.uniform(0,1))
def diffuse(n,vowels=('a','o'),am=.25,cut=1.8):
    # 遠くの何万人分：共鳴のない、なだらかな話し声の帯域のノイズ
    x=rng.standard_normal(n);lo=1 if vowels[0] in('o','u') else 1.25
    y=ss.lfilter(*ss.butter(1,[260*lo/(SR/2),2400*lo/(SR/2)],'band'),x);y+=.06*ss.lfilter(*ss.butter(1,[2400/(SR/2),6000/(SR/2)],'band'),x)
    y*=1+smooth_noise(n,cut,am);y/=np.sqrt(np.mean(y**2))+1e-9;return y
def clap_template(fc,q):
    L=int(SR*rng.uniform(.006,.016));x=rng.standard_normal(L)*np.exp(-np.arange(L)/(SR*rng.uniform(.0015,.004)))
    b,a=ss.iirpeak(min(fc,SR/2-200),q,fs=SR);return ss.lfilter(b,a,x)+.3*x
def applause(n,start,ramp,end,fade,clappers=170):
    out=np.zeros((2,n))
    for _ in range(clappers):
        fc=rng.uniform(800,2700);q=rng.uniform(1.2,3.5);tm=[clap_template(fc,q) for _ in range(4)]
        rate=rng.uniform(3.2,5.8);t=start+rng.uniform(0,ramp);amp=rng.lognormal(0,.4);pan=rng.uniform(-.95,.95)
        L=np.cos((pan+1)*np.pi/4);R=np.sin((pan+1)*np.pi/4);stop=end+rng.uniform(-fade,fade*.5)
        while t<min(stop,n/SR-.03):
            i=int(t*SR);c=tm[rng.integers(4)]*amp*rng.uniform(.6,1.1);m=min(len(c),n-i)
            out[0,i:i+m]+=c[:m]*L;out[1,i:i+m]+=c[:m]*R;t+=1/rate*rng.uniform(.85,1.15)
    return out
def whistle(out,t0):
    d=rng.uniform(.35,.8);n=int(d*SR);t=np.arange(n)/SR;f=rng.uniform(2100,3300)
    fc=f*np.interp(t,[0,d*.3,d],[.85,1.08,.95])*(1+.012*np.sin(2*np.pi*rng.uniform(5,8)*t))
    s=np.sin(2*np.pi*np.cumsum(fc)/SR)+.05*rng.standard_normal(n);e=np.clip(t/.04,0,1)*np.exp(-np.clip(t-d*.6,0,None)/.08)
    pan_add(out,s*e*rng.uniform(.25,.5),int(t0*SR),rng.uniform(-.8,.8),.3)
def ir(sec=2.0,rt=1.7):
    n=int(sec*SR);t=np.arange(n)/SR;e=np.exp(-6.9*t/rt)
    h=np.stack([rng.standard_normal(n)*e,rng.standard_normal(n)*e])
    for c in range(2):
        al=np.exp(-2*np.pi*2800/SR);h[c]=ss.lfilter([1-al],[1,-al],h[c])
        for k in range(8):h[c,int(rng.uniform(.01,.09)*SR)]+=rng.uniform(.3,.8)*rng.choice([-1,1])
    return h/np.sqrt((h**2).sum(1,keepdims=True))
IR=ir()
def finish(x,wet=.38,target=-18):
    y=np.stack([ss.fftconvolve(x[c],IR[c])[:x.shape[1]] for c in range(2)])
    z=x*(1-wet)+y*wet*1.4
    b,a=ss.butter(2,90/(SR/2),'high');z=ss.lfilter(b,a,z)
    b,a=ss.butter(2,9500/(SR/2),'low');z=ss.lfilter(b,a,z)
    r=np.sqrt(np.mean(z**2));z*=10**(target/20)/(r+1e-9)
    pk=np.abs(z).max()
    if pk>.95:z*=.95/pk
    return z
def fades(z,fi=.01,fo=.25):
    n=z.shape[1];a=int(fi*SR);b=int(fo*SR);z[:,:a]*=np.linspace(0,1,a);z[:,n-b:]*=np.linspace(1,0,b)**2;return z
def crowd_event(dur,kind,nv,spread,lvl_diffuse,claps=None,whistles=0,target=-18,pre=0.0):
    n=int(dur*SR);out=np.zeros((2,n))
    for _ in range(nv):
        t0=pre+abs(rng.normal(0,spread));voice(out,t0,dur-t0,kind)
    out/=np.sqrt(nv)
    if lvl_diffuse:
        t=np.arange(n)/SR;vow=('o','u') if kind in('groan','ooh') else ('a','o')
        e=np.interp(t,[0,pre+.25,dur*.6,dur],[0,1,.8,0]) if kind!='swell' else np.interp(t,[0,dur*.8,dur],[.1,1,.6])
        d=diffuse(n,vow);out+=np.stack([d,np.roll(d,int(.013*SR))])*e*lvl_diffuse
    if claps:out+=applause(n,*claps)*claps[-1] if False else applause(n,*claps[:4])*claps[4]
    for _ in range(whistles):whistle(out,rng.uniform(.4,dur*.7))
    return fades(finish(out,target=target))
def babble(dur=11,nv=130):
    n=int(dur*SR);out=np.zeros((2,n));t=np.arange(n)/SR
    for _ in range(nv):
        female=rng.random()<.25;base=rng.uniform(170,260) if female else rng.uniform(95,160);sh=rng.uniform(1.08,1.22) if female else rng.uniform(.86,1.1);jit=rng.uniform(.9,1.1,5)
        f0=base*(1+smooth_noise(n,2.5,.12))*(1+smooth_noise(n,9,.02))
        src=glottal(f0,.5,.18,.12)
        vs=list(rng.permutation(['a','o','e','u','ae']));ys=[formant(src,v,sh,1,jit) for v in vs[:3]]
        # 音節ごとに母音と音量が変わる「おしゃべり」
        w=np.zeros((3,n));amp=np.zeros(n);i=int(rng.uniform(0,1.5)*SR)
        while i<n:
            L=int(rng.uniform(.1,.28)*SR);k=rng.integers(3);seg=np.sin(np.linspace(0,np.pi,L))**.7
            m=min(L,n-i);w[k,i:i+m]+=seg[:m];amp[i:i+m]+=seg[:m]*rng.uniform(.5,1)
            i+=L+(int(rng.uniform(.2,1.4)*SR) if rng.random()<.22 else int(rng.uniform(0,.05)*SR))
        y=sum(ys[k]*w[k] for k in range(3))*amp
        y/=np.sqrt(np.mean(y**2))+1e-9
        pan_add(out,y*rng.lognormal(0,.4),0,rng.uniform(-1,1),rng.uniform(.3,1))
    out/=np.sqrt(nv)
    d=diffuse(n,('a','o','e'),.3,1.2);out+=np.stack([d,np.roll(d,int(.017*SR))])*.9
    z=finish(out,.45,-24)
    m=int(SR*1.0);L=n-m;loop=z[:,:L].copy();x=np.linspace(0,1,m)
    loop[:,:m]=z[:,:m]*np.sqrt(x)+z[:,L:L+m]*np.sqrt(1-x)
    return loop
def save(name,z):
    import wave
    zz=(np.clip(z.T,-1,1)*32767).astype(np.int16)
    with wave.open(f'{name}.wav','wb') as w:w.setnchannels(2);w.setsampwidth(2);w.setframerate(SR);w.writeframes(zz.tobytes())
which=sys.argv[1:] or ['bed','cheer_s','cheer_b','swell','groan','ooh','roar']
for k in which:
    if k=='bed':z=babble()
    elif k=='cheer_s':z=crowd_event(2.2,'cheer',160,.12,.5,target=-17)
    elif k=='cheer_b':z=crowd_event(3.0,'cheer',260,.14,.6,claps=(.35,.6,2.2,.6,.5),whistles=1,target=-16)
    elif k=='swell':z=crowd_event(2.4,'swell',220,.35,.7,target=-18)
    elif k=='groan':z=crowd_event(2.6,'groan',240,.07,.45,target=-16)
    elif k=='ooh':z=crowd_event(2.6,'ooh',240,.06,.5,target=-15)
    elif k=='roar':z=crowd_event(7.5,'roar',480,.18,.8,claps=(.6,1.2,6.0,1.2,.6),whistles=6,target=-13)
    save(k,z);print(k,z.shape[1]/SR,'s')
