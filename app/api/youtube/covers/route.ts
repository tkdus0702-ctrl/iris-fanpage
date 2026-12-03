import {NextResponse} from 'next/server';
import {getUploads} from '../../../../lib/youtube';
import {classify} from '../../../covers/cover-data';
import {db} from '../../../../lib/iris-db';
import {isAdmin} from '../../../../lib/iris-admin';
export async function GET(){try{const admin=await isAdmin();const [uploads,result]=await Promise.all([getUploads('@IRISLove1004'),db().from('cover_overrides').select('*')]);if(result.error)throw new Error('커버곡 수정 정보 조회 실패');const overrides=new Map((result.data??[]).map(o=>[o.video_id,o]));const videos=uploads.map(classify).map(v=>{const o=overrides.get(v.id);return {...v,song:o?.title??v.song,type:o?.category==='solo'?'개인':o?.category==='group'?'단체':v.type,artists:o?.members??v.artists,thumbnail:o?.thumbnail_url??v.thumbnail,hidden:o?.is_hidden??false,order:o?.display_order??null,overridden:!!o};}).filter(v=>admin||!v.hidden);return NextResponse.json({videos,admin},{headers:{'Cache-Control':'private, no-store'}});}catch(e){return NextResponse.json({error:e instanceof Error?e.message:'조회 실패'},{status:500});}}
