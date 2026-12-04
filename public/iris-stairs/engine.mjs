export const members=['ira','sangchu','seon','rubit','sebek'];
export const MAX=100000;
export function nextStep(x,dir,random=Math.random){const d=x>=3?-1:x<=-3?1:random()<.30?-dir:dir;return {x:x+d,dir:d};}
export function drain(score){return Math.min(65,16+score*.075);}
export function advance(state,turn,target){const dir=turn?-state.dir:state.dir;if(dir!==target.dir)return {...state,dead:true,dir};return {dir,score:state.score+1,energy:Math.min(100,state.energy+7),dead:false};}
