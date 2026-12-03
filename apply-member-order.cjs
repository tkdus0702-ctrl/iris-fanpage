// Run from the iris-fanpage project root. Only swaps existing member entries.
const fs = require('node:fs');
const path = require('node:path');
const ts = require('typescript');
const root = process.cwd();
const files = [
  'app/page.tsx',
  'app/wiki/wiki-data.ts',
  'app/covers/page.tsx',
  'app/covers/components/CoverEdit.tsx',
  'app/covers/cover-data.ts',
  'app/notice/page.tsx',
  'app/statistics/page.tsx',
  'app/admin/page.tsx',
  'app/site-settings.ts',
  'app/components/IrisHomeExtras.tsx',
  'app/api/statistics/route.ts',
];
const aliases = new Map([
  ['이라','ira'], ['이라★','ira'], ['ira','ira'], ['star52','ira'],
  ['유상츄','sangchu'], ['sangchu','sangchu'], ['hiyam2411','sangchu'],
  ['세온','seon'], ['seon','seon'], ['seon12','seon'],
  ['루빗','rubit'], ['rubit','rubit'], ['bluerabbit01','rubit'],
  ['류새백','sebek'], ['sebek','sebek'], ['seharug','sebek'],
]);
function identity(node) {
  if (ts.isStringLiteralLike(node)) return aliases.get(node.text);
  if (ts.isObjectLiteralExpression(node)) {
    for (const prop of node.properties) {
      if (!ts.isPropertyAssignment(prop) || !['id','name'].includes(prop.name.getText().replace(/['"]/g,''))) continue;
      const id = identity(prop.initializer); if (id) return id;
    }
  }
  if (ts.isArrayLiteralExpression(node)) {
    for (const v of node.elements.slice(0,2)) {
      if (ts.isStringLiteralLike(v)) { const id = identity(v); if (id) return id; }
    }
  }
}
if (!fs.existsSync(path.join(root,'app/wiki/wiki-data.ts'))) {
  console.error('Run this script from the iris-fanpage project root.'); process.exit(1);
}
const stamp = new Date().toISOString().replace(/[:.]/g,'-');
const backup = path.join(path.dirname(root),path.basename(root)+'-member-order-backup-'+stamp);
const plans = [];
for (const file of files) {
  const full = path.join(root,file);
  if (!fs.existsSync(full)) { console.log('SKIP (not found): '+file); continue; }
  const source = fs.readFileSync(full,'utf8');
  const ast = ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);
  if (ast.parseDiagnostics.length) { console.error('Existing syntax error: '+file); process.exit(1); }
  const edits = [];
  let matched=0;
  function visit(node) {
    if (ts.isArrayLiteralExpression(node)) {
      const elements = [...node.elements];
      const ids = elements.map(identity);
      if (['ira','sangchu','seon','rubit','sebek'].every(id=>ids.filter(v=>v===id).length===1)) {
        matched++;
        const a = ids.indexOf('sebek'), b = ids.indexOf('rubit');
        if (a < b) {
          const first = elements[a], second = elements[b];
          edits.push({start:first.getFullStart(),end:first.end,text:source.slice(second.getFullStart(),second.end)});
          edits.push({start:second.getFullStart(),end:second.end,text:source.slice(first.getFullStart(),first.end)});
        }
        // Do not edit nested arrays inside a member record.
        return;
      }
    }
    ts.forEachChild(node,visit);
  }
  visit(ast);
  let next = source;
  for (const edit of edits.sort((a,b)=>b.start-a.start)) next=next.slice(0,edit.start)+edit.text+next.slice(edit.end);
  if (ts.createSourceFile(file,next,ts.ScriptTarget.Latest,true).parseDiagnostics.length) {
    console.error('Syntax check failed: '+file); process.exit(1);
  }
  if (next!==source) plans.push({file,full,source,next});
  else console.log((matched?'Already ordered: ':'No matching array: ')+file);
}
for (const p of plans) {
  const dest=path.join(backup,p.file);
  fs.mkdirSync(path.dirname(dest),{recursive:true}); fs.writeFileSync(dest,p.source,'utf8');
  fs.writeFileSync(p.full,p.next,'utf8'); console.log('Updated: '+p.file);
}
console.log('Updated '+plans.length+' files.');
if (plans.length) console.log('Backup: '+backup);
