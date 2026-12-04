const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const navbar = 'app/components/IrisNavbar.tsx';
const css = 'app/components/IrisBgm.module.css';
const original = fs.readFileSync(navbar, 'utf8');
const oldCss = fs.readFileSync(css, 'utf8');
const slots = original.match(/<IrisBgmSlot\s*\/>/g) || [];
const admin = original.match(/<IrisAdminButton\s*\/>/g) || [];
if (slots.length !== 1 || admin.length !== 1) throw Error('Navbar 구조가 예상과 다릅니다. 변경하지 않았습니다.');
const next = /<IrisBgmSlot\s*\/>\s*<IrisAdminButton\s*\/>/.test(original) ? original : original.replace(/<IrisBgmSlot\s*\/>/g, '').replace(/<IrisAdminButton\s*\/>/, '<IrisBgmSlot />\n          <IrisAdminButton />');
const marker = '/* iris-bgm-header-v1 */';
const patch = `
${marker}
/* Keep the collapsed controls inside the existing navbar row. */
.slot{position:relative;display:flex;align-items:center;justify-content:flex-end;flex:none;width:76px;height:42px;max-width:none;margin:0;padding:0;z-index:2}
.slot .player.compact{position:static;width:auto;max-width:100%;padding:4px 6px}
/* Expanded controls float below the header without increasing its height. */
.slot .player:not(.compact){position:absolute;top:calc(100% + 12px);right:0;width:min(350px,calc(100vw - 32px));max-width:none;z-index:10;box-shadow:0 8px 24px #76516c25}
@media(max-width:480px){.slot{width:68px;padding:0}.slot .player:not(.compact){width:min(310px,calc(100vw - 76px));right:0}.slot .player.compact{gap:3px;padding:3px 4px}}
`;
const nextCss = oldCss.includes(marker) ? oldCss : oldCss.trimEnd()+'\n'+patch;
const backup = fs.mkdtempSync(path.join(os.tmpdir(),'iris-bgm-header-'));
fs.writeFileSync(path.join(backup,'IrisNavbar.tsx'),original);
fs.writeFileSync(path.join(backup,'IrisBgm.module.css'),oldCss);
fs.writeFileSync(navbar,next);fs.writeFileSync(css,nextCss);
console.log('IRIS BGM header updated. Backup:',backup);
