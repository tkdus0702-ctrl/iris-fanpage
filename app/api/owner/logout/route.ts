import {NextResponse} from 'next/server';
import {sameOrigin,cookieName} from '../../../../lib/iris-admin';
import {ownerCookie} from '../../../../lib/iris-owner';
export async function POST(req:Request){if(!sameOrigin(req))return new NextResponse(null,{status:403});const r=NextResponse.json({ok:true},{headers:{'Cache-Control':'no-store'}});r.cookies.set(ownerCookie,'',{path:'/',httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',maxAge:0});r.cookies.set(cookieName,'',{path:'/',httpOnly:true,secure:process.env.NODE_ENV==='production',sameSite:'strict',maxAge:0});return r;}
