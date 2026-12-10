import numpy as np, json, struct
z=np.load('zones.npy'); B=np.load('bnd.npy')
meta=json.load(open('export_meta.json')); y0,x0=meta['crop']
z=z[y0:, x0:]; B=B[y0:, x0:]
H,W=meta['h']*2, meta['w']*2
z=z[:H,:W]; B=B[:H,:W]
C=8  # cell in native px (7.62m) => 61 m
rng=np.random.RandomState(7)
# class -> (minH, maxH) metres, footprint fraction range
spec={2:(14,48,.55,.8),1:(8,14,.45,.6),3:(55,130,.4,.6),21:(5,12,.5,.8),
 4:(25,70,.55,.8),5:(18,45,.6,.85),6:(12,30,.55,.8),7:(40,100,.5,.75),8:(70,160,.45,.7),9:(110,240,.4,.65),
 10:(15,35,.5,.75),11:(10,18,.7,.9),12:(10,22,.6,.85),17:(18,40,.5,.75),18:(15,40,.45,.7),19:(15,60,.5,.8),20:(8,16,.5,.8)}
out=[]
for cy in range(0,H-C,C):
  for cx in range(0,W-C,C):
    if not B[cy+C//2,cx+C//2]: continue
    blk=z[cy:cy+C,cx:cx+C].ravel()
    k=np.bincount(blk,minlength=25).argmax()
    if k not in spec: continue
    lo,hi,f0,f1=spec[k]
    r=rng.rand()
    h=lo+(hi-lo)*(r**1.8)
    if k in (9,8,3) and rng.rand()<0.12: h*=1.5
    f=f0+(f1-f0)*rng.rand()
    # world units: export px (15.24 m); cell centre in export px
    out.append((int((cx+C/2)/2*10), int((cy+C/2)/2*10), k, min(255,int(h/2)), int(f*100)))
print(len(out))
buf=b''.join(struct.pack('<HHBBB',*o) for o in out)
open('/home/claude/geo/web/data/amaravati-3d.bin','wb').write(buf)
print(len(buf))
