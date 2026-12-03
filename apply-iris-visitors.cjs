const fs=require('node:fs');
const file='app/layout.tsx';
let s=fs.readFileSync(file,'utf8');
if(s.includes('<IrisVisitTracker')){console.log('Already applied.');process.exit(0);}
if((s.match(/\{children\}/g)||[]).length!==1)throw Error('layout.tsx: expected exactly one {children}; no changes made.');
fs.copyFileSync(file,file+'.visitors.bak');
s='import IrisVisitTracker from "./components/IrisVisitTracker";\n'+s.replace('{children}','{children}\n        <IrisVisitTracker />');
fs.writeFileSync(file,s);console.log('Done.');
