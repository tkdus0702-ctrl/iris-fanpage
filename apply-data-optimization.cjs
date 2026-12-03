const fs = require('node:fs');
const crypto = require('node:crypto');
const noticeWrapper = `// Cross-instance sync lease; ordinary reads skip a sync already in progress.
export async function syncNotices(force=false) {
  const client = db();
  if (!force) {
    const {data: states, error} = await client.from('iris_notice_sync').select('source_key,checked_at');
    if (error) throw error;
    const checked = new Map((states ?? []).map(s => [s.source_key, Date.parse(s.checked_at)]));
    const keys = [...stations.map(([,s]) => 'soop:'+s), ...menus.map(([,id]) => 'cafe:'+id)];
    if (keys.every(key => Date.now() - (checked.get(key) ?? 0) < 1800000)) return [];
  }
  const token = randomUUID();
  const {data: acquired, error} = await client.rpc('iris_claim_notice_sync', {p_token:token});
  if (error) throw error;
  if (!acquired) return [];
  // Recheck due sources after claiming the lease. On failure, let the lease expire
  // because other parallel source requests may still be running.
  const results = await syncNoticesUnlocked(force);
  const {error: releaseError} = await client.rpc('iris_release_notice_sync', {p_token:token});
  if (releaseError) console.error('Notice sync lease release failed', releaseError.message);
  return results;
}
async function syncNoticesUnlocked(force=false)`;
const patches = [
  ['lib/iris-notices.ts', [
    ["import 'server-only';", "import 'server-only';\nimport {randomUUID} from 'node:crypto';"],
    ['export async function syncNotices(force=false)', noticeWrapper],
  ]],
  ['lib/youtube.ts', [
    ['fetch(url, {next:{revalidate:3600}})', 'fetch(url, {next:{revalidate:3600},signal:AbortSignal.timeout(8000)})'],
    ['const videos: YoutubeVideo[] = [];', 'const videos: YoutubeVideo[] = [];\n  const seenIds = new Set<string>();\n  const seenTokens = new Set<string>();'],
    ['const id = item.contentDetails.videoId;', 'const id = item.contentDetails.videoId;\n      if (!id || seenIds.has(id)) continue;\n      seenIds.add(id);'],
    ['pageToken=page.nextPageToken;', "pageToken=page.nextPageToken;\n    if (pageToken) {\n      if (seenTokens.has(pageToken)) throw new Error('YouTube 페이지 토큰 반복');\n      seenTokens.add(pageToken);\n    }"],
  ]],
  ['app/api/statistics/route.ts', [
    ['fetch(u,{next:{revalidate:3600}})', 'fetch(u,{next:{revalidate:3600},signal:AbortSignal.timeout(8000)})'],
  ]],
];
const changes=[];
for (const [path,replacements] of patches) {
  const original=fs.readFileSync(path,'utf8');
  let updated=original.replace(/\r\n/g,'\n');
  for (const [before,after] of replacements) {
    if (updated.split(after).length-1===1) continue;
    if (updated.split(before).length-1!==1) throw new Error(`${path}: unexpected source; no files changed.`);
    updated=updated.replace(before,()=>after);
  }
  if (updated!==original.replace(/\r\n/g,'\n')) changes.push({path,original,updated});
}
for (const c of changes) {
  const hash=crypto.createHash('sha256').update(c.original).digest('hex').slice(0,12);
  const backup=c.path+'.data-opt.'+hash+'.bak';
  if (!fs.existsSync(backup)) fs.writeFileSync(backup,c.original,{flag:'wx'});
}
for (const c of changes) {fs.writeFileSync(c.path,c.updated);console.log('Updated:',c.path);}
console.log(changes.length?'Done.':'Already applied.');
