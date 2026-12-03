export const people = [{id:'ira',name:'이라',birthday:'03-19',debut:'2024-03-10'},{id:'sangchu',name:'유상츄',birthday:'02-16',debut:'2024-12-28'},{id:'seon',name:'세온',birthday:'12-12',debut:'2025-09-01'},{id:'rubit',name:'루빗',birthday:'08-30',debut:'2022-04-20'},{id:'sebek',name:'류새백',birthday:'08-18',debut:'2024-10-16'}];
export type MemberSettings={description?:string;intro?:string;profile?:[string,string][];birthday?:string;debut?:string;image?:string};
export type Settings={homeIntro?:string;wikiIntro?:string;heroImage?:string;members?:Record<string,MemberSettings>};
export const emptySettings:Settings={};
