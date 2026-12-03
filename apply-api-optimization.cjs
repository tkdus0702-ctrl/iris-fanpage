const fs = require('node:fs');
const patches = [{"path": "app/api/statistics/route.ts", "replacements": [["export async function GET(req:Request){try{const source=new URL(req.url).searchParams.get('source');if(source==='youtube')return NextResponse.json(await youtube());if(source&&stations.includes(source))return NextResponse.json(await vod(source));return NextResponse.json({error:'잘못된 조회 대상'},{status:400});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'조회 실패'},{status:502});}}", "// 공개 통계만 CDN에서 공유합니다. 누락된 결과와 오류는 저장하지 않습니다.\nfunction statisticsReply(data: unknown, complete: boolean) {\n  return NextResponse.json(data, {\n    headers: {\n      'Cache-Control': complete\n        ? 'public, max-age=0, s-maxage=300, stale-while-revalidate=60'\n        : 'no-store',\n    },\n  });\n}\n\nexport async function GET(req: Request) {\n  try {\n    const source = new URL(req.url).searchParams.get('source');\n    if (source === 'youtube') {\n      const data = await youtube();\n      return statisticsReply(data, !data.viewsPartial);\n    }\n    if (source && stations.includes(source)) {\n      const data = await vod(source);\n      return statisticsReply(data, !data.partial && data.skipped === 0);\n    }\n    return NextResponse.json({error:'잘못된 조회 대상'}, {\n      status:400, headers:{'Cache-Control':'no-store'},\n    });\n  } catch (e) {\n    return NextResponse.json({error:e instanceof Error ? e.message : '조회 실패'}, {\n      status:502, headers:{'Cache-Control':'no-store'},\n    });\n  }\n}\n", 1]]}, {"path": "app/components/IrisHomeExtras.tsx", "replacements": [["const load=async()=>{if(busy)return;busy=true;", "const load=async()=>{if(!active||busy||document.visibilityState!=='visible')return;busy=true;", 2], ["void load();const timer=setInterval(load,60000);return()=>{active=false;clearInterval(timer)}", "void load();const timer=setInterval(load,60000);document.addEventListener('visibilitychange',load);return()=>{active=false;clearInterval(timer);document.removeEventListener('visibilitychange',load)}", 2]]}];
const changes = [];
for (const {path, replacements} of patches) {
  const original = fs.readFileSync(path, 'utf8');
  let updated = original.replace(/\r\n/g, '\n');
  for (const [before, after, expected] of replacements) {
    if (updated.split(after).length - 1 === expected) continue;
    const count = updated.split(before).length - 1;
    if (count !== expected) throw new Error(`${path}: expected ${expected} matches, found ${count}. No files changed.`);
    updated = updated.split(before).join(after);
  }
  if (original.replace(/\r\n/g, '\n') !== updated) changes.push({path,original,updated});
}
for (const {path,original,updated} of changes) {
  fs.writeFileSync(path + '.api-opt.bak', original, {flag:'wx'});
  fs.writeFileSync(path, updated);
  console.log('Updated:', path);
}
console.log(changes.length ? 'Done.' : 'Already applied.');
