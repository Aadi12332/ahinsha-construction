import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const protectedPath = request.nextUrl.pathname.startsWith("/dashboard")
    || request.nextUrl.pathname.startsWith("/sites")
    || request.nextUrl.pathname.startsWith("/expenses")
    || request.nextUrl.pathname.startsWith("/payments")
    || request.nextUrl.pathname.startsWith("/clients");

  // Demo project: browser localStorage auth is enforced by AppShell.
  // This middleware leaves API and auth pages untouched.
  if (protectedPath) return NextResponse.next();
  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*", "/sites/:path*", "/expenses/:path*", "/payments/:path*", "/clients/:path*"],
};
