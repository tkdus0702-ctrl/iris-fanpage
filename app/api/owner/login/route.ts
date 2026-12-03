import {NextResponse} from 'next/server';
import {sameOrigin} from '../../../../lib/iris-admin';
import {ownerCookie,ownerLifetime,makeOwnerToken,ownerPasswordOK,reserveOwnerRequest} from '../../../../lib/iris-owner';
import {db} from '../../../../lib/iris-db';
const headers={'Cache-Control':'private, no-store'};
export async function POST(req:Request){
 if(!sameOrigin(req))return NextResponse.json({error:'잘못된 요청'},{status:403,headers});
 try{const b=await req.json().catch(()=>null);if(typeof b?.password!=='string'||b.password.length>1024)return NextResponse.json({error:'잘못된 요청'},{status:400,headers});
 const {allowed,key}=await reserveOwnerRequest(req,'login');if(!allowed)return NextResponse.json({error:'시도 횟수 초과. 15분 후 다시 시도하세요.'},{status:429,headers});
 if(!ownerPasswordOK(b.password))return NextResponse.json({error:'비밀번호가 올바르지 않습니다.'},{status:401,headers});
 const {error}=await db().from('iris_owner_limits').delete().eq('ip_key',key);if(error){console.error('[owner-login] limit reset failed',error.code || 'UNKNOWN');throw Error('OWNER_LIMIT_RESET_FAILED');}
 const r=NextResponse.json({owner:true},{headers});r.cookies.set(ownerCookie,makeOwnerToken(),{httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',path:'/',maxAge:ownerLifetime});return r;
 }catch(e){const known=['OWNER_SESSION_SECRET_INVALID','OWNER_PASSWORD_INVALID','OWNER_IP_HEADER_MISSING','OWNER_IP_HEADER_INVALID','OWNER_RATE_RPC_FAILED','OWNER_RATE_RPC_INVALID_RESULT','OWNER_LIMIT_RESET_FAILED'];const code=e instanceof Error&&known.includes(e.message)?e.message:'OWNER_UNEXPECTED_ERROR';console.error('[owner-login]',code);return NextResponse.json({error:'제작자 인증 설정을 확인하세요.'},{status:503,headers});}
}
