import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

const ADMIN_COOKIE = "artanity_admin";

export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (pathname === "/admin/login") {
    return NextResponse.next();
  }

  const hasSessionCookie = Boolean(request.cookies.get(ADMIN_COOKIE)?.value);

  // Optimistic redirect for page loads only. Server Actions check the signed session
  // themselves so expired sessions get a clean action error instead of an HTML redirect.
  if (!hasSessionCookie && (request.method === "GET" || request.method === "HEAD")) {
    return NextResponse.redirect(new URL("/admin/login", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*"],
};
