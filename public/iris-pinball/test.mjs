import {createRace,step,maps} from './physics.mjs';
for(const map of maps){for(const n of [5,30,100]){const s=createRace(Array.from({length:n},(_,i)=>'P'+i),map.id);for(let i=0;i<120*180&&s.results.length<n;i++)step(s);console.log(map.id,n,s.results.length,s.time.toFixed(1));if(s.results.length!==n)process.exitCode=1;}}
