import 'server-only';
import {createHmac, timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
import {isOwner} from './iris-owner';
export const cookieName='iris_admin';
export const lifetime=60*60*24*7;
function secret(){const s=process.env.ADMIN_SESSION_SECRET;if(!s||s.length<32)throw new Error('관리자 세션 설정 오류');return s;}
function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function passwordOK(input:string){const p=process.env.ADMIN_PASSWORD;return !!p&&equal(createHmac('sha256',secret()).update(input).digest('hex'),createHmac('sha256',secret()).update(p).digest('hex'));}
function sign(s:string){return createHmac('sha256',secret()).update(s).digest('hex');}
export function makeToken(){const expiry=String(Math.floor(Date.now()/1000)+lifetime);return `${expiry}.${sign(expiry)}`;}
export async function isAdmin(){if(await isOwner())return true;try{const token=(await cookies()).get(cookieName)?.value;if(!token)return false;const [expiry,sig,...extra]=token.split('.');return !extra.length&&/^\d+$/.test(expiry)&&Number(expiry)>Date.now()/1000&&!!sig&&equal(sig,sign(expiry));}catch{return false;}}
export function sameOrigin(req:Request){const origin=req.headers.get('origin');if(!origin)return false;try{return new URL(origin).host===req.headers.get('host');}catch{return false;}}
