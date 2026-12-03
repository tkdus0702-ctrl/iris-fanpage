import { NextResponse } from 'next/server';
import { isOwner } from '../../../../lib/iris-owner';
import { db } from '../../../../lib/iris-db';
const headers = {'Cache-Control':'private, no-store','X-Robots-Tag':'noindex, nofollow'};
export async function GET() {
  if (!(await isOwner())) return NextResponse.json({error:'제작자 인증 필요'},{status:403,headers});
  try {
    const {data,error} = await db().rpc('iris_visit_report');
    if(error) throw error;
    return NextResponse.json(data,{headers});
  } catch { return NextResponse.json({error:'방문 통계 조회 실패'},{status:503,headers}); }
}
