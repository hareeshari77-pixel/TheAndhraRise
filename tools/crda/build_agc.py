import numpy as np, json
from PIL import Image
from scipy import ndimage as nd
f=np.load('agc_lab.npy'); x0,y0=588,180
keys=['SR2','SR4','SC1a','SC1b','SP1','SP2','SP3','SS1','SS2a','SS2b','SS2c','SS3','SU1']
K={k:i+1 for i,k in enumerate(keys)}
S=0.1894; AX,AY=745.0,553.0; RX,RY=768.8,1367.7
def T(x,y): return [round(AX+(x+x0-RX)*S,2), round(AY+(y+y0-RY)*S,2)]
# texture (display colours) - same palette as 2016 classes where possible
hexes={'SR2':'f6e58d','SR4':'e39a2d','SC1a':'2f8ef0','SC1b':'7fb4ff','SP1':'2f8f5b','SP2':'4fcf7a','SP3':'3f87b8','SS1':'ef4b3f','SS2a':'f78f86','SS2b':'b26bd6','SS2c':'c9f29a','SS3':'cf7a5a','SU1':'3a4049'}
rgba=np.zeros(f.shape+(4,),np.uint8)
for k,i in K.items():
  h=hexes[k]; rgba[f==i]=(int(h[0:2],16),int(h[2:4],16),int(h[4:6],16),255)
Image.fromarray(rgba).save('/home/claude/geo/web/img/amaravati-agc.png',optimize=True)
c0=T(0,0); c1=T(f.shape[1],f.shape[0])
rng=np.random.RandomState(3)
blds=[]  # x,y (export px), w,d (m), h (m), kind
hero_comps=set()
lb_all={}
def parcels(cls,minpx=300):
  m=nd.binary_opening(f==K[cls],structure=np.ones((3,3)))
  lb,n=nd.label(m); out=[]
  for j in range(1,n+1):
    ys,xs=np.nonzero(lb==j)
    if len(xs)<minpx: continue
    out.append((lb==j,xs.min(),xs.max(),ys.min(),ys.max(),len(xs)))
  return out
MP=2.886
spec={'SR4':(23,9,(40,44),'housing'),'SR2':(12,5,(8,10),'bungalow'),'SC1a':(20,10,(45,130),'planned'),'SC1b':(20,10,(35,90),'planned'),
      'SS1':(24,13,(28,60),'planned'),'SS2a':(22,12,(18,36),'planned'),'SS2b':(22,12,(15,30),'planned'),'SS2c':(22,12,(18,36),'planned'),'SS3':(22,12,(15,30),'planned')}
# exclusions: assembly square & high court parcel & tower strip (E-06) near given centres
excl=[(768,1365,140),(644,1706,0),(917,1456,0)]
def excluded(mask,xmn,xmx,ymn,ymx):
  cx=(xmn+xmx)/2+x0; cy=(ymn+ymx)/2+y0
  if abs(cx-768)<80 and abs(cy-1368)<80: return True
  if xmn+x0<=644<=xmx+x0 and ymn+y0<=1706<=ymx+y0: return True
  if xmn+x0<=917<=xmx+x0 and ymn+y0<=1456<=ymx+y0: return True
  return False
for cls,(sp,fp,(h0,h1),kind) in spec.items():
  for mask,xmn,xmx,ymn,ymx,npx in parcels(cls):
    if excluded(mask,xmn,xmx,ymn,ymx): continue
    for yy in range(ymn+sp//2, ymx, sp):
      for xx in range(xmn+sp//2, xmx, sp):
        y_lo,y_hi,x_lo,x_hi=yy-fp//2,yy+fp//2,xx-fp//2,xx+fp//2
        if y_lo<0 or x_lo<0 or y_hi>=f.shape[0] or x_hi>=f.shape[1]: continue
        if not mask[y_lo:y_hi+1,x_lo:x_hi+1].all(): continue
        h=h0+(h1-h0)*rng.rand()**1.5
        p=T(xx,yy); blds.append([p[0],p[1],round(fp*MP,1),round(fp*MP*(0.8+0.4*rng.rand()),1),round(h,1),kind])
print(len(blds), {k:sum(1 for b in blds if b[5]==k) for k in ('housing','bungalow','planned')})
json.dump({'tex':[c0,c1],'b':blds,'tf':{'S':S,'AX':AX,'AY':AY,'RX':RX,'RY':RY,'x0':x0,'y0':y0},
  'assembly':T(768.8-x0,1367.7-y0),'hc':T(644-x0,1706-y0),'towers':[T(917-x0,yy-y0) for yy in (1400,1440,1480,1520)],'gad':T(905-x0,1562-y0)},
  open('/home/claude/geo/web/data/amaravati-agc.json','w'),separators=(',',':'))
print(c0,c1)
