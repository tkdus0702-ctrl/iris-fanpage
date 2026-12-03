import { covers } from '../wiki/wiki-data';
export type Video = { id:string; title:string; song:string; thumbnail:string; publishedAt:string; artists:string[]; type:'단체'|'개인'; hidden?:boolean; order?:number|null; overridden?:boolean };
export const memberColors: Record<string,string> = {'이라':'#B85A85','유상츄':'#91791B','세온':'#3E7363','류새백':'#666666','루빗':'#237CB3','코스모':'#76516C','수아':'#76516C'};
const normalize = (s:string)=>s.toLowerCase().normalize('NFKC').replace(/[^\p{L}\p{N}]/gu,'');
const aliases:Record<string,string[]> = {"'날씨의아이'OST":['날씨의아이','Grand Escape','Grand Escaoe'], 'POP/STAS':['POP/STARS'], '아딱질':['아딱질','아파트가 딱 질색']};
const currentMembers = ['이라','유상츄','세온','루빗','류새백'];
const artistPatterns: [string, RegExp][] = [
  ['이라', /(?<![\p{L}\p{N}])(?:이라|LeeRa)(?![\p{L}\p{N}])/iu],
  ['유상츄', /(?<![\p{L}\p{N}])(?:유상츄|상츄|YOUSANGCHU)(?![\p{L}\p{N}])/iu],
  ['세온', /(?<![\p{L}\p{N}])(?:세온|Seon)(?![\p{L}\p{N}])/iu],
  ['루빗', /(?<![\p{L}\p{N}])(?:루빗|RUBIT)(?![\p{L}\p{N}])/iu],
  ['류새백', /(?<![\p{L}\p{N}])(?:류새백|새백|saebeag)(?![\p{L}\p{N}])/iu],
  ['코스모', /(?<![\p{L}\p{N}])(?:코스모|COSMO)(?![\p{L}\p{N}])/iu],
  ['수아', /(?<![\p{L}\p{N}])(?:수아|SUA)(?![\p{L}\p{N}])/iu],
];
export function classify(video:{id:string;title:string;thumbnail:string;publishedAt:string}):Video {
  const title = normalize(video.title);
  const exact = covers.find(c=>c.url?.split('/').pop()?.split('?')[0]===video.id);
  const candidates = covers.filter(c=>[c.title,...(aliases[c.title]??[])].some(a=>normalize(a).length>0 && title.includes(normalize(a))));
  const drive = /(?:^|[^\p{L}\p{N}])drive(?:$|[^\p{L}\p{N}])/iu.test(video.title);
  const match = exact ?? (drive ? covers.find(c=>c.title==='DRIVE') : undefined) ?? (candidates.length===1?candidates[0]:undefined);
  if (match) return {...video,song:match.title,artists:match.artists,type:match.type==='개인'?'개인':'단체'};
  const artists = artistPatterns.filter(([,pattern])=>pattern.test(video.title)).map(([name])=>name);
  const group = artists.length===0 || currentMembers.every(name=>artists.includes(name)) || /단체곡|단체\s*커버|전원\s*커버|full\s*group/iu.test(video.title);
  return {...video,song:video.title,artists:group?['단체']:artists,type:!group&&artists.length===1?'개인':'단체'};
}
