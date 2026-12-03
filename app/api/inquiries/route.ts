import {NextResponse} from 'next/server';
import {randomBytes} from 'node:crypto';
import {sameOrigin} from '../../../lib/iris-admin';
import {db} from '../../../lib/iris-db';
import {receiptHash,reserveOwnerRequest} from '../../../lib/iris-owner';
const headers={'Cache-Control':'private, no-store'};
const categories=['error','suggest','game','other'];
export async function POST(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:'잘못된 요청'},{status:403,headers});
 try{const b=await req.json().catch(()=>null);if(!b)return NextResponse.json({error:'잘못된 요청'},{status:400,headers});
 if(b.action==='lookup'){
  if(typeof b.receipt!=='string'||!/^[a-f0-9]{64}$/.test(b.receipt))return NextResponse.json({error:'조회 키를 확인하세요.'},{status:400,headers});
  const {allowed}=await reserveOwnerRequest(req,'lookup');if(!allowed)return NextResponse.json({error:'잠시 후 다시 시도하세요.'},{status:429,headers});
  const {data,error}=await db().from('iris_inquiries').select('id,category,nickname,message,status,reply,created_at,updated_at').eq('receipt_hash',receiptHash(b.receipt)).maybeSingle();if(error)throw error;
  return data?NextResponse.json({item:data},{headers}):NextResponse.json({error:'문의를 찾을 수 없습니다.'},{status:404,headers});
 }
 const nickname=typeof b.nickname==='string'?b.nickname.trim():'';const message=typeof b.message==='string'?b.message.trim():'';
 if(!categories.includes(b.category)||nickname.length>30||!message||message.length>1000)return NextResponse.json({error:'문의 내용을 확인하세요.'},{status:400,headers});
 const {allowed}=await reserveOwnerRequest(req,'inquiry');if(!allowed)return NextResponse.json({error:'문의 접수가 너무 많습니다. 잠시 후 다시 시도하세요.'},{status:429,headers});
 const receipt=randomBytes(32).toString('hex');const {error}=await db().from('iris_inquiries').insert({category:b.category,nickname,message,receipt_hash:receiptHash(receipt)});if(error)throw error;
 return NextResponse.json({receipt},{status:201,headers});
 }catch{return NextResponse.json({error:'문의 처리 실패. 잠시 후 다시 시도하세요.'},{status:503,headers});}
}
