"""Forward-only bounded local deductions. No solution input, guessing or global search.
Each record lists exact source group, candidates, legal options, and newly marked cells.
Cell indices are zero-based row-major; groups 0..n-1 rows, n..2n-1 columns,
2n..3n-1 regions. A solved forward proof establishes existence and uniqueness.
"""
import itertools, math, json, argparse
from pathlib import Path
from collections import Counter
LEVELS={'intro':(5,1),'easy':(6,1),'normal':(8,1),'hard':(10,2),'expert':(12,2),'master':(14,3)}
CAP=20
ROOT=Path(__file__).resolve().parent.parent

def canonical(n,r):
    forms=[]
    for t in range(8):
        labels={}; a=[]
        for i in range(n*n):
            y,x=divmod(i,n)
            if t&4:x=n-1-x
            for _ in range(t&3): y,x=x,n-1-y
            a.append(labels.setdefault(r[y*n+x],len(labels)))
        forms.append(tuple(a))
    return min(forms)

def solve(n,k,regions):
    N=n*n; U=set(range(N)); assert len(regions)==N and set(regions)==set(range(n))
    groups=[set(range(i*n,(i+1)*n)) for i in range(n)]+[set(range(i,N,n)) for i in range(n)]+[{i for i,r in enumerate(regions) if r==j} for j in range(n)]
    near=[{j for j in U if i!=j and abs(i//n-j//n)<=1 and abs(i%n-j%n)<=1} for i in U]
    for g in groups[2*n:]:
        seen={min(g)}; todo=list(seen)
        for i in todo:
            for j in (near[i]&g)-seen:
                if abs(i//n-j//n)+abs(i%n-j%n)==1:seen.add(j);todo.append(j)
        assert seen==g,'disconnected'
    yes=set(); no=set(); steps=[]
    def record(rule,source,a=(),b=(),**kw):
        a=set(a)-yes;b=set(b)-no
        assert not ((yes|a)&(no|b)), 'contradiction'
        if not(a or b):return False
        steps.append(dict(rule=rule,source=source,stars=sorted(a),excluded=sorted(b),**kw));yes.update(a);no.update(b);return True
    def advance():
        for i in sorted(yes):
            if record('adjacent',i,b=near[i]):return True
        # basic quota and subset rules first, no enumeration
        for z,g in enumerate(groups):
            rem=g-yes-no; need=k-len(g&yes)
            assert 0<=need<=len(rem),'quota contradiction'
            if not need and record('quota_full',z,b=rem):return True
            if need and len(rem)==need and record('quota_exact',z,a=rem):return True
            if need:
                for h,other in enumerate(groups):
                    if h!=z and rem<=other and need==k-len(other&yes):
                        if record('contained_quota',z,b=other-yes-rem,target=h,candidates=sorted(rem),need=need):return True
        # Prefer fewer comparisons and smaller groups; never enumerate more than CAP raw combinations.
        order=[]
        for z,g in enumerate(groups):
            rem=g-yes-no;need=k-len(g&yes)
            if need and math.comb(len(rem),need)<=CAP:order.append((math.comb(len(rem),need),z,rem,need))
        for raw,z,rem,need in sorted(order,key=lambda x:(x[0],x[1])):
            opts=[set(c) for c in itertools.combinations(sorted(rem),need) if all(b not in near[a] for a,b in itertools.combinations(c,2))]
            assert opts,'no local option'
            common=set.intersection(*opts); possible=set.union(*opts)
            info=dict(candidates=sorted(rem),need=need,raw_combinations=raw,options=[sorted(o) for o in opts])
            if record('local_options',z,a=common,b=rem-possible,**info):return True
            blocked=set.intersection(*(set().union(*(near[i] for i in o)) for o in opts))
            if record('common_block',z,b=blocked,**info):return True
            for h,other in enumerate(groups):
                if h==z:continue
                m=min(len(o&other) for o in opts)
                if m and m==k-len(other&yes):
                    if record('overlap_quota',z,b=other-yes-possible,target=h,minimum=m,**info):return True
        return False
    while len(yes)+len(no)<N:
        if not advance():return None,steps
    assert all(len(g&yes)==k for g in groups) and all(not near[i]&yes for i in yes)
    return sorted(yes),steps

def main():
    p=argparse.ArgumentParser();p.add_argument('--build',action='store_true');args=p.parse_args()
    path=ROOT/'public/iris-doku/puzzles.json';old=json.loads(path.read_text());out={};proofs={};report={}
    for level,(n,k) in LEVELS.items():
        seen=set();oldkeys={canonical(n,i['regions']) for i in old[level]} if args.build else set()
        items=[{'regions':list(map(int,l.split())),'clues':[]} for l in (ROOT/f'new{n}.txt').read_text().splitlines()] if args.build else old[level]
        out[level]=[];proofs[level]=[];maxraw=0;sols=set();sizes=[];fail=Counter();first=Counter()
        for item in items:
            key=canonical(n,item['regions']);assert not item['clues']
            if key in seen or key in oldkeys:fail['duplicate']+=1;continue
            sol,steps=solve(n,k,item['regions'])
            if sol is None:fail['stalled']+=1;continue
            seen.add(key);sols.add(tuple(sol));sizes.extend(Counter(item['regions']).values());first[steps[0]['rule']]+=1
            maxraw=max(maxraw,max((s.get('raw_combinations',0) for s in steps),default=0))
            out[level].append(item);proofs[level].append({'index':len(out[level])-1,'steps':steps})
        report[level]=dict(accepted=len(out[level]),rejected=dict(fail),max_raw_combinations=maxraw,distinct_solutions=len(sols),region_size_range=[min(sizes),max(sizes)] if sizes else [],first_rules=dict(first))
        print(level,report[level],flush=True)
    assert all(out.values()),'empty difficulty'
    if args.build:path.write_text(json.dumps(out,separators=(',',':'))+'\n')
    else:assert all(len(out[x])==len(old[x]) for x in LEVELS)
    (ROOT/'tools/doku-human-proof.json').write_text(json.dumps(proofs,separators=(',',':'))+'\n')
    (ROOT/'tools/doku-human-report.json').write_text(json.dumps(report,indent=2)+'\n')
if __name__=='__main__':main()
