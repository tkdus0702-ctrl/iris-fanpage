import {NextResponse} from 'next/server';
export async function GET(){return NextResponse.json({error:'이 경로는 더 이상 사용하지 않습니다.'},{status:404,headers:{'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'}});}
