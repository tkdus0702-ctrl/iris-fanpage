import { NextResponse } from 'next/server';
import { db } from '@/lib/iris-db';
import { isAdmin } from '@/lib/iris-admin';
const headers = {'Cache-Control':'no-store'};
const reply = (body: object, status=200) => NextResponse.json(body,{status,headers});
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;
function sameOrigin(req: Request){const origin=req.headers.get('origin');return origin===new URL(req.url).origin;}
export async function GET(){
 try {
  const {data,error}=await db().from('iris_memory_scores').select('id,nickname,score,cleared,peak_combo,created_at').order('score',{ascending:false}).order('created_at',{ascending:true}).order('id',{ascending:true}).limit(30);
  if(error)throw error;
  return reply({scores:data,admin:await isAdmin()});
 }catch{return reply({error:'랭킹을 불러오지 못했습니다.'},500);}
}
export async function POST(req:Request){
 if(!sameOrigin(req))return reply({error:'허용되지 않은 요청입니다.'},403);
 try{
  const {id,nickname,score,cleared,peak_combo}=await req.json();
  const n=typeof nickname==='string'?nickname.normalize('NFC').trim():'';
  if(typeof id!=='string'||!uuid.test(id)||!n||Array.from(n).length>12||/[\p{C}<>]/u.test(n)||!Number.isInteger(score)||score<100||score>60000||score%10!==0||!Number.isInteger(cleared)||cleared<0||cleared>10||!Number.isInteger(peak_combo)||peak_combo<1||peak_combo>24)return reply({error:'닉네임 또는 점수가 올바르지 않습니다.'},400);
  const {error}=await db().from('iris_memory_scores').insert({id,nickname:n,score,cleared,peak_combo});
  if(error?.code==='23505')return reply({error:'이미 등록한 경기입니다.'},409);
  if(error)throw error;
  return reply({success:true},201);
 }catch{return reply({error:'기록 등록에 실패했습니다.'},500);}
}
export async function DELETE(req:Request){
 if(!sameOrigin(req)||!(await isAdmin()))return reply({error:'관리자 권한이 필요합니다.'},403);
 try{const {id}=await req.json();if(typeof id!=='string'||!uuid.test(id))return reply({error:'잘못된 ID'},400);const {error}=await db().from('iris_memory_scores').delete().eq('id',id);if(error)throw error;return reply({success:true});}catch{return reply({error:'삭제 실패'},500);}
}
