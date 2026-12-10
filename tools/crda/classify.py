import numpy as np
from PIL import Image
im=np.array(Image.open('dmp100-1.png').convert('RGB')).astype(np.int16)
H,W,_=im.shape; im=im[:, :int(W*0.80)]
C={'R2':(255,255,127),'R3':(255,216,104),'R4':(230,152,0),'C1':(104,172,255),'C2':(78,198,241),'C3':(83,181,255),'C4':(5,148,255),'C5':(0,125,218),'C6':(0,112,192),
'I1':(254,168,255),'I2':(255,115,223),'I3':(169,0,230),'P1':(1,127,63),'P2':(0,205,52),'P3':(151,219,242),'P3g':(76,115,0),'S1':(230,0,0),'S2':(255,127,127),'S3':(215,176,158),'U1':(178,178,178)}
keys=list(C); cols=np.array([C[k] for k in keys])
lab=np.zeros(im.shape[:2],np.uint8)
for r in range(0,im.shape[0],200):
  b=im[r:r+200]; d=((b[:,:,None,:]-cols[None,None])**2).sum(-1)
  lab[r:r+200]=np.where(d.min(-1)<=12**2, d.argmin(-1)+1, 0)
np.save('lab.npy',lab)
cnt=np.bincount(lab.ravel(),minlength=len(keys)+1)
for i,k in enumerate(keys): print(k,cnt[i+1])
print('unclassified',cnt[0], lab.shape)
# preview
pal=np.zeros((len(keys)+1,3),np.uint8); pal[0]=(20,20,20); pal[1:]=cols
Image.fromarray(pal[lab]).resize((lab.shape[1]//3,lab.shape[0]//3),Image.NEAREST).save('cls_prev.png')
