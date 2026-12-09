const fs = require('node:fs');
const path = require('node:path');
const file = path.resolve('app/patch-notes/page.tsx');
const release = {
  version: '1.5.0',
  title: 'IRIS 퍼즐 게임 업데이트',
  date: '2026.12.10',
  intro: '이리스 멤버들과 함께 즐길 수 있는 두 가지 새로운 퍼즐 게임이 추가되었습니다!',
  groups: [
    {title:'IRIS 꿀잠 지키기 (지뢰찾기)',items:['잠든 이리스 멤버들을 깨우지 않고 안전한 칸을 찾아가는 지뢰찾기 게임','멤버별 신규 수면 도트 이미지 적용','초급·중급·고급 3가지 난이도 및 난이도별 클리어 시간 리더보드 지원']},
    {title:'IRIS DOKU (이리스도쿠)',items:['가로줄·세로줄·구역의 규칙에 맞게 멤버를 배치하는 논리 퍼즐 게임','멤버별 신규 SD 얼굴 도트 이미지 및 균등 등장 시스템 적용','입문부터 마스터까지 6가지 난이도, 총 480개의 기본 퍼즐 제공','모든 난이도에서 초기 배치 없이 플레이 가능','자동 X 표시, 실행 취소 및 난이도별 클리어 시간 리더보드 지원']},
    {title:'기존 게임 개선',items:['핀볼 당첨 방식에 첫 번째, 마지막, 특정 순위 및 복수 순위 지정 추가','수박게임·2048·메모리·컬러타일·슬라이딩 퍼즐의 도트 캐릭터 활용 확대','컬러타일 격자 표시 및 일부 게임 카드 디자인 개선','신규 게임 통합 리더보드 연동']}
  ]
};
let source=fs.readFileSync(file,'utf8');
const anchor=/\bconst\s+releases\s*=\s*\[/;
const hit=anchor.exec(source);
if(!hit) throw new Error('기존 releases 배열을 찾을 수 없습니다. 파일은 변경하지 않았습니다.');
const start=hit.index+hit[0].length;
// Find top-level object spans without interpreting braces inside quoted strings or comments.
function objectEnd(s,i){let depth=0,q='',esc=false;for(let j=i;j<s.length;j++){const c=s[j];if(q){if(esc)esc=false;else if(c==='\\')esc=true;else if(c===q)q='';continue;}if(c==='"'||c==="'"||c==='`'){q=c;continue;}if(c==='{')depth++;else if(c==='}'&&--depth===0)return j+1;}throw new Error('항목의 끝을 찾지 못했습니다.');}
let cursor=start, spans=[];
while(cursor<source.length){while(/[\s,]/.test(source[cursor]||''))cursor++;if(source[cursor]===']')break;if(source[cursor]!=='{')throw new Error('예상과 다른 배열 구조입니다. 파일은 변경하지 않았습니다.');const end=objectEnd(source,cursor);spans.push([cursor,end]);cursor=end;}
const old=spans.filter(([a,b])=>/\b["']?version["']?\s*:\s*["']1\.5\.0["']/.test(source.slice(a,b)));
if(old.length>1)throw new Error('v1.5.0 중복 항목을 먼저 확인해주세요.');
if(old.length){let [a,b]=old[0];while(/\s/.test(source[b]||''))b++;if(source[b]===',')b++;else {while(a>start&&/\s/.test(source[a-1]))a--;if(source[a-1]===',')a--; }source=source.slice(0,a)+source.slice(b);}
const entry='\n '+JSON.stringify(release,null,2)+ (spans.length>old.length?',':'')+'\n';
source=source.slice(0,start)+entry+source.slice(start);
fs.writeFileSync(file,source,'utf8');
console.log('v1.5.0 패치노트 적용 완료. 기존 다른 버전 유지.');
