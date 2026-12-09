export function resolveRanks(mode, raw, count){
 if(!Number.isInteger(count)||count<1||count>100)throw new Error('참가자 수는 1~100명이어야 합니다.');
 if(mode==='first')return [1];
 if(mode==='last')return [count];
 if(!['rank','multi'].includes(mode))throw new Error('당첨 방식을 선택해 주세요.');
 const value=String(raw).trim();
 const parts=mode==='rank'?[value]:value.split(/[,，\s]+/);
 if(!parts.length||parts.some(x=>!/^\d+$/.test(x)||Number(x)<1||Number(x)>count))throw new Error(`당첨 순위는 1~${count} 사이의 정수로 입력해 주세요.`);
 return [...new Set(parts.map(Number))].sort((a,b)=>a-b);
}
export const selectedResults=(results,ranks)=>ranks.filter(r=>r<=results.length).map(r=>({rank:r,ball:results[r-1]}));
export const winnersReady=(results,ranks)=>ranks.length>0&&results.length>=Math.max(...ranks);
