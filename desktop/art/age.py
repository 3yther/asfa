# Paints the aged scroll materials once; the app just ships the pictures.
import numpy as np, cv2
R=np.random.default_rng(11); D='web/dist/'
def up(a,w,h): return cv2.resize(a.astype(np.float32),(w,h),interpolation=cv2.INTER_CUBIC)
def noise(w,h,sx,sy,oct=5,wrap=False,g=.5):
    o=np.zeros((h,w),np.float32);a=1;t=0
    for i in range(oct):
        nx,ny=max(2,int(w/sx*2**i)),max(2,int(h/sy*2**i)); nx,ny=min(nx,w),min(ny,h); n=R.random((ny+4,nx),dtype=np.float32)
        if wrap: n=np.hstack([n,n,n]); o+=a*up(n,w*3,h)[:,w:2*w]
        else: o+=a*up(n,w,h)
        t+=a;a*=g
    o/=t; return (o-o.mean())/(o.std()+1e-6)
def sig(x): return 1/(1+np.exp(-x))
def light(hgt,k,lx=-.55,ly=-.65):
    gx=cv2.Sobel(hgt,cv2.CV_32F,1,0,ksize=3)*k;gy=cv2.Sobel(hgt,cv2.CV_32F,0,1,ksize=3)*k
    return (1-(gx*lx+gy*ly)*-1)/np.sqrt(1+gx*gx+gy*gy)
def fibres(w,h,n,L,amp,wrap=False):
    f=np.zeros((h,w),np.float32)
    for _ in range(n):
        x,y,a=R.random()*w,R.random()*h,R.random()*6.28;pts=[]
        for _ in range(int(L*(.4+R.random()))//5): pts.append((x,y));a+=R.normal()*.22;x+=5*np.cos(a);y+=5*np.sin(a)
        if len(pts)>2: cv2.polylines(f,[np.int32(np.array(pts)*8)],False,float(R.choice([-1,1])*(.4+.6*R.random())),1,cv2.LINE_AA,3)
    return f*amp
def edge(n,amp,seed):  # torn line
    r=np.random.default_rng(seed);o=np.zeros(n)
    for s,a in [(260,1),(90,.6),(30,.45),(9,.35),(3,.22)]:
        k=r.normal(size=n//s+4);o+=a*np.interp(np.arange(n)/s,np.arange(len(k)),k)
    return o*amp
def save(name,rgb,al=None,q=82):
    b=np.clip(rgb*255,0,255).astype(np.uint8)[...,::-1]
    if al is not None: b=np.dstack([b,np.clip(al*255,0,255).astype(np.uint8)])
    cv2.imwrite(D+name,b,[cv2.IMWRITE_WEBP_QUALITY,q])
def mix(a,b,t): return a+(b-a)*t[...,None]
C=lambda h:np.array([int(h[i:i+2],16)/255 for i in (0,2,4)],np.float32)
def paper(w,h,wrap=False,dark=0):
    big=noise(w,h,700,600,5,wrap);mid=noise(w,h,160,150,5,wrap);fine=noise(w,h,7,7,3,wrap)
    c=mix(np.ones((h,w,3),np.float32)*C('d3b583'),C('e6d0a4'),sig(big*1.3));c=mix(c,C('a97d48'),sig(mid*1.5-2.3)*.65);c=mix(c,C('b8935c'),sig(noise(w,h,420,60,4,wrap)*2-3)*.5)
    # creases from a lifetime of rolling
    hg=.25*mid+.10*fine+fibres(w,h,w*h//900,70,.35)
    xs=np.arange(w)[None,:].repeat(h,0)+9*noise(w,h,900,620,4,wrap)
    cr=np.zeros((h,w),np.float32);x=0
    while x<w-(30 if wrap else 0):
        x+=R.integers(18,130);s=.3+R.random()**2*1.6;m=np.clip(noise(w,h,60,320,3,wrap)*.6+.5,0,1);cr-=s*m*np.exp(-((xs-x)/(1.3+R.random()*1.6))**2)
    hg+=cr*1.5;l=light(hg,.085);c*=(.18+.82*l)[...,None];c=mix(c,C('6d4a24'),np.clip(-cr*.26,0,.5));c*=(1+.028*fine+.03*noise(w,h,3,3,2,wrap))[...,None]
    # foxing
    sp=np.zeros((h,w),np.float32)
    for _ in range(w*h//9000):
        r=1+R.gamma(1.1,2.2);X,Y=R.random()*w,R.random()*h;cv2.circle(sp,(int(X*8),int(Y*8)),int(min(r,16)*8),float(.2+.6*R.random()),-1,cv2.LINE_AA,3)
    sp=cv2.GaussianBlur(sp,(0,0),1.6)*(.6+.4*sig(mid));return mix(c,C('80511f'),np.clip(sp*.5,0,.6))
def tide(c,cx,cy,r,s):  # water stain: pale inside, brown line at its rim
    h,w=c.shape[:2];y,x=np.mgrid[0:h,0:w].astype(np.float32);d=np.hypot(x-cx,(y-cy)*1.15)/r+.11*noise(w,h,260,260,4)+.02*noise(w,h,30,30,3)
    c=mix(c,C('b58a50'),np.clip((1-d)*9,0,1)*.22*s);return mix(c,C('7a4f22'),np.exp(-((d-1)/.018)**2)*.5*s+np.clip(1-np.abs(d-.93)/.12,0,1)*(d<1)*.2*s)
# ── opened sheet: paper laid on worn silk ──
W,H=2200,1500;x=np.arange(W);y=np.arange(H)[:,None]
p=paper(W,H);p=tide(p,1990,1330,330,1);p=tide(p,250,1420,230,.8);p=tide(p,1500,40,190,.7)
t0,b0=62+edge(W,4.5,3),H-62+edge(W,4.5,4);dd=np.minimum(y-t0,b0-y).astype(np.float32);in_=np.clip(dd+.5,0,1)
p=mix(p,C('5e3c1a'),np.clip(np.exp(-np.maximum(dd,0)/34)*(.62+.2*noise(W,H,90,60,4)),0,.8));p=mix(p,C('f0dcb2'),np.exp(-((dd-1.5)/1.6)**2)*.55)
# silk: faded russet, twill threads, linked-circle pattern nearly worn away
yy,xx=np.mgrid[0:H,0:W].astype(np.float32);th=np.sin(xx*2.1)*np.sin(yy*1.9+xx*.35);u=(xx%54)-27
pat=np.zeros((H,W),np.float32)
for ox,oy in [(0,0),(27,27),(27,-27)]:
    r=np.hypot((xx+ox)%54-27,(yy+oy)%54-27);pat=np.maximum(pat,np.exp(-((r-24)/1.9)**2))
wear=sig(noise(W,H,170,120,5)*1.7-.2);silk=mix(np.ones((H,W,3),np.float32)*C('4f1f17'),C('3a2417'),sig(noise(W,H,500,300,4)));silk=mix(silk,C('a5803f'),pat*(1-wear)*.75);silk=mix(silk,C('8a6a45'),wear*.42*(.6+.4*(th>0)))
silk*=(.80+.20*th+.05*noise(W,H,4,4,2))[...,None];silk*=(1-.55*np.exp(-np.clip(-dd,0,99)/8))[...,None]
c=mix(silk,p,in_)
e1,e2=7+np.abs(edge(W,3.6,8)),H-7-np.abs(edge(W,3.6,9));fr=R.random(W)**7*9;da=np.minimum(y-(e1-fr),(e2+fr)-y);al=np.clip(da+.5,0,1)
for _ in range(9):   # small losses along the edge
    X=R.random()*W;Y=R.choice([0,H]);d=np.hypot((xx-X)/(1+R.random()*1.8),yy-Y)+5*noise(W,H,26,26,3);al*=np.clip((d-(14+20*R.random()))/1.6,0,1)
save('sheet.webp',c,al,80)
# ── the wound rolls: back of the scroll, darker from handling; tiles sideways ──
w,h=640,1500;b=paper(w,h,True);b=mix(b,C('6b4a2a'),np.clip(.34+.13*noise(w,h,300,260,4,True),0,.75));yy=np.arange(h)[:,None]
g=np.exp(-((yy-750)/210)**2)*np.ones((1,w));b=mix(b,C('4a2f18'),(g*.34*np.clip(1+.4*noise(w,h,120,120,4,True),0,2)).astype(np.float32))
for (a0,a1) in [(0,60),(h-60,h)]: b[a0:a1]=cv2.resize(silk[300:360,:1620],(w,60),interpolation=cv2.INTER_AREA)*1.05
for q in (60,h-60): b*=(1-.5*np.exp(-((yy-q)/5.)**2))[...,None]
b*=(1-.45*np.exp(-np.minimum(yy,h-yy)/14.))[...,None];save('roll.webp',b,None,78)
# ── end of a roll seen slightly from above: wound layers ──
w,h=300,56;yy,xx=np.mgrid[0:h*2,0:w*2].astype(np.float32);X,Y=(xx-w)/w,(yy-h)/h;r=np.hypot(X,Y);an=np.arctan2(Y,X);s=r*17+an/6.283+.16*np.sin(an*3+r*9)+.1*np.sin(an*7);v=.5+.5*np.cos(s*6.283)
c=mix(np.ones((h*2,w*2,3),np.float32)*C('3a2512'),C('b6925c'),v**.7*(.75+.25*np.sin(an*2+1)));c*=(.62+.38*np.clip(r*1.2,0,1))[...,None];c*=(1-.25*(Y>0)*Y)[...,None];al=np.clip((1-r)*60,0,1)
save('end.webp',cv2.resize(c,(w,h),interpolation=cv2.INTER_AREA),cv2.resize(al,(w,h),interpolation=cv2.INTER_AREA),88)
# ── turned wooden knob, lacquer worn back to the wood ──
w,h=168,210;t=np.linspace(0,1,h)
prof=np.interp(t,[0,.04,.10,.20,.30,.36,.40,.46,.50,.56,.62,1],[.40,.66,.80,.90,.88,.74,.60,.60,.78,.80,.56,.54])
prof=cv2.GaussianBlur(prof.astype(np.float32).reshape(-1,1),(1,9),1.6).ravel();yy,xx=np.mgrid[0:h,0:w].astype(np.float32);u=(xx-w/2+.5)/(w/2)/prof[:,None];nx=np.clip(u,-1,1);nz=np.sqrt(np.clip(1-nx*nx,0,1));ny=-np.gradient(prof)[:,None]*h/ (w/2)*-1
n=np.sqrt(nx*nx+nz*nz+ny*ny);dif=np.clip((-.5*nx-.45*(-ny)*-1*-1+.72*nz)/n,0,1);grain=noise(w,h,9,200,4);lac=sig(noise(w,h,46,40,4)*2.4+1.3-3*np.exp(-((t[:,None]-.2)/.07)**2)-2*np.exp(-((t[:,None]-.53)/.04)**2))
c=mix(np.ones((h,w,3),np.float32)*C('6a4424')*(1+.16*grain)[...,None],C('2a0d0a'),lac);c=c*(.16+1.15*dif)[...,None]+(np.clip(dif,0,1)**22*.34*lac)[...,None]*C('ffe9cf')
gx=noise(w,h,60,3,3);c*=(1+.07*gx)[...,None];save('knob.webp',c,np.clip((1-np.abs(u))*w/2*prof[:,None]+.5,0,1),90)
# ── hemp cord, twice round and tied in a bow ──
S=2;w,h=420*S,300*S;img=np.zeros((h,w,3),np.float32);A=np.zeros((h,w),np.float32)
def cord(P,rad,seed=0,fade=1):
    global img,A
    P=np.array(P,float)*S;k=np.linspace(0,1,700);n=len(P)-1;T=k*n;i=np.clip(T.astype(int),0,n-1);f=(T-i)[:,None];g=lambda j:P[np.clip(j,0,n)]
    q=.5*(2*g(i)+(g(i+1)-g(i-1))*f+(2*g(i-1)-5*g(i)+4*g(i+1)-g(i+2))*f**2+(3*g(i)-g(i-1)-3*g(i+1)+g(i+2))*f**3)
    ds=np.r_[0,np.cumsum(np.hypot(*np.diff(q,axis=0).T))];m=int(ds[-1]);q=np.c_[np.interp(np.arange(m),ds,q[:,0]),np.interp(np.arange(m),ds,q[:,1])];tn=np.gradient(q,axis=0);tn/=np.hypot(*tn.T)[:,None]+1e-6
    rad*=S;best=np.full((h,w),1e9,np.float32);sv=np.zeros((h,w),np.float32);al=np.zeros((h,w),np.float32)
    for j in range(m):
        x0,y0=int(q[j,0]),int(q[j,1]);R0=int(rad+3);a,b_,c_,d_=max(0,y0-R0),min(h,y0+R0+1),max(0,x0-R0),min(w,x0+R0+1)
        if a>=b_ or c_>=d_: continue
        Y,X=np.mgrid[a:b_,c_:d_];dx,dy=X-q[j,0],Y-q[j,1];d=np.hypot(dx,dy);mk=d<best[a:b_,c_:d_];best[a:b_,c_:d_][mk]=d[mk];sv[a:b_,c_:d_][mk]=((-dx*tn[j,1]+dy*tn[j,0])/rad)[mk];al[a:b_,c_:d_][mk]=j
    v=np.clip(sv,-1,1);ph=al/(rad*1.15)+v*1.25;st=np.abs(np.sin(ph*np.pi/1.6));z=np.sqrt(1-v*v);fi=noise(w,h,5,5,3)
    br=(.22+.9*z**1.2*(.35+.65*st**.6))*(1+.11*fi)*(1-.25*v);col=mix(np.ones((h,w,3),np.float32)*C('7d2a1d'),C('a2784d'),np.clip(sig(noise(w,h,50,50,4)*1.6-1.1)+.25*st,0,1))*br[...,None]
    e=np.clip(rad*(1+.06*fi)-best+.5,0,1);sh=cv2.GaussianBlur(e,(0,0),5*S);sh=np.roll(sh,(4*S,2*S),(0,1));img*=(1-.55*sh*(A>0))[...,None];img=img*(1-e[...,None])+col*e[...,None];A=np.maximum(A,e)
cord([(128,138),(170,146),(210,149),(250,146),(292,138)],7);cord([(128,154),(170,162),(210,165),(250,162),(292,154)],7)
cord([(206,158),(192,190),(176,222),(182,258),(172,284)],5.5);cord([(214,158),(232,186),(240,214),(234,240),(246,268)],5.5)
cord([(208,154),(172,118),(128,112),(116,136),(140,160),(180,162),(208,156)],6);cord([(212,154),(246,112),(292,104),(310,128),(286,154),(246,162),(212,156)],6);cord([(200,143),(210,150),(212,160),(206,170)],9)
for (X,Y) in [(172,284),(246,268)]:
    for _ in range(26):
        a=1.57+R.normal()*.35;L=8+R.random()*14;cv2.line(img,(int(X*S),int(Y*S)),(int((X+np.cos(a)*L)*S),int((Y+np.sin(a)*L)*S)),(.42+.2*R.random(),.22,.14),1,cv2.LINE_AA);cv2.line(A,(int(X*S),int(Y*S)),(int((X+np.cos(a)*L)*S),int((Y+np.sin(a)*L)*S)),1.,1,cv2.LINE_AA)
save('cord.webp',img,A,86)

# ── music scroll: worn dowel, and the little roll it makes when wound up ──
def lay(w,h,r): yy=np.arange(h)[:,None].astype(np.float32);v=(yy-h/2+.5)/(r);return np.clip(v,-1,1)*np.ones((1,w),np.float32)
w,h=560,44;rad=np.interp(np.arange(w),[0,3,14,22,26,32,w-33,w-27,w-23,w-15,w-4,w-1],[9,16,20,19,12,13,13,12,19,20,16,9]).astype(np.float32);v=lay(w,h,1)*0+(np.arange(h)[:,None]-h/2+.5)/rad[None,:]
n=np.sqrt(np.clip(1-np.clip(v,-1,1)**2,0,1));d=np.clip(.75*n-.5*v,0,1);gr=noise(w,h,160,7,4);lac=sig(noise(w,h,60,30,4)*2.2+1.1)
c=mix(np.ones((h,w,3),np.float32)*C('6a4424')*(1+.16*gr)[...,None],C('2a0d0a'),lac)*(.16+1.15*d)[...,None]+(d**20*.3*lac)[...,None]*C('ffe9cf');save('dowel.webp',c,np.clip((1-np.abs(v))*rad+.5,0,1),90)
w,h=520,64;t=cv2.resize(paper(w*2,900,True)[200:200+int(h*2.6)],(w,h),interpolation=cv2.INTER_AREA);t=mix(t,C('6b4a2a'),np.full((h,w),.3,np.float32));v=lay(w,h,h/2);n=np.sqrt(np.clip(1-v*v,0,1));lines=1-.35*np.exp(-((v-.38-.03*noise(w,h,200,40,3))/.03)**2)
t*=((.2+1.0*np.clip(.8*n-.42*v,0,1))*lines)[...,None];save('wound.webp',t,None,82)
