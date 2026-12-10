import numpy as np
from PIL import Image
from scipy import ndimage as nd
lab=np.load('lab.npy')
keys=['R2','R3','R4','C1','C2','C3','C4','C5','C6','I1','I2','I3','P1','P2','P3','P3g','S1','S2','S3','U1']
# remove speckle: classes with tiny components
# fill unclassified (0) by nearest classified pixel, but only where gap is thin (parcel lines)
mask=lab>0
dist,(iy,ix)=nd.distance_transform_edt(~mask,return_indices=True)
filled=lab[iy,ix]
filled[dist>3]=0
# urban mask: everything classified except river/outside greens near river; build city via closing + fill holes
urban=np.isin(filled,[i+1 for i,k in enumerate(keys) if k not in ('P3',)])
urb=nd.binary_closing(urban,structure=np.ones((9,9)),iterations=2)
lbl,n=nd.label(urb); sizes=nd.sum(urb,lbl,range(1,n+1)); big=np.argmax(sizes)+1
city=nd.binary_fill_holes(lbl==big)
np.save('city.npy',city)
R1=len(keys)+1
out=filled.copy()
out[city & (out==0)]=R1
# majority filter to smooth remaining noise
from scipy.ndimage import generic_filter
np.save('lab_clean.npy',out)
print('city px',city.sum(),'R1 px',(out==R1).sum())
cols={'R1':(120,110,95)}
