import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // Check for the auth token footprint
  const authToken = request.cookies.get('auth-token')?.value;

  // Protect /dashboard and all its subpaths
  if (request.nextUrl.pathname.startsWith('/dashboard')) {
    if (!authToken) {
      // Redirect to login if user tries to access protected route without token
      return NextResponse.redirect(new URL('/login', request.url));
    }
  }

  // Prevent authenticated users from going back to login/signup pages
  if (request.nextUrl.pathname === '/login' || request.nextUrl.pathname === '/signup') {
    if (authToken) {
      return NextResponse.redirect(new URL('/dashboard', request.url));
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/dashboard/:path*', '/login', '/signup'],
};
