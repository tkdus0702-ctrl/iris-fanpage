export const ROWS=15,COLS=25,TOTAL=200,TYPES=10;
const dirs=[[-1,0],[1,0],[0,-1],[0,1]];
export function match(board,r,c){if(board[r]?.[c]!==0)return [];const found=[];for(const [dy,dx] of dirs){let y=r+dy,x=c+dx;while(y>=0&&y<board.length&&x>=0&&x<board[0].length){if(board[y][x]){found.push([y,x,board[y][x]]);break}y+=dy;x+=dx}}return found.filter(a=>found.filter(b=>b[2]===a[2]).length>=2)}
export function generate(random=Math.random){
 const pick=a=>a[Math.floor(random()*a.length)];
 for(let attempt=0;attempt<20;attempt++){
  const b=Array.from({length:ROWS},()=>Array(COLS).fill(0)),solution=[];
  for(let n=0;n<TOTAL/2;n++){
   const candidates=[];
   for(let r=0;r<ROWS;r++)for(let c=0;c<COLS;c++)if(!b[r][c]){
    const rays=dirs.map(([dy,dx])=>{const cells=[];let y=r+dy,x=c+dx;while(y>=0&&y<ROWS&&x>=0&&x<COLS&&!b[y][x]){cells.push([y,x]);y+=dy;x+=dx}return {cells,visible:b[y]?.[x]||0}});
    const pairs=[];for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(rays[i].cells.length&&rays[j].cells.length){const rest=rays.filter((_,k)=>k!==i&&k!==j);if(!rest[0].visible||rest[0].visible!==rest[1].visible)pairs.push([rays[i],rays[j]]);}if(pairs.length)candidates.push({r,c,rays,pairs});
   }
   if(!candidates.length)break;
   const {r,c,rays,pairs}=pick(candidates),[a,d]=pick(pairs);
   const colors=Array.from({length:TYPES},(_,i)=>i+1).filter(v=>!rays.some(x=>x.visible===v));
   const color=pick(colors),[y,x]=pick(a.cells),[v,w]=pick(d.cells);b[y][x]=b[v][w]=color;solution.unshift([r,c]);
  }
  if(solution.length!==TOTAL/2)continue;
  const copy=b.map(row=>row.slice());let valid=true;for(const [r,c] of solution){const hits=match(copy,r,c);if(hits.length!==2){valid=false;break}for(const [y,x] of hits)copy[y][x]=0;}
  if(valid&&!copy.flat().some(Boolean))return b;
 }
 throw Error('보드 생성 실패');
}
export function hasMove(b){return b.some((row,r)=>row.some((v,c)=>v===0&&match(b,r,c).length>0))}
