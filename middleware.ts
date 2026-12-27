import { NextRequest, NextResponse } from 'next/server';

// Sem cookie de sessão nem renderiza a área do cliente. A validade é conferida em /api/auth/me.
export function middleware(req: NextRequest) {
  if (!req.cookies.has('docvers_session')) return NextResponse.redirect(new URL('/entrar', req.url));
  return NextResponse.next();
}

export const config = { matcher: ['/cliente/:path*'] };
