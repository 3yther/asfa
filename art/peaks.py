# gcc -O3 -march=native -ffast-math -fopenmp art/mountains.c -o /tmp/mt -lm && /tmp/mt /tmp/mt.raw && python3 art/peaks.py
import numpy as np,cv2
a=np.fromfile('/tmp/mt.raw',np.float32).reshape(1320,8192,4).copy();al=a[...,3]
# carry colours a little past the outline so edges never pick up black
m=al>0;d=a[...,:3]*m[...,None];k=cv2.blur(d,(1,25));n=cv2.blur(m.astype(np.float32),(1,25));fill=k/np.maximum(n,1e-4)[...,None];d=np.where(m[...,None],d,np.where(n[...,None]>0,fill,0))
s=cv2.resize(d,(4096,660),interpolation=cv2.INTER_AREA);o=cv2.resize(al,(4096,660),interpolation=cv2.INTER_AREA)
q=lambda x:(np.clip(x,0,1)*255+.5).astype(np.uint8)
cv2.imwrite('web/dist/peaks.webp',q(s)[...,::-1],[cv2.IMWRITE_WEBP_QUALITY,93]);g=q(o);cv2.imwrite('web/dist/outline.webp',np.dstack([g]*3),[cv2.IMWRITE_WEBP_QUALITY,96])
