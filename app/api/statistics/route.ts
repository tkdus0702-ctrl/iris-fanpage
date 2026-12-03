import {NextResponse} from 'next/server';
import {getUploads} from '../../../lib/youtube';
import {db} from '../../../lib/iris-db';
import {classify} from '../../covers/cover-data';
const stations=['star52','hiyam2411','seon12','bluerabbit01','seharug'];
const MAX_PAGES=40;
function day(s:string){return /^\d{8}$/.test(s)?`${s.slice(0,4)}-${s.slice(4,6)}-${s.slice(6,8)}`:s.slice(0,10);}
async function vod(id:string){
 const records=new Map<string,{id:string;title:string;date:string;seconds:number}>();let partial=false,skipped=0,pages=0;const started=Date.now();
 for(let page=1;page<=MAX_PAGES;page++){
  try{
   if(Date.now()-started>18000){partial=true;break;}
   const u=new URL(`https://api-channel.sooplive.com/v1.3/channel/${id}/vod/review`);u.searchParams.set('page',String(page));u.searchParams.set('perPage','60');u.searchParams.set('orderBy','reg_date');
   const r=await fetch(u,{next:{revalidate:3600},signal:AbortSignal.timeout(7000)});if(!r.ok)throw Error(`SOOP ${r.status}`);
   const j=await r.json();if(!Array.isArray(j.contents))throw Error('SOOP 응답 형식 변경');pages++;
   const before=records.size;
   for(const x of j.contents){if(x.ucc?.fileType!=='REVIEW')continue;const seconds=Number(x.ucc.totalFileDuration)/1000;const date=day(String(x.rowKey??x.regDate??''));if(!x.titleNo||!/^\d{4}-\d{2}-\d{2}$/.test(date)||!Number.isFinite(seconds)||seconds<=0){skipped++;continue;}records.set(String(x.titleNo),{id:String(x.titleNo),title:String(x.titleName??'다시보기'),date,seconds});}
   const total=Number(j.meta?.totalPages);if(!j.contents.length||(Number.isFinite(total)&&page>=total)||(!Number.isFinite(total)&&j.contents.length<60))break;
   if(page===MAX_PAGES||records.size===before){partial=true;break;}
  }catch(e){if(!pages)throw e;partial=true;break;}
 }
 return {records:[...records.values()],partial,skipped,pages};
}
async function youtube(){
 const [covers,shorts]=await Promise.all([getUploads('@IRISLove1004'),getUploads('@우당탕탕이리스')]);const all=[...new Set([...covers,...shorts].map(v=>v.id))];
 const overrides=new Map<string,{video_id:string;title:string|null;category:string|null;members:string[]|null;is_hidden:boolean}>();
 for(let i=0;i<all.length;i+=100){const {data,error}=await db().from('cover_overrides').select('video_id,title,category,members,is_hidden').in('video_id',all.slice(i,i+100));if(error)throw Error('영상 수정 정보 조회 실패');for(const row of data??[])overrides.set(row.video_id,row);}
 const views=new Map<string,number>();let viewsPartial=false;
 for(let i=0;i<all.length;i+=50){try{const u=new URL('https://www.googleapis.com/youtube/v3/videos');u.searchParams.set('part','statistics');u.searchParams.set('id',all.slice(i,i+50).join(','));u.searchParams.set('key',process.env.YOUTUBE_API_KEY??'');const r=await fetch(u,{next:{revalidate:3600},signal:AbortSignal.timeout(8000)});if(!r.ok)throw Error();const j=await r.json();for(const v of j.items??[]){if(v.statistics?.viewCount!==undefined)views.set(v.id,Number(v.statistics.viewCount));}}catch{viewsPartial=true;}}
 const c=covers.map(classify).filter(v=>!overrides.get(v.id)?.is_hidden).map(v=>{const o=overrides.get(v.id);return {id:v.id,title:o?.title??v.song,date:v.publishedAt,artists:o?.members??v.artists,kind:o?.category==='solo'?'개인':o?.category==='group'?'단체':v.type,views:views.get(v.id)??null};});
 const s=shorts.filter(v=>!overrides.get(v.id)?.is_hidden).map(v=>({id:v.id,title:overrides.get(v.id)?.title??v.title,date:v.publishedAt,views:views.get(v.id)??null}));
 return {covers:c,shorts:s,viewsPartial};
}
// 공개 통계만 CDN에서 공유합니다. 누락된 결과와 오류는 저장하지 않습니다.
function statisticsReply(data: unknown, complete: boolean) {
  return NextResponse.json(data, {
    headers: {
      'Cache-Control': complete
        ? 'public, max-age=0, s-maxage=300, stale-while-revalidate=60'
        : 'no-store',
    },
  });
}

export async function GET(req: Request) {
  try {
    const source = new URL(req.url).searchParams.get('source');
    if (source === 'youtube') {
      const data = await youtube();
      return statisticsReply(data, !data.viewsPartial);
    }
    if (source && stations.includes(source)) {
      const data = await vod(source);
      return statisticsReply(data, !data.partial && data.skipped === 0);
    }
    return NextResponse.json({error:'잘못된 조회 대상'}, {
      status:400, headers:{'Cache-Control':'no-store'},
    });
  } catch (e) {
    return NextResponse.json({error:e instanceof Error ? e.message : '조회 실패'}, {
      status:502, headers:{'Cache-Control':'no-store'},
    });
  }
}

