import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

/**
 * AgroNet UK route protection.
 *
 * The app uses a lightweight client-side session (see lib/context/auth-context).
 * On login/register we set a non-sensitive `agronet_auth` cookie so the edge
 * middleware can gate account-only areas. Everything else — marketplace,
 * product pages, farms, cart, checkout, events, recipes — is public so guests
 * can browse and shop freely.
 */

// Only these route trees require an authenticated session.
const PROTECTED_PREFIXES = ['/dashboard', '/profile']

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  const isProtected = PROTECTED_PREFIXES.some(
    (p) => pathname === p || pathname.startsWith(p + '/')
  )
  if (!isProtected) return NextResponse.next()

  const isAuthenticated = !!request.cookies.get('agronet_auth')?.value
  if (isAuthenticated) return NextResponse.next()

  // Send guests to login, remembering where they were headed.
  const url = request.nextUrl.clone()
  url.pathname = '/login'
  url.searchParams.set('next', pathname)
  return NextResponse.redirect(url)
}

export const config = {
  matcher: ['/dashboard/:path*', '/profile/:path*'],
}
