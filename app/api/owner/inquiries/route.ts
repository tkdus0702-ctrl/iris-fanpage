import {NextResponse} from 'next/server';
import {isOwner} from '../../../../lib/iris-owner';
import {sameOrigin} from '../../../../lib/iris-admin';
import {db} from '../../../../lib/iris-db';
const headers={'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
const json=(data:unknown,status=200)=>NextResponse.json(data,{status,headers});
export async function GET(req:Request){if(!await isOwner())return json({error:'제작자 인증 필요'},403);try{
 const url=new URL(req.url);const page=Math.min(10000,Math.max(0,Math.floor(Number(url.searchParams.get('page'))||0)));const status=url.searchParams.get('status');const category=url.searchParams.get('category');
 let q=db().from('iris_inquiries').select('id,category,nickname,message,status,reply,created_at,updated_at',{count:'exact'});if(status&&['pending','reviewing','done'].includes(status))q=q.eq('status',status);if(category&&['error','suggest','game','other'].includes(category))q=q.eq('category',category);
 const {data,error,count}=await q.order('created_at',{ascending:false}).order('id',{ascending:false}).range(page*30,page*30+29);if(error)throw error;return json({items:data,count,page});
 }catch{return json({error:'문의 조회 실패'},503);}}
export async function PATCH(req:Request){if(!sameOrigin(req)||!await isOwner())return json({error:'제작자 인증 필요'},403);try{const b=await req.json().catch(()=>null);if(!b||typeof b.id!=='string'||!['pending','reviewing','done'].includes(b.status)||typeof b.reply!=='string'||b.reply.length>3000)return json({error:'잘못된 요청'},400);
 const {error}=await db().from('iris_inquiries').update({status:b.status,reply:b.reply.trim(),updated_at:new Date().toISOString()}).eq('id',b.id);if(error)throw error;return json({ok:true});}catch{return json({error:'저장 실패'},503);}}
export async function DELETE(req:Request){if(!sameOrigin(req)||!await isOwner())return json({error:'제작자 인증 필요'},403);try{const id=new URL(req.url).searchParams.get('id');if(!id)return json({error:'잘못된 요청'},400);const {error}=await db().from('iris_inquiries').delete().eq('id',id);if(error)throw error;return json({ok:true});}catch{return json({error:'삭제 실패'},503);}}
