import numpy as np, json
from PIL import Image
from scipy import ndimage as nd
lab=np.load('lab.npy'); B=np.load('bnd.npy')
keys=['R2','R3','R4','C1','C2','C3','C4','C5','C6','I1','I2','I3','P1','P2','P3','P3g','S1','S2','S3','U1']
# boundary dots themselves (S1-coloured) -> treat as unclassified
red=lab==17; op=nd.binary_opening(red,structure=np.ones((5,5))); lab=lab.copy(); lab[red & ~op]=0
u=lab==20; ub=nd.binary_opening(u,structure=np.ones((9,9))); lab[u&~ub]=0
m=lab>0
dist,(iy,ix)=nd.distance_transform_edt(~m,return_indices=True)
f=lab[iy,ix]; f[dist>3]=0
R1=21
gap=B&(f==0)
blob=nd.binary_opening(gap,structure=np.ones((15,15)))
blob=nd.binary_dilation(blob,iterations=3)&gap
f[blob]=R1
f[gap&~blob]=22
lb,n=nd.label(f==R1)
for i in range(1,n+1):
  c=lb==i; ring=nd.binary_dilation(c,iterations=3)&~c
  if ring.sum() and ((f[ring]==15)|(f[ring]==16)).mean()>0.35: f[c]=23
# roads: thin unclassified-filled lines were absorbed; fine
px=7.62**2/1e6
tot=B.sum()*px
res={}
for i,k in enumerate(keys+['R1','RD','IS']):
  a=((f==i+1)&B).sum()*px; res[k]=round(a,2)
res['P3']=res.pop('P3')+0; 
res['P3']=round(res['P3']+res.pop('P3g'),2)
print(round(tot,2),res, round(sum(res.values()),2))
np.save('zones.npy',np.where(B|(f==15),f,0).astype(np.uint8))
json.dump({'total':round(tot,2),'area':res},open('zone_areas.json','w'),indent=1)
