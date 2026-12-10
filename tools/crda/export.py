import numpy as np, json
from PIL import Image
from scipy import ndimage as nd
z=np.load('zones.npy'); B=np.load('bnd.npy')
edge=B & ~nd.binary_erosion(B,iterations=3)
z=z.copy(); z[edge]=24
ys,xs=np.nonzero(z); pad=20
y0,y1,x0,x1=max(ys.min()-pad,0),ys.max()+pad,max(xs.min()-pad,0),xs.max()+pad
# clip west river tail a bit: keep all
z=z[y0:y1,x0:x1]
z=z[::2,::2]  # 15.24 m per px
hexs=['000000','f6e58d','f2c86b','e39a2d','7fb4ff','5aa6e6','5bbcf5','2f8ef0','1f6fd1','1554a8','f0a8f0','e277cf','a45be0','2f8f5b','4fcf7a','3f87b8','5f7f3a','ef4b3f','f78f86','cfae95','9a9aa6','8a7360','3a4049','6b6250','ff7a52']
pal=[]
for h in hexs: pal+= [int(h[i:i+2],16) for i in (0,2,4)]
im=Image.fromarray(z.astype(np.uint8),'P'); im.putpalette(pal+[0]*(768-len(pal)))
im.info['transparency']=0
im.save('/home/claude/geo/web/img/amaravati-plan.png',optimize=True,transparency=0)
print(z.shape, 'm/px', 7.62*2, 'crop', (y0,x0))
json.dump({'w':z.shape[1],'h':z.shape[0],'mpp':15.24,'crop':[int(y0),int(x0)],'hex':hexs},open('export_meta.json','w'))
# locate centers for labels
def cen(mask):
  y,x=np.nonzero(mask); return int(x.mean()),int(y.mean())
lb,n=nd.label(z==17); s=nd.sum(z==17,lb,range(1,n+1)); 
print('S1 big comps',sorted(s)[-4:]); 
big=np.isin(lb,[i+1 for i,v in enumerate(s) if v>1000]); print('govt centre',cen(big))
