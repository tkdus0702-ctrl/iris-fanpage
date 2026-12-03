import { NextResponse } from 'next/server';
import { isAdmin,sameOrigin } from '../../../../../lib/iris-admin';
import { db } from '../../../../../lib/iris-db';
import { getUploads } from '../../../../../lib/youtube';
const fail=(error:string,status=400)=>NextResponse.json({error},{status});
async function change(req:Request,reset:boolean){
  if(!sameOrigin(req)||!await isAdmin())return fail('관리자 로그인이 필요합니다.',403);
  try {
    const b=await req.json();
    if(typeof b.id!=='string'||!/^[\w-]{11}$/.test(b.id))return fail('영상 ID 오류');
    if(!(await getUploads('@우당탕탕이리스')).some(v=>v.id===b.id))return fail('해당 채널의 영상이 아닙니다.',404);
    if(!reset&&(typeof b.title!=='string'||!b.title.trim()||b.title.length>300||typeof b.hidden!=='boolean'||!(b.order===null||Number.isInteger(b.order)&&b.order>=0&&b.order<=100000)))return fail('입력값을 확인하세요.');
    const result=reset?await db().from('cover_overrides').delete().eq('video_id',b.id):await db().from('cover_overrides').upsert({video_id:b.id,title:b.title.trim(),is_hidden:b.hidden,display_order:b.order,updated_at:new Date().toISOString()});
    return result.error?fail('저장 실패',500):NextResponse.json({success:true});
  }catch{return fail('요청 처리 실패',500);}
}
export async function POST(req:Request){return change(req,false);}
export async function DELETE(req:Request){return change(req,true);}
