import numpy as np
from scipy.optimize import milp, Bounds, LinearConstraint
import sys
n,k=map(int,sys.argv[1:3]);rng=np.random.default_rng(39182+n);N=n*n
A=[];lo=[];hi=[]
def add(ids,l,h):
 v=np.zeros(N);v[ids]=1;A.append(v);lo.append(l);hi.append(h)
for i in range(n):
 add(list(range(i*n,(i+1)*n)),k,k);add(list(range(i,N,n)),k,k)
for r in range(n-1):
 for c in range(n-1):add([r*n+c,r*n+c+1,(r+1)*n+c,(r+1)*n+c+1],0,1)
with open(f'seed{n}.txt','w') as f:
 for j in range(5):
  res=milp(rng.random(N),integrality=np.ones(N),bounds=Bounds(0,1),constraints=LinearConstraint(np.array(A),lo,hi),options={'time_limit':3})
  if res.x is None:continue
  s=(res.x>.5).astype(int);assert sum(s)==n*k
  f.write(' '.join(str(i//n) for i in range(N))+'\n'+' '.join(map(str,s))+'\n');f.flush()
