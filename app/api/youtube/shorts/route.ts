import { NextResponse } from 'next/server';
import { getUploads } from '../../../../lib/youtube';
import { db } from '../../../../lib/iris-db';
import { isAdmin } from '../../../../lib/iris-admin';

export async function GET() {
  try {
    const admin = await isAdmin();
    const uploads = await getUploads('@우당탕탕이리스');
    const overrides = new Map<string, {title: string | null; is_hidden: boolean; display_order: number | null}>();
    for (let i = 0; i < uploads.length; i += 100) {
      const {data,error} = await db().from('cover_overrides').select('video_id,title,is_hidden,display_order').in('video_id',uploads.slice(i,i+100).map(v=>v.id));
      if (error) throw new Error('영상 관리 정보 조회 실패');
      for (const row of data ?? []) overrides.set(row.video_id,row);
    }
    const videos = uploads.map(v=>{const o=overrides.get(v.id);return {...v,title:o?.title??v.title,hidden:o?.is_hidden??false,order:o?.display_order??null,overridden:!!o};}).filter(v=>admin||!v.hidden).sort((a,b)=>(a.order??100001)-(b.order??100001)||b.publishedAt.localeCompare(a.publishedAt));
    return NextResponse.json({videos,admin},{headers:{'Cache-Control':'private, no-store'}});
  } catch(e) {return NextResponse.json({error:e instanceof Error?e.message:'영상 조회 실패'},{status:500});}
}
