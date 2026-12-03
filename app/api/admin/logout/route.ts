import {NextResponse} from 'next/server';
import {cookieName,sameOrigin} from '../../../../lib/iris-admin';
import {ownerCookie} from '../../../../lib/iris-owner';
export async function POST(req:Request){if(!sameOrigin(req))return NextResponse.json({error:'잘못된 요청'},{status:403});const r=NextResponse.json({admin:false});r.cookies.set(cookieName,'',{path:'/',maxAge:0,httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production'});r.cookies.set(ownerCookie,'',{path:'/',maxAge:0,httpOnly:true,sameSite:'strict',secure:process.env.NODE_ENV==='production'});return r;}
