const fs=require('node:fs');
const layout='app/layout.tsx',home='app/page.tsx';
for(const p of [layout,home])if(!fs.existsSync(p))throw Error('IRIS 프로젝트 루트에서 실행하세요: '+p);
let l=fs.readFileSync(layout,'utf8'),h=fs.readFileSync(home,'utf8');
if(!l.includes('<IrisInquiryLink')){
 if(!l.includes('<IrisVisitTracker />'))throw Error('layout.tsx에서 IrisVisitTracker를 찾지 못했습니다.');
 l='import IrisInquiryLink from "./components/IrisInquiryLink";\n'+l.replace('<IrisVisitTracker />','<IrisInquiryLink />\n        <IrisVisitTracker />');
}
if(!h.includes('<IrisHomeInquiry')){
 const footer=/<footer\b/;
 if(!footer.test(h))throw Error('HOME에서 footer를 찾지 못했습니다. 기존 app/page.tsx를 확인하세요.');
 h='import IrisHomeInquiry from "./components/IrisHomeInquiry";\n'+h.replace(footer,'<IrisHomeInquiry />\n      <footer');
 // preserve client directive if present
 h=h.replace(/^(import IrisHomeInquiry[^\n]*\n)(\s*["']use client["'];?)/,'$2\n$1');
}
fs.writeFileSync(layout,l,'utf8');fs.writeFileSync(home,h,'utf8');console.log('HOME 문의 섹션 및 전체 공개 페이지 문의 링크 연결 완료');
