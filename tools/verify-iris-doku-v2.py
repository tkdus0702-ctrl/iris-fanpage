import itertools,json
from pathlib import Path
levels={'intro':(5,1,100),'easy':(6,1,100),'normal':(8,1,100),'hard':(10,2,100),'expert':(12,2,50),'master':(14,3,30)}
def canonical(n,reg):
 out=[]
 for t in range(8):
  labels={};a=[]
  for i in range(n*n):
   r,c=divmod(i,n)
   if t&4:c=n-1-c
   for _ in range(t&3):r,c=c,n-1-r
   x=reg[r*n+c];a.append(labels.setdefault(x,len(labels)))
  out.append(tuple(a))
 return min(out)
def verify(n,k,reg):
 N=n*n;near=[{j for j in range(N) if j!=i and abs(i//n-j//n)<=1 and abs(i%n-j%n)<=1} for i in range(N)]
 assert len(reg)==N and set(reg)==set(range(n))
 groups=[set(range(r*n,(r+1)*n)) for r in range(n)]+[set(range(c,N,n)) for c in range(n)]+[{i for i in range(N) if reg[i]==g} for g in range(n)]
 for g in groups[2*n:]:
  q=[next(iter(g))];seen=set(q)
  for i in q:
   for j in (near[i]&g)-seen:
    if abs(i//n-j//n)+abs(i%n-j%n)==1:q.append(j);seen.add(j)
  assert seen==g
 yes=set();no=set()
 while len(yes)+len(no)<N:
  before=(len(yes),len(no))
  for g in groups:
   assert not yes&no
   rem=g-yes-no;need=k-len(g&yes);assert 0<=need<=len(rem)
   opts=[set(c) for c in itertools.combinations(rem,need) if all(y not in near[x] for x,y in itertools.combinations(c,2))];assert opts
   always=set.intersection(*opts);sometimes=set.union(*opts)
   yes|=always;no|=rem-sometimes
   no|=set.intersection(*(set.union(set(),*(near[i] for i in o)) for o in opts))
   for h in groups:
    if sometimes<=h and k-len(h&yes)==need-len(always):no|=h-sometimes-yes
   assert not yes&no
  if before==(len(yes),len(no)):return None
 assert all(len(g&yes)==k for g in groups) and all(not near[i]&yes for i in yes)
 return tuple(sorted(yes))
if __name__=='__main__':
 pool=json.loads((Path(__file__).resolve().parent.parent/'public/iris-doku/puzzles.json').read_text())
 for name,(n,k,target) in levels.items():
  seen=set();sols=set()
  assert len(pool[name])==target
  for item in pool[name]:
   assert item['clues']==[]
   key=canonical(n,item['regions']);assert key not in seen;seen.add(key)
   sol=verify(n,k,item['regions']);assert sol is not None;sols.add(sol)
  print(name,len(seen),'verified; distinct answer layouts:',len(sols))
