import { NextResponse } from 'next/server';
import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { isAdmin, sameOrigin } from '../../../../lib/iris-admin';
import {isOwner} from '../../../../lib/iris-owner';
import { db } from '../../../../lib/iris-db';

const allowed = /^(?:\/|\/(?:wiki|covers|shorts|notice|statistics)|\/wiki\/members\/(?:ira|sangchu|seon|rubit|sebek))$/;
const response = (status = 204) => new NextResponse(null, {status, headers: {'Cache-Control':'no-store'}});
export async function POST(req: Request) {
  if (!sameOrigin(req)) return response(403);
  if (process.env.VERCEL !== '1' || await isAdmin() || await isOwner()) return response();
  if (/bot|crawler|spider|headless|preview/i.test(req.headers.get('user-agent') || '')) return response();
  const ip = req.headers.get('x-vercel-forwarded-for')?.trim();
  const secret = process.env.ADMIN_SESSION_SECRET;
  if (!ip || !isIP(ip) || !secret || secret.length < 32) return response(503);
  try {
    const body = await req.json();
    if (body?.consent !== true || typeof body.path !== 'string' || !allowed.test(body.path)) return response(400);
    const key = createHmac('sha256',secret).update('iris-visitors-v1:'+ip).digest('hex');
    const {error} = await db().rpc('iris_record_visit',{p_key:key,p_path:body.path});
    return response(error ? 503 : 204);
  } catch { return response(400); }
}
