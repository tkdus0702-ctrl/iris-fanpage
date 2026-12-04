const fs=require('node:fs'),path=require('node:path');
const dir=path.resolve(__dirname,'../public/audio/bgm');fs.mkdirSync(dir,{recursive:true});
const tracks=fs.readdirSync(dir,{withFileTypes:true}).filter(e=>e.isFile()&&/\.mp3$/i.test(e.name)).map(e=>({title:e.name.replace(/\.mp3$/i,''),url:'/audio/bgm/'+encodeURIComponent(e.name)})).sort((a,b)=>a.title.localeCompare(b.title));
fs.writeFileSync(path.join(dir,'playlist.json'),JSON.stringify(tracks,null,2)+'\n');console.log(`IRIS BGM: ${tracks.length} MP3 files`);
