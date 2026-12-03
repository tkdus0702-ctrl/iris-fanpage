import {NextResponse} from 'next/server';
import {finish} from '@/lib/iris-sliding';
export async function POST(req:Request){try{if(req.headers.get('origin')!==new URL(req.url).origin)return NextResponse.json({error:'허용되지 않은 요청'},{status:403});const {token,moves}=await req.json();const result=finish(token,moves);if(!result)return NextResponse.json({error:'완성 기록 검증 실패'},{status:400});return NextResponse.json(result,{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'완성 기록 확인 실패'},{status:500});}}
