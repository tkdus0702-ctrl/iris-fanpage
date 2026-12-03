export const N=8, TYPES=5;
export const rand=(rng=Math.random)=>Math.floor(rng()*TYPES);
export function matches(b){const out=new Set();for(let r=0;r<N;r++)for(let c=0;c<N;c++){const i=r*N+c,v=b[i];if(v<0)continue;if(c===0||b[i-1]!==v){let k=c+1;while(k<N&&b[r*N+k]===v)k++;if(k-c>=3)for(let j=c;j<k;j++)out.add(r*N+j);}if(r===0||b[i-N]!==v){let k=r+1;while(k<N&&b[k*N+c]===v)k++;if(k-r>=3)for(let j=r;j<k;j++)out.add(j*N+c);}}return [...out];}
export function adjacent(a,b){return Number.isInteger(a)&&Number.isInteger(b)&&a>=0&&b>=0&&a<64&&b<64&&Math.abs(Math.floor(a/N)-Math.floor(b/N))+Math.abs(a%N-b%N)===1;}
export function swap(b,a,c){const n=b.slice();[n[a],n[c]]=[n[c],n[a]];return n;}
export function legal(b){for(let a=0;a<64;a++)for(const c of [a+1,a+N])if(adjacent(a,c)&&b[a]!==b[c]&&matches(swap(b,a,c)).length)return [a,c];return null;}
export function fresh(rng=Math.random){for(let tries=0;tries<1000;tries++){const b=[];for(let i=0;i<64;i++){const choices=[0,1,2,3,4].filter(v=>!(i%N>=2&&b[i-1]===v&&b[i-2]===v)&&!(i>=2*N&&b[i-N]===v&&b[i-2*N]===v));b.push(choices[Math.floor(rng()*choices.length)]);}if(legal(b))return b;}throw Error('Unable to create board');}
export function collapse(b,removed,rng=Math.random){const n=b.slice();for(const i of removed)n[i]=-1;for(let c=0;c<N;c++){let w=N-1;for(let r=N-1;r>=0;r--)if(n[r*N+c]>=0)n[w--*N+c]=n[r*N+c];while(w>=0)n[w--*N+c]=rand(rng);}return n;}
export const points=(count,chain)=>count*100*Math.min(chain,5)+Math.max(0,count-3)*50;
export const target=s=>2500+1500*(s-1);
export const duration=s=>Math.max(45,90-(s-1)*5);
