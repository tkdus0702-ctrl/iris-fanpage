export const stages=[[2,2,3,30],[3,2,4,30],[4,2,5,40],[4,3,6,50],[4,4,7,60],[5,4,8,70],[6,4,9,80],[6,5,10,90],[6,6,11,100],[8,6,12,120]];
export function shuffle(a,rng=Math.random){a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.floor(rng()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a;}
export function deck(stage,rng=Math.random){
  const [c,r]=stages[stage-1], pairCount=c*r/2;
  // Five member groups plus the IRIS family (logo and group photo).
  const pools=Array.from({length:6},(_,i)=>shuffle(i===5?[20,21,22,23]:[i,i+5,i+10,i+15],rng));
  const ids=[];
  while(ids.length<pairCount){
    const available=shuffle(pools.filter(pool=>pool.length>0),rng);
    if(!available.length)throw new Error('Not enough distinct card types');
    for(const pool of available){if(ids.length===pairCount)break;ids.push(pool.pop());}
  }
  return shuffle([...ids,...ids],rng);
}
export const pairScore=combo=>100+20*Math.min(10,Math.max(0,combo-1));
export function bonus(stage,remaining,misses){return {clear:stage*200,time:Math.floor(Math.max(0,Math.min(stages[stage-1][3],remaining)))*10,perfect:misses===0?stage*100:0};}
