import 'server-only';
import {createHmac,createHash,randomBytes,timingSafeEqual} from 'node:crypto';
import {cookies} from 'next/headers';
import {isIP} from 'node:net';
import {db} from './iris-db';
export const ownerCookie='iris_owner_v1';
export const ownerLifetime=60*60*24;
function secret(){const s=process.env.OWNER_SESSION_SECRET;if(!s||s.length<32||s===process.env.ADMIN_SESSION_SECRET)throw Error('OWNER_SESSION_SECRET_INVALID');return s;}
function sign(s:string){return createHmac('sha256',secret()).update('iris-owner-v1:'+s).digest('hex');}
function equal(a:string,b:string){const x=Buffer.from(a),y=Buffer.from(b);return x.length===y.length&&timingSafeEqual(x,y);}
export function ownerPasswordOK(input:string){const p=process.env.OWNER_PASSWORD;if(!p||p.length<12||p===process.env.ADMIN_PASSWORD)throw Error('OWNER_PASSWORD_INVALID');return equal(sign('password:'+input),sign('password:'+p));}
export function makeOwnerToken(){const payload=`${Math.floor(Date.now()/1000)+ownerLifetime}.${randomBytes(16).toString('hex')}`;return `${payload}.${sign(payload)}`;}
export async function isOwner(){try{const token=(await cookies()).get(ownerCookie)?.value;if(!token)return false;const [expiry,nonce,sig,...rest]=token.split('.');return !rest.length&&/^\d+$/.test(expiry)&&Number(expiry)>Date.now()/1000&&/^[a-f0-9]{32}$/.test(nonce)&&/^[a-f0-9]{64}$/.test(sig)&&equal(sig,sign(`${expiry}.${nonce}`));}catch{return false;}}
export function receiptHash(token:string){return createHash('sha256').update(token).digest('hex');}
export async function reserveOwnerRequest(req:Request,scope:'login'|'inquiry'|'lookup'){
 const ip=process.env.VERCEL==='1'?req.headers.get('x-vercel-forwarded-for')?.trim():'local';
 if(!ip)throw Error('OWNER_IP_HEADER_MISSING');
 if(ip!=='local'&&!isIP(ip))throw Error('OWNER_IP_HEADER_INVALID');
 const key=createHmac('sha256',secret()).update(`iris-owner-rate:${scope}:${ip}`).digest('hex');
 const {data,error}=await db().rpc('iris_reserve_owner_request',{p_key:key});
 if(error){console.error('[owner-rate] RPC failed',error.code || 'UNKNOWN');throw Error('OWNER_RATE_RPC_FAILED');}
 if(typeof data!=='boolean')throw Error('OWNER_RATE_RPC_INVALID_RESULT');return {allowed:data,key};
}
