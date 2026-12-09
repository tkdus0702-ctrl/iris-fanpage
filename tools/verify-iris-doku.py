import json,itertools,collections
from pathlib import Path
levels={'intro':(5,1),'easy':(6,1),'normal':(8,1),'hard':(10,2),'expert':(12,2),'master':(14,3)}
# Independent monotone deductions: all legal placements of one group, plus overlap quota.
def verify(n,k,reg,clues):
 N=n*n;near=[{j for j in range(N) if j!=i and abs(i//n-j//n)<=1 and abs(i%n-j%n)<=1} for i in range(N)]
 groups=[set(range(r*n,(r+1)*n)) for r in range(n)]+[set(range(c,N,n)) for c in range(n)]+[{i for i in range(N) if reg[i]==g} for g in range(n)]
 assert len(reg)==N and set(reg)==set(range(n))
 for g in groups[2*n:]:
  q=[next(iter(g))];seen=set(q)
  for i in q:
   for j in near[i]&g-seen:
    if abs(i//n-j//n)+abs(i%n-j%n)==1:q.append(j);seen.add(j)
  assert seen==g
 yes=set(clues);no=set.union(set(),*(near[i] for i in yes))
 while len(yes)+len(no)<N:
  before=(len(yes),len(no))
  for g in groups:
   assert not yes&no
   rem=g-yes-no;need=k-len(g&yes);assert 0<=need<=len(rem)
   opts=[set(c) for c in itertools.combinations(rem,need) if all(y not in near[x] for x,y in itertools.combinations(c,2))];assert opts
   always=set.intersection(*opts);sometimes=set.union(*opts)
   yes|=always;no|=rem-sometimes
   no|=set.intersection(*(set.union(set(),*(near[i] for i in o)) for o in opts))
   # Every option has need stars in rem. If another group contains rem and has identical remaining quota, no other cells can be occupied.
   for h in groups:
    if rem<=h and k-len(h&yes)==need-len(always):no|=h-rem-yes
   assert not yes&no
  if before==(len(yes),len(no)):return False
 assert all(len(g&yes)==k for g in groups) and all(not near[i]&yes for i in yes)
 return True
pool=json.loads(Path('public/iris-doku/puzzles.json').read_text())
for name,(n,k) in levels.items():
 for item in pool[name]:assert verify(n,k,item['regions'],item['clues']),name
 print(name,len(pool[name]),'verified')
