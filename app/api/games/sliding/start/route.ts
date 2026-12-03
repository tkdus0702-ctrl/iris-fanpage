import { NextResponse } from 'next/server';
import {isDifficulty,images,start} from '@/lib/iris-sliding';
export async function POST(req:Request){try{if(req.headers.get('origin')!==new URL(req.url).origin)return NextResponse.json({error:'허용되지 않은 요청'},{status:403});const {difficulty,image,previous}=await req.json();if(!isDifficulty(difficulty)||!images.includes(image))return NextResponse.json({error:'잘못된 설정'},{status:400});return NextResponse.json(start(difficulty,image,previous),{headers:{'Cache-Control':'no-store'}});}catch{return NextResponse.json({error:'게임 시작 실패'},{status:500});}}
