import { NextResponse, type NextRequest } from 'next/server';

// Auth disabled for testing - uncomment updateSession import to re-enable
// import { updateSession } from '@/lib/supabase/middleware';

export async function middleware(request: NextRequest) {
  // Auth disabled for testing - just pass through all requests
  return NextResponse.next();

  // Uncomment below to re-enable auth:
  // return await updateSession(request);
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder files
     */
    '/((?!_next/static|_next/image|favicon.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp)$).*)',
  ],
};
