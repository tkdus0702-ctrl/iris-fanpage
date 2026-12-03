import { NextResponse } from 'next/server';
import { createHmac } from 'node:crypto';
import { isIP } from 'node:net';
import { cookieName, lifetime, makeToken, passwordOK, sameOrigin } from '../../../../lib/iris-admin';
import { ownerCookie, ownerLifetime, ownerPasswordOK, makeOwnerToken, reserveOwnerRequest } from '../../../../lib/iris-owner';
import { db } from '../../../../lib/iris-db';

export async function POST(req: Request) {
  if (!sameOrigin(req)) {
    return NextResponse.json({ error: '잘못된 요청' }, { status: 403 });
  }
  try {
    const body = await req.json().catch(() => null);
    const password = body?.password;
    if (typeof password !== 'string' || password.length > 1024) {
      return NextResponse.json({ error: '잘못된 요청' }, { status: 400 });
    }
    const ip = process.env.VERCEL === '1'
      ? req.headers.get('x-vercel-forwarded-for')?.trim()
      : 'local';
    const secret = process.env.ADMIN_SESSION_SECRET;
    if (!ip || (ip !== 'local' && !isIP(ip)) || !secret || secret.length < 32) {
      throw new Error('Login rate limit configuration unavailable');
    }
    const key = createHmac('sha256', secret).update('iris-login:' + ip).digest('hex');
    const client = db();
    const { data: allowed, error } = await client.rpc('iris_reserve_login', { p_key: key });
    if (error || typeof allowed !== 'boolean') throw new Error('Login rate limit unavailable');
    if (!allowed) {
      return NextResponse.json({ error: '로그인 시도가 너무 많습니다. 15분 후 다시 시도해 주세요.' }, { status: 429 });
    }
    const adminOK = passwordOK(password);
    let owner = false;
    let ownerKey: string | undefined;
    if (!adminOK) {
      const reservation = await reserveOwnerRequest(req, 'login');
      if (!reservation.allowed) {
        return NextResponse.json({ error: '로그인 시도가 너무 많습니다. 15분 후 다시 시도해 주세요.' }, { status: 429 });
      }
      owner = ownerPasswordOK(password);
      if (!owner) {
        return NextResponse.json({ error: '비밀번호가 올바르지 않습니다.' }, { status: 401 });
      }
      ownerKey = reservation.key;
    }
    const token = owner ? makeOwnerToken() : makeToken();
    const { error: resetError } = await client.from('iris_login_limits').delete().eq('ip_key', key);
    if (resetError) throw new Error('Login rate limit reset unavailable');
    if (ownerKey) {
      const { error } = await client.from('iris_owner_limits').delete().eq('ip_key', ownerKey);
      if (error) throw new Error('Owner login rate limit reset unavailable');
    }
    const response = NextResponse.json({ admin: true }, { headers: { 'Cache-Control': 'private, no-store' } });
    const options = { httpOnly: true, secure: process.env.NODE_ENV === 'production', sameSite: 'strict' as const, path: '/' };
    response.cookies.set(cookieName, owner ? '' : token, { ...options, maxAge: owner ? 0 : lifetime });
    response.cookies.set(ownerCookie, owner ? token : '', { ...options, maxAge: owner ? ownerLifetime : 0 });
    return response;
  } catch {
    return NextResponse.json({ error: '관리자 로그인 설정을 확인하세요.' }, { status: 503 });
  }
}
