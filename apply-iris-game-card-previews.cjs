const fs=require('node:fs'), os=require('node:os'), path=require('node:path');
const file='app/games/page.tsx';
const original=fs.readFileSync(file,'utf8');
let next=original;
for(const [slug,component] of [['stairs','StairsPreview'],['minesweeper','SleepPreview'],['doku','DokuPreview']]){
 const anchor=`<Link href="/games/${slug}"`;
 const start=next.indexOf(anchor);
 if(start<0||next.indexOf(anchor,start+anchor.length)>=0) throw Error('게임 카드 확인 필요: '+slug);
 const openEnd=next.indexOf('>',start)+1;
 const end=next.indexOf('</Link>',openEnd);
 const body=next.indexOf('<div className="p-5">',openEnd);
 if(openEnd<=0||end<0||body<0||body>end)throw Error('카드 구조 확인 필요: '+slug);
 next=next.slice(0,openEnd)+`<${component}/>`+next.slice(body);
}
const imp="import { StairsPreview, SleepPreview, DokuPreview } from './GameCardPreviews';";
if(!next.includes(imp))next=imp+'\n'+next;
if(next===original){console.log('이미 적용되어 있습니다.');process.exit(0);}
const backup=fs.mkdtempSync(path.join(os.tmpdir(),'iris-game-card-preview-'));
fs.writeFileSync(path.join(backup,'page.tsx'),original);
fs.writeFileSync(file,next);
console.log('게임 카드 3종 수정 완료. 백업:',backup);
